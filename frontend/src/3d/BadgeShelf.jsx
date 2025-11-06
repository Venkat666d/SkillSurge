import React from 'react'
import { Canvas } from '@react-three/fiber'

function Badge({ position = [0, 0, 0], color = '#FF6E00' }) {
  return (
    <mesh position={position}>
      <torusKnotGeometry args={[0.4, 0.15, 100, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

export default function BadgeShelf() {
  return (
    <div className="h-48 rounded overflow-hidden bg-black/40">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight />
        <Badge position={[-1.5, 0, 0]} />
        <Badge position={[0, 0, 0]} color="#FFD000" />
        <Badge position={[1.5, 0, 0]} color="#00FFC6" />
      </Canvas>
    </div>
  )
}



