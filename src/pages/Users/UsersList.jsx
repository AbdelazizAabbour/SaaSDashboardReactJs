import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/Layout/Sidebar'
import Navbar from '../../components/Layout/Navbar'
import api from '../../api/axios'
import { Link } from 'react-router-dom'

export default function UsersList(){
  const [users, setUsers] = useState([])

  useEffect(()=> {
    api.get('/users').then(r => setUsers(r.data)).catch(()=> {
      // fallback: mock
      setUsers([{id:1, name:'Aziz', email:'aziz@example.com'}])
    })
  },[])

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="card">
          <h3>Users</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th></th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td className="small-muted">{u.email}</td>
                  <td><Link to={'/users/edit/'+u.id} className="link">Edit</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
