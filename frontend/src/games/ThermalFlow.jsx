import React, { useEffect, useState } from 'react'

function step(grid) {
  const n = grid.length, m = grid[0].length
  const out = grid.map(row=>row.slice())
  for (let r=1;r<n-1;r++)
    for (let c=1;c<m-1;c++)
      out[r][c] = 0.25*(grid[r-1][c]+grid[r+1][c]+grid[r][c-1]+grid[r][c+1])
  return out
}

export default function ThermalFlow({ onWin }) {
  const n=12, m=12
  const [grid, setGrid] = useState(()=>{
    const g = Array.from({length:n},()=>Array.from({length:m},()=>0))
    // set hot source left, cold sink right
    for (let r=0;r<n;r++){ g[r][0]=1; g[r][m-1]=0 }
    return g
  })
  const [iters, setIters] = useState(0)

  useEffect(()=>{
    const id = setInterval(()=>{ setGrid(g=>step(g)); setIters(i=>i+1) }, 200)
    return ()=>clearInterval(id)
  },[])

  useEffect(()=>{
    if (iters>20 && onWin) onWin({ score: 80 })
  }, [iters, onWin])

  return (
    <div className="space-y-2">
      <div className="grid" style={{gridTemplateColumns:`repeat(${m}, 1fr)`}}>
        {grid.map((row, r)=> row.map((v,c)=>{
          const heat = Math.max(0, Math.min(1, v))
          const color = `rgba(255, 110, 0, ${heat})`
          return <div key={`${r}-${c}`} className="h-4 border border-black/30" style={{backgroundColor: color}}></div>
        }))}
      </div>
      <div className="text-sm opacity-80">Iterations: {iters} (stabilize to win)</div>
    </div>
  )
}


