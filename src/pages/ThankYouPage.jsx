import { useCallback } from 'react'
import { motion } from 'motion/react'
import { FaCheck } from 'react-icons/fa6'
import { useParams } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { usePageTransition } from '../components/layout/pageTransitionContext'
import { Reveal } from '../components/Reveal'
import { ReviewsSlider } from '../components/ReviewsSlider'
import { useAsyncData } from '../hooks/useAsyncData'
import { bookifyService } from '../services/bookifyService'

export function ThankYouPage() {
  const { providerId } = useParams()
  const { handleLinkClick } = usePageTransition()

  const fetchProvider = useCallback(
    () => (providerId ? bookifyService.getProfessionalById(providerId) : Promise.resolve(null)),
    [providerId],
  )
  const [provider] = useAsyncData(fetchProvider, null)
  const [reviews] = useAsyncData(bookifyService.listReviews, [])

  const contactName = provider ? provider.name.split(' ')[0] : 'Omar'

  return (
    <>
      <Header />
      <main id="top" className="hero-backdrop pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="page-shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <h1 className="text-section font-medium leading-[1.08] tracking-[-0.04em] text-success-600 sm:text-display">
                Thank You For Your
                <br />
                <span className="inline-flex items-center gap-3">
                  <span>Booking</span>
                  <span className="inline-grid size-9 shrink-0 place-items-center rounded-full bg-success-600 text-white sm:size-11">
                    <FaCheck aria-hidden="true" className="size-4 sm:size-5" />
                  </span>
                </span>
              </h1>
              <p className="mt-4 text-base text-neutral-700 sm:text-lg">
                {contactName} Will Contact You Soon
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 flex flex-wrap items-start gap-4">
                <motion.a
                  href="/discover"
                  onClick={(event) => handleLinkClick(event, '/discover')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="brand-gradient rounded-md px-6 py-3 text-sm font-semibold text-white shadow-sm"
                >
                  Browse More
                </motion.a>
                <div className="flex items-start gap-2 pt-2">
                  <span className="text-sm font-medium text-neutral-800">
                    Our Happy Customers
                  </span>
                  <svg
                    width="52"
                    height="52"
                    viewBox="0 0 52 52"
                    fill="none"
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-brand-500"
                  >
                    <path
                      d="M4 6C24 8 37 22 40 44"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 38L40 45L47 36"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-2 min-w-0">
              <ReviewsSlider
                reviews={reviews}
                heading=""
                cardPaddingClass="px-3 sm:px-4"
              />
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <img
              src="/images/Support_agent.webp"
              alt={`${contactName} ready to confirm your booking`}
              className="h-[26rem] w-full rounded-[2rem] object-cover object-center shadow-xl sm:h-[30rem] lg:h-[36rem]"
            />
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  )
}
