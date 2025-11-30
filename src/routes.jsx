import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FairDetails from './pages/FairDetails'
import Booth from './pages/Booth'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'

export default function RoutesApp(){
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fair/:id" element={<FairDetails />} />
      <Route path="/booth/:id" element={<Booth />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}
