import React, { useState } from 'react'
import Editor from '@monaco-editor/react'
import axios from 'axios'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export default function Arena() {
  const [code, setCode] = useState('// write code here')
  const [output, setOutput] = useState('')
  const run = async () => {
    setOutput('Running...')
    try {
      const r = await axios.post(`${API}/api/compile/run`, { language: 63, source: code })
      setOutput(r.data.stdout || r.data.stderr || 'No output')
    } catch (e) {
      setOutput('Error running code')
    }
  }
  return (
    <div className="min-h-screen bg-deepPurple text-white p-4">
      <h2 className="text-2xl font-semibold mb-3">Code Arena</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-black/30 rounded overflow-hidden">
          <Editor height="60vh" defaultLanguage="javascript" value={code} onChange={(v) => setCode(v || '')} theme="vs-dark" />
        </div>
        <div className="bg-black/30 rounded p-3">
          <button onClick={run} className="bg-neon text-black px-3 py-1 rounded">Run</button>
          <pre className="mt-3 whitespace-pre-wrap">{output}</pre>
        </div>
      </div>
    </div>
  )
}



