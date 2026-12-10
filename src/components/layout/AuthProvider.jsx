import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext'

const STORAGE_KEY = 'bookify_mock_user'

function readStoredUser() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeStoredUser(user) {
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

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser())

  const login = useCallback((nextUser) => {
    setUser(nextUser)
    writeStoredUser(nextUser)
  }, [])

  const updateUser = useCallback((patch) => {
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
