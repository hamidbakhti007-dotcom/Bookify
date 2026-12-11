import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  AuthSplitLayout,
  authInputClass,
  PasswordInput,
} from '../../components/auth/AuthSplitLayout'
import { useAuth } from '../../components/layout/authContext'
import { usePageTransition } from '../../components/layout/pageTransitionContext'
import { fetchMockDb } from '../../mockData'

export function LoginPage() {
  const { login } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const verifierSession = async () => {
    if (!import.meta.env.VITE_SERVER_URL) return false

    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
        credentials: 'include',
      })
      const data = await response.json()

      if (!response.ok) {
        return false
      }

      login(data)
      navigateTo(data.role === 'provider' ? '/dashboard' : '/')
      return true
    } catch {
      return false
    }
  }

  useEffect(() => {
    verifierSession()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogin = async (emailInput, passwordInput) => {
    try {
      if (!import.meta.env.VITE_SERVER_URL) {
        const db = await fetchMockDb()
        const normalizedEmail = emailInput.trim().toLowerCase()
        const isProviderLogin =
          normalizedEmail === db.providerProfile.email.toLowerCase() ||
          normalizedEmail.includes('omar') ||
          normalizedEmail.includes('provider') ||
          normalizedEmail.includes('dental') ||
          normalizedEmail.includes('barber')

        const authUser = {
          username: normalizedEmail.split('@')[0] || 'User',
          email: normalizedEmail,
          role: isProviderLogin ? 'provider' : 'user',
        }
        login(authUser)
        setIsLoggingIn(false)
        navigateTo(authUser.role === 'provider' ? '/dashboard' : '/')
        return true
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Invalid email or password.')
        setIsLoggingIn(false)
        return false
      }

      login(data)
      setIsLoggingIn(false)
      navigateTo(data.role === 'provider' ? '/dashboard' : '/')
      return true
    } catch {
      setError('Unable to connect to the server.')
      setIsLoggingIn(false)
      return false
    }
  }

  const submitLogin = async (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim().toLowerCase()
    if (!trimmedEmail || !trimmedEmail.includes('@') || !password.trim()) {
      setError('Please enter a valid email address and password.')
      return
    }

    setError('')
    setIsLoggingIn(true)
    await handleLogin(trimmedEmail, password)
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
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />

        {error && (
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
