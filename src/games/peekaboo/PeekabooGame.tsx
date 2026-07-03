import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAudio } from '../../context/AudioContext'
import { AnimalIllustration } from '../../components/animals/AnimalIllustration'
import { PEEKABOO_ANIMALS } from '../../components/animals/animalTypes'

export function PeekabooGame() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [animatingId, setAnimatingId] = useState<number | null>(null)
  const { play, playAnimal, speak, stopAnimalSounds, stopSpeech } = useAudio()

  const toggleFlap = (index: number) => {
    const surprise = PEEKABOO_ANIMALS[index]
    const isRevealed = revealed.has(index)

    if (isRevealed) {
      stopAnimalSounds()
      stopSpeech()
      setRevealed((prev) => {
        const next = new Set(prev)
        next.delete(index)
        return next
      })
      return
    }

    setAnimatingId(index)
    setRevealed((prev) => new Set(prev).add(index))
    play('peekaboo')
    setTimeout(() => {
      playAnimal(surprise.id)
      speak(surprise.name)
      setAnimatingId(null)
    }, 280)
  }

  return (
    <div className="peekaboo-game">
      <div className="peekaboo-grid">
        {PEEKABOO_ANIMALS.map((surprise, index) => {
          const isOpen = revealed.has(index)
          const isAnimating = animatingId === index
          return (
            <motion.button
              key={surprise.id}
              type="button"
              className="peekaboo-door"
              onClick={() => toggleFlap(index)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, type: 'spring', damping: 16 }}
              whileTap={{ scale: 0.94 }}
              aria-label={isOpen ? surprise.name : 'Tap to reveal'}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="open"
                    className="peekaboo-reveal"
                    initial={{ rotateY: -90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  >
                    <AnimalIllustration id={surprise.id} active={isAnimating || isOpen} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="closed"
                    className="peekaboo-flap"
                    style={{ backgroundColor: surprise.bg }}
                    initial={{ rotateY: 0 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="peekaboo-question">?</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
