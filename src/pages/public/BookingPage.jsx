import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { FaArrowLeft, FaCalendarDays, FaCheck, FaLocationDot, FaRegClock } from 'react-icons/fa6'
import { useParams } from 'react-router-dom'
import { usePageTransition } from '../../components/layout/pageTransitionContext'
import { BookingCalendar } from '../../components/booking/BookingCalendar'
import { buildMockTimeSlots, fetchMockDb } from '../../mockData'

const DEFAULT_YEAR = 2026
const DEFAULT_MONTH = 11
const DEFAULT_DATE_ISO = '2026-12-09'

function formatReadableDate(dateIso) {
  const [year, month, day] = dateIso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function BookingCardFlow({ provider, initialService }) {
  const { navigateTo } = usePageTransition()
  const [step, setStep] = useState(2)
  const [selectedServiceId, setSelectedServiceId] = useState(initialService.id)
  const [viewYear, setViewYear] = useState(DEFAULT_YEAR)
  const [viewMonth, setViewMonth] = useState(DEFAULT_MONTH)
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE_ISO)
  const [slots, setSlots] = useState([])
  const [selectedTime, setSelectedTime] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const getTimeSlots = async (id, dateIso) => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setSlots(buildMockTimeSlots(db, id, dateIso))
        return true
      }

      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/time_slots.php?provider_id=${encodeURIComponent(id)}&date=${encodeURIComponent(dateIso)}`,
        {
          credentials: 'include',
        },
      )
      const data = await response.json()
      if (!response.ok) return false

      setSlots(data)
      return true
    } catch {
      setSlots([])
      return false
    }
  }

  useEffect(() => {
    const loadSlots = async () => {
      await getTimeSlots(provider.id, selectedDate)
    }

    loadSlots()
  }, [provider.id, selectedDate])

  const firstAvailableSlot = slots.find((slot) => slot.available)?.time ?? slots[0]?.time ?? ''
  const selectedService =
    provider.services.find((item) => item.id === selectedServiceId) ?? initialService
  const activeTime =
    slots.some((slot) => slot.time === selectedTime && slot.available)
      ? selectedTime
      : firstAvailableSlot

  const handleSelectDate = (dateIso, year, month) => {
    setSelectedDate(dateIso)
    setViewYear(year)
    setViewMonth(month)
  }

  const createBooking = async () => {
    setSubmitting(true)
    try {
      const payload = {
        provider_id: provider.id,
        service_id: selectedService.id,
        date: selectedDate,
        time: activeTime,
      }

      if (import.meta.env.VITE_SERVER_URL) {
        const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/bookings.php`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })
        if (!response.ok) {
          return false
        }
      }

      navigateTo(`/thank-you/${provider.id}`)
      return true
    } finally {
      setSubmitting(false)
    }
  }

  const steps = [
    { number: 1, label: '1. Select Service' },
    { number: 2, label: '2. Date & Time' },
    { number: 3, label: '3. Confirm' },
  ]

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
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {slots.map((slot) => {
                  const isSelected = slot.time === activeTime && slot.available

                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      aria-pressed={isSelected}
                      className={`rounded-lg border px-2.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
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
        <motion.div
          key="step-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mt-6 space-y-5"
        >
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  Appointment Summary
                </p>
                <p className="mt-1 text-base font-semibold text-neutral-950 sm:text-lg">
                  {selectedService.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-neutral-600">
                  <FaRegClock aria-hidden="true" className="size-3.5" />
                  <span>{selectedService.durationMinutes} min</span>
                </p>
              </div>
              <span className="text-lg font-semibold text-brand-700">
                {selectedService.price}
              </span>
            </div>

            <div className="mt-4 space-y-2.5 text-sm text-neutral-700">
              <p className="flex items-center gap-2.5">
                <FaCalendarDays aria-hidden="true" className="size-4 shrink-0 text-brand-600" />
                <span>
                  {formatReadableDate(selectedDate)} at{' '}
                  <span className="font-semibold text-neutral-900">{activeTime}</span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <FaLocationDot aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <span>
                  <span className="font-medium text-neutral-900">{provider.businessName}</span>
                  {' — '}
                  {provider.address}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-lg border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
            >
              Back
            </button>
            <motion.button
              type="button"
              disabled={submitting}
              onClick={createBooking}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="brand-gradient flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
            >
              Confirm Appointment
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export function BookingPage() {
  const { providerId, serviceId } = useParams()
  const { handleLinkClick } = usePageTransition()
  const [loading, setLoading] = useState(true)
  const [provider, setProvider] = useState(null)

  const getProfessionalDetails = async (id) => {
    try {
      if (!id) {
        setProvider(null)
        return false
      }

      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        const match = db.professionals.find((item) => item.id === id) || null
        setProvider(match)
        return true
      }

      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/professionals.php?id=${encodeURIComponent(id)}`,
        {
          credentials: 'include',
        },
      )
      const data = await response.json()
      if (!response.ok) {
        setProvider(null)
        return false
      }

      setProvider(data)
      return true
    } catch {
      setProvider(null)
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await getProfessionalDetails(providerId)
      setLoading(false)
    }

    loadEverything()
  }, [providerId])

  const initialService =
    provider?.services.find((service) => service.id === serviceId) ?? provider?.services[0]

  return (
    <main id="top" className="booking-backdrop pb-12 pt-28 sm:pb-16 sm:pt-36">
      <div className="page-shell">
        {loading ? (
          <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-2xl bg-white/80" />
        ) : provider && initialService ? (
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
  )
}
