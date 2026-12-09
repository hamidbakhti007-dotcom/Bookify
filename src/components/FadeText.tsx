import { motion, useReducedMotion } from 'motion/react'
import type { PropsWithChildren } from 'react'

interface FadeTextProps extends PropsWithChildren {
  className?: string
  delay?: number
}

export function FadeText({ children, className, delay = 0 }: FadeTextProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.45 }}
    >
      {children}
    </motion.span>
  )
}
