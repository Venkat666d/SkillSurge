import React, { useMemo, useState } from 'react'

// Simple truss check: ensure every node has degree >=2 and total span connected
function isStable(nodes, edges) {
  if (nodes.length===0) return false
  const adj = new Map(nodes.map((n,i)=>[i, new Set()]))
  edges.forEach(([a,b])=>{ adj.get(a).add(b); adj.get(b).add(a) })
  // degree >=2
  if (nodes.some((_,i)=> adj.get(i).size<2)) return false
  // connected
  const seen=new Set([0]); const stack=[0]
  while (stack.length){ const v=stack.pop(); for (const w of adj.get(v)) if(!seen.has(w)){ seen.add(w); stack.push(w) } }
  return seen.size===nodes.length
}

export default function BridgeBuilder({ onWin }) {
  const [nodes, setNodes] = useState(()=> Array.from({length:6}, (_,i)=>({ x:i*20, y: (i%2?10:0) })))
  const [edges, setEdges] = useState([[0,1],[1,2],[2,3],[3,4],[4,5]])
  const [from, setFrom] = useState(0)
  const addEdge = () => {
    const to = (from+2) % nodes.length
    if (!edges.find(e=> (e[0]===from && e[1]===to) || (e[0]===to && e[1]===from))) {
      setEdges([...edges, [from, to]])
    }
    setFrom((from+1)%nodes.length)
  }
  const stable = isStable(nodes, edges)
  const submit = () => { if (stable && onWin) onWin({ score: 120 }) }

  return (
    <div className="space-y-2">
      <div className="bg-black/40 p-3 rounded">
        <svg width="100%" height="160" viewBox="0 0 120 60">
          {edges.map(([a,b],i)=> (
            <line key={i} x1={nodes[a].x/2} y1={30-nodes[a].y/2} x2={nodes[b].x/2} y2={30-nodes[b].y/2} stroke={stable? '#00FFC6':'#FF6E00'} strokeWidth="2" />
          ))}
          {nodes.map((n,i)=> (
            <circle key={i} cx={n.x/2} cy={30-n.y/2} r="2" fill="#fff" />
          ))}
        </svg>
      </div>
      <div className="flex gap-2">
        <button onClick={addEdge} className="bg-black/40 px-3 py-1 rounded">Add diagonal</button>
        <button onClick={submit} className="bg-neon text-black px-3 py-1 rounded">Test Load</button>
      </div>
      <div className="text-sm">Status: {stable? 'Stable ✅':'Unstable ❌'}</div>
    </div>
  )
}


