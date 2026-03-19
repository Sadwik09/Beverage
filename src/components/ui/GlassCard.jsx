import { motion } from 'framer-motion'

export default function GlassCard({ children, accent, hoverable, onClick, className = '', style = {} }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverable ? { y: -12, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass-card ${className}`}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        '--card-accent': accent || 'rgba(255,255,255,0.1)',
        ...style,
      }}
      onMouseEnter={e => {
        if (!accent) return
        e.currentTarget.style.borderColor = `${accent}44`
        e.currentTarget.style.boxShadow = `0 20px 60px ${accent}22`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = ''
        e.currentTarget.style.boxShadow = ''
      }}
    >
      {children}
    </motion.div>
  )
}
