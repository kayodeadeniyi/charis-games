export type AnimalId =
  | 'cow'
  | 'sheep'
  | 'pig'
  | 'cat'
  | 'dog'
  | 'duck'
  | 'lion'
  | 'monkey'
  | 'frog'
  | 'owl'
  | 'bear'
  | 'bunny'
  | 'fox'

export interface AnimalSpec {
  id: AnimalId
  name: string
  bg: string
}

export const ANIMAL_SOUND_ANIMALS: AnimalSpec[] = [
  { id: 'cow', name: 'Cow', bg: '#FFE8E0' },
  { id: 'sheep', name: 'Sheep', bg: '#F0F4FF' },
  { id: 'pig', name: 'Pig', bg: '#FFE0EC' },
  { id: 'cat', name: 'Cat', bg: '#FFF3D6' },
  { id: 'dog', name: 'Dog', bg: '#DFF0FF' },
  { id: 'duck', name: 'Duck', bg: '#DFF9F3' },
  { id: 'lion', name: 'Lion', bg: '#FFF8E1' },
]

export const PEEKABOO_ANIMALS: AnimalSpec[] = [
  { id: 'monkey', name: 'Monkey', bg: '#FFD93D' },
  { id: 'frog', name: 'Frog', bg: '#6BCB77' },
  { id: 'owl', name: 'Owl', bg: '#C084FC' },
  { id: 'bear', name: 'Bear', bg: '#E17055' },
  { id: 'bunny', name: 'Bunny', bg: '#FF6FD8' },
  { id: 'fox', name: 'Fox', bg: '#FF7675' },
]
