import { motion, useReducedMotion } from 'motion/react'

export function Reveal({ children, className, delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 9 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.58, delay: Math.min(delay, 0.03), ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.15 }}
    >
      {children}
    </motion.div>
  )
}
