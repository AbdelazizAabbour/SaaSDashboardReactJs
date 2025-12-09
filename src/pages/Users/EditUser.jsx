import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Layout/Sidebar'
import Navbar from '../../components/Layout/Navbar'
import api from '../../api/axios'

export default function EditUser(){
  const { id } = useParams()
  const nav = useNavigate()
  const [user, setUser] = useState({name:'', email:''})

  useEffect(()=> {
    api.get('/users/'+id).then(r => setUser(r.data)).catch(()=> {
      setUser({name:'Aziz', email:'aziz@example.com'})
    })
  },[id])

  const save = async (e) => {
    e.preventDefault()
    try {
      await api.put('/users/'+id, user)
      nav('/users')
    } catch (err){
      nav('/users')
    }
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="card" style={{maxWidth:540}}>
          <h3>Edit User</h3>
          <form onSubmit={save}>
            <div style={{marginTop:8}}>
              <label className="small-muted">Name</label>
              <input value={user.name} onChange={e=>setUser({...user, name:e.target.value})} style={{width:'100%',padding:8}} />
            </div>
            <div style={{marginTop:8}}>
              <label className="small-muted">Email</label>
              <input value={user.email} onChange={e=>setUser({...user, email:e.target.value})} style={{width:'100%',padding:8}} />
            </div>
            <div style={{marginTop:12, display:'flex', justifyContent:'flex-end'}}>
              <button className="btn">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
