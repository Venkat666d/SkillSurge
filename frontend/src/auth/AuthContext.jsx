import React, { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('ss_token')
    if (!token) return setLoading(false)
    api.get('/api/auth/me').then((r) => setUser(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const r = await api.post('/api/auth/login', { email, password })
    localStorage.setItem('ss_token', r.data.token)
    const me = await api.get('/api/auth/me')
    setUser(me.data)
  }

  const register = async (name, email, password) => {
    await api.post('/api/auth/register', { name, email, password })
    await login(email, password)
  }

  const logout = () => {
    localStorage.removeItem('ss_token')
    setUser(null)
  }

  return (
    <AuthCtx.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)



