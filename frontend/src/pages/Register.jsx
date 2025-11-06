import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('Student')
  const [email, setEmail] = useState('student@skillsurge.dev')
  const [password, setPassword] = useState('password')
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      await register(name, email, password)
      nav('/dashboard')
    } catch (e) {
      setErr('Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-deepPurple text-white flex items-center justify-center p-6">
      <form onSubmit={submit} className="bg-black/40 p-6 rounded w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold">Register</h2>
        {err && <div className="text-red-400">{err}</div>}
        <input className="w-full p-2 rounded text-black" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="w-full p-2 rounded text-black" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full p-2 rounded text-black" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full bg-neon text-black py-2 rounded">Create Account</button>
        <div className="text-sm opacity-80">Have an account? <Link className="text-neon" to="/login">Login</Link></div>
      </form>
    </div>
  )
}



