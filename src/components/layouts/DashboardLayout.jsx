import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { fetchMockDb } from '../../mockData'
import { usePageTransition } from '../layout/pageTransitionContext'

const navSections = [
  { id: 'overview', label: 'Overview', path: '/dashboard' },
  { id: 'bookings', label: 'Bookings', path: '/dashboard/bookings' },
  { id: 'services', label: 'Services', path: '/dashboard/services' },
]

function resolveSection(pathname) {
  if (pathname.endsWith('/bookings')) return 'bookings'
  if (pathname.endsWith('/services')) return 'services'
  if (pathname.endsWith('/profile')) return 'profile'
  return 'overview'
}

export function DashboardLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { handleLinkClick } = usePageTransition()
  const [providerProfile, setProviderProfile] = useState(null)
  const [selectedDate, setSelectedDate] = useState('2026-12-05')

  const activeSection = resolveSection(location.pathname)

  const getProviderProfile = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setProviderProfile(db.providerProfile)
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/provider_profile.php`, {
        credentials: 'include',
      })
      const data = await response.json()

      if (!response.ok) {
        return false
      }

      setProviderProfile(data)
      return true
    } catch {
      return false
    }
  }

  useEffect(() => {
    const loadSessionProfile = async () => {
      await getProviderProfile()
    }

    loadSessionProfile()
  }, [])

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
              onClick={() => navigate('/dashboard/profile')}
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
                  onClick={() => navigate(item.path)}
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
              onClick={() => navigate('/dashboard/profile')}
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
          <Outlet
            context={{
              providerProfile,
              setProviderProfile,
              selectedDate,
              setSelectedDate,
            }}
          />
        </motion.div>
      </main>
    </div>
  )
}
