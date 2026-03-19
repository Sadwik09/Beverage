export default function Marquee({ items, direction = 'left', speed = 25, italic = false }) {
  const animClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
  const doubled = [...items, ...items]

  return (
    <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
      <div className={animClass} style={{ display: 'inline-flex', gap: '3rem', animationDuration: `${speed}s` }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            color: 'var(--text-muted)',
            fontFamily: italic ? '"Playfair Display", serif' : '"DM Sans", sans-serif',
            fontStyle: italic ? 'italic' : 'normal',
            fontSize: '0.95rem',
            flexShrink: 0,
          }}>
            {item} <span style={{ color: 'var(--text-faint)', margin: '0 0.5rem' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
