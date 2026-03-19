import { useScrollProgress } from '../../hooks/useScrollProgress'
import { SECTION_SCROLL_MAP } from '../../data/beverages'
import { lerpColor } from '../../utils/colorInterpolate'

export default function ScrollProgress() {
  const progress = useScrollProgress()

  const sections = SECTION_SCROLL_MAP
  let color = sections[0].color
  for (let i = sections.length - 1; i >= 0; i--) {
    if (progress >= sections[i].progress) {
      const next = sections[i + 1]
      if (next) {
        const t = (progress - sections[i].progress) / (next.progress - sections[i].progress)
        color = lerpColor(sections[i].color, next.color, Math.min(t, 1))
      } else {
        color = sections[i].color
      }
      break
    }
  }

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '2px',
      zIndex: 999, background: 'rgba(255,255,255,0.05)',
    }}>
      <div style={{
        height: '100%',
        width: `${progress * 100}%`,
        background: color,
        transition: 'background-color 0.5s ease, width 0.1s ease-out',
        boxShadow: `0 0 12px ${color}, 0 0 24px ${color}66`,
      }} />
    </div>
  )
}
