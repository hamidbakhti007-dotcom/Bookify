import { useEffect, useState } from 'react'
import { FaArrowRight } from 'react-icons/fa6'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { fetchMockDb } from '../mockData'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'
import { usePageTransition } from './layout/pageTransitionContext'

function MetricCounter({ metric }) {
  const count = useMotionValue(0)
  const display = useTransform(count, (current) => {
    const rounded = Math.round(current)
    const compact = rounded >= 1_000 ? `${Math.round(rounded / 1_000)}k` : rounded.toLocaleString('en-US')
    return `${compact}${metric.suffix}`
  })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      count.set(metric.value)
      return
    }

    const controls = animate(count, metric.value, {
      duration: 2.1,
      ease: [0.16, 1, 0.3, 1],
    })
    return () => controls.stop()
  }, [count, metric.value, reduceMotion])

  const finalValue = metric.value >= 1_000
    ? `${Math.round(metric.value / 1_000)}k${metric.suffix}`
    : `${metric.value.toLocaleString('en-US')}${metric.suffix}`

  return <motion.span aria-label={finalValue}>{display}</motion.span>
}

export function HeroSection() {
  const [metrics, setMetrics] = useState([])
  const reduceMotion = useReducedMotion()
  const { handleLinkClick } = usePageTransition()

  const getMetrics = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setMetrics(db.metrics || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/metrics.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setMetrics(data)
      return true
    } catch {
      setMetrics([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await getMetrics()
    }

    loadEverything()
  }, [])

  return (
    <section id="top" className="hero-backdrop pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div id="about" className="page-shell grid items-center gap-12 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6 lg:gap-10">
        <div className="relative z-10">
          <Reveal className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-sm">
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[0.65rem] font-bold text-white">#1</span>
            <FadeText delay={0.05}>First Time in <span className="brand-gradient-text">Algeria</span></FadeText>
          </Reveal>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.92, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl text-display font-semibold leading-[1.07] tracking-[-0.055em] text-neutral-950"
          >
            Skip The Wait Book Online With <span className="brand-gradient-text">Bookify</span>
          </motion.h1>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl leading-7 text-neutral-600">
              <FadeText className="block">
                Find trusted barbers, dentists, and private tutors near you. Choose a time that suits you and book your next appointment in just a few taps.
              </FadeText>
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <motion.a
              href="/discover"
              onClick={(event) => handleLinkClick(event, '/discover')}
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.98 }}
              className="brand-gradient mt-7 inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-200"
            >
              Book Today
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </motion.a>
          </Reveal>

          <div className="mt-10 grid max-w-lg grid-cols-4">
            {metrics.map((metric, index) => (
              <Reveal
                key={metric.label}
                delay={0.24 + index * 0.06}
                className="stat-divider px-3 first:pl-0 last:border-0"
              >
                <p className="text-xl font-semibold leading-tight text-neutral-950 sm:text-2xl">
                  <MetricCounter metric={metric} />
                </p>
                <p className="mt-1 text-xs text-neutral-700 sm:text-sm">
                  <FadeText delay={0.05}>{metric.label}</FadeText>
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="lg:pl-6">
          <div className="hero-collage" role="group" aria-label="Bookify professionals and customers">
            <div className="hero-photo hero-photo-main">
              <img src="/images/big_barber.webp" loading="eager" fetchPriority="high" alt="A barber welcoming a client for a haircut" />
            </div>
            <motion.div
              className="hero-photo hero-photo-top"
              animate={reduceMotion ? false : { y: [0, -9, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
            >
              <img src="/images/Primary_dentist.webp" loading="eager" fetchPriority="high" alt="A dentist caring for a patient" />
            </motion.div>
            <motion.div
              className="hero-photo hero-photo-bottom"
              animate={reduceMotion ? false : { y: [0, 9, 0] }}
              transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <img src="/images/Teacher.webp" alt="A private tutor helping a student" />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
