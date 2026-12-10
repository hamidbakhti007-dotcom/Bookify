import { FaArrowRight } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { useAsyncData } from '../hooks/useAsyncData'
import { bookifyService } from '../services/bookifyService'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'
import { usePageTransition } from './layout/pageTransitionContext'

export function CategoriesGrid() {
  const [categories] = useAsyncData(bookifyService.listCategories, [])
  const { handleLinkClick } = usePageTransition()

  return (
    <section id="categories" className="page-shell py-12 sm:py-16">
      <Reveal className="mb-8 flex items-end justify-between gap-4">
        <div className="min-w-0 max-w-3xl flex-1">
          <h2 className="text-section font-medium leading-tight tracking-[-0.04em] text-neutral-950">
            <FadeText>Discover Our <span className="brand-gradient-text">Categories</span></FadeText>
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            <FadeText>Find the Right Local Professional for your day.</FadeText>
          </p>
        </div>
        <motion.a
          href="/discover"
          onClick={(event) => handleLinkClick(event, '/discover')}
          whileHover={{ x: 4, color: 'var(--color-brand-800)' }}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand-700"
        >
          <FadeText>Explore More</FadeText>
          <FaArrowRight aria-hidden="true" />
        </motion.a>
      </Reveal>

      <div id="categories-grid" className="grid gap-4 sm:grid-cols-3 lg:gap-5">
        {categories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.08}>
            <motion.a
              href="/discover"
              onClick={(event) => handleLinkClick(event, '/discover')}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="group block"
            >
              <div className="category-photo aspect-[1.4/1] rounded-2xl bg-neutral-200">
                <motion.img
                  src={category.image}
                  alt=""
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0"
                />
                <div className="relative z-10 flex h-full items-end justify-between p-5 text-white">
                  <div>
                    <h3 className="text-card-title font-semibold"><FadeText>{category.name}</FadeText></h3>
                    <p className="mt-1 max-w-[18rem] text-xs leading-5 text-white/85">
                      <FadeText>{category.description}</FadeText>
                    </p>
                  </div>
                  <motion.span
                    whileHover={{
                      x: 4,
                      backgroundColor: 'var(--color-neutral-50)',
                      color: 'var(--color-brand-700)',
                    }}
                    className="mb-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/60"
                  >
                    <FaArrowRight aria-hidden="true" />
                  </motion.span>
                </div>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
