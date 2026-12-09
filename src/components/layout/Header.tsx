import { useEffect, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { MouseEvent } from 'react'
import { FadeText } from '../FadeText'

const links = [
  { label: 'About Us', section: 'about' },
  { label: 'Categories', section: 'categories' },
  { label: 'How It Works', section: 'how-it-works' },
  { label: 'FAQs', section: 'faqs' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return

    document.getElementById(location.hash.slice(1))?.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })
  }, [location.hash, location.pathname])

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    section: string,
  ) => {
    setMenuOpen(false)

    if (
      location.pathname === '/' ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    navigate({ pathname: '/', hash: `#${section}` })
  }

  const sectionHref = (section: string) =>
    location.pathname === '/' ? `#${section}` : `/#${section}`

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="page-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <motion.a
          href="#top"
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
              onClick={(event) => handleSectionClick(event, link.section)}
              whileHover={{ color: 'var(--color-brand-700)' }}
              className="text-sm font-medium text-neutral-700"
            >
              <FadeText>{link.label}</FadeText>
            </motion.a>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex lg:gap-3">
          <motion.a
            href="#categories"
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
            href="#categories"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
            className="rounded-md border border-brand-600 px-3 py-2.5 text-sm font-semibold text-brand-700 lg:px-5"
          >
            Register
          </motion.a>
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
                  onClick={(event) => handleSectionClick(event, link.section)}
                  whileHover={{ color: 'var(--color-brand-700)' }}
                  className="font-medium text-neutral-800"
                >
                  <FadeText>{link.label}</FadeText>
                </motion.a>
              ))}
              <div className="flex gap-3 border-t border-neutral-200 pt-4">
                <motion.a href="#categories" whileHover={{ scale: 1.035 }} className="brand-gradient rounded-md px-4 py-2 text-sm font-semibold text-white">
                  Log In
                </motion.a>
                <motion.a
                  href="#categories"
                  whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
                  className="rounded-md border border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700"
                >
                  Register
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
