const BEVERAGES = [
  'Infused Waters',
  'Fresh Juices',
  'Carbonated Drinks',
  'Tea',
  'Coffee',
  'Energy Drinks',
  'Traditional Drinks',
  'Smoothies & Shakes',
]

export default function BeverageMarquee() {
  return (
    <section style={{
      padding: '80px 0',
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Top gradient fade */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'linear-gradient(to bottom, var(--bg-secondary), transparent)',
        zIndex: 2,
        pointerEvents: 'none',
      }} />

      {/* Bottom gradient fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'linear-gradient(to top, var(--bg-secondary), transparent)',
        zIndex: 2,
        pointerEvents: 'none',
      }} />

      {/* First row - left to right */}
      <div style={{
        whiteSpace: 'nowrap',
        marginBottom: '32px',
      }}>
        <div className="animate-marquee-left" style={{
          display: 'inline-flex',
          gap: '3rem',
          paddingRight: '3rem',
        }}>
          {/* First set */}
          {BEVERAGES.map((bev, i) => (
            <div key={`first-${i}`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3rem',
            }}>
              <span className="font-display" style={{
                fontSize: '2.5rem',
                color: 'var(--text-primary)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {bev}
              </span>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #60C8FF, #A855F7)',
                boxShadow: '0 0 12px #60C8FF, 0 0 24px #A855F766',
                display: 'inline-block',
              }} />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {BEVERAGES.map((bev, i) => (
            <div key={`second-${i}`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3rem',
            }}>
              <span className="font-display" style={{
                fontSize: '2.5rem',
                color: 'var(--text-primary)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {bev}
              </span>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #60C8FF, #A855F7)',
                boxShadow: '0 0 12px #60C8FF, 0 0 24px #A855F766',
                display: 'inline-block',
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Second row - right to left */}
      <div style={{
        whiteSpace: 'nowrap',
      }}>
        <div className="animate-marquee-right" style={{
          display: 'inline-flex',
          gap: '3rem',
          paddingRight: '3rem',
        }}>
          {/* First set */}
          {BEVERAGES.map((bev, i) => (
            <div key={`first-rev-${i}`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3rem',
            }}>
              <span className="font-display" style={{
                fontSize: '2.5rem',
                color: 'rgba(240,238,234,0.5)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {bev}
              </span>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FF9500, #FF2D78)',
                boxShadow: '0 0 12px #FF9500, 0 0 24px #FF2D7866',
                display: 'inline-block',
              }} />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {BEVERAGES.map((bev, i) => (
            <div key={`second-rev-${i}`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3rem',
            }}>
              <span className="font-display" style={{
                fontSize: '2.5rem',
                color: 'rgba(240,238,234,0.5)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                {bev}
              </span>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FF9500, #FF2D78)',
                boxShadow: '0 0 12px #FF9500, 0 0 24px #FF2D7866',
                display: 'inline-block',
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
