import { motion } from 'framer-motion'
import type { GameDefinition } from '../types/game'

interface GameSwitcherProps {
  games: GameDefinition[]
  activeGameId: string
  onSelectGame: (game: GameDefinition) => void
}

export function GameSwitcher({ games, activeGameId, onSelectGame }: GameSwitcherProps) {
  return (
    <nav className="game-switcher" aria-label="Switch game">
      {games.map((game) => {
        const isActive = game.id === activeGameId
        return (
          <motion.button
            key={game.id}
            type="button"
            className={`game-switcher-btn ${isActive ? 'active' : ''}`}
            onClick={() => onSelectGame(game)}
            whileTap={{ scale: 0.9 }}
            aria-label={game.title}
            aria-current={isActive ? 'true' : undefined}
          >
            <span className="game-switcher-icon">{game.icon}</span>
          </motion.button>
        )
      })}
    </nav>
  )
}
