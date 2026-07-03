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

export type AnimalSound =
  | 'moo'
  | 'baa'
  | 'oink'
  | 'meow'
  | 'woof'
  | 'quack'
  | 'roar'
  | 'ribbit'
  | 'hoot'
  | 'monkey'
  | 'growl'
  | 'squeak'
  | 'yip'

export interface AnimalSpec {
  id: AnimalId
  name: string
  sound: AnimalSound
  bg: string
}

export const ANIMAL_SOUND_ANIMALS: AnimalSpec[] = [
  { id: 'cow', name: 'Cow', sound: 'moo', bg: '#FFE8E0' },
  { id: 'sheep', name: 'Sheep', sound: 'baa', bg: '#F0F4FF' },
  { id: 'pig', name: 'Pig', sound: 'oink', bg: '#FFE0EC' },
  { id: 'cat', name: 'Cat', sound: 'meow', bg: '#FFF3D6' },
  { id: 'dog', name: 'Dog', sound: 'woof', bg: '#DFF0FF' },
  { id: 'duck', name: 'Duck', sound: 'quack', bg: '#DFF9F3' },
  { id: 'lion', name: 'Lion', sound: 'roar', bg: '#FFF8E1' },
]

export const PEEKABOO_ANIMALS: AnimalSpec[] = [
  { id: 'monkey', name: 'Monkey', sound: 'monkey', bg: '#FFD93D' },
  { id: 'frog', name: 'Frog', sound: 'ribbit', bg: '#6BCB77' },
  { id: 'owl', name: 'Owl', sound: 'hoot', bg: '#C084FC' },
  { id: 'bear', name: 'Bear', sound: 'growl', bg: '#E17055' },
  { id: 'bunny', name: 'Bunny', sound: 'squeak', bg: '#FF6FD8' },
  { id: 'fox', name: 'Fox', sound: 'yip', bg: '#FF7675' },
]
