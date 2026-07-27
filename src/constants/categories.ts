import type { ListingCategory } from '@/types/player'

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  players: 'Игроки',
  groups: 'Группы',
  teams: 'Команды',
}

export const CATEGORY_ORDER: ListingCategory[] = ['players', 'groups', 'teams']
