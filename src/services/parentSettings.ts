const STORAGE_KEY = 'charis-arcade-settings'

export interface ParentSettings {
  childName: string
  birthDate: string
}

const DEFAULT_SETTINGS: ParentSettings = {
  childName: 'Charis',
  birthDate: new Date(new Date().setFullYear(new Date().getFullYear() - 2)).toISOString().split('T')[0],
}

export function loadSettings(): ParentSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
    }
  } catch {
    // ignore
  }
  return DEFAULT_SETTINGS
}

export function saveSettings(settings: ParentSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}
