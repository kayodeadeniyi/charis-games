import type { GameDefinition } from '../../types/game'
import { PeekabooGame } from './PeekabooGame'

const TODDLER_RUBRIC: GameDefinition['rubricScores'] = {
  touchForgiveness: 5,
  noFailPlay: 5,
  instantFeedback: 5,
  zeroReading: 5,
  calmSensoryLoad: 5,
  selfDirected: 5,
  ageFit: 5,
  parentSafety: 5,
}

export const peekabooDefinition: GameDefinition = {
  id: 'peekaboo',
  title: 'Peekaboo',
  icon: '🙈',
  facet: 'object-permanence',
  ageRange: { minMonths: 12, maxMonths: 36 },
  rubricScores: TODDLER_RUBRIC,
  component: PeekabooGame,
}

export { PeekabooGame }
