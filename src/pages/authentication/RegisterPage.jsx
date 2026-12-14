import { useEffect, useRef, useState } from 'react'
import { FaRegUser } from 'react-icons/fa6'
import { motion } from 'motion/react'
import { toast } from 'react-toastify'
import {
  AuthSplitLayout,
  authInputClass,
  PasswordInput,
} from '../../components/auth/AuthSplitLayout'
import { useAuth } from '../../components/layout/authContext'
import { usePageTransition } from '../../components/layout/pageTransitionContext'

export function RegisterPage() {
  const { login } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()
  const [communes, setCommunes] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [hasErrors, setHasErrors] = useState(false)

  const [step, setStep] = useState(1)
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [telephone, setTelephone] = useState('')
  const [role, setRole] = useState('client')

  const [businessFullName, setBusinessFullName] = useState('')
  const [nomCommercial, setNomCommercial] = useState('')
  const [categorieId, setCategorieId] = useState('')
  const [communeId, setCommuneId] = useState('')
  const [adresse, setAdresse] = useState('')
  const [lienMaps, setLienMaps] = useState('')
  const [biographie, setBiographie] = useState('')
  const [photoFile, setPhotoFile] = useState(null)
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fileInputRef = useRef(null)

  const getCommunes = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/communes.php`, {
        credentials: 'include',
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        toast.error(data.error || 'Could not load communes.')
        return false
      }

      setCommunes(data)
      return true
    } catch {
      toast.error('Could not load communes.')
      return false
    }
  }

  const getCategories = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/categories.php`, {
        credentials: 'include',
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        toast.error(data.error || 'Could not load categories.')
        return false
      }

      setCategories(data)
      return true
    } catch {
      toast.error('Could not load categories.')
      return false
    }
  }

  useEffect(() => {
    const loadEverything = async () => {
      const results = await Promise.all([getCommunes(), getCategories()])
      setHasErrors(results.includes(false))
      setLoading(false)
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
    setPhotoFile(file)
    setPhotoPreviewUrl(nextUrl)
  }

  const registerAccount = async (payload) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/auth.php?action=inscrire`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      )
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        const message = data.error || 'Could not complete registration.'
        toast.error(message)
        setError(message)
        return null
      }

      // Establish PHP session cookie after registration
      const loginResponse = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: payload.email,
          mot_de_passe: payload.mot_de_passe,
        }),
      })
      const sessionData = await loginResponse.json().catch(() => ({}))

      if (!loginResponse.ok) {
        const message = sessionData.error || 'Account created, please log in.'
        toast.error(message)
        setError(message)
        return null
      }

      return sessionData
    } catch {
      const message = 'Unable to reach the registration server.'
      toast.error(message)
      setError(message)
      return null
    }
  }

  const uploadProviderImage = async (file) => {
    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch(
      `${import.meta.env.VITE_SERVER_URL}/profil.php?action=image`,
      {
        method: 'POST',
        credentials: 'include',
        body: formData,
      },
    )
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      toast.error(data.error || 'Could not upload profile photo.')
      return false
    }
    return true
  }

  const handleStepOneSubmit = async (event) => {
    event.preventDefault()

    const cleanPhone = telephone.replace(/\s+/g, '')
    if (!nom.trim() || !email.trim() || !email.includes('@') || motDePasse.length < 8 || !cleanPhone) {
      const message = 'Please complete all fields (password at least 8 characters).'
      toast.error(message)
      setError(message)
      return
    }

    setError('')
    setSubmitting(true)
    const sessionUser = await registerAccount({
      nom: nom.trim(),
      email: email.trim(),
      telephone: cleanPhone,
      mot_de_passe: motDePasse,
      role,
    })
    setSubmitting(false)

    if (!sessionUser) return

    login(sessionUser)
    if (role === 'prestataire') {
      setBusinessFullName(nom.trim())
      setStep(2)
      return
    }

    navigateTo('/')
  }

  const handleStepTwoSubmit = async (event) => {
    event.preventDefault()

    if (
      !businessFullName.trim() ||
      !nomCommercial.trim() ||
      !categorieId ||
      !communeId ||
      !adresse.trim()
    ) {
      const message = 'Please fill in your name, business name, category, commune, and address.'
      toast.error(message)
      setError(message)
      return
    }

    setError('')
    setSubmitting(true)
    try {
      if (photoFile) {
        await uploadProviderImage(photoFile)
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/profil.php`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nom: businessFullName.trim(),
          email: email.trim(),
          telephone: telephone.replace(/\s+/g, ''),
          nom_commercial: nomCommercial.trim(),
          categorie_id: Number(categorieId),
          commune_id: Number(communeId),
          adresse: adresse.trim(),
          lien_maps: lienMaps.trim(),
          biographie: biographie.trim(),
        }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        const message = data.error || 'Could not save provider profile.'
        toast.error(message)
        setError(message)
        return
      }

      navigateTo('/dashboard')
    } catch {
      toast.error('Unable to save provider profile.')
      setError('Unable to save provider profile.')
    } finally {
      setSubmitting(false)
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
      {loading ? (
        <div className="h-96 animate-pulse rounded-xl bg-neutral-100" />
      ) : hasErrors ? (
        <div className="rounded-xl border border-error-200 bg-error-50 p-5 text-sm text-error-700">
          Unable to load registration options right now. Please try again.
        </div>
      ) : !isStepTwo ? (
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
                value={nom}
                onChange={(event) => setNom(event.target.value)}
                placeholder="e.g., Amine Mansouri"
                autoComplete="name"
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
              value={motDePasse}
              onChange={setMotDePasse}
              placeholder="Create a password (min 8 chars)"
              autoComplete="new-password"
            />

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Phone Number
              <input
                type="tel"
                value={telephone}
                onChange={(event) => setTelephone(event.target.value)}
                placeholder="0550123456"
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
                  <option value="client">User</option>
                  <option value="prestataire">Provider</option>
                </select>
              </label>

              <div className="block text-xs font-medium text-neutral-800 sm:text-sm">
                <span>State</span>
                <p className={`${authInputClass} bg-neutral-50 text-neutral-700`}>Algiers</p>
              </div>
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
              {role === 'prestataire' ? 'Continue' : 'Create Account'}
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
                  value={businessFullName}
                  onChange={(event) => setBusinessFullName(event.target.value)}
                  placeholder="e.g., Omar Said"
                  className={authInputClass}
                />
              </label>

              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Business Name
                <input
                  type="text"
                  value={nomCommercial}
                  onChange={(event) => setNomCommercial(event.target.value)}
                  placeholder="e.g., BrightDental"
                  className={authInputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Service Category
                <select
                  value={categorieId}
                  onChange={(event) => setCategorieId(event.target.value)}
                  className={authInputClass}
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.categorie_id} value={category.categorie_id}>
                      {category.nom}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
                Commune (Algiers)
                <select
                  value={communeId}
                  onChange={(event) => setCommuneId(event.target.value)}
                  className={authInputClass}
                >
                  <option value="">Select a commune</option>
                  {communes.map((commune) => (
                    <option key={commune.commune_id} value={commune.commune_id}>
                      {commune.nom}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Business Address
              <input
                type="text"
                value={adresse}
                onChange={(event) => setAdresse(event.target.value)}
                placeholder="Street address, neighborhood, Algiers"
                className={authInputClass}
              />
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Google Maps Link
              <input
                type="url"
                value={lienMaps}
                onChange={(event) => setLienMaps(event.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className={authInputClass}
              />
            </label>

            <label className="block text-xs font-medium text-neutral-800 sm:text-sm">
              Bio
              <textarea
                rows={2}
                value={biographie}
                onChange={(event) => setBiographie(event.target.value)}
                placeholder="Briefly introduce your practice and experience..."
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
