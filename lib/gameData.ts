import { Game } from '@/types'

export interface GameConfig {
  name: Game
  icon: string
  type: 'fps' | 'moba' | 'br' | 'team-fps'
  ranks: string[]
  roles: string[]
  behaviors: string[]
}

const CDN = 'https://img.icons8.com/color/96'

export const GAMES: GameConfig[] = [
  {
    name: 'Valorant',
    icon: `${CDN}/valorant.png`,
    type: 'fps',
    ranks: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'],
    roles: [],
    behaviors: ['Duelist', 'Initiator', 'Controller', 'Sentinel', 'IGL', 'Entry', 'Lurker', 'Support'],
  },
  {
    name: 'CS2',
    icon: `${CDN}/counter-strike.png`,
    type: 'fps',
    ranks: ['Silver I', 'Silver II', 'Silver III', 'Silver IV', 'Silver Elite', 'Silver Elite Master', 'Gold Nova I', 'Gold Nova II', 'Gold Nova III', 'Gold Nova Master', 'Master Guardian I', 'Master Guardian II', 'Master Guardian Elite', 'Distinguished Master Guardian', 'Legendary Eagle', 'Legendary Eagle Master', 'Supreme Master First Class', 'Global Elite'],
    roles: [],
    behaviors: ['Entry Fragger', 'AWPer', 'Support', 'IGL', 'Lurker', 'Rifler'],
  },
  {
    name: 'Apex Legends',
    icon: 'https://www.rw-designer.com/icon-image/21509-64x64x32.png',
    type: 'br',
    ranks: ['Rookie', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Predator'],
    roles: [],
    behaviors: ['Aggressive', 'Support', 'Recon', 'IGL', 'Anchor'],
  },
  {
    name: 'League of Legends',
    icon: `${CDN}/league-of-legends.png`,
    type: 'moba',
    ranks: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Emerald', 'Diamond', 'Master', 'Grandmaster', 'Challenger'],
    roles: ['Top', 'Jungle', 'Mid', 'Bot', 'Support'],
    behaviors: ['Carry', 'Shotcaller', 'Engage', 'Peel', 'Split Push'],
  },
  {
    name: 'Dota 2',
    icon: `${CDN}/dota.png`,
    type: 'moba',
    ranks: ['Herald', 'Guardian', 'Crusader', 'Archon', 'Legend', 'Ancient', 'Divine', 'Immortal'],
    roles: ['Carry', 'Mid', 'Offlane', 'Soft Support', 'Hard Support'],
    behaviors: ['Carry', 'Shotcaller', 'Initiator', 'Pusher', 'Ganker'],
  },
  {
    name: 'Overwatch 2',
    icon: `${CDN}/overwatch.png`,
    type: 'team-fps',
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Grandmaster', 'Top 500'],
    roles: ['Tank', 'DPS', 'Support', 'Flex'],
    behaviors: ['Aggressive', 'Peel', 'Dive', 'Brawl', 'Poke'],
  },
  {
    name: 'PUBG',
    icon: `${CDN}/pubg.png`,
    type: 'br',
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Ace', 'Conqueror'],
    roles: [],
    behaviors: ['Aggressive', 'Passive', 'Sniper', 'IGL', 'Support'],
  },
  {
    name: 'Fortnite',
    icon: `${CDN}/fortnite.png`,
    type: 'br',
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Elite', 'Champion', 'Unreal'],
    roles: [],
    behaviors: ['Builder', 'Aggressive', 'Passive', 'Shotgunner', 'Sniper'],
  },
]

export const GAME_MAP = Object.fromEntries(GAMES.map((g) => [g.name, g])) as Record<Game, GameConfig>

export function getGame(name: string): GameConfig | undefined {
  return GAMES.find((g) => g.name === name)
}
