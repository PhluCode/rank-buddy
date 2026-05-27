'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { GAMES, getGame } from '@/lib/gameData'
import PlayerCard from '@/components/PlayerCard'
import type { GameProfile } from '@/types'

type ProfileWithUser = GameProfile & { profiles: { username: string } }

function BrowseContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [selectedGame, setSelectedGame] = useState(searchParams.get('game') ?? GAMES[0].name)
  const [selectedRank, setSelectedRank] = useState('')
  const [selectedBehaviors, setSelectedBehaviors] = useState<string[]>([])
  const [players, setPlayers] = useState<ProfileWithUser[]>([])
  const [loading, setLoading] = useState(true)

  const gameConfig = getGame(selectedGame)
  const supabase = createClient()

  useEffect(() => {
    fetchPlayers()
  }, [selectedGame, selectedRank, selectedBehaviors])

  async function fetchPlayers() {
    setLoading(true)
    let query = supabase
      .from('game_profiles')
      .select('*, profiles(username)')
      .eq('game', selectedGame)
      .eq('is_looking', true)

    if (selectedRank) query = query.eq('rank', selectedRank)
    if (selectedBehaviors.length > 0) query = query.overlaps('behaviors', selectedBehaviors)

    const { data } = await query.order('created_at', { ascending: false }).limit(48)
    setPlayers((data as ProfileWithUser[]) ?? [])
    setLoading(false)
  }

  function toggleBehavior(b: string) {
    setSelectedBehaviors((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    )
  }

  function selectGame(name: string) {
    setSelectedGame(name)
    setSelectedRank('')
    setSelectedBehaviors([])
    router.replace(`/browse?game=${encodeURIComponent(name)}`)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      {/* Filter bar */}
      <div className="sticky top-16 z-40 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-4 space-y-4">
          {/* Game tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {GAMES.map((g) => (
              <button
                key={g.name}
                onClick={() => selectGame(g.name)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedGame === g.name
                    ? 'bg-yellow-400 text-black border-yellow-400'
                    : 'bg-[#141414] text-gray-400 border-[#222] hover:border-yellow-400/40'
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>

          {/* Rank + behavior filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Rank */}
            <select
              value={selectedRank}
              onChange={(e) => setSelectedRank(e.target.value)}
              className="bg-[#141414] border border-[#222] rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-yellow-400/50 transition-colors"
            >
              <option value="">All Ranks</option>
              {gameConfig?.ranks.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            {/* Behavior tags */}
            <div className="flex flex-wrap gap-1.5">
              {gameConfig?.behaviors.map((b) => (
                <button
                  key={b}
                  onClick={() => toggleBehavior(b)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                    selectedBehaviors.includes(b)
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-[#141414] text-gray-400 border-[#222] hover:border-yellow-400/40'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            {(selectedRank || selectedBehaviors.length > 0) && (
              <button
                onClick={() => { setSelectedRank(''); setSelectedBehaviors([]) }}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white font-semibold">
            {loading ? 'Loading...' : `${players.length} players found`}
          </h1>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-[#141414] border border-[#222] rounded-xl p-5 h-52 animate-pulse" />
            ))}
          </div>
        ) : players.length === 0 ? (
          <div className="text-center py-24 text-gray-600">
            <div className="text-5xl mb-4">🎮</div>
            <p className="text-lg font-medium text-gray-400">No players found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {players.map((p) => (
              <PlayerCard key={p.id} profile={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function BrowsePage() {
  return (
    <Suspense>
      <BrowseContent />
    </Suspense>
  )
}
