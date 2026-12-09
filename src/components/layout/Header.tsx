import { useEffect, useRef, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router-dom'
import type { MouseEvent } from 'react'
import { FadeText } from '../FadeText'
import { useAuth } from './authContext'
import { usePageTransition } from './pageTransitionContext'

const links = [
  { label: 'About Us', section: 'about' },
  { label: 'Categories', section: 'categories' },
  { label: 'How It Works', section: 'how-it-works' },
  { label: 'FAQs', section: 'faqs' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const { user, logout } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()

  const signedInUser = user?.role === 'user' ? user : null
  const userInitial = signedInUser?.username.trim().charAt(0).toUpperCase() || 'U'

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return

    document.getElementById(location.hash.slice(1))?.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })
  }, [location.hash, location.pathname])

  useEffect(() => {
    if (!userMenuOpen) return

    const handleOutside = (event: globalThis.MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserMenuOpen(false)
    }

    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleKey)
    }
  }, [userMenuOpen])

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    setMenuOpen(false)
    setUserMenuOpen(false)
    handleLinkClick(event, target)
  }

  const handleLogout = () => {
    setMenuOpen(false)
    setUserMenuOpen(false)
    logout()
    if (location.pathname === '/profile') {
      navigateTo('/')
    }
  }

  const sectionHref = (section: string) =>
    location.pathname === '/' ? `#${section}` : `/#${section}`

  const brandHref = location.pathname === '/' ? '#top' : '/'

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="page-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <motion.a
          href={brandHref}
          onClick={(event) => handleNavClick(event, brandHref)}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.035 }}
          className="flex items-center"
        >
          <img src="/images/bookify_logo.svg" alt="Bookify" className="h-10 w-auto sm:h-11" />
        </motion.a>

        <div className="hidden items-center gap-3 sm:flex md:gap-5 lg:gap-8">
          {links.map((link) => (
            <motion.a
              key={link.section}
              href={sectionHref(link.section)}
              onClick={(event) => handleNavClick(event, sectionHref(link.section))}
              whileHover={{ color: 'var(--color-brand-700)' }}
              className="text-sm font-medium text-neutral-700"
            >
              <FadeText>{link.label}</FadeText>
            </motion.a>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex lg:gap-3">
          {signedInUser ? (
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                aria-label="Open user menu"
                aria-expanded={userMenuOpen}
                onClick={() => setUserMenuOpen((open) => !open)}
                className="grid size-10 place-items-center overflow-hidden rounded-full border border-brand-200 shadow-xs transition-transform hover:scale-105"
              >
                {signedInUser.avatar ? (
                  <img
                    src={signedInUser.avatar}
                    alt={signedInUser.username}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="brand-gradient grid size-full place-items-center text-sm font-semibold text-white">
                    {userInitial}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute right-0 top-[calc(100%+0.5rem)] z-40 w-44 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg"
                  >
                    <p className="truncate border-b border-neutral-100 px-3 py-2 text-xs font-medium text-neutral-500">
                      {signedInUser.username}
                    </p>
                    <a
                      href="/profile"
                      onClick={(event) => handleNavClick(event, '/profile')}
                      className="mt-1 block rounded-lg px-3 py-2 text-xs font-medium text-neutral-800 hover:bg-brand-50 hover:text-brand-700"
                    >
                      Edit Profile
                    </a>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-error-600 hover:bg-error-50"
                    >
                      Log Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <motion.a
                href="/login"
                onClick={(event) => handleNavClick(event, '/login')}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.98 }}
                className="brand-gradient rounded-md px-3 py-2.5 text-sm font-semibold text-white lg:px-5"
              >
                Log In
              </motion.a>
              <motion.a
                href="/register"
                onClick={(event) => handleNavClick(event, '/register')}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
                className="rounded-md border border-brand-600 px-3 py-2.5 text-sm font-semibold text-brand-700 lg:px-5"
              >
                Register
              </motion.a>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-brand-800 sm:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="page-shell rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl sm:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <motion.a
                  key={link.section}
                  href={sectionHref(link.section)}
                  onClick={(event) => handleNavClick(event, sectionHref(link.section))}
                  whileHover={{ color: 'var(--color-brand-700)' }}
                  className="font-medium text-neutral-800"
                >
                  <FadeText>{link.label}</FadeText>
                </motion.a>
              ))}
              <div className="flex items-center gap-3 border-t border-neutral-200 pt-4">
                {signedInUser ? (
                  <>
                    <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-brand-200">
                      {signedInUser.avatar ? (
                        <img
                          src={signedInUser.avatar}
                          alt={signedInUser.username}
                          className="size-full object-cover"
                        />
                      ) : (
                        <span className="brand-gradient grid size-full place-items-center text-xs font-semibold text-white">
                          {userInitial}
                        </span>
                      )}
                    </div>
                    <a
                      href="/profile"
                      onClick={(event) => handleNavClick(event, '/profile')}
                      className="rounded-md border border-brand-600 px-3.5 py-2 text-xs font-semibold text-brand-700"
                    >
                      Edit Profile
                    </a>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="text-xs font-medium text-error-600"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <motion.a
                      href="/login"
                      onClick={(event) => handleNavClick(event, '/login')}
                      whileHover={{ scale: 1.035 }}
                      className="brand-gradient rounded-md px-4 py-2 text-sm font-semibold text-white"
                    >
                      Log In
                    </motion.a>
                    <motion.a
                      href="/register"
                      onClick={(event) => handleNavClick(event, '/register')}
                      whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
                      className="rounded-md border border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700"
                    >
                      Register
                    </motion.a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
