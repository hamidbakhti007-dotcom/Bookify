import { useRef } from 'react'
import { FaArrowUp } from 'react-icons/fa6'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '../Reveal'

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -36])

  return (
    <motion.footer ref={footerRef} className="overflow-hidden pt-8 sm:pt-12">
      <Reveal className="page-shell flex items-center justify-between border-t border-neutral-200 py-6 text-sm text-neutral-600">
        <p>© {new Date().getFullYear()} Bookify. Find your time.</p>
        <motion.a
          href="#top"
          whileHover={{ x: 4, color: 'var(--color-brand-800)' }}
          className="inline-flex items-center gap-2 font-semibold text-brand-700"
        >
          Back to top <FaArrowUp aria-hidden="true" />
        </motion.a>
      </Reveal>
      <div className="-mb-[0.15em] select-none text-center text-[clamp(6rem,24vw,22rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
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
