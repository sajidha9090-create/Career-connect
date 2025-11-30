import React from 'react'
import { useParams } from 'react-router-dom'
import booths from '../data/booths'
import ChatBox from '../components/ChatBox'
import ResumeUploader from '../components/ResumeUploader'

export default function Booth(){
  const { id } = useParams()
  const booth = booths.find(b => b.id === id)
  if (!booth) return <div className="container">Booth not found</div>

  return (
    <div className="container grid lg:grid-cols-3 gap-6">
      {/* left/main */}
      <main className="lg:col-span-2">
        <div className="glass p-6 rounded-xl">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{booth.company}</h1>
              <p className="muted mt-2">{booth.description}</p>
              <div className="mt-4">
                <h3 className="font-semibold">Open Roles</h3>
                <ul className="list-disc ml-6 mt-2">
                  {booth.jobs.map((j, i) => <li key={i}>{j}</li>)}
                </ul>
              </div>
            </div>

            <div className="text-right">
              <div className="muted">Recruiter</div>
              <div className="font-semibold mt-1">{booth.recruiters?.[0]?.name || 'Recruiter'}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <ResumeUploader userId="student_1" />
            <div className="glass p-4 rounded-lg">
              <div className="font-semibold">Quick Actions</div>
              <div className="mt-3 flex flex-col gap-2">
                <button className="btn-primary">Request Interview</button>
                <button className="btn-ghost">Save Booth</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* right - chat */}
      <aside className="side-panel">
        <div className="glass p-4 rounded-xl">
          <div className="font-semibold">Live Chat</div>
          <div className="mt-3"><ChatBox boothId={booth.id} /></div>
        </div>
      </aside>
    </div>
  )
}
