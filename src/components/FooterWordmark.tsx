import { FaArrowUp } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { FadeText } from './FadeText'

export function FooterWordmark() {
  return (
    <footer className="overflow-hidden pt-12 sm:pt-20">
      <div className="page-shell flex items-center justify-between border-t border-neutral-200 py-6 text-sm text-neutral-600">
        <p><FadeText>© {new Date().getFullYear()} Bookify. Find your time.</FadeText></p>
        <motion.a
          href="#top"
          whileHover={{ x: 4, color: 'var(--color-brand-800)' }}
          className="inline-flex items-center gap-2 font-semibold text-brand-700"
        >
          <FadeText>Back to top</FadeText> <FaArrowUp aria-hidden="true" />
        </motion.a>
      </div>
      <div aria-label="Bookify" className="footer-wordmark -mb-[0.15em] select-none text-center text-[clamp(6rem,24vw,22rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
        <FadeText className="block">Bookify</FadeText>
      </div>
    </footer>
  )
}
