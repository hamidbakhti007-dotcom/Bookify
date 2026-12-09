import { FaCalendarDays, FaCircleCheck, FaMagnifyingGlass, FaPhone } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { bookifyService } from '../services/bookifyService'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'

const stepIcons = [FaMagnifyingGlass, FaCalendarDays, FaPhone, FaCircleCheck]

export function HowItWorks() {
  const steps = bookifyService.listBookingSteps()

  return (
    <section id="how-it-works" className="page-shell py-16 sm:py-24">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
          <FadeText>Simple from start to finish</FadeText>
        </p>
        <h2 className="mt-3 text-section font-medium tracking-[-0.04em] text-neutral-950">
          <FadeText>How It <span className="brand-gradient-text">Works</span></FadeText>
        </h2>
      </Reveal>

      <div className="relative mt-12 grid gap-9 sm:mt-16 sm:grid-cols-4 sm:gap-3">
        <div aria-hidden="true" className="step-connector absolute left-[12%] right-[12%] top-8 hidden sm:block" />
        {steps.map((step, index) => {
          const Icon = stepIcons[index]
          return (
            <Reveal key={step.title} delay={index * 0.08} className="relative z-10 text-center">
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full brand-gradient text-2xl text-white shadow-lg shadow-brand-200"
              >
                <Icon aria-hidden="true" />
              </motion.div>
              <h3 className="mt-5 font-semibold text-neutral-900"><FadeText>{step.title}</FadeText></h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-neutral-600">
                <FadeText>{step.description}</FadeText>
              </p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
