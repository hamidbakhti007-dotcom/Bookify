import { useEffect, useRef, useState } from 'react'
import { FaChevronDown } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import type { DashboardBooking, DashboardBookingStatus } from '../../types/bookify'
import { Pagination } from '../discovery/Pagination'
import { paginateItems } from '../discovery/paginationUtils'
import { DashboardDatePicker } from './DashboardDatePicker'
import {
  countBookingsByStatus,
  DASHBOARD_STATUSES,
  formatShowingRange,
  statusMeta,
} from './dashboardMeta'

const BOOKINGS_PAGE_SIZE = 5

interface DashboardBookingsProps {
  selectedDate: string
  onSelectDate: (dateIso: string) => void
  bookings: readonly DashboardBooking[]
  onUpdateBookingStatus: (bookingId: string, nextStatus: DashboardBookingStatus) => void
}

export function DashboardBookings({
  selectedDate,
  onSelectDate,
  bookings,
  onUpdateBookingStatus,
}: DashboardBookingsProps) {
  const [statusFilter, setStatusFilter] = useState<DashboardBookingStatus | 'all'>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!openMenuId) return

    const handleOutside = (event: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(event.target as Node)) {
        setOpenMenuId(null)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [openMenuId])

  const counts = countBookingsByStatus(bookings)
  const filteredBookings =
    statusFilter === 'all'
      ? bookings
      : bookings.filter((booking) => booking.status === statusFilter)

  const {
    currentPage: safePage,
    totalPages,
    pageItems: pageBookings,
  } = paginateItems(filteredBookings, currentPage, BOOKINGS_PAGE_SIZE)

  const handleFilterClick = (nextFilter: DashboardBookingStatus | 'all') => {
    setStatusFilter(nextFilter)
    setCurrentPage(1)
    setOpenMenuId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
          Bookings
        </h1>
        <DashboardDatePicker
          selectedDate={selectedDate}
          onSelectDate={(dateIso) => {
            onSelectDate(dateIso)
            setCurrentPage(1)
          }}
        />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bookings by status">
        <button
          type="button"
          onClick={() => handleFilterClick('all')}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            statusFilter === 'all'
              ? 'border-brand-100 bg-brand-50 text-brand-700'
              : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
          }`}
        >
          All ({bookings.length})
        </button>
        {DASHBOARD_STATUSES.map((status) => {
          const active = statusFilter === status
          return (
            <button
              key={status}
              type="button"
              onClick={() => handleFilterClick(status)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-brand-100 bg-brand-50 text-brand-700'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              {statusMeta[status].label} ({counts[status]})
            </button>
          )
        })}
      </div>

      <div ref={listRef} className="space-y-3">
        {pageBookings.length > 0 ? (
          pageBookings.map((booking) => {
            const meta = statusMeta[booking.status]
            const menuOpen = openMenuId === booking.id

            return (
              <motion.article
                key={booking.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:w-56">
                  <img
                    src={booking.customerAvatar}
                    alt=""
                    loading="lazy"
                    className="size-10 shrink-0 rounded-full border border-neutral-200 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-neutral-900">
                      {booking.customerName}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">{booking.customerPhone}</p>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900">
                    {booking.serviceName}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-brand-700">{booking.price}</span>
                    <span className="text-neutral-500">
                      {booking.time} • {booking.durationMinutes} min
                    </span>
                  </p>
                </div>

                <div className="relative self-start sm:self-center">
                  <button
                    type="button"
                    aria-expanded={menuOpen}
                    onClick={() => setOpenMenuId((current) => (current === booking.id ? null : booking.id))}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${meta.pillClass}`}
                  >
                    <span>{meta.label}</span>
                    <FaChevronDown aria-hidden="true" className="size-2.5" />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.14 }}
                        className="absolute right-0 top-[calc(100%+0.35rem)] z-20 w-36 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg"
                      >
                        {DASHBOARD_STATUSES.map((statusOption) => (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() => {
                              onUpdateBookingStatus(booking.id, statusOption)
                              setOpenMenuId(null)
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium ${
                              booking.status === statusOption
                                ? 'bg-brand-50 text-brand-700'
                                : 'text-neutral-700 hover:bg-neutral-50'
                            }`}
                          >
                            {statusMeta[statusOption].label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            )
          })
        ) : (
          <p className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-500">
            No bookings match this status filter.
          </p>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
        <p className="text-xs text-neutral-500">
          {formatShowingRange(safePage, BOOKINGS_PAGE_SIZE, filteredBookings.length, 'bookings')}
        </p>
        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          ariaLabel="Dashboard bookings pages"
        />
      </div>
    </div>
  )
}
