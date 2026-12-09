import { useEffect, useState, type FormEvent } from 'react'
import { FaXmark } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'motion/react'
import type { DashboardServiceItem } from '../../types/bookify'

interface ServiceDrawerFormProps {
  editingService: DashboardServiceItem | null
  breakMinutes: number
  onClose: () => void
  onSubmitService: (payload: {
    id?: string
    name: string
    description: string
    priceAmount: number
    durationMinutes: number
  }) => void
}

function ServiceDrawerForm({
  editingService,
  breakMinutes,
  onClose,
  onSubmitService,
}: ServiceDrawerFormProps) {
  const [name, setName] = useState(editingService?.name ?? '')
  const [description, setDescription] = useState(editingService?.description ?? '')
  const [price, setPrice] = useState(
    editingService ? String(editingService.priceAmount) : '',
  )
  const [duration, setDuration] = useState(
    editingService ? String(editingService.durationMinutes) : '',
  )
  const [error, setError] = useState('')

  const parsedDuration = Number(duration)
  const totalCalendarMinutes =
    duration.trim() !== '' && Number.isFinite(parsedDuration) && parsedDuration > 0
      ? parsedDuration + breakMinutes
      : null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const parsedPrice = Number(price)

    if (!name.trim() || !description.trim()) {
      setError('Please enter a service name and description.')
      return
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid price.')
      return
    }
    if (!Number.isFinite(parsedDuration) || parsedDuration <= 0) {
      setError('Please enter a valid duration in minutes.')
      return
    }

    onSubmitService({
      id: editingService?.id,
      name: name.trim(),
      description: description.trim(),
      priceAmount: Math.round(parsedPrice),
      durationMinutes: Math.round(parsedDuration),
    })
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400'

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
        <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
          Service Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g., Dental Consultation"
            className={inputClass}
          />
        </label>

        <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
          Description
          <textarea
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Briefly describe the service, what it includes, etc..."
            className={inputClass}
          />
        </label>

        <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
          Price (DZD)
          <input
            type="number"
            min="1"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="e.g., 80"
            className={inputClass}
          />
        </label>

        <div>
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Duration (Minutes)
            <input
              type="number"
              min="5"
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              placeholder="e.g., 30"
              className={inputClass}
            />
          </label>
          <p className="mt-2 text-xs leading-5 text-neutral-500">
            Break time is {breakMinutes} min (set in your profile Onboarding).
            <br />
            {totalCalendarMinutes !== null
              ? `Total calendar time will be ${totalCalendarMinutes} min.`
              : 'Total calendar time will be calculated automatically.'}
          </p>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-error-600">
            {error}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-neutral-100 px-6 py-4">
        <button
          type="submit"
          className="brand-gradient rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
        >
          {editingService ? 'Save Changes' : 'Add Service'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

interface ServiceDrawerProps {
  open: boolean
  editingService: DashboardServiceItem | null
  breakMinutes?: number
  onClose: () => void
  onSubmitService: (payload: {
    id?: string
    name: string
    description: string
    priceAmount: number
    durationMinutes: number
  }) => void
}

export function ServiceDrawer({
  open,
  editingService,
  breakMinutes = 10,
  onClose,
  onSubmitService,
}: ServiceDrawerProps) {
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/35 backdrop-blur-[1px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
              <h2 className="text-lg font-semibold text-neutral-950">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              >
                <span>Close</span>
                <FaXmark aria-hidden="true" className="size-3.5" />
              </button>
            </div>

            <ServiceDrawerForm
              key={editingService?.id ?? 'new-service'}
              editingService={editingService}
              breakMinutes={breakMinutes}
              onClose={onClose}
              onSubmitService={onSubmitService}
            />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
