import { useState } from 'react'
import { motion } from 'motion/react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { CategoryTag } from '../components/discovery/CategoryTag'
import { Pagination } from '../components/discovery/Pagination'
import { ProviderCard } from '../components/discovery/ProviderCard'
import { bookifyService } from '../services/bookifyService'
import type { CategoryId } from '../types/bookify'

const filters: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dentist', label: 'Dentist' },
  { id: 'barber', label: 'Barber' },
  { id: 'teacher', label: 'Teacher' },
]

const pageSize = 1

export function DiscoveryPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all' | null>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const professionals = bookifyService.listProfessionals()
  const filteredProfessionals =
    selectedCategory && selectedCategory !== 'all'
      ? professionals.filter((professional) => professional.categoryId === selectedCategory)
      : professionals
  const totalPages = Math.max(1, Math.ceil(filteredProfessionals.length / pageSize))
  const pageProfessionals = filteredProfessionals.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  const selectCategory = (category: CategoryId | 'all') => {
    setSelectedCategory((selected) => (selected === category ? null : category))
    setCurrentPage(1)
  }

  return (
    <>
      <Header />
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
                key={`${selectedCategory}-${currentPage}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="grid gap-4 sm:max-w-2xl"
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
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
