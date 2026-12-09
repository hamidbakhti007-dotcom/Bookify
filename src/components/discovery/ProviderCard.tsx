import { motion } from 'motion/react'
import { FaArrowRight, FaBookOpen, FaScissors, FaStar, FaTooth } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import type { CategoryId, ProfessionalListing } from '../../types/bookify'
import { usePageTransition } from '../layout/pageTransitionContext'
import { categoryLabels } from './categoryMeta'

const categoryIcons: Record<CategoryId, IconType> = {
  barber: FaScissors,
  dentist: FaTooth,
  teacher: FaBookOpen,
}

interface ProviderCardProps {
  provider: ProfessionalListing
}

export function ProviderCard({ provider }: ProviderCardProps) {
  const CategoryIcon = categoryIcons[provider.categoryId]
  const { handleLinkClick } = usePageTransition()
  const profilePath = `/providers/${provider.id}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5"
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <img
          src={provider.image}
          alt=""
          loading="lazy"
          className="size-14 shrink-0 rounded-full border border-brand-500 object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <h2 className="text-base font-semibold text-neutral-900">{provider.name}</h2>
            <div
              role="img"
              aria-label={`${provider.rating.toFixed(1)} out of 5 stars`}
              className="inline-flex items-center gap-1 text-warning-600"
            >
              <span className="inline-flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <FaStar key={index} className="size-3" />
                ))}
              </span>
              <span className="text-sm">{provider.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="mt-1 truncate text-sm text-neutral-700">{provider.businessName}</p>
          <a
            href={`tel:${provider.phone.replace(/\s/g, '')}`}
            className="mt-0.5 inline-block text-sm text-neutral-600 hover:text-brand-700"
          >
            {provider.phone}
          </a>
          <p className="mt-2 text-xs leading-5 text-neutral-600">{provider.address}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-100 px-3 py-1.5 text-xs font-medium text-brand-800">
          <CategoryIcon aria-hidden="true" className="size-3" />
          {categoryLabels[provider.categoryId]}
        </span>
        <a
          href={profilePath}
          aria-label={`See profile for ${provider.name}`}
          onClick={(event) => handleLinkClick(event, profilePath)}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-800 hover:bg-brand-100 focus-visible:outline"
        >
          See Profile
          <FaArrowRight aria-hidden="true" className="size-3" />
        </a>
      </div>
    </motion.article>
  )
}
