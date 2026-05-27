'use client'

import { useState } from 'react'
import { GAMES, getGame } from '@/lib/gameData'
import type { Game } from '@/types'

interface GameProfileFormProps {
  initialGame?: Game
  onSubmit: (data: GameProfileData) => Promise<void>
  submitLabel?: string
}

export interface GameProfileData {
  game: string
  rank: string
  role: string
  behaviors: string[]
  in_game_name: string
  discord_tag: string
}

export default function GameProfileForm({ initialGame, onSubmit, submitLabel = 'Save Profile' }: GameProfileFormProps) {
  const [selectedGame, setSelectedGame] = useState<string>(initialGame ?? '')
  const [rank, setRank] = useState('')
  const [role, setRole] = useState('')
  const [behaviors, setBehaviors] = useState<string[]>([])
  const [inGameName, setInGameName] = useState('')
  const [discordTag, setDiscordTag] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const gameConfig = selectedGame ? getGame(selectedGame) : undefined

  function toggleBehavior(b: string) {
    setBehaviors((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : prev.length < 4 ? [...prev, b] : prev
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedGame || !rank || !inGameName) {
      setError('Please fill in all required fields.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await onSubmit({ game: selectedGame, rank, role, behaviors, in_game_name: inGameName, discord_tag: discordTag })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      {/* Game selector */}
      <div>
        <label className="block text-sm text-gray-400 mb-3">Select Game *</label>
        <div className="grid grid-cols-4 gap-2">
          {GAMES.map((g) => (
            <button
              key={g.name}
              type="button"
              onClick={() => { setSelectedGame(g.name); setRank(''); setRole(''); setBehaviors([]) }}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                selectedGame === g.name
                  ? 'bg-yellow-400 text-black border-yellow-400'
                  : 'bg-[#0d0d0d] text-gray-400 border-[#333] hover:border-yellow-400/50'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      {gameConfig && (
        <>
          {/* Rank */}
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Rank *</label>
            <select
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className="w-full bg-[#0d0d0d] border border-[#333] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition-colors"
            >
              <option value="">Select rank</option>
              {gameConfig.ranks.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Role (MOBAs + OW2) */}
          {gameConfig.roles.length > 0 && (
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Role / Position</label>
              <div className="flex flex-wrap gap-2">
                {gameConfig.roles.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(role === r ? '' : r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      role === r
                        ? 'bg-yellow-400 text-black border-yellow-400'
                        : 'bg-[#0d0d0d] text-gray-400 border-[#333] hover:border-yellow-400/50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Behaviors */}
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">
              Play Style <span className="text-gray-600">(pick up to 4)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {gameConfig.behaviors.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => toggleBehavior(b)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    behaviors.includes(b)
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-[#0d0d0d] text-gray-400 border-[#333] hover:border-yellow-400/50'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* In-game name */}
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">In-Game Name *</label>
        <input
          type="text"
          required
          value={inGameName}
          onChange={(e) => setInGameName(e.target.value)}
          placeholder="Your in-game username"
          className="w-full bg-[#0d0d0d] border border-[#333] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>

      {/* Discord tag */}
      <div>
        <label className="block text-sm text-gray-400 mb-1.5">Discord Tag</label>
        <input
          type="text"
          value={discordTag}
          onChange={(e) => setDiscordTag(e.target.value)}
          placeholder="username or username#1234"
          className="w-full bg-[#0d0d0d] border border-[#333] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-semibold py-2.5 rounded-lg transition-colors"
      >
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}
