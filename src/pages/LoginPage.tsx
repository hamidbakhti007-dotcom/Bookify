import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import {
  AuthSplitLayout,
  authInputClass,
  PasswordInput,
} from '../components/auth/AuthSplitLayout'
import { useAuth } from '../components/layout/authContext'
import { usePageTransition } from '../components/layout/pageTransitionContext'

export function LoginPage() {
  const { login } = useAuth()
  const { handleLinkClick, navigateTo } = usePageTransition()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedEmail = email.trim().toLowerCase()
    if (!trimmedEmail || !trimmedEmail.includes('@') || !password.trim()) {
      setError('Please enter a valid email address and password.')
      return
    }

    setError('')
    const isProviderLogin =
      trimmedEmail.includes('omar') ||
      trimmedEmail.includes('provider') ||
      trimmedEmail.includes('dental') ||
      trimmedEmail.includes('barber')

    login({
      username: trimmedEmail.split('@')[0] || 'User',
      email: trimmedEmail,
      role: isProviderLogin ? 'provider' : 'user',
    })
    navigateTo(isProviderLogin ? '/dashboard' : '/')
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

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="brand-gradient mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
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
