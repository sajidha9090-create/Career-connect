import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    // Save mock user info (password not stored in real apps!)
    localStorage.setItem(
      'careerconnect_user',
      JSON.stringify({ email, name: email.split('@')[0] })
    )
    navigate('/')
  }

  return (
    <div className="container">
      <div className="login-card glass p-6 rounded-xl mt-8">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="muted mt-2">
          Login to apply to fairs and chat with recruiters (mock).
        </p>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full px-3 py-2 rounded bg-[rgba(255,255,255,0.02)] border border-transparent"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-3 py-2 rounded bg-[rgba(255,255,255,0.02)] border border-transparent"
          />
          <button className="btn-primary w-full">Sign In</button>
        </form>
      </div>
    </div>
  )
}