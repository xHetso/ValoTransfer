const GRADIENTS: Array<[string, string]> = [
  ['#ff6b81', '#c9184a'],
  ['#7fd1ff', '#2b6fb3'],
  ['#f0c04a', '#b8862a'],
  ['#c98bf5', '#8b4fd6'],
  ['#4fe08a', '#22a35c'],
  ['#ff9f5b', '#d9622a'],
]

function hashString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function avatarGradient(seed: string): [string, string] {
  const index = hashString(seed) % GRADIENTS.length
  return GRADIENTS[index]!
}

export function avatarInitials(username: string): string {
  return username.slice(0, 2).toUpperCase()
}
