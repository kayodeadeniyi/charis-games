import type { GameDefinition } from '../../types/game'
import { ColorSplashGame } from './ColorSplashGame'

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

export const colorSplashDefinition: GameDefinition = {
  id: 'color-splash',
  title: 'Color Splash',
  icon: '🎨',
  facet: 'colors-creativity',
  ageRange: { minMonths: 18, maxMonths: 48 },
  rubricScores: TODDLER_RUBRIC,
  component: ColorSplashGame,
}

export { ColorSplashGame }
