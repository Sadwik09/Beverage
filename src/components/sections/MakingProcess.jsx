import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const STEPS = [
  { num: '01', icon: '🌱', title: 'Source', desc: 'Premium ingredients sourced from certified farms and sustainable suppliers worldwide.' },
  { num: '02', icon: '🚿', title: 'Clean', desc: 'Triple-wash sanitation protocols remove contaminants while preserving natural properties.' },
  { num: '03', icon: '⚗️', title: 'Extract', desc: 'Cold-press, steam distillation, or solvent extraction based on ingredient type.' },
  { num: '04', icon: '🔀', title: 'Blend', desc: 'Master blenders combine extracts in precise ratios for consistent flavor profiles.' },
  { num: '05', icon: '🔬', title: 'Quality Test', desc: 'Microbiological, chemical, and sensory testing ensures every batch meets standards.' },
  { num: '06', icon: '📦', title: 'Package & Seal', desc: 'Nitrogen-flushed, UV-protected packaging preserves freshness from factory to glass.' },
]

export default function MakingProcess() {
  const sectionRef = useRef()
  const scrollerRef = useRef()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const updateProgress = () => {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      if (maxScroll <= 0) {
        setProgress(0)
        return
      }
      setProgress((scroller.scrollLeft / maxScroll) * 100)
    }

    updateProgress()
    scroller.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      scroller.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  function nudgeTimeline(direction) {
    const scroller = scrollerRef.current
    if (!scroller) return

    const stepWidth = 352
    scroller.scrollBy({ left: direction * stepWidth, behavior: 'smooth' })
  }

  return (
    <section id="process" ref={sectionRef} style={{
      padding: '96px 0', position: 'relative', zIndex: 10,
      background: 'var(--bg-secondary)',
    }}>
      <div style={{ padding: '48px 48px 24px', position: 'relative', zIndex: 2 }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.05em', marginBottom: 8 }}
        >
          THE MAKING PROCESS
        </motion.h2>
      </div>

      <div
        ref={scrollerRef}
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          paddingLeft: 48,
          paddingRight: 48,
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <div style={{ display: 'flex', gap: 32, width: 'max-content', paddingRight: 16 }}>
          {STEPS.map((step, i) => (
            <div key={step.num} style={{
              width: 320, flexShrink: 0,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 16, padding: 32,
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span className="font-display" style={{ fontSize: '3rem', color: 'var(--text-faint)', lineHeight: 1 }}>{step.num}</span>
                <motion.span
                  style={{ fontSize: '2rem', display: 'inline-block' }}
                  animate={{ x: [0, 6, 0, -6, 0] }}
                  transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity, delay: i * 0.12 }}
                >
                  {step.icon}
                </motion.span>
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{step.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 12,
        marginTop: 30,
        zIndex: 3,
      }}>
        <button
          onClick={() => nudgeTimeline(-1)}
          aria-label="Go to previous process step"
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            border: '1px solid var(--border-subtle)',
            background: 'rgba(255,255,255,0.06)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 700,
          }}
        >
          {'<'}
        </button>
        <button
          onClick={() => nudgeTimeline(1)}
          aria-label="Go to next process step"
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            border: '1px solid var(--border-subtle)',
            background: 'rgba(255,255,255,0.06)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 700,
          }}
        >
          {'>'}
        </button>
      </div>
    </section>
  )
}
