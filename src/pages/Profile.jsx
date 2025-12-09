import React from 'react'
import Sidebar from '../components/Layout/Sidebar'
import Navbar from '../components/Layout/Navbar'
import { useAuth } from '../hooks/useAuth'

export default function Profile(){
  const { user } = useAuth()
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="card" style={{maxWidth:640}}>
          <h3>Profile</h3>
          {user ? (
            <div>
              <p><strong>Name:</strong> {user.name}</p>
              <p className="small-muted"><strong>Email:</strong> {user.email}</p>
            </div>
          ) : <p>Not logged</p>}
        </div>
      </div>
    </div>
  )
}
