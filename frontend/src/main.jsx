import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import ModulePage from './pages/Module'
import Arena from './pages/Arena'
import Games from './pages/Games'
import Faculty from './pages/Faculty'
import Admin from './pages/Admin'
import Profile from './pages/Profile'
import VaultScene from './3d/VaultScene'
import BadgeShelf from './3d/BadgeShelf'
import BackgroundParticles from './3d/BackgroundParticles'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import './styles.css'

function Home() {
  return (
    <div className="min-h-screen bg-deepPurple text-white p-6">
      <BackgroundParticles />
      <h1 className="text-3xl font-bold">SkillSurge</h1>
      <p className="opacity-80">MERN + AI + 3D + Games</p>
      <nav className="mt-4 flex gap-4">
        <Link to="/dashboard" className="text-neon">Dashboard</Link>
        <Link to="/courses" className="text-neon">Courses</Link>
        <Link to="/arena" className="text-neon">Arena</Link>
        <Link to="/games" className="text-neon">Games</Link>
        <Link to="/faculty" className="text-neon">Faculty</Link>
        <Link to="/admin" className="text-neon">Admin</Link>
        <Link to="/profile" className="text-neon">Profile</Link>
      </nav>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <VaultScene />
        <BadgeShelf />
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
          <Route path="/module/:id" element={<ProtectedRoute><ModulePage /></ProtectedRoute>} />
          <Route path="/arena" element={<ProtectedRoute><Arena /></ProtectedRoute>} />
          <Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />
          <Route path="/faculty" element={<ProtectedRoute><Faculty /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)


