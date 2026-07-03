import type { GameDefinition } from '../../types/game'
import { AnimalSoundsGame } from './AnimalSoundsGame'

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

export const animalSoundsDefinition: GameDefinition = {
  id: 'animal-sounds',
  title: 'Animal Sounds',
  icon: '🐮',
  facet: 'language-sounds',
  ageRange: { minMonths: 18, maxMonths: 48 },
  rubricScores: TODDLER_RUBRIC,
  component: AnimalSoundsGame,
}

export { AnimalSoundsGame }
