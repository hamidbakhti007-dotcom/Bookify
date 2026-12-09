import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

const links = [
  { label: 'About Us', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQs', href: '#faqs' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="page-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <a href="#top" className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-brand-700">
          <svg
            aria-hidden="true"
            className="h-8 w-8"
            viewBox="0 0 36 36"
            fill="none"
          >
            <path
              d="M7 6.5h15.2A6.8 6.8 0 0 1 29 13.3v14.2a2 2 0 0 1-3.3 1.5L18 22.2l-7.7 6.9A2 2 0 0 1 7 27.6V6.5Z"
              fill="currentColor"
              opacity=".16"
            />
            <path
              d="M9 7.5h13.2A5.8 5.8 0 0 1 28 13.3v11.6l-8.6-7.6a2 2 0 0 0-2.8 0L8 25.2V8.5a1 1 0 0 1 1-1Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M12 12h10M12 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>Bookify</span>
        </a>

        <div className="hidden items-center gap-5 sm:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-700 transition-colors hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex lg:gap-3">
          <a
            href="#categories"
            className="rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Log In
          </a>
          <a
            href="#categories"
            className="rounded-md border border-brand-600 px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            Register
          </a>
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

      {menuOpen && (
        <div className="page-shell rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl sm:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-neutral-800"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 border-t border-neutral-200 pt-4">
              <a href="#categories" className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
                Log In
              </a>
              <a href="#categories" className="rounded-md border border-brand-600 px-4 py-2 text-sm font-semibold text-brand-700">
                Register
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
