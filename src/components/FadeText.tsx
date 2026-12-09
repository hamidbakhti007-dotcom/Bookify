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
      initial={reduceMotion ? false : { opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  )
}
