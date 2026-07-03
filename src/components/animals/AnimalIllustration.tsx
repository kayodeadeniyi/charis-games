import type { AnimalId } from './animalTypes'

const ANIMAL_FILES: Record<AnimalId, string> = {
  cow: 'cow.jpg',
  sheep: 'sheep.jpg',
  pig: 'pig.jpg',
  cat: 'cat.jpg',
  dog: 'dog.jpg',
  duck: 'duck.jpg',
  lion: 'lion.jpg',
  monkey: 'monkey.jpg',
  frog: 'frog.jpg',
  owl: 'owl.jpg',
  bear: 'bear.jpg',
  bunny: 'bunny.jpg',
  fox: 'fox.jpg',
}

interface AnimalIllustrationProps {
  id: AnimalId
  active?: boolean
  className?: string
}

export function AnimalIllustration({ id, active = false, className = '' }: AnimalIllustrationProps) {
  const src = `${import.meta.env.BASE_URL}animals/${ANIMAL_FILES[id]}`

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      loading="eager"
      decoding="async"
      className={`animal-photo ${active ? 'active' : ''} ${className}`.trim()}
    />
  )
}
