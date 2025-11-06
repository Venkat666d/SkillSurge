import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/api/courses`).then((r) => setCourses(r.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-deepPurple text-white p-6">
      <h2 className="text-2xl font-semibold mb-4">Courses</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => (
            <div key={`${c.branch}-${c.semester}`} className="bg-black/30 rounded p-4">
              <div className="text-neon font-semibold">{c.branch} - Sem {c.semester}</div>
              <div className="text-sm opacity-80">{c.subjects?.length || 0} subjects</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}



