import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Canvas } from '@react-three/fiber'
import PacketRouter from '../games/PacketRouter'
import SignalTuner from '../games/SignalTuner'
import CircuitDebugger from '../games/CircuitDebugger'
import ThermalFlow from '../games/ThermalFlow'
import BridgeBuilder from '../games/BridgeBuilder'
import MeshRunner from '../games/MeshRunner'
import { api } from '../lib/api'
import { useAuth } from '../auth/AuthContext'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

function PacketRouterScene() {
  return (
    <>
      <ambientLight />
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 0.1, 2]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial color="#FF6E00" />
      </mesh>
    </>
  )
}

function PlaceholderScene() {
  return (
    <>
      <ambientLight />
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshStandardMaterial color="#00FFC6" />
      </mesh>
    </>
  )
}

export default function Games() {
  const [config, setConfig] = useState(null)
  const [branch, setBranch] = useState('CSE')
  const [message, setMessage] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    axios.get(`${API}/api/games/${branch}`).then((r) => setConfig(r.data))
  }, [branch])

  return (
    <div className="min-h-screen bg-deepPurple text-white p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Games</h2>
      <div className="flex gap-2">
        {['CSE','ECE','EEE','MECH','CIVIL','IT'].map((b) => (
          <button key={b} onClick={()=>setBranch(b)} className={`px-3 py-1 rounded ${branch===b? 'bg-neon text-black':'bg-black/40'}`}>{b}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 items-start">
        <div className="bg-black/40 p-4 rounded">
          {branch==='CSE' && <PacketRouter onWin={async ({score})=>{ setMessage(`CSE win! Score ${score}`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:100, badge:'Packet Pro' }) }} />}
          {branch==='ECE' && <SignalTuner onWin={async ({score})=>{ setMessage(`ECE win! SNR ${(score/10).toFixed(1)} dB`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:100, badge:'Signal Sage' }) }} />}
          {branch==='EEE' && <CircuitDebugger onWin={async ({score})=>{ setMessage(`EEE win! Score ${score}`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:100, badge:'Circuit Sleuth' }) }} />}
          {branch==='MECH' && <ThermalFlow onWin={async ({score})=>{ setMessage(`MECH stabilized! Score ${score}`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:100, badge:'Thermal Tactician' }) }} />}
          {branch==='CIVIL' && <BridgeBuilder onWin={async ({score})=>{ setMessage(`CIVIL stable! Score ${score}`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:120, badge:'Bridge Master' }) }} />}
          {branch==='IT' && <MeshRunner onWin={async ({score})=>{ setMessage(`IT coverage reached ${score}%`); if(user?._id) await api.post('/api/gamify/award',{ userId:user._id, xp:90, badge:'Mesh Runner' }) }} />}
        </div>
        <div className="bg-black/30 p-4 rounded">
          <h3 className="font-semibold mb-2">Config</h3>
          <pre className="text-xs whitespace-pre-wrap">{config ? JSON.stringify(config, null, 2) : 'Loading...'}</pre>
          {message && <div className="mt-3 text-green-400">{message}</div>}
        </div>
      </div>
    </div>
  )
}



