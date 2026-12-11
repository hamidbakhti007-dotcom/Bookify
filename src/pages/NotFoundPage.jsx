import { FaArrowLeft } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { usePageTransition } from '../components/layout/pageTransitionContext'

export function NotFoundPage({ homeLink = '/' }) {
  const { handleLinkClick } = usePageTransition()

  return (
    <main className="page-shell pb-16 pt-32 sm:pt-40 lg:pt-44">
      <div className="mx-auto max-w-xl rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-neutral-950">Page not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          The page you are looking for does not exist or has moved.
        </p>
        <motion.a
          href={homeLink}
          onClick={(event) => handleLinkClick(event, homeLink)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="brand-gradient mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
        >
          <FaArrowLeft aria-hidden="true" className="size-3.5" />
          Back to Home
        </motion.a>
      </div>
    </main>
  )
}
