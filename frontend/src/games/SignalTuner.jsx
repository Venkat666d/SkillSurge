import React, { useMemo, useState } from 'react'

function generateSignal(N=256, noise=0.5) {
  const out = []
  for (let i=0;i<N;i++) {
    const t=i/N
    const s = Math.sin(2*Math.PI*3*t) + 0.5*Math.sin(2*Math.PI*7*t)
    out.push(s + (Math.random()-0.5)*noise)
  }
  return out
}

function lowPass(data, alpha) {
  let y=0
  return data.map((x, i) => {
    y = alpha*x + (1-alpha)*y
    return y
  })
}

function snr(clean, noisy) {
  const ps = clean.reduce((a,x)=>a+x*x,0)/clean.length
  const err = clean.map((x,i)=>x-noisy[i])
  const pn = err.reduce((a,x)=>a+x*x,0)/err.length
  return 10*Math.log10(ps/(pn+1e-9))
}

export default function SignalTuner({ onWin }) {
  const clean = useMemo(()=>generateSignal(256, 0), [])
  const [noise, setNoise] = useState(0.6)
  const [alpha, setAlpha] = useState(0.2)
  const noisy = useMemo(()=>generateSignal(256, noise), [noise])
  const filtered = useMemo(()=>lowPass(noisy, alpha), [noisy, alpha])
  const score = useMemo(()=>snr(clean, filtered), [clean, filtered])

  const target = 8 // dB
  const tryWin = () => { if (score >= target && onWin) onWin({ score: Math.round(score*10) }) }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <label>Noise: {noise.toFixed(2)}</label>
        <input type="range" min="0" max="1" step="0.05" value={noise} onChange={(e)=>setNoise(Number(e.target.value))} />
      </div>
      <div className="flex items-center gap-4">
        <label>LP alpha: {alpha.toFixed(2)}</label>
        <input type="range" min="0.05" max="0.95" step="0.05" value={alpha} onChange={(e)=>setAlpha(Number(e.target.value))} />
      </div>
      <div className="text-sm opacity-80">SNR: {score.toFixed(2)} dB (target {target} dB)</div>
      <button onClick={tryWin} className="bg-neon text-black px-3 py-1 rounded">Submit</button>
      <div className="text-xs opacity-70">Adjust noise and alpha to improve SNR beyond target.</div>
    </div>
  )
}


