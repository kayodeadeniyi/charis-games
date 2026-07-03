import type { FacetId } from '../types/game'

export interface FacetConfig {
  id: FacetId
  label: string
  color: string
  bgColor: string
}

export const FACETS: Record<FacetId, FacetConfig> = {
  'cause-effect': {
    id: 'cause-effect',
    label: 'Cause & Effect',
    color: '#0984E3',
    bgColor: '#DFF0FF',
  },
  'language-sounds': {
    id: 'language-sounds',
    label: 'Language & Sounds',
    color: '#E17055',
    bgColor: '#FFE8E0',
  },
  'shapes-problem-solving': {
    id: 'shapes-problem-solving',
    label: 'Shapes & Problem Solving',
    color: '#6C5CE7',
    bgColor: '#EDE7FF',
  },
  'colors-creativity': {
    id: 'colors-creativity',
    label: 'Colors & Creativity',
    color: '#00B894',
    bgColor: '#DFF9F3',
  },
  'object-permanence': {
    id: 'object-permanence',
    label: 'Surprise & Peekaboo',
    color: '#FDCB6E',
    bgColor: '#FFF3D6',
  },
}
