import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { motion } from 'motion/react'
import type { ProviderProfileSettings } from '../../types/bookify'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400'

interface DashboardEditProfileProps {
  profile: ProviderProfileSettings
  onSaveProfile: (nextProfile: ProviderProfileSettings) => void
}

export function DashboardEditProfile({
  profile,
  onSaveProfile,
}: DashboardEditProfileProps) {
  const [fullName, setFullName] = useState(profile.fullName)
  const [businessName, setBusinessName] = useState(profile.businessName)
  const [email, setEmail] = useState(profile.email)
  const [phone, setPhone] = useState(profile.phone)
  const [breakMinutes, setBreakMinutes] = useState(String(profile.breakMinutes))
  const [address, setAddress] = useState(profile.address)
  const [mapsUrl, setMapsUrl] = useState(profile.mapsUrl)
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar)
  const [objectUrl, setObjectUrl] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{
    type: 'idle' | 'error' | 'success'
    text: string
  }>({ type: 'idle', text: '' })

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [objectUrl])

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const nextObjectUrl = URL.createObjectURL(file)
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    setObjectUrl(nextObjectUrl)
    setAvatarUrl(nextObjectUrl)
    setFeedback({ type: 'idle', text: '' })
  }

  const handleCancel = () => {
    setFullName(profile.fullName)
    setBusinessName(profile.businessName)
    setEmail(profile.email)
    setPhone(profile.phone)
    setBreakMinutes(String(profile.breakMinutes))
    setAddress(profile.address)
    setMapsUrl(profile.mapsUrl)
    setAvatarUrl(profile.avatar)
    setFeedback({ type: 'idle', text: '' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsedBreak = Number(breakMinutes)
    if (!fullName.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setFeedback({ type: 'error', text: 'Please fill in all required profile fields.' })
      return
    }
    if (!Number.isFinite(parsedBreak) || parsedBreak < 0) {
      setFeedback({ type: 'error', text: 'Break time must be 0 or more minutes.' })
      return
    }

    onSaveProfile({
      ...profile,
      fullName: fullName.trim(),
      businessName: businessName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      breakMinutes: Math.round(parsedBreak),
      address: address.trim(),
      mapsUrl: mapsUrl.trim(),
      avatar: avatarUrl,
    })
    setFeedback({ type: 'success', text: 'Profile changes saved.' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
        Edit Profile
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex items-center gap-4">
          <img
            src={avatarUrl}
            alt={fullName || 'Provider profile'}
            className="size-16 shrink-0 rounded-full border border-neutral-200 object-cover"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            aria-label="Change profile photo"
            onChange={handlePhotoChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-xs hover:bg-neutral-50"
          >
            Change Photo
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Full Name
            <input
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Business Name
            <input
              type="text"
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Email Address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Phone Number
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="mt-4">
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Break Time Between Services (Minutes)
            <input
              type="number"
              min="0"
              value={breakMinutes}
              onChange={(event) => setBreakMinutes(event.target.value)}
              className={inputClass}
            />
          </label>
          <p className="mt-1.5 text-xs text-neutral-500">
            Added automatically to each service duration to calculate total calendar slot time.
          </p>
        </div>

        <div className="mt-4 space-y-4">
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Address
            <input
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
            Google Maps Link
            <input
              type="url"
              value={mapsUrl}
              onChange={(event) => setMapsUrl(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {feedback.text && (
              <p
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`text-xs font-medium ${
                  feedback.type === 'error' ? 'text-error-600' : 'text-success-600'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 sm:text-sm"
            >
              Cancel
            </button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="brand-gradient rounded-lg px-5 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm"
            >
              Save Changes
            </motion.button>
          </div>
        </div>
      </form>
    </div>
  )
}
