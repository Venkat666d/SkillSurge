import React, { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { api } from '../lib/api'
import { useAuth } from '../auth/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?._id) { setLoading(false); return }
    api.get(`/api/analytics/student/${user._id}`).then((r) => {
      const d = (r.data.labels || []).map((label, i) => ({ name: label, XP: r.data.series?.[0]?.values?.[i] || 0 }))
      setData(d)
    }).finally(() => setLoading(false))
  }, [user])

  return (
    <div className="min-h-screen bg-deepPurple text-white p-6 space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="bg-black/30 rounded-lg p-4">
        <h3 className="mb-2">XP Progress</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line type="monotone" dataKey="XP" stroke="#FF6E00" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {loading && <div className="mt-2 text-sm opacity-80">Loading analytics...</div>}
      </div>
    </div>
  )
}


