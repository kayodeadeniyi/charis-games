import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HoldToActivate } from './HoldToActivate'
import { useSettings } from '../context/SettingsContext'
import { gameRegistry } from '../gameRegistry'
import { FACETS } from '../config/facets'
import { formatAgeRange, isAgeAppropriate, RUBRIC_LABELS, type GameDefinition } from '../types/game'

interface ParentPanelProps {
  onClose: () => void
  activeGameId?: string | null
  onBackToShelf?: () => void
  onSelectGame?: (game: GameDefinition) => void
}

function RubricBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="rubric-row">
      <span className="rubric-label">{label}</span>
      <div className="rubric-bar">
        <div className="rubric-fill" style={{ width: `${(score / 5) * 100}%` }} />
      </div>
      <span className="rubric-score">{score}/5</span>
    </div>
  )
}

function GameInfo({ game }: { game: GameDefinition }) {
  const facet = FACETS[game.facet]
  return (
    <div className="parent-game-info">
      <div className="parent-game-header">
        <span className="parent-game-icon">{game.icon}</span>
        <div>
          <h4>{game.title}</h4>
          <span className="facet-tag" style={{ backgroundColor: facet.bgColor, color: facet.color }}>
            {facet.label}
          </span>
          <span className="age-tag">{formatAgeRange(game.ageRange)}</span>
        </div>
      </div>
      <div className="rubric-grid">
        {(Object.keys(RUBRIC_LABELS) as Array<keyof typeof RUBRIC_LABELS>).map((key) => (
          <RubricBar key={key} label={RUBRIC_LABELS[key]} score={game.rubricScores[key]} />
        ))}
      </div>
    </div>
  )
}

export function ParentPanel({
  onClose,
  activeGameId = null,
  onBackToShelf,
  onSelectGame,
}: ParentPanelProps) {
  const { settings, ageInMonths, updateSettings } = useSettings()
  const [expandedGame, setExpandedGame] = useState<string | null>(null)

  return (
    <motion.div
      className="parent-panel-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="parent-panel"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
      >
        <div className="parent-panel-header">
          <h2>Parent Settings</h2>
          <button type="button" className="parent-close-btn" onClick={onClose}>
            Done
          </button>
        </div>

        {activeGameId && onBackToShelf && onSelectGame && (
          <div className="parent-nav-section">
            <h3 className="parent-section-title">Switch game</h3>
            <button type="button" className="parent-back-btn" onClick={onBackToShelf}>
              Back to all games
            </button>
            <div className="parent-game-switcher">
              {gameRegistry.map((game) => (
                <button
                  key={game.id}
                  type="button"
                  className={`parent-switch-btn ${game.id === activeGameId ? 'active' : ''}`}
                  onClick={() => {
                    onSelectGame(game)
                    onClose()
                  }}
                >
                  <span>{game.icon}</span>
                  <span>{game.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="parent-form">
          <label>
            Child&apos;s name
            <input
              type="text"
              value={settings.childName}
              onChange={(e) => updateSettings({ childName: e.target.value })}
            />
          </label>
          <label>
            Birth date
            <input
              type="date"
              value={settings.birthDate}
              onChange={(e) => updateSettings({ birthDate: e.target.value })}
            />
          </label>
          <p className="parent-age-note">
            {settings.childName} is about {ageInMonths} months old.
          </p>
        </div>

        <h3 className="parent-section-title">Game Design Rubric</h3>
        <p className="parent-section-desc">
          Each game is scored on how well it fits toddler play. Tap a game to see details.
        </p>

        <div className="parent-game-list">
          {gameRegistry.map((game) => {
            const appropriate = isAgeAppropriate(game, ageInMonths)
            const expanded = expandedGame === game.id
            return (
              <div key={game.id} className="parent-game-card">
                <button
                  type="button"
                  className="parent-game-toggle"
                  onClick={() => setExpandedGame(expanded ? null : game.id)}
                >
                  <span>{game.icon}</span>
                  <span>{game.title}</span>
                  <span className={`age-badge ${appropriate ? 'ready' : 'later'}`}>
                    {appropriate ? 'Ready' : 'Later'}
                  </span>
                </button>
                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <GameInfo game={game} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ParentGateButton({
  onOpen,
  className = '',
}: {
  onOpen: () => void
  className?: string
}) {
  return (
    <HoldToActivate
      onActivate={onOpen}
      className={`parent-gate-btn ${className}`.trim()}
      label="Hold for parent settings"
    >
      <span className="parent-gate-icon">⚙️</span>
    </HoldToActivate>
  )
}
