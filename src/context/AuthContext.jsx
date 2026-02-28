import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'logiflow_user'
const ADS_KEY = 'logiflow_ads'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch (_) {}
    }
  }, [])

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('logiflow_users') || '[]')
    const found = users.find((u) => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...rest } = found
      const userData = { ...rest }
      setUser(userData)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      return { ok: true }
    }
    return { ok: false, error: 'Неверный email или пароль' }
  }

  const register = (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('logiflow_users') || '[]')
    if (users.some((u) => u.email === email)) {
      return { ok: false, error: 'Этот email уже зарегистрирован' }
    }
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name: name || email.split('@')[0],
    }
    users.push(newUser)
    localStorage.setItem('logiflow_users', JSON.stringify(users))
    const { password: _, ...rest } = newUser
    const userData = { ...rest }
    setUser(userData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

export function getAds() {
  try {
    return JSON.parse(localStorage.getItem(ADS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveAds(ads) {
  localStorage.setItem(ADS_KEY, JSON.stringify(ads))
}
