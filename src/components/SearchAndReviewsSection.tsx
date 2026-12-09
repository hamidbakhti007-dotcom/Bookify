import { useState, type FormEvent } from 'react'
import { FaCheck, FaChalkboardUser, FaMagnifyingGlass, FaStar, FaTooth, FaScissors } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { AnimatePresence, motion } from 'motion/react'
import { bookifyService } from '../services/bookifyService'
import type { CategoryId, ServiceCategory } from '../types/bookify'
import { Reveal } from './Reveal'

const categoryIcons: Record<CategoryId, IconType> = {
  barber: FaScissors,
  dentist: FaTooth,
  teacher: FaChalkboardUser,
}

const trustPoints = ['No Waiting', 'Everything Done On Your Phone', 'Trusted Local Professionals']

export function SearchAndReviewsSection() {
  const [search, setSearch] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [activeReview, setActiveReview] = useState(0)
  const categories = bookifyService.listCategories()
  const searchCategories = (['barber', 'dentist', 'teacher'] as const)
    .map((id) => categories.find((category) => category.id === id))
    .filter((category): category is ServiceCategory => category !== undefined)
  const reviews = bookifyService.listReviews()
  const lastReview = Math.max(0, reviews.length - 2)

  function chooseCategory(name: string) {
    setSearch(name)
    setDropdownOpen(false)
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDropdownOpen(true)
  }

  return (
    <section className="hero-backdrop pb-24 pt-8 sm:pb-32 sm:pt-12">
      <div className="page-shell grid items-start gap-12 sm:grid-cols-[1.15fr_0.85fr] sm:gap-6 lg:gap-16">
        <div className="min-w-0 pt-3">
          <Reveal>
            <h2 className="max-w-2xl text-section font-medium leading-[1.12] tracking-[-0.04em] text-neutral-950">
              Multiple Categories—With New Ones Added Every Day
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
              <button
                type="submit"
                aria-label="Show service categories"
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-brand-600 transition-colors hover:bg-brand-50"
              >
                <FaMagnifyingGlass aria-hidden="true" />
              </button>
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
                    {searchCategories.map((category) => {
                      const Icon = categoryIcons[category.id]
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="option"
                          aria-selected={search === category.name}
                          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-neutral-800 transition-colors hover:bg-brand-50"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => chooseCategory(category.name)}
                        >
                          <Icon aria-hidden="true" className="text-brand-600" />
                          {category.name === 'Teacher' ? 'Teacher / Private Tutor' : category.name}
                        </button>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal delay={0.14}>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-xs font-medium text-neutral-700 sm:text-sm">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success-500 text-white">
                    <FaCheck aria-hidden="true" className="text-[0.65rem]" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-neutral-800">Loved by customers across Algeria</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous reviews"
                    className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:border-brand-500 hover:text-brand-700 disabled:opacity-40"
                    onClick={() => setActiveReview((index) => Math.max(0, index - 1))}
                    disabled={activeReview === 0}
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next reviews"
                    className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:border-brand-500 hover:text-brand-700 disabled:opacity-40"
                    onClick={() => setActiveReview((index) => Math.min(lastReview, index + 1))}
                    disabled={activeReview === lastReview}
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
              <div className="overflow-hidden pb-5">
                <div
                  className="review-track -mx-2 flex"
                  style={{ transform: `translateX(-${activeReview * 50}%)` }}
                  aria-live="polite"
                >
                  {reviews.map((review) => (
                    <article key={review.name} className="w-1/2 shrink-0 px-2">
                      <div className="review-card flex h-full min-h-56 flex-col rounded-2xl bg-white p-5 sm:p-6">
                        <div className="flex gap-1 text-warning-500" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }, (_, index) => (
                            <FaStar key={index} aria-hidden="true" className="text-xs" />
                          ))}
                        </div>
                        <p className="mt-4 flex-1 text-sm leading-6 text-neutral-600">{review.quote}</p>
                        <div className="mt-5">
                          <p className="text-sm font-semibold text-neutral-900">{review.name}</p>
                          <p className="mt-0.5 text-xs text-neutral-500">{review.location}, Algeria</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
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
