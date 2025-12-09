import React from 'react'
import Sidebar from '../../components/Layout/Sidebar'
import Navbar from '../../components/Layout/Navbar'
import SimpleLine from '../../components/Charts/LineChart'

const sample = [
  { name: 'Mon', uv: 400 },
  { name: 'Tue', uv: 300 },
  { name: 'Wed', uv: 200 },
  { name: 'Thu', uv: 278 },
  { name: 'Fri', uv: 189 },
  { name: 'Sat', uv: 239 },
  { name: 'Sun', uv: 349 },
]

export default function DashboardHome(){
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="kpi-grid">
          <div className="card kpi"> <h4>Revenue</h4> <div style={{fontSize:20}}>12,430 dh</div></div>
          <div className="card kpi"> <h4>Active Users</h4> <div style={{fontSize:20}}>1,234</div></div>
          <div className="card kpi"> <h4>Conversions</h4> <div style={{fontSize:20}}>4.2%</div></div>
        </div>

        <div className="card">
          <h4>Traffic (last 7 days)</h4>
          <SimpleLine data={sample} />
        </div>
      </div>
    </div>
  )
}
