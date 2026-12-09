import { FaArrowRight } from 'react-icons/fa6'
import { bookifyService } from '../services/bookifyService'
import { Reveal } from './Reveal'

export function HeroSection() {
  const metrics = bookifyService.listMetrics()

  return (
    <section id="top" className="hero-backdrop overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div id="about" className="page-shell grid items-center gap-12 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6 lg:gap-10">
        <Reveal className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-sm">
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[0.65rem] font-bold text-white">#1</span>
            First Time in <span className="-ml-1 text-brand-700">Algeria</span>
          </div>
          <h1 className="max-w-2xl text-display font-semibold leading-[1.07] tracking-[-0.055em] text-neutral-950">
            Skip The Wait Book Online With{' '}
            <span className="relative whitespace-nowrap text-brand-600">
              Bookify
              <svg
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 170 12"
                fill="none"
              >
                <path d="M2 9C45 1 112 1 168 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl leading-7 text-neutral-600">
            Find trusted barbers, dentists, and private tutors near you. Choose a time that suits you and book your next appointment in just a few taps.
          </p>
          <a
            href="#categories"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-700"
          >
            Book Today <FaArrowRight aria-hidden="true" className="text-xs" />
          </a>

          <div className="mt-10 grid max-w-lg grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="stat-divider px-3 first:pl-0 last:border-0">
                <p className="text-xl font-semibold leading-tight text-neutral-950 sm:text-2xl">{metric.value}</p>
                <p className="mt-1 text-xs text-neutral-700 sm:text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="hero-collage" aria-label="Bookify professionals and customers">
            <div className="hero-photo hero-photo-main">
              <img src="/images/big_barber.webp" alt="A barber welcoming a client for a haircut" />
            </div>
            <div className="hero-photo hero-photo-top">
              <img src="/images/Primary_dentist.webp" alt="A dentist caring for a patient" />
            </div>
            <div className="hero-photo hero-photo-bottom">
              <img src="/images/Teacher.webp" alt="A private tutor helping a student" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
