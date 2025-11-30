import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ThemeSwitcher from './ThemeSwitcher'

export default function Navbar(){
  const navigate = useNavigate()
  return (
    <header className="py-4">
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg" style={{background:'linear-gradient(135deg,#7c3aed,#06b6d4)'}} />
          <div>
            <div className="font-extrabold text-lg">CareerConnect</div>
            <div className="text-xs muted">Virtual Career Fairs</div>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-4 items-center">
            <Link to="/admin" className="muted hover:text-white">Admin</Link>
            <Link to="/fair/1" className="muted hover:text-white">Sample Fair</Link>
            <button onClick={() => navigate('/login')} className="btn-ghost">Login</button>
          </nav>

          <ThemeSwitcher />
          {/* mobile menu button */}
          <button className="md:hidden btn-ghost" onClick={() => navigate('/login')}>Menu</button>
        </div>
      </div>
    </header>
  )
}
