import type { GameDefinition } from '../../types/game'
import { BubblePopGame } from './BubblePopGame'

const TODDLER_RUBRIC: GameDefinition['rubricScores'] = {
  touchForgiveness: 5,
  noFailPlay: 5,
  instantFeedback: 5,
  zeroReading: 5,
  calmSensoryLoad: 4,
  selfDirected: 5,
  ageFit: 5,
  parentSafety: 5,
}

export const bubblePopDefinition: GameDefinition = {
  id: 'bubble-pop',
  title: 'Bubble Pop',
  icon: '🫧',
  facet: 'cause-effect',
  ageRange: { minMonths: 18, maxMonths: 48 },
  rubricScores: TODDLER_RUBRIC,
  component: BubblePopGame,
}

export { BubblePopGame }
