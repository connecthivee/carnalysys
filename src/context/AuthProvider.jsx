import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './auth-context.js'

const STORAGE_USER = 'autox-user-v1'

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_USER)
    if (!raw) return null
    const u = JSON.parse(raw)
    if (u && typeof u.email === 'string' && typeof u.name === 'string') return u
  } catch {
    /* ignore */
  }
  return null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_USER, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_USER)
  }, [user])

  const signIn = useCallback((email) => {
    const trimmed = email?.trim()
    if (!trimmed) return { ok: false, message: 'Email required' }
    const localPart = trimmed.split('@')[0] || 'driver'
    setUser({
      email: trimmed,
      name: localPart.charAt(0).toUpperCase() + localPart.slice(1),
    })
    setModalOpen(false)
    return { ok: true }
  }, [])

  const signUp = useCallback((name, email, password, confirm) => {
    if (!name?.trim()) return { ok: false, message: 'Name required' }
    if (!email?.trim()) return { ok: false, message: 'Email required' }
    if (!password || password.length < 6) return { ok: false, message: 'Password min 6 chars (demo)' }
    if (password !== confirm) return { ok: false, message: 'Passwords do not match' }
    setUser({ name: name.trim(), email: email.trim() })
    setModalOpen(false)
    return { ok: true }
  }, [])

  const signOut = useCallback(() => setUser(null), [])

  const openAuth = useCallback(() => {
    setModalOpen(true)
  }, [])

  const closeAuth = useCallback(() => setModalOpen(false), [])

  const value = useMemo(
    () => ({
      user,
      signIn,
      signUp,
      signOut,
      modalOpen,
      openAuth,
      closeAuth,
    }),
    [user, signIn, signUp, signOut, modalOpen, openAuth, closeAuth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
