import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { loadSettings, saveSettings, type ParentSettings } from '../services/parentSettings'
import { getAgeInMonths } from '../types/game'

interface SettingsContextValue {
  settings: ParentSettings
  ageInMonths: number
  updateSettings: (partial: Partial<ParentSettings>) => void
}

const SettingsCtx = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ParentSettings>(() => loadSettings())

  const updateSettings = useCallback((partial: Partial<ParentSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial }
      saveSettings(next)
      return next
    })
  }, [])

  const ageInMonths = getAgeInMonths(settings.birthDate)

  return (
    <SettingsCtx.Provider value={{ settings, ageInMonths, updateSettings }}>
      {children}
    </SettingsCtx.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsCtx)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
