import { useContext } from 'react'
import { AuthProvider, useAuth as _useAuth } from '../context/AuthContext'

// helper hook wrapper
export const useAuth = () => {
  const ctx = _useAuth()
  return ctx
}
export default useAuth
