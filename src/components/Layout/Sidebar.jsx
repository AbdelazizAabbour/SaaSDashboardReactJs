import React from 'react'
import { Link } from 'react-router-dom'
export default function Sidebar(){
  return (
    <aside className="sidebar">
      <h3>CreoLab</h3>
      <nav style={{marginTop:20}}>
        <div><Link to="/" className="link">Dashboard</Link></div>
        <div style={{marginTop:8}}><Link to="/users" className="link">Users</Link></div>
        <div style={{marginTop:8}}><Link to="/profile" className="link">Profile</Link></div>
      </nav>
    </aside>
  )
}
