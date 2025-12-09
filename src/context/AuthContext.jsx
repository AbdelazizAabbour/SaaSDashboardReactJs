import React, { createContext, useState, useContext } from 'react'

// Simple mocked auth context — replace logic with real API + JWT later
const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const login = (email, password) => {
    const mockUser = { id: 1, name: 'Aziz', email, role: 'admin' }
    setUser(mockUser)
    return mockUser
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
