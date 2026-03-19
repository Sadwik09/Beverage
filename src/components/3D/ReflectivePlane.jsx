import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function ReflectivePlane() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) ref.current.material.opacity = 0.08 + Math.sin(clock.elapsedTime * 0.5) * 0.02
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#080812" transparent opacity={0.1} metalness={0.8} roughness={0.2} />
    </mesh>
  )
}
