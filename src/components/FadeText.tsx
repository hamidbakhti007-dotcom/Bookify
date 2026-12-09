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
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.span>
  )
}
