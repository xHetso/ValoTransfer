import type { RankTier } from '@/types/player'

interface RankMeta {
  label: string
  colorFrom: string
  colorTo: string
}

export const RANK_META: Record<RankTier, RankMeta> = {
  iron: { label: 'Железо', colorFrom: '#5b5b63', colorTo: '#3a3a40' },
  bronze: { label: 'Бронза', colorFrom: '#b3814f', colorTo: '#7d5834' },
  silver: { label: 'Серебро', colorFrom: '#c7cdd6', colorTo: '#8b93a0' },
  gold: { label: 'Золото', colorFrom: '#f0c04a', colorTo: '#b8862a' },
  platinum: { label: 'Платина', colorFrom: '#4fd3c4', colorTo: '#2b9c92' },
  diamond: { label: 'Алмаз', colorFrom: '#c98bf5', colorTo: '#8b4fd6' },
  ascendant: { label: 'Восходящий', colorFrom: '#4fe08a', colorTo: '#22a35c' },
  immortal: { label: 'Бессмертный', colorFrom: '#ff6b8b', colorTo: '#c22753' },
  radiant: { label: 'Сияющий', colorFrom: '#fff3a3', colorTo: '#e0b84a' },
}
