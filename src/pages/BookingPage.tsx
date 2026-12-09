import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { FaArrowLeft, FaCheck, FaCircleCheck, FaRegClock } from 'react-icons/fa6'
import { useParams } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { usePageTransition } from '../components/layout/pageTransitionContext'
import { BookingCalendar } from '../components/booking/BookingCalendar'
import { bookifyService } from '../services/bookifyService'
import type { ProfessionalListing, ProviderServiceItem } from '../types/bookify'

type BookingStepNumber = 1 | 2 | 3

const DEFAULT_YEAR = 2026
const DEFAULT_MONTH = 11 // December (0-indexed)
const DEFAULT_DATE_ISO = '2026-12-09'

function formatReadableDate(dateIso: string) {
  const [year, month, day] = dateIso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function buildBookingReference(providerId: string, serviceId: string, dateIso: string) {
  const seed = [...`${providerId}-${serviceId}-${dateIso}`].reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0,
  )
  return `BK-${dateIso.replace(/-/g, '').slice(2)}-${String(1000 + (seed % 9000))}`
}

interface BookingCardFlowProps {
  provider: ProfessionalListing
  initialService: ProviderServiceItem
}

function BookingCardFlow({ provider, initialService }: BookingCardFlowProps) {
  const { handleLinkClick } = usePageTransition()
  const [step, setStep] = useState<BookingStepNumber>(2)
  const [selectedServiceId, setSelectedServiceId] = useState(initialService.id)
  const [viewYear, setViewYear] = useState(DEFAULT_YEAR)
  const [viewMonth, setViewMonth] = useState(DEFAULT_MONTH)
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE_ISO)

  const slots = bookifyService.listTimeSlots(provider.id, selectedDate)
  const firstAvailableSlot = slots.find((slot) => slot.available)?.time ?? slots[0]?.time ?? ''
  const [selectedTime, setSelectedTime] = useState(firstAvailableSlot)

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [formError, setFormError] = useState('')
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null)

  const selectedService =
    provider.services.find((item) => item.id === selectedServiceId) ?? initialService
  const activeTime =
    slots.some((slot) => slot.time === selectedTime && slot.available)
      ? selectedTime
      : firstAvailableSlot

  const handleSelectDate = (dateIso: string, year: number, month: number) => {
    setSelectedDate(dateIso)
    setViewYear(year)
    setViewMonth(month)
    const nextSlots = bookifyService.listTimeSlots(provider.id, dateIso)
    if (!nextSlots.some((slot) => slot.time === selectedTime && slot.available)) {
      setSelectedTime(nextSlots.find((slot) => slot.available)?.time ?? '')
    }
  }

  const handleConfirmSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and phone number to confirm your appointment.')
      return
    }
    setFormError('')
    setConfirmedRef(buildBookingReference(provider.id, selectedService.id, selectedDate))
  }

  const steps: { number: BookingStepNumber; label: string }[] = [
    { number: 1, label: '1. Select Service' },
    { number: 2, label: '2. Date & Time' },
    { number: 3, label: '3. Confirm' },
  ]

  if (confirmedRef) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-xl shadow-brand-100/60 sm:p-10"
      >
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-success-100 text-success-600">
          <FaCircleCheck aria-hidden="true" className="size-7" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-neutral-950">
          Appointment Confirmed
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Reference <span className="font-semibold text-neutral-900">{confirmedRef}</span> with{' '}
          {provider.name} ({provider.businessName})
        </p>

        <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50 p-5 text-left text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-neutral-900">{selectedService.name}</span>
            <span className="font-semibold text-brand-700">{selectedService.price}</span>
          </div>
          <p className="mt-2 text-neutral-700">
            {formatReadableDate(selectedDate)} at{' '}
            <span className="font-medium text-neutral-900">{activeTime}</span>
          </p>
          <p className="mt-1 text-neutral-600">{provider.address}</p>
          <p className="mt-2 text-xs text-neutral-500">
            Booked for {customerName} ({customerPhone})
          </p>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <motion.a
            href="/discover"
            onClick={(event) => handleLinkClick(event, '/discover')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="brand-gradient rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            Browse More Professionals
          </motion.a>
          <motion.a
            href="/"
            onClick={(event) => handleLinkClick(event, '/')}
            whileHover={{ backgroundColor: 'var(--color-brand-50)' }}
            className="rounded-lg border border-brand-200 px-5 py-2.5 text-sm font-semibold text-brand-700"
          >
            Back to Home
          </motion.a>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl shadow-brand-100/60 sm:p-8">
      <div className="grid grid-cols-3 gap-2 sm:gap-3" role="tablist" aria-label="Booking steps">
        {steps.map((item) => {
          const isActive = step === item.number
          const isCompleted = step > item.number

          return (
            <button
              key={item.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setStep(item.number)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                isActive
                  ? 'brand-gradient text-white shadow-sm'
                  : isCompleted
                    ? 'border border-brand-100 bg-brand-50 text-brand-700 hover:bg-brand-100'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70'
              }`}
            >
              <span>{item.label}</span>
              {isCompleted && <FaCheck aria-hidden="true" className="size-3" />}
            </button>
          )
        })}
      </div>

      <div className="mt-6 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
          Book Appointment with {provider.name}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">{provider.businessName}</p>
      </div>

      {step === 1 && (
        <motion.div
          key="step-1"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mt-6 space-y-3"
        >
          <p className="text-sm font-medium text-neutral-900">Choose a Service</p>
          <div className="grid gap-3">
            {provider.services.map((service) => {
              const selected = service.id === selectedService.id
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-neutral-200 bg-white hover:border-brand-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-neutral-900">{service.name}</p>
                      <p className="mt-1 text-xs leading-5 text-neutral-600">{service.description}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-700">
                        <FaRegClock aria-hidden="true" className="size-3.5" />
                        <span>{service.durationMinutes} min</span>
                      </p>
                    </div>
                    <span className="shrink-0 font-semibold text-brand-700">{service.price}</span>
                  </div>
                </button>
              )
            })}
          </div>
          <motion.button
            type="button"
            onClick={() => setStep(2)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="brand-gradient mt-4 w-full rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm"
          >
            Next: Choose Date & Time
          </motion.button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          key="step-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mt-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <BookingCalendar
              viewYear={viewYear}
              viewMonth={viewMonth}
              selectedDate={selectedDate}
              onMonthChange={(year, month) => {
                setViewYear(year)
                setViewMonth(month)
              }}
              onSelectDate={handleSelectDate}
            />

            <div>
              <h2 className="text-sm font-medium text-neutral-900">Available Time Slots</h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {slots.map((slot) => {
                  const isSelected = slot.time === activeTime && slot.available

                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      aria-pressed={isSelected}
                      className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                        isSelected
                          ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                          : slot.available
                            ? 'border-neutral-200 bg-white text-neutral-700 hover:border-brand-300 hover:bg-brand-50/40'
                            : 'cursor-not-allowed border-neutral-100 bg-neutral-100 text-neutral-400 line-through'
                      }`}
                    >
                      {slot.time}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3.5 sm:px-5">
            <div>
              <p className="text-sm font-medium text-neutral-900 sm:text-base">
                {selectedService.name}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-neutral-600">
                <FaRegClock aria-hidden="true" className="size-3.5" />
                <span>{selectedService.durationMinutes} min</span>
              </p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-brand-700 sm:text-base">
              {selectedService.price}
            </span>
          </div>

          <motion.button
            type="button"
            disabled={!activeTime}
            onClick={() => setStep(3)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="brand-gradient mt-4 w-full rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next: Confirm Appointment
          </motion.button>
        </motion.div>
      )}

      {step === 3 && (
        <motion.form
          key="step-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onSubmit={handleConfirmSubmit}
          className="mt-6 space-y-5"
        >
          <div className="rounded-xl border border-brand-100 bg-brand-50 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium text-neutral-900">{selectedService.name}</p>
              <span className="font-semibold text-brand-700">{selectedService.price}</span>
            </div>
            <p className="mt-1.5 text-sm text-neutral-700">
              {formatReadableDate(selectedDate)} at{' '}
              <span className="font-medium text-neutral-900">{activeTime}</span>
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-neutral-600">
              <FaRegClock aria-hidden="true" className="size-3.5" />
              <span>{selectedService.durationMinutes} min</span>
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-neutral-800">Full Name</span>
              <input
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Enter your full name"
                className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-neutral-800">Phone Number</span>
              <input
                type="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="0550 00 00 00"
                className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="font-medium text-neutral-800">Notes (Optional)</span>
            <input
              type="text"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Any preference or details for the professional"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400"
            />
          </label>

          {formError && (
            <p role="alert" className="text-sm font-medium text-error-600">
              {formError}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-lg border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
            >
              Back
            </button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="brand-gradient flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              Confirm Appointment
            </motion.button>
          </div>
        </motion.form>
      )}
    </div>
  )
}

export function BookingPage() {
  const { providerId, serviceId } = useParams<{ providerId: string; serviceId?: string }>()
  const { handleLinkClick } = usePageTransition()
  const provider = providerId ? bookifyService.getProfessionalById(providerId) : undefined
  const initialService =
    provider?.services.find((service) => service.id === serviceId) ?? provider?.services[0]

  return (
    <>
      <Header />
      <main id="top" className="booking-backdrop pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="page-shell">
          {provider && initialService ? (
            <BookingCardFlow
              key={`${provider.id}-${initialService.id}`}
              provider={provider}
              initialService={initialService}
            />
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
              <h1 className="text-xl font-semibold text-neutral-900">Service not found</h1>
              <p className="mt-2 text-sm text-neutral-600">
                Choose a professional and service to start your appointment booking.
              </p>
              <motion.a
                href="/discover"
                onClick={(event) => handleLinkClick(event, '/discover')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="brand-gradient mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                <FaArrowLeft aria-hidden="true" className="size-3.5" />
                Back to Discover
              </motion.a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
