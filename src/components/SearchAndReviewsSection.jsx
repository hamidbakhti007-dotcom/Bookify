import { useEffect, useState } from 'react'
import { FaCheck, FaChalkboardUser, FaMagnifyingGlass, FaTooth, FaScissors } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import { fetchMockDb } from '../mockData'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'
import { ReviewsSlider } from './ReviewsSlider'
import { usePageTransition } from './layout/pageTransitionContext'

const categoryIcons = {
  barber: FaScissors,
  dentist: FaTooth,
  teacher: FaChalkboardUser,
}

const trustPoints = ['No Waiting', 'Everything Done On Your Phone', 'Trusted Local Professionals']

export function SearchAndReviewsSection() {
  const [search, setSearch] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [reviews, setReviews] = useState([])
  const { navigateTo } = usePageTransition()

  const getCategories = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setCategories(db.categories || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/categories.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setCategories(data)
      return true
    } catch {
      setCategories([])
      return false
    }
  }

  const getReviews = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setReviews(db.reviews || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/reviews.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setReviews(data)
      return true
    } catch {
      setReviews([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await Promise.all([getCategories(), getReviews()])
    }

    loadEverything()
  }, [])

  const searchCategories = ['barber', 'dentist', 'teacher']
    .map((id) => categories.find((category) => category.id === id))
    .filter(Boolean)

  const query = search.trim().toLowerCase()
  const matchingCategories = query
    ? searchCategories.filter(
        (category) =>
          category.name.toLowerCase().includes(query) ||
          category.id.toLowerCase().includes(query) ||
          (category.id === 'teacher' && 'teacher / private tutor'.includes(query)),
      )
    : searchCategories
  const visibleCategories = matchingCategories.length > 0 ? matchingCategories : searchCategories

  function chooseCategory(category) {
    setSearch(category.name)
    setDropdownOpen(false)
    navigateTo(`/discover?category=${encodeURIComponent(category.id)}`)
  }

  function handleSearch(event) {
    event.preventDefault()
    if (query) {
      const matched =
        searchCategories.find(
          (category) =>
            category.id.toLowerCase() === query || category.name.toLowerCase() === query,
        ) ||
        matchingCategories[0]
      if (matched) {
        chooseCategory(matched)
        return
      }
    }
    setDropdownOpen(true)
  }

  return (
    <section className="hero-backdrop pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="page-shell grid items-start gap-12 sm:grid-cols-[1.15fr_0.85fr] sm:gap-6 lg:gap-16">
        <div className="min-w-0 pt-3">
          <Reveal>
            <h2 className="max-w-2xl text-section font-medium leading-[1.12] tracking-[-0.04em] text-neutral-950">
              <FadeText className="block">
                Multiple Categories—With <span className="brand-gradient-text">New Ones Added Every Day</span>
              </FadeText>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              className="relative mt-8 max-w-2xl"
              onSubmit={handleSearch}
              onBlur={(event) => {
                const nextTarget = event.relatedTarget
                if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                  setDropdownOpen(false)
                }
              }}
            >
              <label className="sr-only" htmlFor="service-search">Find a service</label>
              <input
                id="service-search"
                type="search"
                value={search}
                placeholder="Dentist, Teacher, Barber..."
                autoComplete="off"
                aria-expanded={dropdownOpen}
                aria-controls="service-category-options"
                aria-haspopup="listbox"
                className="w-full rounded-xl border border-brand-500 bg-white/70 px-5 py-4 pr-14 text-sm text-neutral-800 shadow-sm placeholder:text-neutral-600"
                onFocus={() => setDropdownOpen(true)}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setDropdownOpen(true)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setDropdownOpen(false)
                }}
              />
              <motion.button
                type="submit"
                aria-label="Show service categories"
                whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
                whileTap={{ scale: 0.96 }}
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-brand-600"
              >
                <FaMagnifyingGlass aria-hidden="true" />
              </motion.button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    id="service-category-options"
                    role="listbox"
                    aria-label="Available service categories"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="search-dropdown absolute left-0 right-0 top-[calc(100%+0.5rem)] z-20 overflow-hidden rounded-xl border border-neutral-200 bg-white p-2"
                  >
                    {visibleCategories.map((category) => {
                      const Icon = categoryIcons[category.id]
                      return (
                        <motion.button
                          key={category.id}
                          type="button"
                          role="option"
                          aria-selected={search === category.name}
                          whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
                          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-neutral-800"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => chooseCategory(category)}
                        >
                          <Icon aria-hidden="true" className="text-brand-600" />
                          {category.name === 'Teacher' ? 'Teacher / Private Tutor' : category.name}
                        </motion.button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal delay={0.14}>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point, index) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.45 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
                  className="flex items-center gap-2 text-xs font-medium text-neutral-700 sm:text-sm"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success-500 text-white">
                    <FaCheck aria-hidden="true" className="text-[0.65rem]" />
                  </span>
                  <FadeText delay={0.04}>{point}</FadeText>
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8">
              <ReviewsSlider reviews={reviews} />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <img
            src="/images/Women_phone.webp"
            alt="A customer using her phone to arrange a local appointment"
            className="h-[30rem] w-full rounded-[2rem] object-cover object-center shadow-xl sm:h-[24rem] lg:h-[39rem]"
          />
        </Reveal>
      </div>
    </section>
  )
}
