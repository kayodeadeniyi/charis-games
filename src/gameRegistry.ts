import type { GameDefinition } from './types/game'
import { bubblePopDefinition } from './games/bubble-pop'
import { animalSoundsDefinition } from './games/animal-sounds'
import { shapeSorterDefinition } from './games/shape-sorter'
import { colorSplashDefinition } from './games/color-splash'
import { peekabooDefinition } from './games/peekaboo'

export const gameRegistry: GameDefinition[] = [
  bubblePopDefinition,
  animalSoundsDefinition,
  shapeSorterDefinition,
  colorSplashDefinition,
  peekabooDefinition,
]

export function getGameById(id: string): GameDefinition | undefined {
  return gameRegistry.find((g) => g.id === id)
}
