import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface Particle {
  id: number
  x: number
  y: number
  color: string
  size: number
  shape: 'circle' | 'star' | 'ring'
  angle: number
  distance: number
}

interface CelebrationContextValue {
  burst: (x: number, y: number, color?: string) => void
  stars: (x: number, y: number) => void
}

const CelebrationCtx = createContext<CelebrationContextValue | null>(null)

let particleId = 0

const COLORS = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF6FD8', '#C084FC']

export function CelebrationProvider({ children }: { children: ReactNode }) {
  const [particles, setParticles] = useState<Particle[]>([])

  const burst = useCallback((x: number, y: number, color?: string) => {
    const shapes: Particle['shape'][] = ['circle', 'star', 'ring']
    const newParticles: Particle[] = Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4
      return {
        id: particleId++,
        x,
        y,
        color: color ?? COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 14,
        shape: shapes[i % shapes.length],
        angle,
        distance: 40 + Math.random() * 80,
      }
    })
    setParticles((prev) => [...prev, ...newParticles])
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)))
    }, 900)
  }, [])

  const stars = useCallback(
    (x: number, y: number) => {
      burst(x, y, '#FFD93D')
      setTimeout(() => burst(x + 24, y - 12, '#FF6FD8'), 60)
      setTimeout(() => burst(x - 18, y + 8, '#4D96FF'), 120)
    },
    [burst],
  )

  return (
    <CelebrationCtx.Provider value={{ burst, stars }}>
      {children}
      <div className="celebration-layer" aria-hidden="true">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className={`celebration-particle celebration-particle--${p.shape}`}
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                backgroundColor: p.shape === 'ring' ? 'transparent' : p.color,
                borderColor: p.color,
                rotate: `${(p.angle * 180) / Math.PI}deg`,
              }}
              initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
              animate={{
                scale: p.shape === 'ring' ? [0, 1.2, 0.8] : [0, 1.2, 0],
                opacity: [1, 1, 0],
                x: Math.cos(p.angle) * p.distance,
                y: Math.sin(p.angle) * p.distance,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </AnimatePresence>
      </div>
    </CelebrationCtx.Provider>
  )
}

export function useCelebration() {
  const ctx = useContext(CelebrationCtx)
  if (!ctx) throw new Error('useCelebration must be used within CelebrationProvider')
  return ctx
}
