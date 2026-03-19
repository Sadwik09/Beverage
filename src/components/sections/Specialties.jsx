import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard'

const SPECIALTIES = [
  {
    icon: '🌿',
    color: '#39FF14',
    title: 'Health & Wellness',
    points: ['Functional ingredients with proven benefits', 'Adaptogens for stress and immunity', 'Probiotic cultures for gut health'],
  },
  {
    icon: '🔬',
    color: '#00CFFF',
    title: 'Flavor Science',
    points: ['800+ compounds in a single cup of coffee', 'Maillard reaction creates roasted complexity', 'Terroir shapes taste like fine wine'],
  },
  {
    icon: '🏛️',
    color: '#E8C99E',
    title: 'Cultural Heritage',
    points: ['Tea ceremonies spanning 1,000+ years', 'Coffee as the "wine of Islam"', 'Fermented drinks in every civilization'],
  },
  {
    icon: '🌍',
    color: '#FF9500',
    title: 'Seasonal & Regional',
    points: ['Climate shapes ingredient availability', 'Harvest seasons define flavor peaks', 'Regional water chemistry alters taste'],
  },
]

export default function Specialties() {
  return (
    <section id="specialties" style={{ padding: '96px 24px', position: 'relative', zIndex: 10, background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            SPECIALTIES
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>Four dimensions of beverage mastery</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {SPECIALTIES.map((spec, i) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <GlassCard accent={spec.color} hoverable style={{ padding: 32, height: '100%', position: 'relative', overflow: 'hidden' }}>
                {/* Animated top border */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(to right, transparent, ${spec.color}, transparent)`,
                  opacity: 0.6,
                }} />

                {/* Grain texture */}
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: 16,
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E")',
                  pointerEvents: 'none',
                }} />

                <div style={{ fontSize: '2.5rem', marginBottom: 20 }}>{spec.icon}</div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 20, color: spec.color }}>{spec.title}</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {spec.points.map(p => (
                    <li key={p} style={{ display: 'flex', gap: 10, color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      <span style={{ color: spec.color, flexShrink: 0 }}>→</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
