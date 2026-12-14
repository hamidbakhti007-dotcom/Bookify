import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { toast } from 'react-toastify'
import {
  AuthSplitLayout,
  authInputClass,
  PasswordInput,
} from '../../components/auth/AuthSplitLayout'
import { useAuth } from '../../components/layout/authContext'
import { usePageTransition } from '../../components/layout/pageTransitionContext'

export function LoginPage() {
  const { login } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [loading, setLoading] = useState(true)
  const [hasErrors, setHasErrors] = useState(false)
  const [error, setError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  useEffect(() => {
    let cancelled = false

    const verifierSession = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
          credentials: 'include',
        })
        if (!response.ok) {
          if (!cancelled) setLoading(false)
          return
        }

        const data = await response.json()
        if (cancelled) return
        login(data)
        setLoading(false)
        navigateTo(data.role === 'prestataire' ? '/dashboard' : '/')
      } catch {
        if (!cancelled) setLoading(false)
      }
    }

    verifierSession()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogin = async (emailInput, passwordInput) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email: emailInput, mot_de_passe: passwordInput }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        const message = data.error || 'Email ou mot de passe incorrect'
        toast.error(message)
        setError(message)
        setHasErrors(true)
        setIsLoggingIn(false)
        return false
      }

      login(data)
      setHasErrors(false)
      setIsLoggingIn(false)
      navigateTo(data.role === 'prestataire' ? '/dashboard' : '/')
      return true
    } catch {
      toast.error('Impossible de se connecter')
      setError('Impossible de se connecter')
      setHasErrors(true)
      setIsLoggingIn(false)
      return false
    }
  }

  const submitLogin = async (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim().toLowerCase()
    if (!trimmedEmail || !trimmedEmail.includes('@') || !motDePasse.trim()) {
      const message = 'Please enter a valid email address and password.'
      toast.error(message)
      setError(message)
      setHasErrors(true)
      return
    }

    setError('')
    setHasErrors(false)
    setIsLoggingIn(true)
    await handleLogin(trimmedEmail, motDePasse)
  }

  return (
    <AuthSplitLayout
      onBack={() => navigateTo('/')}
      backLabel="Back to home"
      showcaseImage="/images/Women_phone.webp"
      showcaseAlt="Customer booking a local service on Bookify"
      showcaseTitle="Book local services in seconds"
      showcaseDescription="Manage your upcoming appointments, favorites, and schedule anytime with Bookify."
    >
      <a
        href="/"
        onClick={(event) => handleLinkClick(event, '/')}
        className="inline-block text-lg font-semibold tracking-tight text-brand-700"
      >
        Bookify
      </a>

      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
        Welcome back
      </h1>
      <p className="mt-1.5 text-sm text-neutral-500">Sign in to your account to continue</p>

      {loading ? (
        <div className="mt-6 h-56 animate-pulse rounded-xl bg-neutral-100" />
      ) : (
        <form onSubmit={submitLogin} className="mt-6 space-y-4">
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
            autoComplete="current-password"
          />

          {hasErrors && error && (
            <p role="alert" className="text-xs font-medium text-error-600">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            disabled={isLoggingIn}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="brand-gradient mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
          >
            Log In
          </motion.button>
        </form>
      )}

      <p className="mt-5 text-center text-xs text-neutral-500">
        Don&apos;t have an account?{' '}
        <a
          href="/register"
          onClick={(event) => handleLinkClick(event, '/register')}
          className="font-medium text-brand-700 hover:underline"
        >
          Sign up
        </a>
      </p>
    </AuthSplitLayout>
  )
}
