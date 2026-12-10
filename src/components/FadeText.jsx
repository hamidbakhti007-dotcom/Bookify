import { motion, useReducedMotion } from 'motion/react'

export function FadeText({ children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  )
}
