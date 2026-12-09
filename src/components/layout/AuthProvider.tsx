import { useCallback, useMemo, useState, type PropsWithChildren } from 'react'
import type { AuthUser } from '../../types/bookify'
import { AuthContext } from './authContext'

const STORAGE_KEY = 'bookify_mock_user'

function readStoredUser(): AuthUser | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

function writeStoredUser(user: AuthUser | null) {
  try {
    if (user) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser())

  const login = useCallback((nextUser: AuthUser) => {
    setUser(nextUser)
    writeStoredUser(nextUser)
  }, [])

  const updateUser = useCallback((patch: Partial<AuthUser>) => {
    setUser((current) => {
      if (!current) return current
      const updated = { ...current, ...patch }
      writeStoredUser(updated)
      return updated
    })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    writeStoredUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, login, updateUser, logout }),
    [login, logout, updateUser, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}