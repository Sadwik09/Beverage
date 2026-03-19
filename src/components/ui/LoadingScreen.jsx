import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOADING_MESSAGES = [
  'Sourcing ingredients...',
  'Blending flavors...',
  'Infusing essence...',
  'Carbonating bubbles...',
  'Brewing perfection...',
  'Chilling bottles...',
  'Ready to serve!',
]

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const duration = 3000
    const interval = 50
    const increment = (interval / duration) * 100

    const progressTimer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment
        if (next >= 100) {
          clearInterval(progressTimer)
          setTimeout(() => setIsComplete(true), 500)
          return 100
        }
        return next
      })
    }, interval)

    const messageTimer = setInterval(() => {
      setMessageIndex(prev => {
        if (prev < LOADING_MESSAGES.length - 1) return prev + 1
        clearInterval(messageTimer)
        return prev
      })
    }, duration / LOADING_MESSAGES.length)

    return () => {
      clearInterval(progressTimer)
      clearInterval(messageTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'linear-gradient(135deg, #04040A 0%, #0a0a14 50%, #04040A 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Animated background gradient orbs */}
          <div style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            opacity: 0.3,
          }}>
            <motion.div
              animate={{
                x: ['-20%', '120%'],
                y: ['-20%', '120%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '600px',
                height: '600px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #60C8FF44 0%, transparent 70%)',
                filter: 'blur(80px)',
              }}
            />
            <motion.div
              animate={{
                x: ['120%', '-20%'],
                y: ['120%', '-20%'],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '500px',
                height: '500px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, #A855F744 0%, transparent 70%)',
                filter: 'blur(80px)',
              }}
            />
          </div>

          {/* Main content */}
          <div style={{ 
            position: 'relative', 
            zIndex: 1, 
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
          }}>
            {/* SIPS logo with text fill animation */}
            <div style={{ position: 'relative' }}>
              <svg
                viewBox="0 0 200 80"
                style={{ width: '280px', height: 'auto' }}
              >
                <defs>
                  <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#60C8FF" />
                    <stop offset="50%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#FF9500" />
                  </linearGradient>
                  <clipPath id="textClip">
                    <text
                      x="50%"
                      y="50%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      style={{
                        fontFamily: '"Bebas Neue", cursive',
                        fontSize: '72px',
                        fontWeight: 'bold',
                        letterSpacing: '8px',
                      }}
                    >
                      SIPS
                    </text>
                  </clipPath>
                </defs>

                {/* Background text (outline) */}
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  style={{
                    fontFamily: '"Bebas Neue", cursive',
                    fontSize: '72px',
                    fontWeight: 'bold',
                    letterSpacing: '8px',
                    fill: 'none',
                    stroke: 'rgba(255,255,255,0.1)',
                    strokeWidth: '2px',
                  }}
                >
                  SIPS
                </text>

                {/* Animated fill */}
                <motion.rect
                  x="0"
                  y="0"
                  width="200"
                  height="80"
                  fill="url(#textGradient)"
                  clipPath="url(#textClip)"
                  initial={{ x: -200 }}
                  animate={{ x: 0 }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                  style={{
                    filter: 'drop-shadow(0 0 20px rgba(96, 200, 255, 0.6))',
                  }}
                />
              </svg>

              {/* Glow effect */}
              <motion.div
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  inset: '-20px',
                  background: 'radial-gradient(circle, rgba(96, 200, 255, 0.2) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                  zIndex: -1,
                }}
              />
            </div>

            {/* Progress bar */}
            <div style={{ width: '320px' }}>
              <div style={{
                height: '4px',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '2px',
                overflow: 'hidden',
                position: 'relative',
              }}>
                <motion.div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #60C8FF, #A855F7, #FF9500)',
                    borderRadius: '2px',
                    width: `${progress}%`,
                    boxShadow: '0 0 20px rgba(96, 200, 255, 0.8), 0 0 40px rgba(168, 85, 247, 0.4)',
                  }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
                
                {/* Shimmer effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    width: '50%',
                  }}
                />
              </div>

              {/* Percentage */}
              <motion.div
                key={Math.floor(progress)}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '12px',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.5)',
                  textAlign: 'center',
                }}
              >
                {Math.floor(progress)}%
              </motion.div>
            </div>

            {/* Loading message */}
            <AnimatePresence mode="wait">
              <motion.div
                key={messageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                style={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: '1rem',
                  color: progress === 100 ? '#60C8FF' : 'rgba(255,255,255,0.6)',
                  fontWeight: progress === 100 ? 600 : 400,
                  letterSpacing: '0.05em',
                }}
              >
                {LOADING_MESSAGES[messageIndex]}
              </motion.div>
            </AnimatePresence>

            {/* Animated dots */}
            {progress < 100 && (
              <motion.div
                style={{
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #60C8FF, #A855F7)',
                    }}
                  />
                ))}
              </motion.div>
            )}
          </div>

          {/* Bottom decoration */}
          <div style={{
            position: 'absolute',
            bottom: '48px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '16px',
            opacity: 0.3,
          }}>
            {['💧', '🍊', '🥤', '🍵', '☕', '⚡', '🏺', '🥤'].map((emoji, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -8, 0],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
                style={{ fontSize: '1.5rem' }}
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
