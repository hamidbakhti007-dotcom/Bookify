import { motion } from 'motion/react'
import type {
  DashboardBooking,
  DashboardBookingStatus,
  DashboardServiceItem,
  ServicePerformanceStat,
} from '../../types/bookify'
import { DashboardDatePicker } from './DashboardDatePicker'
import { countBookingsByStatus, DASHBOARD_STATUSES, statusMeta } from './dashboardMeta'

interface DashboardOverviewProps {
  selectedDate: string
  onSelectDate: (dateIso: string) => void
  bookings: readonly DashboardBooking[]
  services: readonly DashboardServiceItem[]
  performanceStats: readonly ServicePerformanceStat[]
  onUpdateBookingStatus: (bookingId: string, nextStatus: DashboardBookingStatus) => void
  onViewAllServices: () => void
}

const nextActionMap: Partial<
  Record<
    DashboardBookingStatus,
    { label: string; nextStatus: DashboardBookingStatus; primary: boolean }
  >
> = {
  pending: { label: 'Confirm', nextStatus: 'confirmed', primary: true },
  confirmed: { label: 'Start', nextStatus: 'in_progress', primary: false },
  in_progress: { label: 'Complete', nextStatus: 'done', primary: true },
}

export function DashboardOverview({
  selectedDate,
  onSelectDate,
  bookings,
  services,
  performanceStats,
  onUpdateBookingStatus,
  onViewAllServices,
}: DashboardOverviewProps) {
  const counts = countBookingsByStatus(bookings)
  const upNext = bookings
    .filter((booking) => booking.status !== 'done' && booking.status !== 'not_show')
    .slice(0, 3)

  const maxBookings = Math.max(8, ...performanceStats.map((stat) => stat.bookings))
  const yAxisMax = Math.ceil(maxBookings / 2) * 2
  const yTicks = [yAxisMax, yAxisMax * 0.75, yAxisMax * 0.5, yAxisMax * 0.25]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
          Overview
        </h1>
        <DashboardDatePicker selectedDate={selectedDate} onSelectDate={onSelectDate} />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-neutral-500">Total Bookings</p>
          <p className="mt-2 text-2xl font-semibold text-neutral-950 sm:text-3xl">
            {bookings.length}
          </p>
          <p className="mt-2 text-xs text-neutral-400">Today</p>
        </div>

        {DASHBOARD_STATUSES.map((status) => {
          const meta = statusMeta[status]
          return (
            <div
              key={status}
              className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs"
            >
              <p className="text-xs font-medium text-neutral-500">{meta.label}</p>
              <p className="mt-2 text-2xl font-semibold text-neutral-950 sm:text-3xl">
                {counts[status]}
              </p>
              <span
                className={`mt-2 inline-block rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium ${meta.pillClass}`}
              >
                {meta.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section
          aria-label="Today's Up Next"
          className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-neutral-950">Today&apos;s Up Next</h2>
            <span className="text-xs text-neutral-500">{upNext.length} upcoming</span>
          </div>

          {upNext.length > 0 ? (
            <div className="mt-4 space-y-4">
              {upNext.map((booking) => {
                const action = nextActionMap[booking.status]

                return (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-3.5 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900">
                        {booking.time} • {booking.customerName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-neutral-500">
                        {booking.serviceName}
                      </p>
                    </div>
                    {action && (
                      <button
                        type="button"
                        onClick={() => onUpdateBookingStatus(booking.id, action.nextStatus)}
                        className={`shrink-0 rounded-lg px-4 py-1.5 text-xs font-semibold transition-opacity ${
                          action.primary
                            ? 'brand-gradient text-white shadow-xs hover:opacity-95'
                            : 'border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50'
                        }`}
                      >
                        {action.label}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="mt-4 text-sm text-neutral-500">
              All appointments for this date are completed.
            </p>
          )}
        </section>

        <section
          aria-label="Services Overview"
          className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-neutral-950">Services Overview</h2>
            <button
              type="button"
              onClick={onViewAllServices}
              className="text-xs font-medium text-brand-700 hover:underline"
            >
              View All Services
            </button>
          </div>

          <p className="mt-4 text-sm font-semibold text-neutral-900">
            {services.length} {services.length === 1 ? 'Service' : 'Services'}
          </p>

          <div className="mt-3 space-y-3">
            {services.slice(0, 3).map((service) => (
              <div key={service.id}>
                <p className="text-sm font-medium text-neutral-900">{service.name}</p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  {service.durationMinutes} min + {service.breakMinutes} min break
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-3">
        <DashboardDatePicker selectedDate={selectedDate} onSelectDate={onSelectDate} />

        <section
          aria-label="Highest-Performing Services"
          className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-neutral-950">
              Highest-Performing Services
            </h2>
            <span className="text-xs text-neutral-500">Bookings today</span>
          </div>

          <div className="mt-6 flex gap-4">
            <div className="flex h-48 flex-col justify-between pb-6 text-right text-xs text-neutral-400">
              {yTicks.map((tick) => (
                <span key={tick}>{Math.round(tick)}</span>
              ))}
              <span>0</span>
            </div>

            <div className="grid flex-1 grid-cols-5 items-end gap-3 sm:gap-6">
              {performanceStats.map((stat, index) => {
                const heightPercent = Math.max(8, (stat.bookings / yAxisMax) * 100)

                return (
                  <div key={stat.name} className="flex h-48 flex-col items-center justify-end">
                    <span className="mb-1.5 text-xs font-semibold text-brand-700">
                      {stat.bookings}
                    </span>
                    <div className="flex h-36 w-full max-w-12 items-end justify-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPercent}%` }}
                        transition={{
                          duration: 0.45,
                          delay: index * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        title={`${stat.name}: ${stat.bookings} bookings`}
                        className="w-full rounded-t-md bg-brand-600"
                      />
                    </div>
                    <span className="mt-2 truncate text-center text-[0.7rem] font-medium text-neutral-600 sm:text-xs">
                      {stat.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
