import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SEASONAL_DRINKS } from '../../data/nutrition'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const SEASONS = {
  winter: { months: [12,1,2], color: '#60C8FF' },
  spring: { months: [3,4,5], color: '#39FF14' },
  summer: { months: [6,7,8], color: '#FF9500' },
  fall:   { months: [9,10,11], color: '#C8854A' },
}

function getSeasonColor(month) {
  for (const [, s] of Object.entries(SEASONS)) {
    if (s.months.includes(month)) return s.color
  }
  return '#60C8FF'
}

export default function SeasonalCalendar() {
  const [active, setActive] = useState(null)
  const currentMonth = new Date().getMonth() + 1
  const cx = 200, cy = 200, r = 160, innerR = 80

  return (
    <section style={{ padding: '96px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            SEASONAL CALENDAR
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>The right drink for every season</p>
        </motion.div>

        <div style={{ display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <svg width={400} height={400} viewBox="0 0 400 400" style={{ maxWidth: '100%' }}>
            {MONTHS.map((month, i) => {
              const monthNum = i + 1
              const total = 12
              const startAngle = (i / total) * Math.PI * 2 - Math.PI / 2
              const endAngle = ((i + 1) / total) * Math.PI * 2 - Math.PI / 2
              const isActive = active === monthNum
              const isCurrent = monthNum === currentMonth
              const color = getSeasonColor(monthNum)
              const outerR = isActive ? r + 10 : r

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
                <g key={month} onClick={() => setActive(isActive ? null : monthNum)} style={{ cursor: 'pointer' }}>
                  <path
                    d={`M ${x1} ${y1} L ${x2} ${y2} A ${outerR} ${outerR} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerR} ${innerR} 0 0 0 ${x1} ${y1} Z`}
                    fill={isActive ? color : `${color}33`}
                    stroke={isCurrent ? color : `${color}66`}
                    strokeWidth={isCurrent ? 2 : 0.5}
                    style={{ transition: 'all 0.3s', filter: isCurrent ? `drop-shadow(0 0 6px ${color})` : 'none' }}
                  />
                  <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
                    style={{ fontSize: 10, fill: isActive ? '#000' : 'rgba(255,255,255,0.7)', fontFamily: '"DM Sans"', fontWeight: 600, pointerEvents: 'none' }}>
                    {month}
                  </text>
                  {isCurrent && (
                    <circle cx={lx} cy={ly - 14} r="3" fill={color}>
                      <animate attributeName="r" values="3;5;3" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              )
            })}
            <circle cx={cx} cy={cy} r={innerR - 4} fill="rgba(4,4,10,0.9)" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
            <text x={cx} y={cy - 6} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--text-primary)', fontFamily: '"Bebas Neue"', letterSpacing: 2 }}>
              {active ? MONTHS[active - 1].toUpperCase() : 'YEAR'}
            </text>
            <text x={cx} y={cy + 10} textAnchor="middle" style={{ fontSize: 8, fill: 'var(--text-muted)', fontFamily: '"DM Sans"' }}>
              {active ? 'DRINKS' : 'ROUND'}
            </text>
          </svg>

          {/* Detail panel */}
          <div style={{ flex: 1, minWidth: 240 }}>
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h3 style={{ color: getSeasonColor(active), fontSize: '1.8rem', fontFamily: '"Bebas Neue"', letterSpacing: '0.1em', marginBottom: 20 }}>
                    {MONTHS[active - 1]} Drinks
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {(SEASONAL_DRINKS[active] || []).map(drink => (
                      <div key={drink.name} style={{
                        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                        borderRadius: 12, padding: '16px 20px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                          <span style={{ fontSize: '1.5rem' }}>{drink.emoji}</span>
                          <span style={{ fontWeight: 700 }}>{drink.name}</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>{drink.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--text-faint)', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 12 }}>📅</div>
                  <p style={{ fontSize: '0.9rem' }}>Select a month to see seasonal drink recommendations</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
