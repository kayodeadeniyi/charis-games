import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../../context/AudioContext'
import { AnimalIllustration } from '../../components/animals/AnimalIllustration'
import { ANIMAL_SOUND_ANIMALS } from '../../components/animals/animalTypes'

export function AnimalSoundsGame() {
  const { playAnimal, speak } = useAudio()
  const [activeId, setActiveId] = useState<string | null>(null)

  const handleTap = (animal: (typeof ANIMAL_SOUND_ANIMALS)[number]) => {
    setActiveId(animal.id)
    playAnimal(animal.id)
    setTimeout(() => speak(animal.name), 120)
    setTimeout(() => setActiveId(null), 900)
  }

  return (
    <div className="animal-sounds-game">
      <div className="animal-grid">
        {ANIMAL_SOUND_ANIMALS.map((animal, index) => {
          const isActive = activeId === animal.id
          return (
            <motion.button
              key={animal.id}
              type="button"
              className={`animal-card ${isActive ? 'active' : ''}`}
              style={{ backgroundColor: animal.bg }}
              onClick={() => handleTap(animal)}
              initial={{ opacity: 0, y: 24 }}
              animate={{
                opacity: 1,
                y: isActive ? -8 : [0, -4, 0],
                scale: isActive ? 1.08 : 1,
              }}
              transition={{
                opacity: { delay: index * 0.05, duration: 0.3 },
                y: isActive
                  ? { type: 'spring', stiffness: 400, damping: 12 }
                  : { repeat: Infinity, repeatDelay: 2.5 + index * 0.4, duration: 2.2, ease: 'easeInOut' },
                scale: { type: 'spring', stiffness: 500, damping: 14 },
              }}
              whileTap={{ scale: 0.92 }}
              aria-label={animal.name}
            >
              <AnimalIllustration id={animal.id} active={isActive} />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
