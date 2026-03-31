import { createContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'

export const AuthContext = createContext(null)

// ─── Demo / offline auth helpers ─────────────────────────────────────────────
const DEMO_TOKEN = 'demo-token-civicshield'

function makeDemoUser(data) {
  return {
    _id:   'demo-' + Math.random().toString(36).slice(2, 8),
    name:  data.name  || data.email.split('@')[0],
    email: data.email,
    phone: data.phone || '',
    role:  'citizen',
  }
}

function saveDemoUser(user) {
  localStorage.setItem('demo_user', JSON.stringify(user))
}

function loadDemoUser() {
  try { return JSON.parse(localStorage.getItem('demo_user')) } catch { return null }
}
// ─────────────────────────────────────────────────────────────────────────────

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) { setLoading(false); return }

    // Offline / demo mode — restore user from localStorage
    if (token === DEMO_TOKEN) {
      const u = loadDemoUser()
      if (u) { setUser(u); setLoading(false) }
      else   { localStorage.removeItem('token'); setToken(null); setLoading(false) }
      return
    }

    authAPI.getMe(token)
      .then(res => setUser(res.data?.user || res.data))
      .catch(() => {
        // If API is down but we have a demo user saved, restore it
        const u = loadDemoUser()
        if (u) { setUser(u) }
        else   { localStorage.removeItem('token'); setToken(null) }
      })
      .finally(() => setLoading(false))
  }, [token])

  const login = useCallback(async (credentials) => {
    try {
      const res = await authAPI.login(credentials)
      const { token: t, user: u } = res.data
      localStorage.setItem('token', t)
      setToken(t)
      setUser(u)
      return u
    } catch (err) {
      // Demo fallback: network failure OR server error (5xx) → run locally
      const isServerDown = !err.response || err.response.status >= 500
      if (isServerDown) {
        const stored = loadDemoUser()
        const u = stored?.email === credentials.email
          ? stored
          : makeDemoUser(credentials)
        saveDemoUser(u)
        localStorage.setItem('token', DEMO_TOKEN)
        setToken(DEMO_TOKEN)
        setUser(u)
        return u
      }
      throw err
    }
  }, [])

  const register = useCallback(async (data) => {
    try {
      const res = await authAPI.register(data)
      const { token: t, user: u } = res.data
      localStorage.setItem('token', t)
      setToken(t)
      setUser(u)
      return u
    } catch (err) {
      // Demo fallback: network failure OR server error (5xx) → run locally
      const isServerDown = !err.response || err.response.status >= 500
      if (isServerDown) {
        const u = makeDemoUser(data)
        saveDemoUser(u)
        localStorage.setItem('token', DEMO_TOKEN)
        setToken(DEMO_TOKEN)
        setUser(u)
        return u
      }
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('demo_user')
    setToken(null)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
