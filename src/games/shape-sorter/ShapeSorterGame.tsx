import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../../context/AudioContext'
import { useCelebration } from '../../context/CelebrationContext'

type ShapeType = 'circle' | 'square' | 'triangle'

interface DraggableShape {
  type: ShapeType
  x: number
  y: number
  placed: boolean
  color: string
}

const SHAPE_CONFIG: Record<ShapeType, { color: string; label: string }> = {
  circle: { color: '#FF6B6B', label: 'Circle' },
  square: { color: '#4D96FF', label: 'Square' },
  triangle: { color: '#FFD93D', label: 'Triangle' },
}

const SNAP_RADIUS = 80

const INITIAL_SHAPES: DraggableShape[] = [
  { type: 'circle', x: 15, y: 75, placed: false, color: SHAPE_CONFIG.circle.color },
  { type: 'square', x: 45, y: 75, placed: false, color: SHAPE_CONFIG.square.color },
  { type: 'triangle', x: 75, y: 75, placed: false, color: SHAPE_CONFIG.triangle.color },
]

const TARGETS: Record<ShapeType, { x: number; y: number }> = {
  circle: { x: 20, y: 35 },
  square: { x: 50, y: 35 },
  triangle: { x: 80, y: 35 },
}

function ShapeIcon({ type, size = 80 }: { type: ShapeType; size?: number }) {
  if (type === 'circle') {
    return <div className="shape-icon circle" style={{ width: size, height: size }} />
  }
  if (type === 'square') {
    return <div className="shape-icon square" style={{ width: size * 0.85, height: size * 0.85 }} />
  }
  return (
    <div
      className="shape-icon triangle"
      style={{
        borderLeftWidth: size * 0.45,
        borderRightWidth: size * 0.45,
        borderBottomWidth: size * 0.78,
      }}
    />
  )
}

export function ShapeSorterGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shapes, setShapes] = useState<DraggableShape[]>(INITIAL_SHAPES)
  const [dragging, setDragging] = useState<ShapeType | null>(null)
  const { play, speak } = useAudio()
  const { stars } = useCelebration()

  const getContainerRect = () => containerRef.current?.getBoundingClientRect()

  const handlePointerDown = (type: ShapeType, e: React.PointerEvent) => {
    if (shapes.find((s) => s.type === type)?.placed) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(type)
    play('whoosh')
  }

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return
      const rect = getContainerRect()
      if (!rect) return
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setShapes((prev) =>
        prev.map((s) => (s.type === dragging ? { ...s, x, y } : s)),
      )
    },
    [dragging],
  )

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return
      const shape = shapes.find((s) => s.type === dragging)
      const target = TARGETS[dragging]
      if (!shape) return

      const dx = shape.x - target.x
      const dy = shape.y - target.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < SNAP_RADIUS / 4) {
        setShapes((prev) =>
          prev.map((s) =>
            s.type === dragging ? { ...s, x: target.x, y: target.y, placed: true } : s,
          ),
        )
        play('chime')
        speak(SHAPE_CONFIG[dragging].label)
        stars(e.clientX, e.clientY)

        const allPlaced = shapes.filter((s) => s.type !== dragging).every((s) => s.placed)
        if (allPlaced) {
          setTimeout(() => {
            play('chime')
            speak('Great job!')
            setTimeout(() => setShapes(INITIAL_SHAPES.map((s) => ({ ...s }))), 2000)
          }, 500)
        }
      }

      setDragging(null)
    },
    [dragging, play, shapes, speak, stars],
  )

  return (
    <div
      ref={containerRef}
      className="shape-sorter-game"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="shape-targets">
        {(Object.keys(TARGETS) as ShapeType[]).map((type) => (
          <div
            key={type}
            className="shape-target"
            style={{ left: `${TARGETS[type].x}%`, top: `${TARGETS[type].y}%` }}
          >
            <ShapeIcon type={type} size={90} />
          </div>
        ))}
      </div>

      {shapes.map((shape) => (
        <motion.div
          key={shape.type}
          className={`draggable-shape ${shape.placed ? 'placed' : ''}`}
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            backgroundColor: shape.color,
            zIndex: dragging === shape.type ? 10 : shape.placed ? 1 : 5,
          }}
          animate={{ scale: dragging === shape.type ? 1.1 : 1 }}
          onPointerDown={(e) => handlePointerDown(shape.type, e)}
        >
          <ShapeIcon type={shape.type} size={70} />
        </motion.div>
      ))}
    </div>
  )
}
