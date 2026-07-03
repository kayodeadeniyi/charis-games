import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { audioManager } from '../services/audioManager'

interface AudioContextValue {
  unlock: () => void
  play: (type: Parameters<typeof audioManager.play>[0]) => void
  playAnimal: (id: Parameters<typeof audioManager.playAnimal>[0]) => void
  stopAnimalSounds: () => void
  stopSpeech: () => void
  speak: (text: string) => void
}

const AudioCtx = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const unlock = useCallback(() => audioManager.unlock(), [])
  const play = useCallback((type: Parameters<typeof audioManager.play>[0]) => audioManager.play(type), [])
  const playAnimal = useCallback((id: Parameters<typeof audioManager.playAnimal>[0]) => audioManager.playAnimal(id), [])
  const stopAnimalSounds = useCallback(() => audioManager.stopAnimalSounds(), [])
  const stopSpeech = useCallback(() => audioManager.stopSpeech(), [])
  const speak = useCallback((text: string) => audioManager.speak(text), [])

  return (
    <AudioCtx.Provider value={{ unlock, play, playAnimal, stopAnimalSounds, stopSpeech, speak }}>
      {children}
    </AudioCtx.Provider>
  )
}

export function useAudio() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
