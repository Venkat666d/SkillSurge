import React, { useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Particles() {
  const positions = useMemo(() => {
    const arr = new Float32Array(1000 * 3)
    for (let i = 0; i < 1000; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return arr
  }, [])

  const ref = React.useRef()
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.getElapsedTime() * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FF6E00" />
    </points>
  )
}

export default function BackgroundParticles() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight />
        <Particles />
      </Canvas>
    </div>
  )
}


