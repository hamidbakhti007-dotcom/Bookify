import { useEffect, useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import { fetchMockDb } from '../mockData'
import { FadeText } from './FadeText'
import { Reveal } from './Reveal'

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState(null)
  const [faqs, setFaqs] = useState([])

  const getFaqs = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setFaqs(db.faqs || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/faqs.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setFaqs(data)
      return true
    } catch {
      setFaqs([])
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await getFaqs()
    }

    loadEverything()
  }, [])

  return (
    <section id="faqs" className="page-shell py-12 sm:py-16">
      <Reveal className="mb-10 text-center">
        <h2 className="text-section font-medium tracking-[-0.04em] text-neutral-950">
          <FadeText><span className="brand-gradient-text">FAQs</span></FadeText>
        </h2>
        <p className="mt-2 text-neutral-600"><FadeText>Frequently Asked Questions</FadeText></p>
      </Reveal>

      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openQuestion === index
          const answerId = `faq-answer-${index}`
          return (
            <Reveal key={faq.question} delay={index * 0.04}>
              <article className="overflow-hidden rounded-2xl faq-gradient text-white shadow-md shadow-brand-100">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600"
                    >
                      <FaPlus aria-hidden="true" />
                    </motion.span>
                    <span className="text-base font-medium sm:text-lg">{faq.question}</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      initial={{ height: 0, opacity: 0, y: -4 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -4 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden px-5 pb-6 pl-[4.5rem] text-sm leading-6 text-white/90 sm:px-7 sm:pl-[5.75rem]"
                    >
                      <FadeText>{faq.answer}</FadeText>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
