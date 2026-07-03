import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { HoldToActivate } from './HoldToActivate'
import { ParentGateButton } from './ParentPanel'
import { useAudio } from '../context/AudioContext'
import type { GameDefinition } from '../types/game'

interface GameShellProps {
  game: GameDefinition
  onExit: () => void
  onOpenParentPanel: () => void
  children: React.ReactNode
}

export function GameShell({
  game,
  onExit,
  onOpenParentPanel,
  children,
}: GameShellProps) {
  const { unlock, stopAnimalSounds, stopSpeech } = useAudio()

  useEffect(() => {
    unlock()
    return () => {
      stopAnimalSounds()
      stopSpeech()
    }
  }, [unlock, stopAnimalSounds, stopSpeech])

  return (
    <motion.div
      className="game-shell"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
    >
      <div className="game-shell-header">
        <HoldToActivate
          onActivate={onExit}
          holdDuration={2000}
          className="home-btn"
          label="Hold to go back to all games"
        >
          <span className="home-btn-icon">🏠</span>
          <span className="home-btn-hint">Hold</span>
        </HoldToActivate>
        <span className="game-shell-title">{game.icon}</span>
        <ParentGateButton onOpen={onOpenParentPanel} className="game-shell-parent-btn" />
      </div>
      <div className="game-shell-content">{children}</div>
    </motion.div>
  )
}
