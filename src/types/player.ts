export type PlayerRole = 'duelist' | 'controller' | 'initiator' | 'sentinel' | 'specialist'

export type Platform = 'pc' | 'console'

export type Gender = 'male' | 'female'

export type RankTier =
  | 'iron'
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'diamond'
  | 'ascendant'
  | 'immortal'
  | 'radiant'

export interface PlayerListing {
  id: string
  username: string
  tag: string
  roles: PlayerRole[]
  gender: Gender
  age: number
  platform: Platform
  rank: RankTier
  isTopRated?: boolean
  isOwn?: boolean
}

export type ListingCategory = 'players' | 'groups' | 'teams'
