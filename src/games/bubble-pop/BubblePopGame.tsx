import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAudio } from '../../context/AudioContext'
import { useCelebration } from '../../context/CelebrationContext'

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  color: string
  speed: number
  wobble: number
  wobbleSpeed: number
}

const BUBBLE_COLORS = ['#74B9FF', '#A29BFE', '#FD79A8', '#55EFC4', '#FFEAA7', '#FF7675']

let bubbleId = 0

function createBubble(width: number, height: number): Bubble {
  const size = 72 + Math.random() * 48
  return {
    id: bubbleId++,
    x: size / 2 + Math.random() * (width - size),
    y: height + size,
    size,
    color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)],
    speed: 0.35 + Math.random() * 0.55,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.02 + Math.random() * 0.03,
  }
}

export function BubblePopGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [popped, setPopped] = useState<number[]>([])
  const { play } = useAudio()
  const { burst } = useCelebration()
  const dimensions = useRef({ width: 800, height: 600 })
  const tickRef = useRef(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      dimensions.current = { width: el.clientWidth, height: el.clientHeight }
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current += 1
      setBubbles((prev) => {
        const { width, height } = dimensions.current
        const next = prev
          .map((b) => ({
            ...b,
            y: b.y - b.speed * 2.2,
            wobble: b.wobble + b.wobbleSpeed,
            x: b.x + Math.sin(b.wobble) * 0.6,
          }))
          .filter((b) => b.y > -b.size && !popped.includes(b.id))
        if (next.length < 8) {
          next.push(createBubble(width, height))
        }
        return next
      })
    }, 50)
    return () => clearInterval(interval)
  }, [popped])

  const popBubble = useCallback(
    (bubble: Bubble, clientX: number, clientY: number) => {
      play('pop')
      burst(clientX, clientY, bubble.color)
      setPopped((prev) => [...prev, bubble.id])
      setTimeout(() => {
        setBubbles((prev) => prev.filter((b) => b.id !== bubble.id))
        setPopped((prev) => prev.filter((id) => id !== bubble.id))
      }, 350)
    },
    [burst, play],
  )

  return (
    <div ref={containerRef} className="bubble-pop-game">
      <div className="bubble-sky" />
      <AnimatePresence>
        {bubbles.map((bubble) => (
          <motion.button
            key={bubble.id}
            type="button"
            className="bubble"
            style={{
              left: bubble.x - bubble.size / 2,
              top: bubble.y - bubble.size / 2,
              width: bubble.size,
              height: bubble.size,
              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 18%, ${bubble.color} 62%, ${bubble.color}dd 100%)`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [1, 1.04, 1],
              opacity: 1,
            }}
            exit={{ scale: 1.6, opacity: 0, filter: 'blur(4px)' }}
            transition={{
              scale: { repeat: Infinity, duration: 2.5 + (bubble.id % 3) * 0.3, ease: 'easeInOut' },
              opacity: { duration: 0.2 },
            }}
            whileTap={{ scale: 1.15 }}
            onPointerDown={(e) => {
              e.preventDefault()
              popBubble(bubble, e.clientX, e.clientY)
            }}
            aria-label="Pop bubble"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
