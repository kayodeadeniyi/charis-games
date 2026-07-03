import type { AnimalId } from './animalTypes'

/** SoundBible grab.php IDs — must match the id on each sound's download page, not the URL slug. */
export const ANIMAL_SOUND_SOURCES: Record<AnimalId, number> = {
  cow: 1778,
  sheep: 1012,
  pig: 1221,
  cat: 1287,
  dog: 75,
  duck: 1862,
  lion: 1282,
  monkey: 1188,
  frog: 1336,
  owl: 1331,
  bear: 241,
  bunny: 2144,
  fox: 977,
}

export const ALL_ANIMAL_IDS = Object.keys(ANIMAL_SOUND_SOURCES) as AnimalId[]
