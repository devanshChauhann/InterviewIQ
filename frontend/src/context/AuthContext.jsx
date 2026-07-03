import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '../hooks/useAuth'
import { getAuthToken } from '../services/api'
import authService from '../services/authService'

function normalizeUser(user) {
  if (!user) return null

  const name = user.fullName || user.name || 'User'
  return {
    ...user,
    name,
    initials: name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
    joinDate: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently',
    phone: user.phone || 'Not added',
    location: user.location || 'Not added',
    linkedin: user.linkedin || 'Not added',
    github: user.github || 'Not added',
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getAuthToken()))
  const [isAuthLoading, setIsAuthLoading] = useState(Boolean(getAuthToken()))

  useEffect(() => {
    async function loadCurrentUser() {
      if (!getAuthToken()) {
        setIsAuthLoading(false)
        return
      }

      try {
        const data = await authService.getCurrentUser()
        setUser(normalizeUser(data.user))
        setIsAuthenticated(true)
      } catch {
        await authService.logout()
        setUser(null)
        setIsAuthenticated(false)
      } finally {
        setIsAuthLoading(false)
      }
    }

    loadCurrentUser()
  }, [])

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials)
    setUser(normalizeUser(data.user))
    setIsAuthenticated(true)
    return data
  }, [])

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload)
    setUser(normalizeUser(data.user))
    setIsAuthenticated(true)
    return data
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  const updateProfile = useCallback(async (profileData) => {
    const data = await authService.updateProfile(profileData)
    setUser(normalizeUser(data.user))
    return data
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isAuthLoading,
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, isAuthenticated, isAuthLoading, login, register, logout, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
