import { useState } from 'react'
import { motion } from 'framer-motion'

const SEGMENTS = [
  { label: 'Sweet', color: '#FF9500', sub: ['Caramel', 'Fruity', 'Honey', 'Vanilla'], beverages: ['juice', 'smoothie', 'traditional'] },
  { label: 'Sour', color: '#39FF14', sub: ['Citrus', 'Fermented', 'Vinegar', 'Tart'], beverages: ['juice', 'traditional', 'soda'] },
  { label: 'Bitter', color: '#C8854A', sub: ['Roasted', 'Herbal', 'Tannic', 'Dark'], beverages: ['coffee', 'tea', 'energy'] },
  { label: 'Umami', color: '#A855F7', sub: ['Savory', 'Brothy', 'Mineral', 'Earthy'], beverages: ['tea', 'traditional', 'water'] },
  { label: 'Spicy', color: '#FF2D78', sub: ['Ginger', 'Pepper', 'Cinnamon', 'Chili'], beverages: ['traditional', 'juice', 'tea'] },
  { label: 'Floral', color: '#60C8FF', sub: ['Rose', 'Jasmine', 'Lavender', 'Elderflower'], beverages: ['tea', 'water', 'smoothie'] },
]

export default function FlavorWheel() {
  const [active, setActive] = useState(null)
  const cx = 200, cy = 200, r = 160, innerR = 70

  return (
    <section id="flavors" style={{ padding: '96px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            FLAVOR WHEEL
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>Click a segment to explore flavor profiles</p>
        </motion.div>

        <div style={{ display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <svg width={400} height={400} viewBox="0 0 400 400" style={{ maxWidth: '100%' }}>
            {SEGMENTS.map((seg, i) => {
              const total = SEGMENTS.length
              const startAngle = (i / total) * Math.PI * 2 - Math.PI / 2
              const endAngle = ((i + 1) / total) * Math.PI * 2 - Math.PI / 2
              const isActive = active?.label === seg.label
              const outerR = isActive ? r + 12 : r

              const x1 = cx + Math.cos(startAngle) * innerR
              const y1 = cy + Math.sin(startAngle) * innerR
              const x2 = cx + Math.cos(startAngle) * outerR
              const y2 = cy + Math.sin(startAngle) * outerR
              const x3 = cx + Math.cos(endAngle) * outerR
              const y3 = cy + Math.sin(endAngle) * outerR
              const x4 = cx + Math.cos(endAngle) * innerR
              const y4 = cy + Math.sin(endAngle) * innerR

              const midAngle = (startAngle + endAngle) / 2
              const labelR = (innerR + outerR) / 2
              const lx = cx + Math.cos(midAngle) * labelR
              const ly = cy + Math.sin(midAngle) * labelR

              return (
                <g key={seg.label} onClick={() => setActive(isActive ? null : seg)} style={{ cursor: 'pointer' }}>
                  <path
                    d={`M ${x1} ${y1} L ${x2} ${y2} A ${outerR} ${outerR} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerR} ${innerR} 0 0 0 ${x1} ${y1} Z`}
                    fill={isActive ? seg.color : `${seg.color}44`}
                    stroke={seg.color}
                    strokeWidth={isActive ? 2 : 1}
                    style={{ transition: 'all 0.3s', filter: isActive ? `drop-shadow(0 0 12px ${seg.color})` : 'none' }}
                  />
                  <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                    style={{ fontSize: 11, fill: isActive ? '#000' : seg.color, fontWeight: 700, fontFamily: '"DM Sans"', pointerEvents: 'none' }}>
                    {seg.label}
                  </text>
                </g>
              )
            })}
            {/* Center */}
            <circle cx={cx} cy={cy} r={innerR - 4} fill="rgba(4,4,10,0.9)" stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
            <text x={cx} y={cy - 8} textAnchor="middle" style={{ fontSize: 13, fill: 'var(--text-primary)', fontFamily: '"Bebas Neue"', letterSpacing: 2 }}>
              {active ? active.beverages.length : SEGMENTS.length}
            </text>
            <text x={cx} y={cy + 10} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: '"DM Sans"' }}>
              {active ? 'MATCHES' : 'PROFILES'}
            </text>
          </svg>

          {/* Detail panel */}
          <div style={{ flex: 1, minWidth: 220 }}>
            {active ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 style={{ color: active.color, fontSize: '1.8rem', fontFamily: '"Bebas Neue"', letterSpacing: '0.1em', marginBottom: 16 }}>
                  {active.label} Profile
                </h3>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 10, letterSpacing: '0.1em' }}>SUB-FLAVORS</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {active.sub.map(s => (
                      <span key={s} style={{
                        padding: '4px 12px', borderRadius: '50px',
                        background: `${active.color}22`, border: `1px solid ${active.color}44`,
                        color: active.color, fontSize: '0.8rem',
                      }}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 10, letterSpacing: '0.1em' }}>MATCHING BEVERAGES</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {active.beverages.map(b => (
                      <div key={b} style={{
                        padding: '8px 16px', borderRadius: 8,
                        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)', fontSize: '0.875rem', textTransform: 'capitalize',
                      }}>{b}</div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div style={{ color: 'var(--text-faint)', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>👆</div>
                <p style={{ fontSize: '0.9rem' }}>Select a flavor segment to explore matching beverages</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
