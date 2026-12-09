import { useEffect, useRef, useState } from 'react'
import { FaStar } from 'react-icons/fa6'
import { motion } from 'motion/react'
import type { CustomerReview } from '../types/bookify'
import { FadeText } from './FadeText'

interface ReviewsSliderProps {
  reviews: readonly CustomerReview[]
  heading?: string
  cardPaddingClass?: string
}

export function ReviewsSlider({
  reviews,
  heading = 'Loved by customers across Algeria',
  cardPaddingClass = 'px-6',
}: ReviewsSliderProps) {
  const [activeReview, setActiveReview] = useState(0)
  const [sliderMetrics, setSliderMetrics] = useState({ cardWidth: 0, visibleCards: 1 })
  const reviewViewportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const viewport = reviewViewportRef.current
    if (!viewport) return

    const updateSliderMetrics = () => {
      const visibleCards = window.matchMedia('(min-width: 1024px)').matches ? 2 : 1
      setSliderMetrics({
        cardWidth: viewport.clientWidth / visibleCards,
        visibleCards,
      })
      setActiveReview((current) => Math.min(current, Math.max(0, reviews.length - visibleCards)))
    }

    updateSliderMetrics()
    window.addEventListener('resize', updateSliderMetrics)
    return () => window.removeEventListener('resize', updateSliderMetrics)
  }, [reviews.length])

  const lastReview = Math.max(0, reviews.length - sliderMetrics.visibleCards)

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        {heading ? (
          <p className="text-sm font-semibold text-neutral-800">
            <FadeText>{heading}</FadeText>
          </p>
        ) : (
          <span />
        )}
        <div className="flex gap-2">
          <motion.button
            type="button"
            aria-label="Previous reviews"
            whileHover={{ borderColor: 'var(--color-brand-500)', color: 'var(--color-brand-700)' }}
            whileTap={{ scale: 0.94 }}
            className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-neutral-700 disabled:opacity-40"
            onClick={() => setActiveReview((index) => Math.max(0, index - 1))}
            disabled={activeReview === 0}
          >
            <span aria-hidden="true">←</span>
          </motion.button>
          <motion.button
            type="button"
            aria-label="Next reviews"
            whileHover={{ borderColor: 'var(--color-brand-500)', color: 'var(--color-brand-700)' }}
            whileTap={{ scale: 0.94 }}
            className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-neutral-700 disabled:opacity-40"
            onClick={() => setActiveReview((index) => Math.min(lastReview, index + 1))}
            disabled={activeReview === lastReview}
          >
            <span aria-hidden="true">→</span>
          </motion.button>
        </div>
      </div>

      <div ref={reviewViewportRef} className="review-viewport pb-12 pt-6">
        <motion.div
          className="review-track flex"
          animate={{ x: -activeReview * sliderMetrics.cardWidth }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              className={`shrink-0 ${cardPaddingClass}`}
              style={{ width: sliderMetrics.cardWidth || '100%' }}
            >
              <div className="review-card flex h-full min-h-56 flex-col rounded-2xl bg-white p-5 sm:p-6">
                <div className="flex gap-1 text-warning-500" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }, (_, index) => (
                    <FaStar key={index} aria-hidden="true" className="text-xs" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-neutral-600">
                  <FadeText>{review.quote}</FadeText>
                </p>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-neutral-900">
                    <FadeText>{review.name}</FadeText>
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    <FadeText>{review.location}, Algeria</FadeText>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
