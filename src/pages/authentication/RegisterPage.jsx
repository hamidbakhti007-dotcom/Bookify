import { useEffect, useRef, useState } from 'react'
import { FaRegUser } from 'react-icons/fa6'
import { motion } from 'motion/react'
import {
  AuthSplitLayout,
  authInputClass,
  PasswordInput,
} from '../../components/auth/AuthSplitLayout'
import { useAuth } from '../../components/layout/authContext'
import { usePageTransition } from '../../components/layout/pageTransitionContext'
import { fetchMockDb } from '../../mockData'

function normalizeStates(items) {
  return (items || []).map((item) => {
    const name = typeof item === 'string' ? item : item.name
    const available =
      typeof item === 'string'
        ? name.toLowerCase() === 'algiers'
        : (item.available ?? name.toLowerCase() === 'algiers')
    return { name, available }
  })
}

export function RegisterPage() {
  const { login } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()
  const [states, setStates] = useState([])
  const [categories, setCategories] = useState([])

  const [step, setStep] = useState(1)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('user')
  const [stateName, setStateName] = useState('')

  const [fullName, setFullName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [address, setAddress] = useState('')
  const [mapsUrl, setMapsUrl] = useState('')
  const [breakMinutes, setBreakMinutes] = useState('')
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fileInputRef = useRef(null)
  const firstAvailableState = states.find((item) => item.available)?.name
  const resolvedState = stateName || firstAvailableState || 'Algiers'

  const getStates = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setStates(normalizeStates(db.states))
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/states.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setStates(normalizeStates(data))
      return true
    } catch {
      return false
    }
  }

  const getCategories = async () => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        setCategories(db.categories || [])
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/categories.php`, {
        credentials: 'include',
      })
      const data = await response.json()
      if (!response.ok) return false

      setCategories(data)
      return true
    } catch {
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      await Promise.all([getStates(), getCategories()])
    }

    loadEverything()
  }, [])

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    }
  }, [photoPreviewUrl])

  const handlePhotoSelect = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const nextUrl = URL.createObjectURL(file)
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl)
    setPhotoPreviewUrl(nextUrl)
  }

  const handleRegister = async (payload) => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        return {
          username: payload.username,
          email: payload.email,
          avatar: payload.avatar,
          role: payload.role,
        }
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/register.php`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Could not complete registration.')
        return null
      }

      return data
    } catch {
      setError('Unable to reach the registration server.')
      return null
    }
  }

  const handleStepOneSubmit = async (event) => {
    event.preventDefault()

    if (!username.trim() || !email.trim() || !email.includes('@') || !password.trim() || !phone.trim()) {
      setError('Please complete all required account details.')
      return
    }

    setError('')
    if (role === 'provider') {
      setStep(2)
      return
    }

    setSubmitting(true)
    const registered = await handleRegister({
      username: username.trim(),
      email: email.trim(),
      password,
      phone: phone.trim(),
      state: resolvedState,
      role: 'user',
    })
    setSubmitting(false)

    if (registered) {
      login(registered)
      navigateTo('/')
    }
  }

  const handleStepTwoSubmit = async (event) => {
    event.preventDefault()

    if (!fullName.trim() || !businessName.trim() || !categoryId || !address.trim()) {
      setError('Please fill in your name, business name, category, and address.')
      return
    }

    setError('')
    setSubmitting(true)
    const registered = await handleRegister({
      username: fullName.trim(),
      email: email.trim(),
      password,
      phone: phone.trim(),
      state: resolvedState,
      businessName: businessName.trim(),
      categoryId,
      address: address.trim(),
      mapsUrl: mapsUrl.trim(),
      breakMinutes: Number(breakMinutes) || 10,
      avatar: photoPreviewUrl ?? undefined,
      role: 'provider',
    })
    setSubmitting(false)

    if (registered) {
      login(registered)
      navigateTo('/dashboard')
    }
  }

  const isStepTwo = step === 2

  return (
    <AuthSplitLayout
      onBack={() => (isStepTwo ? setStep(1) : navigateTo('/'))}
      backLabel={isStepTwo ? 'Back to account details' : 'Back to home'}
      showcaseImage={isStepTwo ? '/images/Support_agent.webp' : '/images/big_barber.webp'}
      showcaseAlt={
        isStepTwo
          ? 'Local professional speaking with a client'
          : 'Barber welcoming a client for an appointment'
      }
      showcaseTitle={
        isStepTwo ? 'More time for your clients' : 'Your next great appointment starts here'
      }
      showcaseDescription={
        isStepTwo
          ? 'Bring your services, profile and appointments together with Bookify.'
          : 'Discover local professionals and find a service that fits your day.'
      }
    >
      {!isStepTwo ? (
        <>
          <a
            href="/"
            onClick={(event) => handleLinkClick(event, '/')}
            className="inline-block text-lg font-semibold tracking-tight text-brand-700"
          >
            Bookify
          </a>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            Create an account
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Join Bookify to book or manage local services
          </p>

          <form onSubmit={handleStepOneSubmit} className="mt-6 space-y-3.5">
            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="e.g., amir_k"
                autoComplete="username"
                className={authInputClass}
              />
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Email Address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className={authInputClass}
              />
            </label>

            <PasswordInput
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="Create a password"
              autoComplete="new-password"
            />

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Phone Number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="0550 00 00 00"
                autoComplete="tel"
                className={authInputClass}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Account Role
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className={authInputClass}
                >
                  <option value="user">User</option>
                  <option value="provider">Provider</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                State
                <select
                  value={resolvedState}
                  onChange={(event) => setStateName(event.target.value)}
                  className={authInputClass}
                >
                  {states.map((wilaya) => (
                    <option
                      key={wilaya.name}
                      value={wilaya.name}
                      disabled={!wilaya.available}
                    >
                      {wilaya.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-error-600">
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="brand-gradient mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
            >
              {role === 'provider' ? 'Continue' : 'Create Account'}
            </motion.button>
          </form>

          <p className="mt-5 text-center text-xs text-neutral-500">
            Already have an account?{' '}
            <a
              href="/login"
              onClick={(event) => handleLinkClick(event, '/login')}
              className="font-medium text-brand-700 hover:underline"
            >
              Log in
            </a>
          </p>
        </>
      ) : (
        <>
          <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            Step 2 of 2 • Provider Details
          </span>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            Set up your business profile
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Complete your public profile so clients can find and book you
          </p>

          <form onSubmit={handleStepTwoSubmit} className="mt-5 space-y-3.5">
            <div className="flex items-center gap-4">
              {photoPreviewUrl ? (
                <img
                  src={photoPreviewUrl}
                  alt="Selected profile"
                  className="size-14 rounded-full border border-neutral-200 object-cover"
                />
              ) : (
                <div className="grid size-14 place-items-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-500">
                  <FaRegUser aria-hidden="true" className="size-5" />
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                aria-label="Upload profile photo"
                onChange={handlePhotoSelect}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-xs hover:bg-neutral-50"
              >
                Upload Profile Photo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Full Name
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="e.g., Omar Said"
                  className={authInputClass}
                />
              </label>

              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Business Name
                <input
                  type="text"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="e.g., BrightDental"
                  className={authInputClass}
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Service Category
              <select
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                className={authInputClass}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Business Address
              <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder={`Street address, neighborhood, ${resolvedState}`}
                className={authInputClass}
              />
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Google Maps Link
              <input
                type="url"
                value={mapsUrl}
                onChange={(event) => setMapsUrl(event.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className={authInputClass}
              />
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Break Time Between Services (Minutes)
              <input
                type="number"
                min="0"
                value={breakMinutes}
                onChange={(event) => setBreakMinutes(event.target.value)}
                placeholder="e.g., 10"
                className={authInputClass}
              />
            </label>

            {error && (
              <p role="alert" className="text-xs font-medium text-error-600">
                {error}
              </p>
            )}

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setStep(1)
                }}
                className="rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Back
              </button>
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="brand-gradient flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
              >
                Complete Registration
              </motion.button>
            </div>
          </form>
        </>
      )}
    </AuthSplitLayout>
  )
}
