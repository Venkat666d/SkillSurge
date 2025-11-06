import React, { useMemo, useState } from 'react'

function coverageScore(n, sensors) {
  const covered = new Set()
  const radius = 2
  sensors.forEach(([r,c])=>{
    for (let i=-radius;i<=radius;i++)
      for (let j=-radius;j<=radius;j++){
        const nr=r+i, nc=c+j
        if (nr>=0&&nc>=0&&nr<n&&nc<n && Math.abs(i)+Math.abs(j)<=radius) covered.add(`${nr},${nc}`)
      }
  })
  return Math.round((covered.size/(n*n))*100)
}

export default function MeshRunner({ onWin }) {
  const n=10
  const [sensors, setSensors] = useState([[2,2],[7,7]])
  const score = useMemo(()=>coverageScore(n, sensors), [n, sensors])

  const addSensor = () => {
    const r=Math.floor(Math.random()*n), c=Math.floor(Math.random()*n)
    setSensors([...sensors,[r,c]])
  }
  const submit = () => { if (score>=70 && onWin) onWin({ score }) }

  return (
    <div className="space-y-2">
      <div className="grid" style={{gridTemplateColumns:`repeat(${n}, 1fr)`}}>
        {Array.from({length:n}).map((_,r)=>Array.from({length:n}).map((_,c)=>{
          const has = sensors.some(([sr,sc])=>sr===r&&sc===c)
          return <div key={`${r}-${c}`} className={`h-5 border border-black/30 ${has? 'bg-neon':'bg-black/40'}`}></div>
        }))}
      </div>
      <div className="flex gap-2 items-center">
        <button onClick={addSensor} className="bg-black/40 px-3 py-1 rounded">Add Sensor</button>
        <button onClick={submit} className="bg-neon text-black px-3 py-1 rounded">Submit</button>
        <div className="text-sm opacity-80">Coverage: {score}% (target 70%)</div>
      </div>
    </div>
  )
}


