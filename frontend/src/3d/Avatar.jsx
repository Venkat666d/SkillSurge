import React from 'react'
import { Canvas } from '@react-three/fiber'

function AvatarMesh() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#9b5de5" />
    </mesh>
  )
}

export default function Avatar() {
  return (
    <div className="h-48 rounded overflow-hidden bg-black/40">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight />
        <AvatarMesh />
      </Canvas>
    </div>
  )
}



