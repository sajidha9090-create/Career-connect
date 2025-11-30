import React from 'react'
import fairs from '../data/fairs'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      {/* HERO */}
      <section className="mb-8 container">
        <div className="glass p-8 rounded-xl">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
            <div className="lg:max-w-2xl">
              <div className="huge-title">CAREERCONNECT — <span style={{color:'#06b6d4'}}>Virtual Career Fairs</span></div>
              <p className="hero-sub mt-4">Join top companies at virtual events. Visit booths, chat with recruiters and submit your resume — all in one polished interface.</p>

              <div className="mt-6 flex items-center gap-3">
                <Link to="/fair/1" className="btn-primary">Explore Fairs</Link>
                <Link to="/admin" className="btn-ghost">Admin Panel</Link>
              </div>
            </div>

            <div className="side-panel">
              <div className="glass p-4 rounded-lg">
                <div className="text-sm muted">Next event</div>
                <div className="font-semibold mt-2">College Tech Careers 2026</div>
                <div className="muted mt-1">Jan 10, 2026 • Online</div>
                <div className="mt-3">
                  <Link to="/fair/1" className="btn-primary">Register</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAIRS GRID */}
      <section className="container">
        <h2 className="text-xl font-bold mb-3">Upcoming Career Fairs</h2>

        <div className="grid-3">
          {fairs.map(f => (
            <article key={f.id} className="booth-card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="kicker text-sm" style={{color:'#06b6d4'}}>{f.title}</div>
                  <div className="font-semibold text-lg mt-2">{f.description}</div>
                  <div className="muted mt-3">Date: {f.date}</div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <Link to={`/fair/${f.id}`} className="btn-primary">View</Link>
                  <Link to={`/fair/${f.id}`} className="btn-ghost">Details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">CareerConnect © {new Date().getFullYear()} — Built with ❤️</footer>
    </div>
  )
}
