import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('propstack_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate API call
    const mockUser = {
      userId: '1',
      email,
      name: 'John Doe',
      subscriptionTier: 'pro'
    }
    
    setUser(mockUser)
    localStorage.setItem('propstack_user', JSON.stringify(mockUser))
    return mockUser
  }

  const register = async (email, password, name) => {
    // Simulate API call
    const mockUser = {
      userId: '1',
      email,
      name,
      subscriptionTier: 'free'
    }
    
    setUser(mockUser)
    localStorage.setItem('propstack_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('propstack_user')
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}