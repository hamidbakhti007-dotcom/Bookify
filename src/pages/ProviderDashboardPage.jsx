import { useCallback, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePageTransition } from '../components/layout/pageTransitionContext'
import { DashboardBookings } from '../components/dashboard/DashboardBookings'
import { DashboardEditProfile } from '../components/dashboard/DashboardEditProfile'
import { DashboardOverview } from '../components/dashboard/DashboardOverview'
import { DashboardServices } from '../components/dashboard/DashboardServices'
import { ServiceDrawer } from '../components/dashboard/ServiceDrawer'
import { useAsyncData } from '../hooks/useAsyncData'
import { bookifyService } from '../services/bookifyService'

const navSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'services', label: 'Services' },
]

function resolveSection(section) {
  if (section === 'bookings' || section === 'services' || section === 'profile') {
    return section
  }
  return 'overview'
}

export function ProviderDashboardPage() {
  const { section } = useParams()
  const navigate = useNavigate()
  const { handleLinkClick } = usePageTransition()

  const activeSection = resolveSection(section)
  const [selectedDate, setSelectedDate] = useState('2026-12-05')
  const [bookingsByDate, setBookingsByDate] = useState({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingService, setEditingService] = useState(null)

  const [providerProfile, setProviderProfile] = useAsyncData(
    bookifyService.getProviderProfileSettings,
    null,
  )
  const [services, setServices] = useAsyncData(bookifyService.listDashboardServices, [])
  const fetchPerformance = useCallback(
    () => bookifyService.listServicePerformance(selectedDate),
    [selectedDate],
  )
  const [performanceStats] = useAsyncData(fetchPerformance, [])

  useEffect(() => {
    if (bookingsByDate[selectedDate]) return

    let cancelled = false
    bookifyService.listDashboardBookings(selectedDate).then((items) => {
      if (!cancelled) {
        setBookingsByDate((prev) => ({ ...prev, [selectedDate]: items }))
      }
    })
    return () => {
      cancelled = true
    }
  }, [bookingsByDate, selectedDate])

  const currentBookings = bookingsByDate[selectedDate] ?? []

  const handleSelectDate = (dateIso) => {
    setSelectedDate(dateIso)
  }

  const handleUpdateBookingStatus = async (bookingId, nextStatus) => {
    await bookifyService.updateDashboardBookingStatus(bookingId, nextStatus)
    setBookingsByDate((prev) => {
      const list = prev[selectedDate] ?? []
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

  const handleOpenEditService = (service) => {
    setEditingService(service)
    setDrawerOpen(true)
  }

  const handleDeleteService = async (serviceId) => {
    await bookifyService.deleteDashboardService(serviceId)
    setServices((prev) => prev.filter((item) => item.id !== serviceId))
  }

  const handleSubmitService = async (payload) => {
    if (payload.id) {
      await bookifyService.updateDashboardService(payload.id, payload)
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
      const breakMinutes = providerProfile?.breakMinutes ?? 10
      const created = await bookifyService.createDashboardService({
        name: payload.name,
        description: payload.description,
        priceAmount: payload.priceAmount,
        currencyLabel: 'DZD',
        durationMinutes: payload.durationMinutes,
        breakMinutes,
      })
      setServices((prev) => [created, ...prev])
    }

    setDrawerOpen(false)
    setEditingService(null)
  }

  const handleSaveProfile = async (nextProfile) => {
    const saved = await bookifyService.updateProviderProfileSettings(nextProfile)
    setProviderProfile(saved)
    setServices((prev) =>
      prev.map((item) => ({ ...item, breakMinutes: saved.breakMinutes })),
    )
  }

  const switchSection = (nextSection) => {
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

            <button
              type="button"
              onClick={() => switchSection('profile')}
              className="text-xs font-medium text-brand-700 hover:underline lg:hidden"
            >
              Edit Profile
            </button>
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

        {providerProfile && (
          <div className="hidden border-t border-neutral-200 pt-4 lg:block">
            <div className="flex items-center gap-3">
              <img
                src={providerProfile.avatar}
                alt={providerProfile.fullName}
                className="size-10 shrink-0 rounded-full border border-neutral-200 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-neutral-900">
                  {providerProfile.fullName}
                </p>
                <p className="truncate text-xs text-neutral-500">
                  {providerProfile.businessName}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => switchSection('profile')}
              className={`mt-3 inline-block text-xs font-medium hover:underline ${
                activeSection === 'profile' ? 'text-brand-800 underline' : 'text-brand-700'
              }`}
            >
              Edit Profile
            </button>
          </div>
        )}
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

          {activeSection === 'profile' && providerProfile && (
            <DashboardEditProfile
              key={providerProfile.email}
              profile={providerProfile}
              onSaveProfile={handleSaveProfile}
            />
          )}
        </motion.div>
      </main>

      <ServiceDrawer
        open={drawerOpen}
        editingService={editingService}
        breakMinutes={providerProfile?.breakMinutes ?? 10}
        onClose={() => {
          setDrawerOpen(false)
          setEditingService(null)
        }}
        onSubmitService={handleSubmitService}
      />
    </div>
  )
}
