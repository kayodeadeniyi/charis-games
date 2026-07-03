import type { ComponentType } from 'react'

export type RubricKey =
  | 'touchForgiveness'
  | 'noFailPlay'
  | 'instantFeedback'
  | 'zeroReading'
  | 'calmSensoryLoad'
  | 'selfDirected'
  | 'ageFit'
  | 'parentSafety'

export type RubricScores = Record<RubricKey, number>

export const RUBRIC_LABELS: Record<RubricKey, string> = {
  touchForgiveness: 'Touch forgiveness',
  noFailPlay: 'No-fail play',
  instantFeedback: 'Instant feedback',
  zeroReading: 'Zero reading',
  calmSensoryLoad: 'Calm sensory load',
  selfDirected: 'Self-directed',
  ageFit: 'Age fit',
  parentSafety: 'Parent safety',
}

export type FacetId =
  | 'cause-effect'
  | 'language-sounds'
  | 'shapes-problem-solving'
  | 'colors-creativity'
  | 'object-permanence'

export interface AgeRange {
  minMonths: number
  maxMonths: number
}

export interface GameDefinition {
  id: string
  title: string
  icon: string
  facet: FacetId
  ageRange: AgeRange
  rubricScores: RubricScores
  component: ComponentType
}

export function getAgeInMonths(birthDate: string): number {
  const birth = new Date(birthDate)
  const now = new Date()
  return (
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth())
  )
}

export function isAgeAppropriate(game: GameDefinition, ageInMonths: number): boolean {
  return ageInMonths >= game.ageRange.minMonths && ageInMonths <= game.ageRange.maxMonths
}

export function formatAgeRange(range: AgeRange): string {
  const minYears = Math.floor(range.minMonths / 12)
  const maxYears = Math.floor(range.maxMonths / 12)
  if (range.minMonths < 12) {
    return `${range.minMonths}mo – ${maxYears}y`
  }
  return `${minYears}y – ${maxYears}y`
}
