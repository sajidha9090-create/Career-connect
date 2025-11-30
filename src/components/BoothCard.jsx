import React from 'react'
import { Link } from 'react-router-dom'

export default function BoothCard({ booth }){
  return (
    <div className="glass booth-card">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs muted">{booth.title}</div>
          <div className="font-semibold text-lg mt-1">{booth.company}</div>
          <p className="muted mt-2 text-sm">{booth.description}</p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="muted text-sm">{booth.jobs.length} roles</div>
          <Link to={`/booth/${booth.id}`} className="btn-primary">Visit</Link>
        </div>
      </div>
    </div>
  )
}
