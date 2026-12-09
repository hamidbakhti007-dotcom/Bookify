import type { DashboardBooking, DashboardBookingStatus } from '../../types/bookify'

export const DASHBOARD_STATUSES: readonly DashboardBookingStatus[] = [
  'pending',
  'confirmed',
  'in_progress',
  'done',
  'not_show',
]

export const statusMeta: Record<
  DashboardBookingStatus,
  { label: string; pillClass: string }
> = {
  pending: {
    label: 'Pending',
    pillClass: 'border-warning-200 bg-warning-50 text-warning-700',
  },
  confirmed: {
    label: 'Confirmed',
    pillClass: 'border-brand-200 bg-brand-50 text-brand-700',
  },
  in_progress: {
    label: 'In Progress',
    pillClass: 'border-info-200 bg-info-50 text-info-700',
  },
  done: {
    label: 'Done',
    pillClass: 'border-success-200 bg-success-50 text-success-700',
  },
  not_show: {
    label: 'Not Show',
    pillClass: 'border-error-200 bg-error-50 text-error-700',
  },
}

export function countBookingsByStatus(bookings: readonly DashboardBooking[]) {
  const counts: Record<DashboardBookingStatus, number> = {
    pending: 0,
    confirmed: 0,
    in_progress: 0,
    done: 0,
    not_show: 0,
  }
  bookings.forEach((booking) => {
    counts[booking.status] += 1
  })
  return counts
}

export function formatShortDashboardDate(dateIso: string) {
  const [year, month, day] = dateIso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

export function formatShowingRange(
  currentPage: number,
  pageSize: number,
  totalCount: number,
  noun: string,
) {
  if (totalCount === 0) return `Showing 0 of 0 ${noun}`
  const start = (currentPage - 1) * pageSize + 1
  const end = Math.min(currentPage * pageSize, totalCount)
  return `Showing ${start}–${end} of ${totalCount} ${noun}`
}
