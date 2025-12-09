import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    login(email, password)
    nav('/')
  }

  return (
    <div style={{display:'flex', alignItems:'center', justifyContent:'center', height:'100vh'}}>
      <form onSubmit={submit} className="card" style={{width:360}}>
        <h3>Sign in</h3>
        <div style={{marginTop:12}}>
          <label className="small-muted">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%', padding:8, marginTop:6}} placeholder="email@example.com" />
        </div>
        <div style={{marginTop:12}}>
          <label className="small-muted">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%', padding:8, marginTop:6}} placeholder="password" />
        </div>
        <div style={{marginTop:12, display:'flex', justifyContent:'flex-end'}}>
          <button className="btn">Login</button>
        </div>
      </form>
    </div>
  )
}
