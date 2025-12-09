import React from 'react'
import ThemeSwitcher from './ThemeSwitcher'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <div className="topbar">
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <h2>Dashboard</h2>
      </div>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <ThemeSwitcher />
        {user ? (
          <div style={{display:'flex',gap:12, alignItems:'center'}}>
            <div className="small-muted">{user.name}</div>
            <button className="btn" onClick={logout}>Logout</button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
