import type { Gender } from '@/types/player'

export function pluralizeYears(age: number): string {
  const mod10 = age % 10
  const mod100 = age % 100
  if (mod10 === 1 && mod100 !== 11) return 'год'
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return 'года'
  return 'лет'
}

export function genderLabel(gender: Gender): string {
  return gender === 'male' ? 'Мужчина' : 'Женщина'
}
