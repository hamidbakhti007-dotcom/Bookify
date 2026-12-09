import { motion } from 'motion/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  ariaLabel?: string
  align?: 'center' | 'start'
}

const pageButtonClass =
  'grid size-10 place-items-center rounded-full border border-brand-200 text-brand-800 focus-visible:outline sm:size-12'

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = 'Provider results pages',
  align = 'center',
}: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav
      aria-label={ariaLabel}
      className={align === 'start' ? 'flex justify-start' : 'flex justify-center'}
    >
      <div className="flex flex-nowrap items-center justify-center gap-1 sm:gap-3">
        <motion.button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          whileTap={{ scale: 0.95 }}
          className={`${pageButtonClass} bg-brand-100 disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <FaChevronLeft aria-hidden="true" className="size-3.5" />
        </motion.button>
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1
          const selected = page === currentPage

          return (
            <motion.button
              key={page}
              type="button"
              aria-label={`Page ${page}`}
              aria-current={selected ? 'page' : undefined}
              onClick={() => onPageChange(page)}
              whileTap={{ scale: 0.95 }}
              className={`${pageButtonClass} ${
                selected
                  ? 'border-brand-600 bg-brand-600 text-neutral-50'
                  : 'bg-brand-100 hover:bg-brand-200'
              }`}
            >
              {page}
            </motion.button>
          )
        })}
        <motion.button
          type="button"
          aria-label="Next page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          whileTap={{ scale: 0.95 }}
          className={`${pageButtonClass} bg-brand-100 disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <FaChevronRight aria-hidden="true" className="size-3.5" />
        </motion.button>
      </div>
    </nav>
  )
}
