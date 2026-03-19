import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

const WORDS = ['Discover', 'The', 'World', 'Of', 'Beverages']

export default function Hero({ currentBev }) {
  const badgeRef = useRef()
  const accent = currentBev?.color || '#60C8FF'

  useEffect(() => {
    if (!badgeRef.current) return
    gsap.to(badgeRef.current, { rotation: 360, duration: 20, repeat: -1, ease: 'none' })
  }, [])

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', padding: '0 24px',
    }}>
      {/* Skip to content */}
      <a href="#beverages" style={{
        position: 'absolute', top: -40, left: 16, background: accent, color: '#000',
        padding: '8px 16px', borderRadius: 8, zIndex: 200, fontSize: '0.875rem',
        transition: 'top 0.2s',
      }}
        onFocus={e => e.target.style.top = '16px'}
        onBlur={e => e.target.style.top = '-40px'}
      >
        Skip to content
      </a>

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, maxWidth: 900 }}>
        {/* Rotating badge */}
        <div ref={badgeRef} style={{
          width: 120, height: 120, margin: '0 auto 32px',
          position: 'relative',
        }}>
          <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%' }}>
            <defs>
              <path id="circle-path" d="M 60,60 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
            </defs>
            <text style={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: '"DM Sans"', letterSpacing: 3 }}>
              <textPath href="#circle-path">EXPLORE · DISCOVER · TASTE · </textPath>
            </text>
            <circle cx="60" cy="60" r="6" fill={accent} style={{ filter: `drop-shadow(0 0 6px ${accent})` }} />
          </svg>
        </div>

        {/* Headline */}
        <div style={{ overflow: 'hidden' }}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 16px' }}
          >
            {WORDS.map((word, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { y: 100, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } } }}
                className="font-display"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 8rem)',
                  lineHeight: 1,
                  color: i === 4 ? accent : 'var(--text-primary)',
                  letterSpacing: '0.05em',
                  transition: 'color 0.5s',
                  display: 'block',
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: 24, maxWidth: 500, margin: '24px auto 0' }}
        >
          An immersive educational journey through 8 beverage categories, their origins, science, and culture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
        >
          <span style={{ color: 'var(--text-faint)', fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 1, height: 48, background: `linear-gradient(to bottom, ${accent}, transparent)` }}
          />
        </motion.div>
      </div>
    </section>
  )
}
