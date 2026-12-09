import { motion } from 'motion/react'
import { FaCircleCheck, FaRegClock } from 'react-icons/fa6'
import type { ProviderServiceItem } from '../../types/bookify'

interface ServiceCardProps {
  service: ProviderServiceItem
  booked: boolean
  onBook: () => void
}

export function ServiceCard({ service, booked, onBook }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-medium text-neutral-900 sm:text-lg">{service.name}</h3>
        <span className="shrink-0 text-base font-medium text-neutral-900 sm:text-lg">
          {service.price}
        </span>
      </div>

      <p className="mt-2 max-w-md text-sm leading-6 text-neutral-600">{service.description}</p>

      <p className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-800">
        <FaRegClock aria-hidden="true" className="size-4 text-neutral-700" />
        <span>{service.durationMinutes} Min</span>
      </p>

      <motion.button
        type="button"
        onClick={onBook}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="brand-gradient mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm"
      >
        {booked ? (
          <>
            <FaCircleCheck aria-hidden="true" className="size-4" />
            <span>Appointment Requested</span>
          </>
        ) : (
          <span>Book An Appointment.</span>
        )}
      </motion.button>
    </motion.article>
  )
}
