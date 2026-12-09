import { useRef } from 'react'
import { FaArrowUp } from 'react-icons/fa6'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '../Reveal'
import { usePageTransition } from './pageTransitionContext'

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion() ?? false
  const { handleLinkClick } = usePageTransition()
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -12])

  return (
    <motion.footer ref={footerRef} className="overflow-hidden pt-8 sm:pt-12">
      <Reveal className="page-shell flex flex-col items-start gap-3 border-t border-neutral-200 py-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Bookify. Find your time.</p>
        <motion.a
          href="#top"
          onClick={(event) => handleLinkClick(event, '#top')}
          whileHover={{ x: 4, color: 'var(--color-brand-800)' }}
          className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-brand-700"
        >
          Back to top <FaArrowUp aria-hidden="true" />
        </motion.a>
      </Reveal>
      <div className="mt-6 select-none pt-[0.04em] pb-[0.08em] text-center text-[clamp(4.5rem,21vw,20rem)] font-semibold leading-none tracking-[-0.075em] sm:mt-8">
        <motion.span
          role="img"
          aria-label="Bookify"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: wordmarkY }}
          className="footer-wordmark block"
        >
          Bookify
        </motion.span>
      </div>
    </motion.footer>
  )
}
