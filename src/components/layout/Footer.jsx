export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '48px 24px',
      textAlign: 'center',
    }}>
      <p className="font-display" style={{ fontSize: '2.5rem', color: 'var(--text-faint)', letterSpacing: '0.2em' }}>
        SIPS
      </p>
      <p style={{ color: 'var(--text-faint)', fontSize: '0.8rem', marginTop: 12 }}>
        An immersive educational journey through the world of beverages. No products sold.
      </p>
      <p style={{ color: 'var(--text-faint)', fontSize: '0.75rem', marginTop: 8 }}>
        © {new Date().getFullYear()} · Built with React Three Fiber · Educational purposes only
      </p>
    </footer>
  )
}
