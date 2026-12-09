import { motion } from 'motion/react'
import { FaXmark } from 'react-icons/fa6'

interface CategoryTagProps {
  label: string
  selected: boolean
  onClick: () => void
}

export function CategoryTag({ label, selected, onClick }: CategoryTagProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={selected}
      aria-label={selected ? `Remove ${label} filter` : `Filter by ${label}`}
      onClick={onClick}
      animate={{
        backgroundColor: selected ? 'var(--color-brand-600)' : 'var(--color-brand-100)',
        borderColor: selected ? 'var(--color-brand-600)' : 'var(--color-brand-200)',
        color: selected ? 'var(--color-neutral-50)' : 'var(--color-brand-800)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex min-h-9 items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium shadow-sm focus-visible:outline"
    >
      {selected && <FaXmark aria-hidden="true" className="size-3.5" />}
      {label}
    </motion.button>
  )
}
