import { useEffect, useRef } from 'react'
import { useInView } from '../../hooks/useInView'

export default function AnimatedCounter({ target, prefix = '', suffix = '', decimals = 0, duration = 2000 }) {
  const [ref, inView] = useInView()
  const numRef = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current || !numRef.current) return
    started.current = true
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      // Ease-out cubic for smooth deceleration
      const ease = 1 - Math.pow(1 - t, 3)
      const val = (target * ease).toFixed(decimals)
      numRef.current.textContent = prefix + Number(val).toLocaleString() + suffix
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, prefix, suffix, decimals, duration])

  return (
    <span ref={ref}>
      <span ref={numRef}>{prefix}0{suffix}</span>
    </span>
  )
}
