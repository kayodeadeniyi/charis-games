import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { audioManager } from '../services/audioManager'

interface AudioContextValue {
  unlock: () => void
  play: (type: Parameters<typeof audioManager.play>[0]) => void
  speak: (text: string) => void
}

const AudioCtx = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const unlock = useCallback(() => audioManager.unlock(), [])
  const play = useCallback((type: Parameters<typeof audioManager.play>[0]) => audioManager.play(type), [])
  const speak = useCallback((text: string) => audioManager.speak(text), [])

  return <AudioCtx.Provider value={{ unlock, play, speak }}>{children}</AudioCtx.Provider>
}

export function useAudio() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used within AudioProvider')
  return ctx
}
