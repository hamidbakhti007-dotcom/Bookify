import { useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { bookifyService } from '../services/bookifyService'
import { Reveal } from './Reveal'

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const faqs = bookifyService.listFaqs()

  return (
    <section id="faqs" className="page-shell py-20 sm:py-28">
      <Reveal className="mb-10 text-center">
        <h2 className="text-section font-medium tracking-[-0.04em] text-neutral-950">FAQs</h2>
        <p className="mt-2 text-neutral-600">Frequently Asked Questions</p>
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
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600">
                      <FaPlus aria-hidden="true" className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                    </span>
                    <span className="text-base font-medium sm:text-lg">{faq.question}</span>
                  </button>
                </h3>
                <div id={answerId} hidden={!isOpen} className="px-5 pb-6 pl-[4.5rem] text-sm leading-6 text-white/90 sm:px-7 sm:pl-[5.75rem]">
                  {faq.answer}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
