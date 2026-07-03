import { motion } from 'framer-motion'
import { FACETS } from '../config/facets'
import { isAgeAppropriate, type GameDefinition } from '../types/game'

interface GameShelfProps {
  games: GameDefinition[]
  childName: string
  ageInMonths: number
  onSelectGame: (game: GameDefinition) => void
}

export function GameShelf({ games, childName, ageInMonths, onSelectGame }: GameShelfProps) {
  const readyGames = games.filter((g) => isAgeAppropriate(g, ageInMonths))
  const laterGames = games.filter((g) => !isAgeAppropriate(g, ageInMonths))

  return (
    <div className="game-shelf">
      <motion.header
        className="shelf-header"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <h1 className="shelf-greeting">Hi {childName}!</h1>
        <p className="shelf-subtitle">Pick a game to play</p>
      </motion.header>

      <div className="shelf-grid">
        {readyGames.map((game, index) => (
          <GameCard key={game.id} game={game} index={index} onSelect={() => onSelectGame(game)} />
        ))}
      </div>

      {laterGames.length > 0 && (
        <>
          <h2 className="shelf-section-title">Coming soon for you</h2>
          <div className="shelf-grid shelf-grid-muted">
            {laterGames.map((game, index) => (
              <GameCard
                key={game.id}
                game={game}
                index={index + readyGames.length}
                onSelect={() => onSelectGame(game)}
                muted
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function GameCard({
  game,
  index,
  onSelect,
  muted = false,
}: {
  game: GameDefinition
  index: number
  onSelect: () => void
  muted?: boolean
}) {
  const facet = FACETS[game.facet]

  return (
    <motion.button
      type="button"
      className={`game-card ${muted ? 'game-card-muted' : ''}`}
      style={{ '--facet-color': facet.color, '--facet-bg': facet.bgColor } as React.CSSProperties}
      onClick={onSelect}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: 'spring', damping: 20, stiffness: 260 }}
      whileTap={{ scale: 0.92 }}
    >
      <motion.span
        className="game-card-icon"
        animate={{ rotate: [0, -4, 4, -2, 0] }}
        transition={{ repeat: Infinity, repeatDelay: 3 + index, duration: 0.6 }}
      >
        {game.icon}
      </motion.span>
      <span className="game-card-title">{game.title}</span>
      <span className="game-card-facet">{facet.label}</span>
    </motion.button>
  )
}
