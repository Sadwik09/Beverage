import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

function SodaBubbles() {
  const ref = useRef()
  const count = 300
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = Math.random() * 0.5
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 3
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += 0.008
      if (pos.array[i * 3 + 1] > 1.5) pos.array[i * 3 + 1] = -1.5
    }
    pos.needsUpdate = true
    ref.current.material.opacity = 0.6 + Math.sin(clock.elapsedTime * 2) * 0.2
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#00CFFF" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function CoffeeSteam() {
  const ref = useRef()
  const count = 80
  const data = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 0.6,
      y: 1.2 + Math.random() * 0.5,
      z: (Math.random() - 0.5) * 0.6,
      speed: 0.003 + Math.random() * 0.004,
      offset: Math.random() * Math.PI * 2,
    }))
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    data.forEach((p, i) => {
      p.y += p.speed
      if (p.y > 2.5) { p.y = 1.2; p.x = (Math.random() - 0.5) * 0.6 }
      pos.array[i * 3] = p.x + Math.sin(clock.elapsedTime + p.offset) * 0.08
      pos.array[i * 3 + 1] = p.y
      pos.array[i * 3 + 2] = p.z
    })
    pos.needsUpdate = true
  })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    data.forEach((p, i) => { arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z })
    return arr
  }, [data])

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#C8854A" transparent opacity={0.35} sizeAttenuation />
    </points>
  )
}

function JuicePulp() {
  const ref = useRef()
  const count = 50
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = 0.2 + Math.random() * 0.35
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 2.4
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.elapsedTime * 0.15
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#FF9500" transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

function EnergyLines() {
  const ref = useRef()
  const count = 200
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 6)
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 4
      const y = (Math.random() - 0.5) * 4
      const z = (Math.random() - 0.5) * 4
      arr[i * 6] = x; arr[i * 6 + 1] = y; arr[i * 6 + 2] = z
      arr[i * 6 + 3] = x + (Math.random() - 0.5) * 0.5
      arr[i * 6 + 4] = y + (Math.random() - 0.5) * 0.5
      arr[i * 6 + 5] = z + (Math.random() - 0.5) * 0.5
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.material.opacity = 0.3 + Math.abs(Math.sin(clock.elapsedTime * 4)) * 0.5
  })

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#39FF14" transparent opacity={0.6} />
    </lineSegments>
  )
}

function TeaSteam() {
  const ref = useRef()
  const count = 60
  const data = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 0.5,
      y: 1.0 + Math.random() * 0.4,
      z: (Math.random() - 0.5) * 0.5,
      speed: 0.002 + Math.random() * 0.003,
      offset: Math.random() * Math.PI * 2,
    }))
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    data.forEach((p, i) => {
      p.y += p.speed
      if (p.y > 2.2) { p.y = 1.0; p.x = (Math.random() - 0.5) * 0.5 }
      pos.array[i * 3] = p.x + Math.sin(clock.elapsedTime * 0.8 + p.offset) * 0.06
      pos.array[i * 3 + 1] = p.y
      pos.array[i * 3 + 2] = p.z
    })
    pos.needsUpdate = true
  })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    data.forEach((p, i) => { arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z })
    return arr
  }, [data])

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#E8C99E" transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}

function SmoothieSwirl() {
  const ref = useRef()
  const count = 100
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 4
      const r = 0.3 + (i / count) * 0.3
      const y = (i / count) * 2.5 - 1.2
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.elapsedTime * 0.3
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      const wave = Math.sin(clock.elapsedTime * 2 + i * 0.1) * 0.05
      pos.array[i * 3] += wave
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#A855F7" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function WaterDroplets() {
  const ref = useRef()
  const count = 40
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const r = Math.random() * 0.6
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 2.8
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] -= 0.01
      if (pos.array[i * 3 + 1] < -1.4) pos.array[i * 3 + 1] = 1.4
    }
    pos.needsUpdate = true
    ref.current.material.opacity = 0.5 + Math.sin(clock.elapsedTime * 3) * 0.2
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#60C8FF" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function TraditionalOrbs() {
  const ref = useRef()
  const count = 30
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 3
      arr[i * 3 + 1] = (Math.random() - 0.5) * 3
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += Math.sin(clock.elapsedTime * 0.5 + i) * 0.002
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#E8C99E" transparent opacity={0.25} sizeAttenuation />
    </points>
  )
}

export default function ParticleSystem({ type }) {
  if (type === 'soda') return <SodaBubbles />
  if (type === 'coffee') return <CoffeeSteam />
  if (type === 'juice') return <JuicePulp />
  if (type === 'energy') return <EnergyLines />
  if (type === 'traditional') return <TraditionalOrbs />
  if (type === 'tea') return <TeaSteam />
  if (type === 'smoothie') return <SmoothieSwirl />
  if (type === 'water') return <WaterDroplets />
  return null
}
