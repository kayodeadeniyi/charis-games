import type { GameDefinition } from '../../types/game'
import { ShapeSorterGame } from './ShapeSorterGame'

const TODDLER_RUBRIC: GameDefinition['rubricScores'] = {
  touchForgiveness: 5,
  noFailPlay: 5,
  instantFeedback: 5,
  zeroReading: 5,
  calmSensoryLoad: 4,
  selfDirected: 5,
  ageFit: 4,
  parentSafety: 5,
}

export const shapeSorterDefinition: GameDefinition = {
  id: 'shape-sorter',
  title: 'Shape Sorter',
  icon: '🔷',
  facet: 'shapes-problem-solving',
  ageRange: { minMonths: 24, maxMonths: 48 },
  rubricScores: TODDLER_RUBRIC,
  component: ShapeSorterGame,
}

export { ShapeSorterGame }
