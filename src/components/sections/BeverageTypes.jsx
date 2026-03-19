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
            <button key={f} onClick={() => setFilter(f)} aria-label={`Filter beverages by ${f} category`} aria-pressed={filter === f} style={{
              padding: '8px 20px', borderRadius: '50px', border: '1px solid',
              borderColor: filter === f ? 'var(--text-primary)' : 'var(--border-subtle)',
              background: filter === f ? 'rgba(255,255,255,0.08)' : 'transparent',
              color: filter === f ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
              transition: 'all 0.2s',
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
  return (
    <GlassCard 
      accent={bev.color} 
      hoverable 
      onClick={() => onSelect(bev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(bev)
        }
      }}
      aria-label={`View details for ${bev.name} beverage, ${bev.badge}`}
      style={{ 
        padding: 28, 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 16, 
        overflow: 'hidden', 
        position: 'relative',
      }}
      className="bev-card"
    >
      {/* Radial glow blob in top-right corner */}
      <div 
        className="card-glow"
        style={{
          position: 'absolute',
          top: '-50%',
          right: '-50%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${bev.color}40 0%, transparent 70%)`,
          filter: 'blur(40px)',
          pointerEvents: 'none',
          transition: 'opacity 0.3s ease, filter 0.3s ease',
        }} 
      />

      {/* Diagonal shine overlay */}
      <div 
        className="card-shine"
        style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: `linear-gradient(135deg, transparent 40%, ${bev.color}20 50%, transparent 60%)`,
          transform: 'translateX(-100%)',
          transition: 'transform 0.6s ease',
          pointerEvents: 'none',
        }} 
      />

      {/* Liquid fill base effect */}
      <div style={{
        position: 'absolute', 
        inset: 0, 
        borderRadius: 16,
        background: `linear-gradient(to top, ${bev.color}14 0%, transparent 60%)`,
        pointerEvents: 'none',
      }} />

      {/* Colored badge pill */}
      <span style={{
        alignSelf: 'flex-start', 
        padding: '4px 12px', 
        borderRadius: '50px',
        background: `${bev.color}22`, 
        border: `1px solid ${bev.color}44`,
        color: bev.color, 
        fontSize: '0.7rem', 
        fontWeight: 700,
        letterSpacing: '0.1em', 
        fontFamily: '"JetBrains Mono", monospace',
        position: 'relative',
        zIndex: 2,
      }}>
        {bev.badge}
      </span>

      {/* Animated floating emoji */}
      <div className="animate-float" style={{
        fontSize: '3.5rem', 
        textAlign: 'center',
        filter: `drop-shadow(0 0 16px ${bev.color}66)`,
        animationDelay: `${Math.random() * 2}s`,
        position: 'relative',
        zIndex: 2,
      }}>
        {bev.emoji}
      </div>

      {/* Info */}
      <div style={{ flex: 1, position: 'relative', zIndex: 2 }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>{bev.name}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{bev.description}</p>
      </div>

      {/* CTA with arrow */}
      <div 
        className="card-cta"
        style={{
          display: 'flex', 
          alignItems: 'center', 
          gap: 8,
          color: bev.color, 
          fontSize: '0.875rem', 
          fontWeight: 600,
          position: 'relative',
          zIndex: 2,
        }}
      >
        Explore <span className="card-arrow" style={{ transition: 'transform 0.2s' }}>→</span>
      </div>
    </GlassCard>
  )
}
