import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, Environment } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { Vector2 } from 'three'
import ReflectivePlane from './ReflectivePlane'

export default function BeverageScene({ scrollProgress, currentBev }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <fog attach="fog" color="#04040A" near={8} far={25} />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color={currentBev?.color || '#60C8FF'} />
      <pointLight position={[-10, -5, -5]} intensity={0.5} color="#0080ff" />

      <Suspense fallback={null}>
        <Environment preset="city" />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade />
        <ReflectivePlane />
        <EffectComposer>
          <Bloom luminanceThreshold={0.78} intensity={0.55} mipmapBlur />
          <ChromaticAberration offset={new Vector2(0.00045, 0.00045)} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}
