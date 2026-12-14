import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FaArrowLeft, FaArrowRight, FaLocationDot, FaStar } from 'react-icons/fa6'
import { useParams } from 'react-router-dom'
import { usePageTransition } from '../../components/layout/pageTransitionContext'
import { categoryLabels } from '../../components/discovery/categoryMeta'
import { Pagination } from '../../components/discovery/Pagination'
import { paginateItems } from '../../components/discovery/paginationUtils'
import { ServiceCard } from '../../components/discovery/ServiceCard'
import { fetchMockDb } from '../../mockData'

export function ProviderProfilePage() {
  const { providerId } = useParams()
  const { handleLinkClick } = usePageTransition()
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [provider, setProvider] = useState(null)

  const getProfessionalDetails = async (id) => {
    try {
      if (!id) {
        setProvider(null)
        return false
      }

      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        const match = db.professionals.find((item) => item.id === id) || null
        setProvider(match)
        return true
      }

      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/professionals.php?id=${encodeURIComponent(id)}`,
        {
          credentials: 'include',
        },
      )
      const data = await response.json()
      if (!response.ok) {
        setProvider(null)
        return false
      }

      setProvider(data)
      return true
    } catch {
      setProvider(null)
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await getProfessionalDetails(providerId)
      setLoading(false)
    }

    loadEverything()
  }, [providerId])

  if (loading) {
    return (
      <main id="top" className="page-shell pb-16 pt-32 sm:pt-40 lg:pt-44">
        <div className="h-52 animate-pulse rounded-2xl bg-neutral-200/70" />
      </main>
    )
  }

  if (!provider) {
    return (
      <main id="top" className="page-shell pb-16 pt-32 sm:pt-40 lg:pt-44">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-neutral-900">Professional not found</h1>
          <p className="mt-2 text-sm text-neutral-600">
            This profile may have moved or is no longer available.
          </p>
          <motion.a
            href="/discover"
            onClick={(event) => handleLinkClick(event, '/discover')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="brand-gradient mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
          >
            <FaArrowLeft aria-hidden="true" className="size-3.5" />
            Back to Discover
          </motion.a>
        </div>
      </main>
    )
  }

  const {
    currentPage: safePage,
    totalPages,
    pageItems: pageServices,
  } = paginateItems(provider.services, currentPage)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(provider.address)}`

  return (
    <main id="top" className="page-shell pb-8 pt-28 sm:pb-10 sm:pt-36 lg:pt-40">
      <section
        aria-label={`${provider.name} profile`}
        className="brand-gradient rounded-2xl p-6 text-white shadow-lg shadow-brand-200/50 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-stretch">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="relative shrink-0 self-start">
              <img
                src={provider.image}
                alt={provider.name}
                className="size-24 rounded-full border-2 border-white/80 object-cover sm:size-28"
              />
              {provider.isAvailable && (
                <span
                  title="Available"
                  aria-label="Available"
                  className="absolute right-1 top-1 size-3.5 rounded-full border-2 border-brand-700 bg-success-400 sm:size-4"
                />
              )}
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {provider.name}
              </h1>
              <p className="mt-0.5 text-sm text-brand-50/90">{provider.businessName}</p>

              <div
                role="img"
                aria-label={`${provider.rating.toFixed(1)} out of 5 stars from ${provider.reviewCount} reviews`}
                className="mt-2 inline-flex flex-wrap items-center gap-2 text-sm text-white/95"
              >
                <span className="inline-flex gap-1 text-warning-300" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar key={index} className="size-4" />
                  ))}
                </span>
                <span>
                  {provider.rating.toFixed(1)} ({provider.reviewCount}{' '}
                  {provider.reviewCount === 1 ? 'Review' : 'Reviews'})
                </span>
              </div>

              <p className="mt-2.5 text-sm text-white/95">
                Phone :{' '}
                <a
                  href={`tel:${provider.phone.replace(/\s/g, '')}`}
                  className="hover:underline"
                >
                  {provider.phone}
                </a>
              </p>
              <p className="mt-1 text-sm text-white/95">{provider.address}</p>

              <p className="mt-4 max-w-xl text-sm leading-6 text-white/95">
                Bio : {provider.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className="rounded-full bg-brand-100 px-5 py-1.5 text-xs font-medium text-brand-800 sm:text-sm">
              {categoryLabels[provider.categoryId]}
            </span>

            <motion.a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-brand-700 shadow-sm hover:bg-brand-50"
            >
              <FaLocationDot aria-hidden="true" className="size-4 text-brand-600" />
              <span>Google Map</span>
              <FaArrowRight aria-hidden="true" className="size-3.5" />
            </motion.a>
          </div>
        </div>
      </section>

      <section aria-label="Available services" className="mt-10 sm:mt-12">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-neutral-900 sm:text-2xl">
            Available Services
          </h2>
          <p
            aria-live="polite"
            className="rounded-full border border-brand-200 bg-brand-100 px-5 py-2 text-sm font-medium text-brand-800"
          >
            {provider.services.length}{' '}
            {provider.services.length === 1 ? 'Result' : 'Results'}
          </p>
        </div>

        <div className="mt-6 sm:mt-8">
          <motion.div
            key={`${provider.id}-${safePage}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {pageServices.map((service) => (
              <ServiceCard
                key={service.id}
                providerId={provider.id}
                service={service}
              />
            ))}
          </motion.div>
        </div>

        <div className="mt-14 sm:mt-16">
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            ariaLabel="Available services pages"
          />
        </div>
      </section>
    </main>
  )
}
