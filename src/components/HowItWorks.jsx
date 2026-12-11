import { useEffect, useRef, useState } from 'react'
import { FaCalendarDays, FaCircleCheck, FaMagnifyingGlass, FaPhone } from 'react-icons/fa6'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { fetchMockDb } from '../mockData'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'

const stepIcons = [FaMagnifyingGlass, FaCalendarDays, FaPhone, FaCircleCheck]
const connectorDotCount = 28

function FlowDot({ progress, index, reducedMotion }) {
  const pulse = useTransform(progress, (value) => {
    const activeDot = value * (connectorDotCount - 1)
    return Math.max(0, 1 - Math.abs(activeDot - index) / 2.5)
  })
  const scale = useTransform(pulse, (value) => (reducedMotion ? 1 : 0.72 + value * 0.85))
  const opacity = useTransform(pulse, (value) => (reducedMotion ? 0.8 : 0.35 + value * 0.65))
  const backgroundColor = useTransform(pulse, (value) => (
    value > 0.12 ? 'var(--color-brand-700)' : 'var(--color-brand-300)'
  ))

  return (
    <motion.span
      aria-hidden="true"
      className="flow-dot"
      style={{ scale, opacity, backgroundColor }}
    />
  )
}

function FlowStep({ step, index, total, progress, reducedMotion }) {
  const Icon = stepIcons[index] || FaCircleCheck
  const denominator = Math.max(1, total - 1)
  const position = index / denominator
  const scale = useTransform(progress, (value) => {
    if (reducedMotion) return 1
    const distance = Math.abs(value - position)
    return 1 + Math.max(0, 0.16 - distance * 0.48)
  })
  const backgroundColor = useTransform(progress, (value) => (
    Math.abs(value - position) < 0.18
      ? 'var(--color-brand-700)'
      : 'var(--color-brand-500)'
  ))

  return (
    <Reveal className="process-step">
      <motion.div
        className="process-icon text-2xl text-white"
        style={{ scale, backgroundColor }}
      >
        <Icon aria-hidden="true" />
      </motion.div>
      <div className="process-copy">
        <h3 className="font-semibold text-neutral-900">
          <FadeText>{step.title}</FadeText>
        </h3>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-neutral-600">
          <FadeText>{step.description}</FadeText>
        </p>
      </div>
    </Reveal>
  )
}

export function HowItWorks() {
  const sectionRef = useRef(null)
  const [steps, setSteps] = useState([])
  const reducedMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.82', 'end 0.22'],
  })

  const getBookingSteps = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setSteps(db.bookingSteps || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/booking_steps.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setSteps(data)
      return true
    } catch {
      setSteps([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await getBookingSteps()
    }

    loadEverything()
  }, [])

  return (
    <section ref={sectionRef} id="how-it-works" className="page-shell py-12 sm:py-16">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
          <FadeText>Simple from start to finish</FadeText>
        </p>
        <h2 className="mt-3 text-section font-medium tracking-[-0.04em] text-neutral-950">
          <FadeText>How It <span className="brand-gradient-text">Works</span></FadeText>
        </h2>
      </Reveal>

      <div className="how-flow mt-12 sm:mt-16">
        <div aria-hidden="true" className="flow-connectors">
          {Array.from({ length: connectorDotCount }, (_, index) => (
            <FlowDot
              key={index}
              index={index}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
        {steps.map((step, index) => (
          <FlowStep
            key={step.title}
            step={step}
            index={index}
            total={steps.length}
            progress={scrollYProgress}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  )
}
