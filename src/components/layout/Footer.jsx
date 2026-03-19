export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      overflow: 'hidden',
    }}>
      {/* Main Footer */}
      <div style={{
        padding: '48px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <p className="font-display" style={{
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            letterSpacing: '0.2em',
            marginBottom: 16,
          }}>
            SIPS
          </p>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
            lineHeight: 1.6,
            marginBottom: 24,
          }}>
            An immersive educational journey through the world of beverages. Exploring 8 categories spanning 5000+ years of human history, culture, and innovation.
          </p>
          <p style={{
            color: 'var(--text-faint)',
            fontSize: '0.8rem',
            letterSpacing: '0.05em',
          }}>
            © {new Date().getFullYear()} · Built with React Three Fiber · Educational purposes only
          </p>
        </div>
      </div>
    </footer>
  )
}