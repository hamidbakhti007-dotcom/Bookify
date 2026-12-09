import { useEffect, useRef, useState } from 'react'
import { FaChevronDown, FaRegCalendar } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import { BookingCalendar } from '../booking/BookingCalendar'
import { formatShortDashboardDate } from './dashboardMeta'

interface DashboardDatePickerProps {
  selectedDate: string
  onSelectDate: (dateIso: string) => void
}

export function DashboardDatePicker({ selectedDate, onSelectDate }: DashboardDatePickerProps) {
  const [open, setOpen] = useState(false)
  const [yearStr, monthStr] = selectedDate.split('-').map(Number)
  const [viewYear, setViewYear] = useState(yearStr)
  const [viewMonth, setViewMonth] = useState(monthStr - 1)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [open])

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 shadow-xs transition-colors hover:bg-neutral-50 sm:text-sm"
      >
        <FaRegCalendar aria-hidden="true" className="size-3.5 text-neutral-500" />
        <span>{formatShortDashboardDate(selectedDate)}</span>
        <FaChevronDown aria-hidden="true" className="size-3 text-neutral-500" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 top-[calc(100%+0.5rem)] z-30 w-72 shadow-xl"
          >
            <BookingCalendar
              viewYear={viewYear}
              viewMonth={viewMonth}
              selectedDate={selectedDate}
              onMonthChange={(year, month) => {
                setViewYear(year)
                setViewMonth(month)
              }}
              onSelectDate={(dateIso, year, month) => {
                setViewYear(year)
                setViewMonth(month)
                onSelectDate(dateIso)
                setOpen(false)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
