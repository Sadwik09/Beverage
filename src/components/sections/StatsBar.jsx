import AnimatedCounter from '../ui/AnimatedCounter'

const STATS = [
  { value: 2000, suffix: '+', label: 'Beverage Types' },
  { value: 50, suffix: '+', label: 'Countries Covered' },
  { value: 8, suffix: '', label: 'Categories Explored' },
  { value: 500, suffix: '+', label: 'Ingredients Documented' },
]

export default function StatsBar() {
  return (
    <section style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '48px 24px',
    }}>
      <div style={{
        maxWidth: 1000, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 32, textAlign: 'center',
      }}>
        {STATS.map(stat => (
          <div key={stat.label}>
            <div className="font-display" style={{ fontSize: '3.5rem', color: 'var(--text-primary)', lineHeight: 1 }}>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 8, letterSpacing: '0.05em' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
