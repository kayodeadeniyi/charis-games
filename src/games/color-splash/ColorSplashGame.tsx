import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../../context/AudioContext'

interface Splat {
  id: number
  x: number
  y: number
  color: string
  size: number
  rotation: number
}

const PALETTE = [
  { color: '#FF6B6B', name: 'Red' },
  { color: '#FFD93D', name: 'Yellow' },
  { color: '#6BCB77', name: 'Green' },
  { color: '#4D96FF', name: 'Blue' },
  { color: '#C084FC', name: 'Purple' },
  { color: '#FF6FD8', name: 'Pink' },
]

let splatId = 0

export function ColorSplashGame() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [splats, setSplats] = useState<Splat[]>([])
  const [activeColor, setActiveColor] = useState(PALETTE[0])
  const { play, speak } = useAudio()

  const addSplat = useCallback(
    (clientX: number, clientY: number) => {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return
      const x = ((clientX - rect.left) / rect.width) * 100
      const y = ((clientY - rect.top) / rect.height) * 100
      const size = 64 + Math.random() * 48
      const rotation = Math.random() * 360

      setSplats((prev) => [
        ...prev,
        { id: splatId++, x, y, color: activeColor.color, size, rotation },
      ])
      play('splat')
      setTimeout(() => speak(activeColor.name), 80)
    },
    [activeColor, play, speak],
  )

  const clearCanvas = () => {
    setSplats([])
    play('whoosh')
    speak('All clean!')
  }

  return (
    <div className="color-splash-game">
      <div
        ref={canvasRef}
        className="splash-canvas"
        onPointerDown={(e) => {
          e.preventDefault()
          addSplat(e.clientX, e.clientY)
        }}
      >
        {splats.map((splat) => (
          <motion.div
            key={splat.id}
            className="splat"
            style={{
              left: `${splat.x}%`,
              top: `${splat.y}%`,
              width: splat.size,
              height: splat.size,
              backgroundColor: splat.color,
              rotate: splat.rotation,
            }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: [0, 1.15, 1], opacity: 0.88 }}
            transition={{ type: 'spring', stiffness: 420, damping: 14 }}
          />
        ))}
      </div>

      <div className="color-palette">
        {PALETTE.map((item) => (
          <motion.button
            key={item.color}
            type="button"
            className={`color-swatch ${activeColor.color === item.color ? 'active' : ''}`}
            style={{ backgroundColor: item.color }}
            onClick={() => {
              setActiveColor(item)
              speak(item.name)
            }}
            whileTap={{ scale: 0.88 }}
            aria-label={item.name}
          />
        ))}
        <motion.button
          type="button"
          className="clear-btn"
          onClick={clearCanvas}
          whileTap={{ scale: 0.9 }}
          aria-label="Clear canvas"
        >
          🧽
        </motion.button>
      </div>
    </div>
  )
}
