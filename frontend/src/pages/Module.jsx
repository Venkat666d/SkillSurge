import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../lib/api'

export default function ModulePage() {
  const { id } = useParams()
  const [mod, setMod] = useState(null)
  const [question, setQuestion] = useState('Explain the key idea in this module')
  const [answer, setAnswer] = useState('')

  useEffect(() => {
    if (!id) return
    api.get(`/api/modules/${id}`).then((r) => setMod(r.data)).catch(() => setMod(null))
  }, [id])

  const ask = async () => {
    setAnswer('Thinking...')
    try {
      const r = await api.post('/api/ai/chat', { userId: 'me', moduleId: id, question, mode: 'help' })
      setAnswer(r.data.answer)
    } catch (e) {
      setAnswer('AI unavailable')
    }
  }

  return (
    <div className="min-h-screen bg-deepPurple text-white p-6 space-y-4">
      <h2 className="text-2xl font-semibold">{mod?.title || 'Module'}</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-black/30 p-4 rounded">
          <h3 className="font-semibold mb-2">Lectures</h3>
          <ul className="list-disc ml-5 space-y-1">
            {(mod?.lectures || []).map((l, i) => (<li key={i}>{l.title}</li>))}
          </ul>
        </div>
        <div className="bg-black/30 p-4 rounded">
          <h3 className="font-semibold mb-2">AI Help</h3>
          <textarea className="w-full p-2 rounded text-black" rows={3} value={question} onChange={(e)=>setQuestion(e.target.value)} />
          <button onClick={ask} className="mt-2 bg-neon text-black px-3 py-1 rounded">Ask</button>
          <div className="mt-2 whitespace-pre-wrap text-sm">{answer}</div>
        </div>
      </div>
      <div className="bg-black/30 p-4 rounded">
        <h3 className="font-semibold mb-2">Quiz</h3>
        <div className="opacity-80">{(mod?.quizzes || []).length} questions available</div>
      </div>
    </div>
  )
}


