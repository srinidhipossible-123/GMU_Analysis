import React, { createContext, useContext, useEffect, useState } from 'react'
import { mockBackend } from '../lib/mockBackend'

const AuthContext = createContext({})

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
const TOKEN_STORAGE_KEY = 'gmu_auth_token'
const MOCK_USER_KEY = 'gmu_mock_user'
export const REMEMBER_ME_KEY = 'gmu_remember_me'

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileLoading, setProfileLoading] = useState(false)

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY)
        if (!token) {
          setLoading(false)
          return
        }

        // Mock token from fallback login – restore user from storage
        if (token.startsWith('mock-jwt-token-')) {
          const saved = localStorage.getItem(MOCK_USER_KEY)
          if (saved) {
            try {
              const user = JSON.parse(saved)
              if (user?.role) {
                setUser(user)
                setUserProfile(user)
              }
            } catch (_) {}
          }
          setLoading(false)
          return
        }

        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) {
          localStorage.removeItem(TOKEN_STORAGE_KEY)
          setLoading(false)
          return
        }

        const data = await res.json()
        if (data?.user) {
          setUser(data.user)
          setUserProfile(data.user)
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setLoading(false)
      }
    }
    initAuth()
  }, [])

  // Auth methods – try real API first; if unreachable or 401, fall back to mock so credentials always work
  const signIn = async (email, password) => {
    const emailNorm = (email || '').trim().toLowerCase()
    const passwordNorm = (password || '').trim()
    if (!emailNorm || !passwordNorm) {
      return { error: { message: 'Email and password are required.' } }
    }

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: emailNorm, password: passwordNorm }),
      })

      if (res.ok) {
        const data = await res.json()
        if (data?.token) {
          localStorage.setItem(TOKEN_STORAGE_KEY, data.token)
          localStorage.removeItem(MOCK_USER_KEY)
        }
        if (data?.user) {
          setUser(data.user)
          setUserProfile(data.user)
        }
        return { data }
      }

      const errBody = await res.json().catch(() => ({}))
      const apiError = { message: errBody.message || 'Invalid credentials' }

      // Fallback: try mock backend so demo credentials work when backend is down or user not seeded
      const { data: mockData, error: mockError } = await mockBackend.signIn({ email: emailNorm, password: passwordNorm })
      if (mockError || !mockData?.user) {
        return { error: apiError }
      }

      const user = mockData.user
      const token = mockData.session?.token
      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token)
        localStorage.setItem(MOCK_USER_KEY, JSON.stringify(user))
      }
      setUser(user)
      setUserProfile(user)
      return { data: { user, token, session: mockData.session } }
    } catch (error) {
      // Network error – try mock so app works without backend
      const { data: mockData, error: mockError } = await mockBackend.signIn({ email: emailNorm, password: passwordNorm })
      if (mockError || !mockData?.user) {
        return { error: { message: 'Cannot reach server. Check backend is running, or use demo credentials.' } }
      }
      const user = mockData.user
      const token = mockData.session?.token
      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token)
        localStorage.setItem(MOCK_USER_KEY, JSON.stringify(user))
      }
      setUser(user)
      setUserProfile(user)
      return { data: { user, token, session: mockData.session } }
    }
  }

  const signOut = async () => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      localStorage.removeItem(MOCK_USER_KEY)
      localStorage.removeItem(REMEMBER_ME_KEY)
      await mockBackend.signOut()
      setUser(null)
      setUserProfile(null)
      return { error: null }
    } catch (error) {
      return { error: { message: 'Error signing out' } }
    }
  }

  const value = {
    user,
    userProfile,
    loading,
    profileLoading,
    signIn,
    signOut,
    isAuthenticated: !!user,
    role: user?.role
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
