import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EXAMPLE_DRINKS = {
  juice: ['Orange Juice', 'Green Juice', 'Pomegranate Juice'],
  soda: ['Cola', 'Lemon-Lime Soda', 'Ginger Ale'],
  tea: ['Green Tea', 'Earl Grey', 'Masala Chai'],
  coffee: ['Espresso', 'Cappuccino', 'Cold Brew'],
  energy: ['Classic Energy Drink', 'Sugar-Free Energy', 'Electrolyte Boost'],
  traditional: ['Sweet Lassi', 'Salted Buttermilk', 'Kefir'],
  smoothie: ['Berry Smoothie', 'Mango Shake', 'Protein Blend'],
  water: ['Lemon Mint Water', 'Cucumber Water', 'Berry-Infused Water'],
}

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
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(8px)', zIndex: 200,
            }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${bev.name} details`}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0,
              maxHeight: '90vh', overflowY: 'auto',
              background: 'var(--bg-secondary)',
              borderRadius: '24px 24px 0 0',
              border: '1px solid var(--border-subtle)',
              zIndex: 201,
            }}
          >
            {/* Hero band */}
            <div style={{
              background: `linear-gradient(135deg, ${bev.color}22, ${bev.color}08)`,
              borderBottom: `1px solid ${bev.color}33`,
              padding: '40px 40px 32px',
              position: 'relative',
            }}>
              <button onClick={onClose} aria-label="Close modal" style={{
                position: 'absolute', top: 20, right: 20,
                background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-subtle)',
                borderRadius: '50%', width: 40, height: 40, cursor: 'pointer',
                color: 'var(--text-primary)', fontSize: '1.2rem', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>×</button>

              <div style={{ fontSize: '4rem', marginBottom: 16, filter: `drop-shadow(0 0 20px ${bev.color}88)` }}>
                {bev.emoji}
              </div>
              <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', letterSpacing: '0.05em', color: bev.color }}>
                {bev.name}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginTop: 8, fontSize: '1rem' }}>{bev.tagline}</p>

              {/* Quick stats */}
              <div style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap' }}>
                {[
                  { label: 'Origin', val: bev.origin },
                  { label: 'Discovered', val: bev.discovered },
                  { label: 'Caffeine', val: bev.caffeine },
                  { label: 'Calories', val: bev.calories },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ color: 'var(--text-faint)', fontSize: '0.7rem', letterSpacing: '0.1em', marginBottom: 4 }}>{s.label}</div>
                    <div className="font-mono" style={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: '40px', maxWidth: 900, margin: '0 auto' }}>
              {/* Examples and uses */}
              <Section title="Examples & Uses" color={bev.color}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
                  <div style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 12,
                    padding: '16px 18px',
                  }}>
                    <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: 8 }}>
                      EXAMPLE BEVERAGES
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {(EXAMPLE_DRINKS[bev.id] || [bev.name]).join(' · ')}
                    </div>
                  </div>

                  <div style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 12,
                    padding: '16px 18px',
                  }}>
                    <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem', letterSpacing: '0.1em', marginBottom: 8 }}>
                      COMMON USES
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {(bev.benefits || []).slice(0, 3).map(b => b.title).join(' · ') || 'Daily refreshment'}
                    </div>
                  </div>
                </div>
              </Section>

              {/* History */}
              <Section title="Origin & History" color={bev.color}>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 16 }}>{bev.history}</p>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 16 }}>{bev.history2}</p>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{bev.history3}</p>
              </Section>

              {/* Ingredients */}
              <Section title="Key Ingredients" color={bev.color}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {bev.ingredients.map(ing => (
                    <span key={ing} style={{
                      padding: '6px 16px', borderRadius: '50px',
                      background: `${bev.color}18`, border: `1px solid ${bev.color}44`,
                      color: bev.color, fontSize: '0.85rem',
                    }}>{ing}</span>
                  ))}
                </div>
              </Section>

              {/* Preparation */}
              <Section title="Preparation Method" color={bev.color}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {bev.steps.map(s => (
                    <div key={s.step} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                        background: `${bev.color}22`, border: `1px solid ${bev.color}66`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: bev.color, fontSize: '0.8rem', fontWeight: 700,
                      }}>{s.step}</div>
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 4 }}>{s.title}
                          {s.time !== '—' && <span className="font-mono" style={{ color: 'var(--text-faint)', fontSize: '0.75rem', marginLeft: 8 }}>{s.time}</span>}
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Benefits */}
              <Section title="Health Benefits" color={bev.color}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                  {bev.benefits.map(b => (
                    <div key={b.title} style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                      borderRadius: 12, padding: '16px 20px',
                    }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{b.icon}</div>
                      <div style={{ fontWeight: 700, marginBottom: 4, fontSize: '0.9rem' }}>{b.title}</div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>{b.desc}</p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Fun facts */}
              <Section title="Fun Facts" color={bev.color}>
                <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
                  {bev.facts.map((f, i) => (
                    <div key={i} style={{
                      minWidth: 240, background: `${bev.color}0f`,
                      border: `1px solid ${bev.color}33`, borderRadius: 12, padding: '20px',
                      flexShrink: 0,
                    }}>
                      <div style={{ color: bev.color, fontSize: '1.5rem', marginBottom: 10 }}>💡</div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{f}</p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Cultural significance */}
              <Section title="Cultural Significance" color={bev.color}>
                <blockquote style={{
                  borderLeft: `3px solid ${bev.color}`,
                  paddingLeft: 20, margin: 0,
                  color: 'var(--text-muted)', fontSize: '1rem',
                  fontFamily: '"Playfair Display", serif', fontStyle: 'italic', lineHeight: 1.8,
                }}>
                  {bev.cultural}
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
    <div style={{ marginBottom: 40 }}>
      <h3 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color, marginBottom: 20, fontWeight: 700 }}>
        {title.toUpperCase()}
      </h3>
      {children}
    </div>
  )
}
