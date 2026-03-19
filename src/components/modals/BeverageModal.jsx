import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BeverageModal({ bev, onClose }) {
  useEffect(() => {
    if (!bev) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [bev, onClose])

  return (
    <AnimatePresence>
      {bev && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(12px)', zIndex: 200, cursor: 'pointer',
            }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="beverage-modal-title"
            aria-label={`Detailed information about ${bev.name} beverage`}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0,
              maxHeight: '92vh', overflowY: 'auto',
              background: 'var(--bg-primary)',
              borderRadius: '24px 24px 0 0',
              border: '1px solid var(--border-subtle)',
              zIndex: 201,
              boxShadow: `0 -10px 60px ${bev.color}22`,
            }}
          >
            {/* Close button */}
            <button onClick={onClose} aria-label="Close modal" style={{
              position: 'absolute', top: 24, right: 24,
              background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-subtle)',
              borderRadius: '50%', width: 44, height: 44, cursor: 'pointer',
              color: 'var(--text-primary)', fontSize: '1.5rem', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', zIndex: 10,
            }}
              onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.12)'; e.target.style.transform = 'scale(1.05)' }}
              onMouseLeave={e => { e.target.style.background = 'rgba(255,255,255,0.08)'; e.target.style.transform = 'scale(1)' }}
            >×</button>

            {/* Header with emoji + badge + name + tagline */}
            <div style={{
              background: `linear-gradient(135deg, ${bev.color}18, ${bev.color}08)`,
              borderBottom: `1px solid ${bev.color}33`,
              padding: '48px 40px 40px',
              position: 'relative',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 16 }}>
                <div style={{ fontSize: '5rem', filter: `drop-shadow(0 0 24px ${bev.color}88)` }}>
                  {bev.emoji}
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    padding: '6px 14px', 
                    borderRadius: '50px',
                    background: `${bev.color}28`, 
                    border: `1px solid ${bev.color}55`,
                    color: bev.color, 
                    fontSize: '0.75rem', 
                    fontWeight: 700,
                    letterSpacing: '0.12em', 
                    fontFamily: '"JetBrains Mono", monospace',
                    marginBottom: 12,
                  }}>
                    {bev.badge}
                  </span>
                  <h2 className="font-display" style={{ 
                    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
                    letterSpacing: '0.05em', 
                    color: 'var(--text-primary)',
                    lineHeight: 1,
                    marginBottom: 12,
                  }} id="beverage-modal-title">
                    {bev.name}
                  </h2>
                  <p className="font-accent" style={{ 
                    color: 'var(--text-muted)', 
                    fontSize: '1.15rem',
                    lineHeight: 1.5,
                  }}>
                    {bev.tagline}
                  </p>
                </div>
              </div>

              {/* Meta row: Origin / Discovered / Caffeine / Calories */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
                gap: 24, 
                marginTop: 32,
                padding: '24px',
                background: 'rgba(0,0,0,0.2)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.05)',
              }}>
                {[
                  { label: 'Origin', val: bev.origin, icon: '🌍' },
                  { label: 'Discovered', val: bev.discovered, icon: '📅' },
                  { label: 'Caffeine', val: bev.caffeine, icon: '⚡' },
                  { label: 'Calories', val: bev.calories, icon: '🔥' },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ 
                      color: 'var(--text-faint)', 
                      fontSize: '0.7rem', 
                      letterSpacing: '0.12em', 
                      marginBottom: 6,
                      textTransform: 'uppercase',
                    }}>
                      {s.icon} {s.label}
                    </div>
                    <div className="font-mono" style={{ 
                      color: 'var(--text-primary)', 
                      fontSize: '0.95rem',
                      fontWeight: 600,
                    }}>
                      {s.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: '48px 40px', maxWidth: 900, margin: '0 auto' }}>
              {/* Multi-paragraph brand story */}
              <Section title="Brand Story" color={bev.color}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                    {bev.history}
                  </p>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                    {bev.history2}
                  </p>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1.05rem' }}>
                    {bev.history3}
                  </p>
                </div>
              </Section>

              {/* Ingredients tag cloud */}
              <Section title="Ingredients" color={bev.color}>
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: 12,
                  padding: '24px',
                  background: 'var(--bg-card)',
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)',
                }}>
                  {bev.ingredients.map((ing, i) => (
                    <span key={ing} style={{
                      padding: '8px 18px', 
                      borderRadius: '50px',
                      background: `${bev.color}${['18', '22', '15', '20'][i % 4]}`, 
                      border: `1px solid ${bev.color}44`,
                      color: bev.color, 
                      fontSize: ['0.95rem', '0.85rem', '1rem', '0.9rem'][i % 4],
                      fontWeight: 500,
                      transition: 'all 0.2s',
                      cursor: 'default',
                    }}
                      onMouseEnter={e => { 
                        e.target.style.transform = 'scale(1.05)'; 
                        e.target.style.background = `${bev.color}35`;
                      }}
                      onMouseLeave={e => { 
                        e.target.style.transform = 'scale(1)'; 
                        e.target.style.background = `${bev.color}${['18', '22', '15', '20'][i % 4]}`;
                      }}
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </Section>

              {/* 2-column benefits grid with icons */}
              <Section title="Health Benefits" color={bev.color}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
                  gap: 20,
                }}>
                  {bev.benefits.map(b => (
                    <div key={b.title} style={{
                      background: 'var(--bg-card)', 
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 12, 
                      padding: '24px',
                      transition: 'all 0.3s',
                    }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = `${bev.color}44`;
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = `0 8px 24px ${bev.color}22`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ fontSize: '2rem', marginBottom: 12 }}>{b.icon}</div>
                      <div style={{ fontWeight: 700, marginBottom: 8, fontSize: '1.05rem', color: bev.color }}>
                        {b.title}
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        {b.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Did You Know? facts section with left-border accent */}
              <Section title="Did You Know?" color={bev.color}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {bev.facts.map((fact, i) => (
                    <div key={i} style={{
                      borderLeft: `4px solid ${bev.color}`,
                      paddingLeft: 24,
                      paddingTop: 16,
                      paddingBottom: 16,
                      background: `${bev.color}08`,
                      borderRadius: '0 8px 8px 0',
                      position: 'relative',
                    }}>
                      <div style={{
                        position: 'absolute',
                        left: -12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: bev.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#000',
                      }}>
                        {i + 1}
                      </div>
                      <p style={{ 
                        color: 'var(--text-primary)', 
                        fontSize: '1rem', 
                        lineHeight: 1.7,
                        margin: 0,
                      }}>
                        {fact}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Cultural significance */}
              <Section title="Cultural Significance" color={bev.color}>
                <blockquote style={{
                  borderLeft: `4px solid ${bev.color}`,
                  paddingLeft: 24,
                  paddingTop: 20,
                  paddingBottom: 20,
                  margin: 0,
                  background: `${bev.color}05`,
                  borderRadius: '0 12px 12px 0',
                  color: 'var(--text-muted)', 
                  fontSize: '1.1rem',
                  fontFamily: '"Playfair Display", serif', 
                  fontStyle: 'italic', 
                  lineHeight: 1.8,
                }}>
                  "{bev.cultural}"
                </blockquote>
              </Section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Section({ title, color, children }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h3 style={{ 
        fontSize: '0.8rem', 
        letterSpacing: '0.15em', 
        color, 
        marginBottom: 24, 
        fontWeight: 700,
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <span style={{
          width: 32,
          height: 2,
          background: color,
          display: 'inline-block',
        }} />
        {title}
      </h3>
      {children}
    </div>
  )
}
