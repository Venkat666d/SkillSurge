import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function SpinningBox() {
  return (
    <mesh rotation={[0.4, 0.6, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#FF6E00" />
    </mesh>
  )
}

export default function VaultScene() {
  return (
    <div className="h-80 rounded overflow-hidden bg-black/40">
      <Canvas camera={{ position: [4, 4, 4] }}>
        <ambientLight />
        <pointLight position={[10, 10, 10]} />
        <SpinningBox />
        <OrbitControls />
      </Canvas>
    </div>
  )
}



