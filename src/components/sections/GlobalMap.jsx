import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GLOBAL_ORIGINS } from '../../data/nutrition'

const FLOW_LINKS = [
  ['mexico', 'brazil'],
  ['ethiopia', 'india'],
  ['india', 'china'],
  ['china', 'japan'],
  ['ethiopia', 'china'],
]

function makeFlowPath(from, to) {
  const midX = (from.x + to.x) / 2
  const midY = (from.y + to.y) / 2
  const dx = to.x - from.x
  const dy = to.y - from.y
  const normalX = -dy
  const normalY = dx
  const magnitude = Math.sqrt((normalX * normalX) + (normalY * normalY)) || 1
  const curveStrength = 4.5
  const controlX = midX + (normalX / magnitude) * curveStrength
  const controlY = midY + (normalY / magnitude) * curveStrength
  return `M ${from.x},${from.y} Q ${controlX},${controlY} ${to.x},${to.y}`
}

export default function GlobalMap() {
  const [tooltip, setTooltip] = useState(null)
  const activeId = tooltip?.id || 'india'
  const originsById = GLOBAL_ORIGINS.reduce((acc, origin) => {
    acc[origin.id] = origin
    return acc
  }, {})

  return (
    <section id="origins" style={{ padding: '96px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            GLOBAL ORIGINS
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>
            Where the world&apos;s greatest beverages were born
          </p>
        </motion.div>

        <div style={{
          position: 'relative',
          borderRadius: 20,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.14)',
          background: 'radial-gradient(120% 100% at 50% 0%, rgba(34,53,92,0.18) 0%, rgba(5,8,18,0.88) 52%, rgba(4,6,14,0.96) 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 56px rgba(0,0,0,0.4)',
        }}>
          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(98,167,255,0.12), transparent 55%)',
              pointerEvents: 'none',
            }}
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '36%',
              background: 'linear-gradient(90deg, rgba(118,181,255,0), rgba(118,181,255,0.16), rgba(118,181,255,0))',
              filter: 'blur(8px)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
            animate={{ x: ['-40%', '240%'] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
          />

          {/* Simplified SVG world map */}
          <svg viewBox="0 0 100 60" style={{ width: '100%', display: 'block', background: 'transparent' }}>
            <defs>
              <pattern id="tech-grid" width="4" height="4" patternUnits="userSpaceOnUse">
                <path d="M 4 0 L 0 0 0 4" fill="none" stroke="rgba(140,176,255,0.14)" strokeWidth="0.08" />
              </pattern>
              <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="0.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect x="0" y="0" width="100" height="60" fill="url(#tech-grid)" />

            {/* Continent shapes (simplified) */}
            <g fill="rgba(248,252,255,0.08)" stroke="rgba(186,210,255,0.2)" strokeWidth="0.18">
              {/* North America */}
              <path d="M 8,12 L 28,10 L 30,25 L 22,35 L 12,30 Z" />
              {/* South America */}
              <path d="M 20,38 L 30,36 L 32,55 L 22,56 Z" />
              {/* Europe */}
              <path d="M 44,10 L 56,10 L 58,22 L 44,22 Z" />
              {/* Africa */}
              <path d="M 46,24 L 58,24 L 56,50 L 46,50 Z" />
              {/* Asia */}
              <path d="M 58,8 L 88,8 L 88,38 L 58,38 Z" />
              {/* Australia */}
              <path d="M 74,42 L 88,42 L 88,54 L 74,54 Z" />
            </g>

            {/* Data routes */}
            <g>
              {FLOW_LINKS.map(([fromId, toId], index) => {
                const from = originsById[fromId]
                const to = originsById[toId]
                if (!from || !to) return null

                const isActive = from.id === activeId || to.id === activeId
                const path = makeFlowPath(from, to)

                return (
                  <g key={`${fromId}-${toId}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke={isActive ? 'rgba(173,220,255,0.82)' : 'rgba(173,220,255,0.3)'}
                      strokeWidth={isActive ? 0.36 : 0.2}
                      strokeDasharray="0.8 0.8"
                    />
                    <circle r="0.5" fill={isActive ? '#E9F7FF' : 'rgba(233,247,255,0.7)'}>
                      <animateMotion
                        path={path}
                        dur={`${3.6 + (index * 0.4)}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )
              })}
            </g>

            {/* Origin dots */}
            {GLOBAL_ORIGINS.map((origin) => (
              <g key={origin.id}
                style={{ cursor: 'pointer' }}
                onClick={() => setTooltip(tooltip?.id === origin.id ? null : origin)}
              >
                {/* Pulse rings */}
                <circle cx={origin.x} cy={origin.y} r="2.2" fill="none" stroke={tooltip?.id === origin.id ? '#fff' : 'rgba(255,255,255,0.34)'} strokeWidth="0.25">
                  <animate attributeName="r" values="2.2;4.8;2.2" dur="2.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.9;0;0.9" dur="2.6s" repeatCount="indefinite" />
                </circle>
                <circle cx={origin.x} cy={origin.y} r="1.3" filter="url(#nodeGlow)" fill={tooltip?.id === origin.id ? '#ffffff' : 'rgba(230,242,255,0.82)'} />
                <text x={origin.x + 1.5} y={origin.y - 1.5} style={{ fontSize: 2.35, fill: 'rgba(237,246,255,0.84)', fontFamily: '"DM Sans"', fontWeight: 600 }}>
                  {origin.beverage}
                </text>
              </g>
            ))}
          </svg>

          {/* Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                style={{
                  position: 'absolute', bottom: 16, left: 16, right: 16,
                  background: 'rgba(4,4,10,0.95)', backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(174,211,255,0.35)', borderRadius: 12,
                  padding: '16px 20px', maxWidth: 400,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>
                      {tooltip.beverage} · {tooltip.name}
                    </div>
                    <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: 8 }}>
                      {tooltip.year}
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>{tooltip.story}</p>
                  </div>
                  <button onClick={() => setTooltip(null)} style={{
                    background: 'none', border: 'none', color: 'var(--text-muted)',
                    cursor: 'pointer', fontSize: '1.2rem', padding: '0 0 0 12px',
                  }}>×</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 24, justifyContent: 'center' }}>
          {GLOBAL_ORIGINS.map(o => (
            <button key={o.id} onClick={() => setTooltip(tooltip?.id === o.id ? null : o)} style={{
              background: tooltip?.id === o.id ? 'rgba(124,175,255,0.16)' : 'var(--bg-card)',
              border: tooltip?.id === o.id ? '1px solid rgba(173,220,255,0.55)' : '1px solid var(--border-subtle)',
              borderRadius: '50px', padding: '6px 16px', cursor: 'pointer',
              color: tooltip?.id === o.id ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '0.8rem', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--border-glow)'; e.target.style.color = 'var(--text-primary)' }}
              onMouseLeave={e => {
                if (tooltip?.id === o.id) {
                  e.target.style.borderColor = 'rgba(173,220,255,0.55)'
                  e.target.style.color = 'var(--text-primary)'
                } else {
                  e.target.style.borderColor = 'var(--border-subtle)'
                  e.target.style.color = 'var(--text-muted)'
                }
              }}
            >
              📍 {o.beverage}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
