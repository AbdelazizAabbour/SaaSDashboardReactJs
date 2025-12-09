import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Auth/Login'
import DashboardHome from '../pages/Dashboard/DashboardHome'
import UsersList from '../pages/Users/UsersList'
import EditUser from '../pages/Users/EditUser'
import Profile from '../pages/Profile'
import { useAuth } from '../hooks/useAuth'

export default function AppRouter(){
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={ user ? <DashboardHome /> : <Navigate to="/login" /> } />
      <Route path="/users" element={ user ? <UsersList /> : <Navigate to="/login" /> } />
      <Route path="/users/edit/:id" element={ user ? <EditUser /> : <Navigate to="/login" /> } />
      <Route path="/profile" element={ user ? <Profile /> : <Navigate to="/login" /> } />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
