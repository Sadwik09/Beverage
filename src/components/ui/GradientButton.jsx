import { motion } from 'framer-motion'

export default function GradientButton({ label, onClick, variant = 'primary', accent = '#60C8FF', accent2 = '#A855F7' }) {
  const styles = {
    primary: {
      background: `linear-gradient(135deg, ${accent}, ${accent2})`,
      color: '#000',
      border: 'none',
    },
    ghost: {
      background: 'transparent',
      color: accent,
      border: `1px solid ${accent}66`,
    },
    outline: {
      background: 'transparent',
      color: accent,
      border: `1px solid ${accent}`,
    },
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, boxShadow: `0 8px 30px ${accent}44` }}
      whileTap={{ scale: 0.97 }}
      style={{
        ...styles[variant],
        borderRadius: '50px',
        padding: '12px 28px',
        fontFamily: '"DM Sans", sans-serif',
        fontWeight: 600,
        fontSize: '0.9rem',
        cursor: 'pointer',
        letterSpacing: '0.02em',
        transition: 'box-shadow 0.3s',
      }}
    >
      {label}
    </motion.button>
  )
}
