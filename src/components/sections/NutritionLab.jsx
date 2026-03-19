import { useState } from 'react'
import { motion } from 'framer-motion'
import { BEVERAGES } from '../../data/beverages'
import { NUTRITION_DATA, NUTRITION_METRICS } from '../../data/nutrition'
import { useInView } from '../../hooks/useInView'

function Bar({ value, max, color, label, unit, animate }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.8rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <span className="font-mono" style={{ color }}>{value} {unit}</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animate ? `${pct}%` : 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          style={{ height: '100%', background: color, borderRadius: 3, boxShadow: `0 0 8px ${color}66` }}
        />
      </div>
    </div>
  )
}

export default function NutritionLab() {
  const [bevA, setBevA] = useState('juice')
  const [bevB, setBevB] = useState('coffee')
  const [ref, inView] = useInView()

  const dataA = NUTRITION_DATA[bevA]
  const dataB = NUTRITION_DATA[bevB]
  const colorA = BEVERAGES.find(b => b.id === bevA)?.color || '#60C8FF'
  const colorB = BEVERAGES.find(b => b.id === bevB)?.color || '#FF2D78'

  return (
    <section id="nutrition" style={{ padding: '96px 24px', position: 'relative', zIndex: 10, background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            NUTRITION LAB
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>Compare any two beverages side by side</p>
        </motion.div>

        {/* Selectors */}
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 48, flexWrap: 'wrap' }}>
          {[{ val: bevA, set: setBevA, color: colorA, label: 'Beverage A' }, { val: bevB, set: setBevB, color: colorB, label: 'Beverage B' }].map(({ val, set, color, label }) => (
            <div key={label}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', display: 'block', marginBottom: 8, letterSpacing: '0.1em' }}>{label}</label>
              <select value={val} onChange={e => set(e.target.value)} style={{
                background: 'rgba(8,8,18,0.95)', border: `1px solid ${color}66`,
                borderRadius: 12, padding: '10px 16px', color: 'var(--text-primary)',
                fontSize: '0.9rem', cursor: 'pointer', outline: 'none',
                boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
              }}>
                {BEVERAGES.map(b => (
                  <option
                    key={b.id}
                    value={b.id}
                    style={{ background: '#080812', color: '#F0EEEA' }}
                  >
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Comparison bars */}
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {[{ data: dataA, color: colorA, bev: bevA }, { data: dataB, color: colorB, bev: bevB }].map(({ data, color, bev }) => (
            <div key={bev} style={{
              background: 'var(--bg-card)', border: `1px solid ${color}33`,
              borderRadius: 16, padding: 28,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: '1.8rem' }}>{BEVERAGES.find(b => b.id === bev)?.emoji}</span>
                <span style={{ fontWeight: 700, color }}>{BEVERAGES.find(b => b.id === bev)?.name}</span>
              </div>
              {NUTRITION_METRICS.map(m => (
                <Bar key={m.key} value={data[m.key]} max={m.max} color={color}
                  label={m.label} unit={m.unit} animate={inView} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}