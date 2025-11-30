import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  return (
    <div className="container">
      <div className="glass p-6 rounded-xl mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="muted mt-2">Manage fairs, approve companies and view registrations — UI only.</p>
      </div>

      <div className="grid-3">
        <div className="glass p-4 rounded-xl">
          <h3 className="font-semibold">Create New Fair</h3>
          <p className="muted mt-2">Quick create form can be added here.</p>
          <div className="mt-4"><button className="btn-primary">Create Fair</button></div>
        </div>

        <div className="glass p-4 rounded-xl">
          <h3 className="font-semibold">Manage Booths</h3>
          <p className="muted mt-2">List and approve company booths.</p>
          <div className="mt-4"><button className="btn-primary">Manage Booths</button></div>
        </div>

        <div className="glass p-4 rounded-xl">
          <h3 className="font-semibold">Reports</h3>
          <p className="muted mt-2">View registration analytics and chat activity.</p>
          <div className="mt-4"><button className="btn-primary">View Reports</button></div>
        </div>
      </div>
    </div>
  )
}
