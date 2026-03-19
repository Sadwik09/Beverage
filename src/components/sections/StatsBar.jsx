import AnimatedCounter from '../ui/AnimatedCounter'

const STATS = [
  { value: 8, suffix: '', label: 'Beverage Categories' },
  { value: 5000, suffix: '', label: 'Years of History' },
  { value: 48, suffix: '', label: 'Key Ingredients' },
  { value: 36, suffix: '', label: 'Cultural Origins' },
]

export default function StatsBar() {
  return (
    <section style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '64px 24px',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 48, textAlign: 'center',
      }}>
        {STATS.map(stat => (
          <div key={stat.label}>
            <div className="font-display" style={{ fontSize: '4rem', color: 'var(--text-primary)', lineHeight: 1 }}>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: 12, letterSpacing: '0.05em' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
