import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshSession = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
        credentials: 'include',
      })
      if (!response.ok) {
        setUser(null)
        return null
      }
      const data = await response.json()
      setUser(data)
      return data
    } catch {
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    const loadSession = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/auth.php`, {
          credentials: 'include',
        })
        if (!response.ok) {
          if (!cancelled) setUser(null)
          return
        }
        const data = await response.json()
        if (!cancelled) setUser(data)
      } catch {
        if (!cancelled) setUser(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadSession()

    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback((nextUser) => {
    setUser(nextUser)
  }, [])

  const updateUser = useCallback((patch) => {
    setUser((current) => (current ? { ...current, ...patch } : current))
  }, [])

  const logout = useCallback(async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/auth.php?action=deconnecter`,
        {
          method: 'POST',
          credentials: 'include',
        },
      )
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        toast.error(data.error || 'Could not log out.')
        return false
      }
      setUser(null)
      return true
    } catch {
      toast.error('Unable to connect to the server.')
      return false
    }
  }, [])

  const value = useMemo(
    () => ({ user, loading, login, updateUser, logout, refreshSession }),
    [loading, login, logout, refreshSession, updateUser, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
