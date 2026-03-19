import { motion } from 'framer-motion'
import GradientButton from '../ui/GradientButton'

const WORDS = ['Discover', 'The', 'World', 'Of', 'Beverages']

export default function Hero({ currentBev }) {
  const accent = currentBev?.color || '#60C8FF'

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', padding: '0 24px',
    }}>
      {/* Aurora blob backgrounds */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <motion.div
          animate={{
            x: ['-20%', '20%', '-20%'],
            y: ['-10%', '10%', '-10%'],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '10%',
            left: '10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}40 0%, transparent 70%)`,
            filter: 'blur(100px)',
          }}
        />
        <motion.div
          animate={{
            x: ['20%', '-20%', '20%'],
            y: ['10%', '-10%', '10%'],
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '40%',
            right: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #A855F740 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        <motion.div
          animate={{
            x: ['-10%', '10%', '-10%'],
            y: ['20%', '-20%', '20%'],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '30%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FF950040 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
      </div>

      {/* Dot grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        zIndex: 1,
      }} />

      {/* Noise texture */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
        zIndex: 1,
      }} />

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
        {/* Eyebrow text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: 24,
            fontWeight: 500,
          }}
        >
          8 Categories · 5000+ years · One Showcase
        </motion.div>

        {/* Headline with word-by-word animation */}
        <div style={{ overflow: 'hidden' }}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 16px' }}
          >
            {WORDS.map((word, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { y: 100, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } } }}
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
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: 24, maxWidth: 500, margin: '24px auto 0' }}
        >
          An immersive educational journey through 8 beverage categories, their origins, science, and culture.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          style={{ marginTop: 48, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <GradientButton
            label="Explore Beverages"
            onClick={() => document.getElementById('beverages')?.scrollIntoView({ behavior: 'smooth' })}
            variant="primary"
            accent={accent}
            accent2="#A855F7"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{ marginTop: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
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
