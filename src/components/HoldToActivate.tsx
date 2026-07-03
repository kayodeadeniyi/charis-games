import { useCallback, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

interface HoldToActivateProps {
  onActivate: () => void
  holdDuration?: number
  className?: string
  children: React.ReactNode
  label?: string
  showRing?: boolean
}

export function HoldToActivate({
  onActivate,
  holdDuration = 3000,
  className = '',
  children,
  label = 'Hold',
  showRing = true,
}: HoldToActivateProps) {
  const [progress, setProgress] = useState(0)
  const timerRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const clear = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    timerRef.current = null
    startRef.current = null
    setProgress(0)
  }, [])

  const tick = useCallback(() => {
    if (!startRef.current) return
    const elapsed = Date.now() - startRef.current
    setProgress(Math.min(elapsed / holdDuration, 1))
    if (elapsed < holdDuration) {
      rafRef.current = requestAnimationFrame(tick)
    }
  }, [holdDuration])

  const startHold = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      e.preventDefault()
      clear()
      e.currentTarget.setPointerCapture(e.pointerId)
      startRef.current = Date.now()
      rafRef.current = requestAnimationFrame(tick)
      timerRef.current = window.setTimeout(() => {
        onActivate()
        clear()
      }, holdDuration)
    },
    [clear, holdDuration, onActivate, tick],
  )

  const endHold = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
      clear()
    },
    [clear],
  )

  const ringStyle = showRing
    ? ({
        '--hold-progress': `${progress * 360}deg`,
      } as React.CSSProperties)
    : undefined

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`hold-button ${progress > 0 ? 'holding' : ''} ${className}`}
      style={ringStyle}
      aria-label={label}
      onPointerDown={startHold}
      onPointerUp={endHold}
      onPointerCancel={endHold}
      onLostPointerCapture={clear}
    >
      {children}
      {showRing && progress > 0 && (
        <span className="hold-ring" aria-hidden="true" />
      )}
    </button>
  )
}
