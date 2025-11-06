import React, { useMemo, useState } from 'react'

function buildGrid(n=8) {
  const grid = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  // add random walls
  for (let i=0;i<n*n*0.15;i++) {
    const r = Math.floor(Math.random()*n), c = Math.floor(Math.random()*n)
    if ((r===0&&c===0) || (r===n-1&&c===n-1)) continue
    grid[r][c] = 1
  }
  return grid
}

function bfs(grid) {
  const n = grid.length
  const q = [[0,0]]
  const prev = Array.from({length:n},()=>Array.from({length:n},()=>null))
  const seen = new Set(['0,0'])
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
  while (q.length) {
    const [r,c] = q.shift()
    if (r===n-1 && c===n-1) break
    for (const [dr,dc] of dirs) {
      const nr=r+dr,nc=c+dc
      if (nr<0||nc<0||nr>=n||nc>=n) continue
      if (grid[nr][nc]===1) continue
      const k=`${nr},${nc}`
      if (seen.has(k)) continue
      seen.add(k)
      prev[nr][nc]=[r,c]
      q.push([nr,nc])
    }
  }
  // reconstruct
  const path=[]
  let cur=[n-1,n-1]
  if (!prev[cur[0]][cur[1]] && !(cur[0]===0&&cur[1]===0)) return null
  while (cur) {
    path.push(cur)
    const p=prev[cur[0]][cur[1]]
    cur=p
  }
  return path.reverse()
}

export default function PacketRouter({ onWin }) {
  const [n] = useState(10)
  const [grid, setGrid] = useState(() => buildGrid(n))
  const [path, setPath] = useState(null)

  const solve = () => {
    const p = bfs(grid)
    setPath(p)
    if (p && onWin) onWin({ score: Math.max(0, 200 - p.length) })
  }

  const reset = () => { setGrid(buildGrid(n)); setPath(null) }

  return (
    <div className="space-y-2">
      <div className="grid" style={{gridTemplateColumns:`repeat(${n}, 1fr)`}}>
        {grid.map((row, r) => row.map((cell, c) => {
          const inPath = path?.some(([pr,pc]) => pr===r && pc===c)
          const isStart = r===0 && c===0
          const isEnd = r===n-1 && c===n-1
          return (
            <div key={`${r}-${c}`} className={`h-6 border border-black/30 ${cell? 'bg-black':'bg-gray-700'} ${inPath? 'bg-neon !border-neon':''} ${isStart||isEnd? 'outline outline-2 outline-white':''}`}></div>
          )
        }))}
      </div>
      <div className="flex gap-2">
        <button onClick={solve} className="bg-neon text-black px-3 py-1 rounded">Solve (BFS)</button>
        <button onClick={reset} className="bg-black/40 px-3 py-1 rounded">Reset</button>
      </div>
    </div>
  )
}


