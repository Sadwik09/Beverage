export default function SectionDivider({ variant = 'wave', topColor = '#04040A', bottomColor = '#080812' }) {
  const paths = {
    wave: 'M0,32 C200,80 400,-16 600,32 C800,80 1000,-16 1200,32 L1200,64 L0,64 Z',
    curve: 'M0,64 C400,0 800,64 1200,0 L1200,64 L0,64 Z',
    diagonal: 'M0,0 L1200,64 L1200,64 L0,64 Z',
  }
  return (
    <div style={{ position: 'relative', height: 64, overflow: 'hidden', background: topColor }}>
      <svg viewBox="0 0 1200 64" preserveAspectRatio="none"
        style={{ position: 'absolute', bottom: 0, width: '100%', height: '100%' }}>
        <path d={paths[variant] || paths.wave} fill={bottomColor} />
      </svg>
    </div>
  )
}
