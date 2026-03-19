import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function makeCanvasTexture(name, color) {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = `${color}22`
  ctx.fillRect(0, 0, 512, 256)
  ctx.strokeStyle = `${color}88`
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, 508, 252)
  ctx.fillStyle = '#F0EEEA'
  ctx.font = 'bold 52px "Bebas Neue", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(name.toUpperCase(), 256, 128)
  return new THREE.CanvasTexture(canvas)
}

export default function BeverageBottle({ currentBev, scrollProgress }) {
  const groupRef = useRef()
  const liquidRef = useRef()
  const labelRef = useRef()

  const accentColor = currentBev?.color || '#60C8FF'

  const labelTexture = useMemo(
    () => makeCanvasTexture(currentBev?.name || 'Beverage', accentColor),
    [currentBev?.name, accentColor]
  )

  const condensation = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * Math.PI * 2 + Math.random()
      const y = (Math.random() - 0.5) * 2.5
      return { x: Math.cos(angle) * 0.66, y, z: Math.sin(angle) * 0.66 }
    })
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += 0.003
    if (liquidRef.current) {
      liquidRef.current.material.emissiveIntensity =
        (currentBev?.emissive || 0.3) + Math.sin(clock.elapsedTime * 1.5) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {/* Bottle body */}
      <mesh>
        <cylinderGeometry args={[0.6, 0.8, 3, 64, 1, true]} />
        <meshPhysicalMaterial
          transmission={0.92}
          roughness={0.04}
          metalness={0.08}
          ior={1.5}
          thickness={0.5}
          envMapIntensity={2}
          side={THREE.DoubleSide}
          transparent
        />
      </mesh>

      {/* Bottle cap */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.62, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          transmission={0.85}
          roughness={0.1}
          metalness={0.15}
          color={accentColor}
          transparent
        />
      </mesh>

      {/* Liquid fill */}
      <mesh ref={liquidRef} position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.55, 0.73, 2.4, 64]} />
        <meshPhysicalMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={currentBev?.emissive || 0.3}
          transmission={0.6}
          roughness={0.05}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Label band */}
      <mesh ref={labelRef}>
        <cylinderGeometry args={[0.65, 0.65, 0.8, 64]} />
        <meshStandardMaterial map={labelTexture} transparent opacity={0.9} />
      </mesh>

      {/* Condensation drops */}
      {condensation.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.018, 8, 8]} />
          <meshPhysicalMaterial
            transmission={0.9}
            roughness={0.1}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}
