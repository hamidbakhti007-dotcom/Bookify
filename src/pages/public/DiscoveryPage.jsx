import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { CategoryTag } from '../../components/discovery/CategoryTag'
import { Pagination } from '../../components/discovery/Pagination'
import { paginateItems } from '../../components/discovery/paginationUtils'
import { ProviderCard } from '../../components/discovery/ProviderCard'
import { fetchMockDb } from '../../mockData'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'dentist', label: 'Dentist' },
  { id: 'barber', label: 'Barber' },
  { id: 'teacher', label: 'Teacher' },
]

export function DiscoveryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategoryParam = searchParams.get('category')?.toLowerCase()
  const initialCategory = filters.some((filter) => filter.id === rawCategoryParam)
    ? rawCategoryParam
    : 'all'
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [currentPage, setCurrentPage] = useState(1)
  const [professionals, setProfessionals] = useState([])

  const getProfessionals = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setProfessionals(db.professionals || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/professionals.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setProfessionals(data)
      return true
    } catch {
      setProfessionals([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await Promise.all([getProfessionals()])
    }

    loadEverything()
  }, [])

  const filteredProfessionals =
    selectedCategory && selectedCategory !== 'all'
      ? professionals.filter((professional) => professional.categoryId === selectedCategory)
      : professionals
  const {
    currentPage: safePage,
    totalPages,
    pageItems: pageProfessionals,
  } = paginateItems(filteredProfessionals, currentPage)

  const selectCategory = (category) => {
    const nextCategory = selectedCategory === category ? null : category
    setSelectedCategory(nextCategory)
    setCurrentPage(1)
    if (nextCategory && nextCategory !== 'all') {
      setSearchParams({ category: nextCategory }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  return (
    <main id="top" className="page-shell pb-8 pt-32 sm:pb-10 sm:pt-40 lg:pt-44">
      <h1 className="sr-only">Find local professionals</h1>
      <section aria-label="Find a local professional">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter professionals by category" className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <CategoryTag
                key={filter.id}
                label={filter.label}
                selected={selectedCategory === filter.id}
                onClick={() => selectCategory(filter.id)}
              />
            ))}
          </div>
          <p
            aria-live="polite"
            className="self-start rounded-full border border-brand-200 bg-brand-100 px-5 py-2 text-sm font-medium text-brand-800 sm:self-auto"
          >
            {filteredProfessionals.length}{' '}
            {filteredProfessionals.length === 1 ? 'Result' : 'Results'}
          </p>
        </div>

        <div id="provider-results" className="mt-10 sm:mt-12">
          {pageProfessionals.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${safePage}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {pageProfessionals.map((professional) => (
                <ProviderCard key={professional.id} provider={professional} />
              ))}
            </motion.div>
          ) : (
            <p className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-600">
              No professionals match this category yet.
            </p>
          )}
        </div>

        <div className="mt-16 sm:mt-20">
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </main>
  )
}
