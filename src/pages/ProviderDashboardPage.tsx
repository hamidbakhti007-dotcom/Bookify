import { useState } from 'react'
import { motion } from 'motion/react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePageTransition } from '../components/layout/pageTransitionContext'
import { DashboardBookings } from '../components/dashboard/DashboardBookings'
import { DashboardOverview } from '../components/dashboard/DashboardOverview'
import { DashboardServices } from '../components/dashboard/DashboardServices'
import { ServiceDrawer } from '../components/dashboard/ServiceDrawer'
import { bookifyService } from '../services/bookifyService'
import type {
  DashboardBooking,
  DashboardBookingStatus,
  DashboardServiceItem,
} from '../types/bookify'

type DashboardSection = 'overview' | 'bookings' | 'services'

const navSections: { id: DashboardSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'services', label: 'Services' },
]

function resolveSection(section?: string): DashboardSection {
  if (section === 'bookings' || section === 'services') return section
  return 'overview'
}

export function ProviderDashboardPage() {
  const { section } = useParams<{ section?: string }>()
  const navigate = useNavigate()
  const { handleLinkClick } = usePageTransition()

  const activeSection = resolveSection(section)
  const [selectedDate, setSelectedDate] = useState('2026-12-05')
  const [bookingsByDate, setBookingsByDate] = useState<Record<string, DashboardBooking[]>>(() => ({
    '2026-12-05': [...bookifyService.listDashboardBookings('2026-12-05')],
  }))
  const [services, setServices] = useState<DashboardServiceItem[]>(() => [
    ...bookifyService.listDashboardServices(),
  ])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingService, setEditingService] = useState<DashboardServiceItem | null>(null)

  const currentBookings =
    bookingsByDate[selectedDate] ?? [...bookifyService.listDashboardBookings(selectedDate)]
  const performanceStats = bookifyService.listServicePerformance(selectedDate)

  const handleSelectDate = (dateIso: string) => {
    setSelectedDate(dateIso)
    setBookingsByDate((prev) =>
      prev[dateIso] ? prev : { ...prev, [dateIso]: [...bookifyService.listDashboardBookings(dateIso)] },
    )
  }

  const handleUpdateBookingStatus = (
    bookingId: string,
    nextStatus: DashboardBookingStatus,
  ) => {
    setBookingsByDate((prev) => {
      const list = prev[selectedDate] ?? [...bookifyService.listDashboardBookings(selectedDate)]
      return {
        ...prev,
        [selectedDate]: list.map((item) =>
          item.id === bookingId ? { ...item, status: nextStatus } : item,
        ),
      }
    })
  }

  const handleOpenAddService = () => {
    setEditingService(null)
    setDrawerOpen(true)
  }

  const handleOpenEditService = (service: DashboardServiceItem) => {
    setEditingService(service)
    setDrawerOpen(true)
  }

  const handleDeleteService = (serviceId: string) => {
    setServices((prev) => prev.filter((item) => item.id !== serviceId))
  }

  const handleSubmitService = (payload: {
    id?: string
    name: string
    description: string
    priceAmount: number
    durationMinutes: number
  }) => {
    if (payload.id) {
      setServices((prev) =>
        prev.map((item) =>
          item.id === payload.id
            ? {
                ...item,
                name: payload.name,
                description: payload.description,
                priceAmount: payload.priceAmount,
                durationMinutes: payload.durationMinutes,
              }
            : item,
        ),
      )
    } else {
      const newService: DashboardServiceItem = {
        id: `srv-${Date.now()}`,
        name: payload.name,
        description: payload.description,
        priceAmount: payload.priceAmount,
        currencyLabel: 'DZD',
        durationMinutes: payload.durationMinutes,
        breakMinutes: 10,
      }
      setServices((prev) => [newService, ...prev])
    }

    setDrawerOpen(false)
    setEditingService(null)
  }

  const switchSection = (nextSection: DashboardSection) => {
    navigate(nextSection === 'overview' ? '/dashboard' : `/dashboard/${nextSection}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 lg:flex-row">
      <aside className="flex flex-col justify-between border-b border-neutral-200 bg-white px-5 py-5 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
        <div>
          <div className="flex items-center justify-between lg:block">
            <div>
              <a
                href="/"
                onClick={(event) => handleLinkClick(event, '/')}
                className="text-xl font-semibold tracking-tight text-brand-700"
              >
                Bookify
              </a>
              <p className="mt-0.5 text-xs text-neutral-500">Dashboard</p>
            </div>

            <a
              href="/profile"
              onClick={(event) => handleLinkClick(event, '/profile')}
              className="text-xs font-medium text-brand-700 hover:underline lg:hidden"
            >
              Edit Profile
            </a>
          </div>

          <nav
            aria-label="Dashboard sections"
            className="mt-5 flex gap-2 overflow-x-auto lg:mt-8 lg:flex-col lg:gap-1"
          >
            {navSections.map((item) => {
              const active = activeSection === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => switchSection(item.id)}
                  className={`shrink-0 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? 'bg-brand-50 font-medium text-brand-700'
                      : 'text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="hidden border-t border-neutral-200 pt-4 lg:block">
          <div className="flex items-center gap-3">
            <img
              src="/images/Support_agent.webp"
              alt="Omar Said"
              className="size-10 shrink-0 rounded-full border border-neutral-200 object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-neutral-900">Omar Said</p>
              <p className="truncate text-xs text-neutral-500">BrightDental</p>
            </div>
          </div>
          <a
            href="/profile"
            onClick={(event) => handleLinkClick(event, '/profile')}
            className="mt-3 inline-block text-xs font-medium text-brand-700 hover:underline"
          >
            Edit Profile
          </a>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeSection === 'overview' && (
            <DashboardOverview
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              bookings={currentBookings}
              services={services}
              performanceStats={performanceStats}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onViewAllServices={() => switchSection('services')}
            />
          )}

          {activeSection === 'bookings' && (
            <DashboardBookings
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
              bookings={currentBookings}
              onUpdateBookingStatus={handleUpdateBookingStatus}
            />
          )}

          {activeSection === 'services' && (
            <DashboardServices
              services={services}
              onOpenAdd={handleOpenAddService}
              onOpenEdit={handleOpenEditService}
              onDeleteService={handleDeleteService}
            />
          )}
        </motion.div>
      </main>

      <ServiceDrawer
        open={drawerOpen}
        editingService={editingService}
        onClose={() => {
          setDrawerOpen(false)
          setEditingService(null)
        }}
        onSubmitService={handleSubmitService}
      />
    </div>
  )
}
