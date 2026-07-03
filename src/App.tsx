import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { AudioProvider } from './context/AudioContext'
import { CelebrationProvider } from './context/CelebrationContext'
import { SettingsProvider, useSettings } from './context/SettingsContext'
import { GameShelf } from './components/GameShelf'
import { GameShell } from './components/GameShell'
import { ParentGateButton, ParentPanel } from './components/ParentPanel'
import { gameRegistry } from './gameRegistry'
import type { GameDefinition } from './types/game'

function AppContent() {
  const { settings, ageInMonths } = useSettings()
  const [activeGame, setActiveGame] = useState<GameDefinition | null>(null)
  const [showParentPanel, setShowParentPanel] = useState(false)

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {activeGame ? (
          <GameShell
            key={activeGame.id}
            game={activeGame}
            onExit={() => setActiveGame(null)}
            onSelectGame={setActiveGame}
            onOpenParentPanel={() => setShowParentPanel(true)}
          >
            <activeGame.component />
          </GameShell>
        ) : (
          <div key="shelf" className="shelf-screen">
            <GameShelf
              games={gameRegistry}
              childName={settings.childName}
              ageInMonths={ageInMonths}
              onSelectGame={setActiveGame}
            />
            <ParentGateButton onOpen={() => setShowParentPanel(true)} />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showParentPanel && (
          <ParentPanel
            activeGameId={activeGame?.id ?? null}
            onBackToShelf={() => setActiveGame(null)}
            onSelectGame={setActiveGame}
            onClose={() => setShowParentPanel(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <SettingsProvider>
      <AudioProvider>
        <CelebrationProvider>
          <AppContent />
        </CelebrationProvider>
      </AudioProvider>
    </SettingsProvider>
  )
}
