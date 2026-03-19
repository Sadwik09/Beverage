import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Beverages', href: '#beverages' },
  { label: 'Flavors', href: '#flavors' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Process', href: '#process' },
  { label: 'Nutrition Lab', href: '#nutrition' },
  { label: 'Seasonal Calendar', href: '#seasonal' },
  { label: 'Specialties', href: '#specialties' },
]

export default function Navbar({ currentBev }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const accent = currentBev?.color || '#60C8FF'

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 100, width: '100%',
        background: scrolled ? 'rgba(4,4,10,0.85)' : 'rgba(4,4,10,0.4)',
        backdropFilter: 'blur(20px)',
        border: 'none',
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'}`,
        borderRadius: '0',
        padding: '24px 60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'background 0.4s, border-color 0.4s',
      }}
    >
      <a href="#hero" style={{ textDecoration: 'none', flexShrink: 0 }}>
        <span className="font-display" style={{ fontSize: '1.6rem', color: accent, letterSpacing: '0.1em', transition: 'color 0.5s', whiteSpace: 'nowrap' }}>
          SIPS
        </span>
      </a>

      <div style={{ display: 'flex', gap: '3.5rem', alignItems: 'center', justifyContent: 'center', flex: 1, flexWrap: 'wrap' }}>
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href} style={{
            color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.95rem',
            fontWeight: 500, transition: 'color 0.2s', whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => e.target.style.color = accent}
            onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div style={{
        width: 8, height: 8, borderRadius: '50%',
        background: accent, boxShadow: `0 0 12px ${accent}`,
        transition: 'background 0.5s, box-shadow 0.5s', flexShrink: 0,
      }} />
    </motion.nav>
  )
}