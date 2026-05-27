export interface Profile {
  id: string
  username: string
  avatar_url: string | null
  created_at: string
}

export interface GameProfile {
  id: string
  user_id: string
  game: string
  rank: string
  in_game_name: string
  discord_tag: string | null
  role: string | null
  behaviors: string[]
  is_looking: boolean
  created_at: string
  profiles?: Profile
}

export type Game =
  | 'Valorant'
  | 'CS2'
  | 'Apex Legends'
  | 'League of Legends'
  | 'Dota 2'
  | 'Overwatch 2'
  | 'PUBG'
  | 'Fortnite'
