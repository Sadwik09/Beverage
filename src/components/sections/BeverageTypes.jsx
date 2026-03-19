import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlassCard from '../ui/GlassCard'
import { BEVERAGES } from '../../data/beverages'

const FILTERS = ['All', 'Natural', 'Carbonated', 'Brewed', 'Fermented', 'Functional']

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
}

export default function BeverageTypes({ onSelect }) {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? BEVERAGES
    : BEVERAGES.filter(b => b.category.toLowerCase() === filter.toLowerCase())

  return (
    <section id="beverages" className="section-pad" style={{ padding: '96px 24px', position: 'relative', zIndex: 10 }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '8% 8% auto',
          height: 560,
          borderRadius: 32,
          background: 'radial-gradient(80% 70% at 50% 40%, rgba(6,8,14,0.72) 0%, rgba(5,6,10,0.2) 60%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            BEVERAGE CATEGORIES
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12, fontSize: '1rem' }}>
            Eight distinct worlds of flavor, culture, and science
          </p>
        </motion.div>

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '10px 20px', borderRadius: '999px', border: '1px solid',
              borderColor: filter === f ? 'rgba(255,255,255,0.44)' : 'rgba(255,255,255,0.14)',
              background: filter === f
                ? 'linear-gradient(130deg, rgba(255,255,255,0.18), rgba(255,255,255,0.05))'
                : 'linear-gradient(130deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
              color: filter === f ? 'var(--text-primary)' : 'rgba(240,238,234,0.8)',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
              letterSpacing: '0.02em',
              boxShadow: filter === f ? '0 10px 24px rgba(0,0,0,0.28)' : 'none',
              transition: 'all 0.22s ease',
              backdropFilter: 'blur(10px)',
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((bev, i) => (
              <motion.div
                key={bev.id}
                layout
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <BeverageCard bev={bev} onSelect={onSelect} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function BeverageCard({ bev, onSelect }) {
  const floatDelay = `${(bev.id.length % 4) * 0.35}s`

  return (
    <GlassCard accent={bev.color} hoverable onClick={() => onSelect(bev)}
      style={{
        padding: 26,
        minHeight: 260,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        overflow: 'hidden',
        position: 'relative',
        justifyContent: 'space-between',
      }}
      className="bev-card"
    >
      {/* Liquid fill hover effect */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 16,
        background: `linear-gradient(175deg, ${bev.color}08 0%, rgba(5,6,10,0) 45%, ${bev.color}18 100%)`,
        opacity: 0.9,
        pointerEvents: 'none',
      }} />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 180,
          height: 180,
          top: -70,
          right: -60,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${bev.color}38 0%, transparent 70%)`,
          filter: 'blur(8px)',
          pointerEvents: 'none',
        }}
      />

      {/* Badge */}
      <span style={{
        alignSelf: 'flex-start', padding: '4px 12px', borderRadius: '50px',
        background: `${bev.color}22`, border: `1px solid ${bev.color}44`,
        color: bev.color, fontSize: '0.7rem', fontWeight: 700,
        letterSpacing: '0.1em', fontFamily: '"JetBrains Mono", monospace',
      }}>
        {bev.badge}
      </span>

      {/* Emoji */}
      <div className="animate-float" style={{
        fontSize: '3.35rem', textAlign: 'center',
        filter: `drop-shadow(0 0 16px ${bev.color}66)`,
        animationDelay: floatDelay,
      }}>
        {bev.emoji}
      </div>

      {/* Info */}
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 10, lineHeight: 1.08, letterSpacing: '-0.01em' }}>{bev.name}</h3>
        <p style={{ color: 'rgba(240,238,234,0.68)', fontSize: '0.86rem', lineHeight: 1.5 }}>{bev.description}</p>
      </div>

      {/* CTA */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        color: bev.color, fontSize: '0.95rem', fontWeight: 700,
        letterSpacing: '0.01em',
      }}>
        Explore <span style={{ transition: 'transform 0.2s ease', transform: 'translateX(0px)' }}>→</span>
      </div>
    </GlassCard>
  )
}
