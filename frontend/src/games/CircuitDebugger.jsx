import React, { useMemo, useState } from 'react'

function evalGate(type, a, b) {
  switch(type){
    case 'AND': return a && b
    case 'OR': return a || b
    case 'XOR': return (!!a) !== (!!b)
    case 'NAND': return !(a && b)
    default: return false
  }
}

export default function CircuitDebugger({ onWin }) {
  const [gate, setGate] = useState('XOR')
  const [faulty, setFaulty] = useState(false)
  const truth = useMemo(()=>[
    [0,0],[0,1],[1,0],[1,1]
  ].map(([a,b])=>({ a, b, y: evalGate(gate, a, b) })), [gate])

  const check = () => {
    // Detect if gate is faulty by comparing to intended XOR
    const intended = (a,b)=> (a?1:0) !== (b?1:0)
    const mismatches = truth.filter(t => t.y !== intended(t.a, t.b)).length
    const isFaulty = mismatches>0
    setFaulty(isFaulty)
    if (!isFaulty && onWin) onWin({ score: 100 })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <label>Gate:</label>
        <select value={gate} onChange={(e)=>setGate(e.target.value)} className="text-black p-1 rounded">
          {['AND','OR','XOR','NAND'].map(g=> <option key={g} value={g}>{g}</option>)}
        </select>
        <button onClick={check} className="bg-neon text-black px-3 py-1 rounded">Test</button>
      </div>
      <table className="text-sm w-full">
        <thead><tr className="opacity-80"><th className="text-left">A</th><th className="text-left">B</th><th className="text-left">Y</th></tr></thead>
        <tbody>
          {truth.map((t,i)=>(
            <tr key={i}><td>{t.a}</td><td>{t.b}</td><td>{t.y?1:0}</td></tr>
          ))}
        </tbody>
      </table>
      {faulty ? <div className="text-red-400">Fault detected vs XOR truth table. Pick correct gate.</div> : null}
    </div>
  )
}


