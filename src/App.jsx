import React from 'react'
import Navbar from './components/Navbar'
import RoutesApp from './routes'

export default function App(){
  return (
    <div>
      <Navbar />
      <main className="container mt-6">
        <RoutesApp />
      </main>
    </div>
  )
}
