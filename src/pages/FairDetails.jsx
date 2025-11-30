import React from 'react'
import { useParams, Link } from 'react-router-dom'
import fairs from '../data/fairs'
import booths from '../data/booths'
import BoothCard from '../components/BoothCard'

export default function FairDetails(){
  const { id } = useParams()
  const fair = fairs.find(f => f.id === id)
  const fairBooths = booths.filter(b => b.fairId === id)

  if (!fair) return <div className="container">Fair not found</div>

  return (
    <div className="container">
      <div className="glass p-6 rounded-xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="huge-title">{fair.title}</h1>
            <p className="muted mt-2">{fair.description}</p>
            <div className="muted mt-3">Date: {fair.date} • {fair.timezone}</div>
          </div>
          <div>
            <Link to="/booth/b1" className="btn-primary">Visit sample booth</Link>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-3">Company Booths</h2>
      <div className="grid-3">
        {fairBooths.map(b => <BoothCard booth={b} key={b.id} />)}
      </div>
    </div>
  )
}
