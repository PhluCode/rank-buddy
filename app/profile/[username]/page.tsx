'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import type { GameProfile, Profile } from '@/types'

export default function PublicProfilePage() {
  const { username } = useParams<{ username: string }>()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [gameProfiles, setGameProfiles] = useState<GameProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: p } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .single()

      if (!p) { setNotFound(true); setLoading(false); return }

      setProfile(p)

      const { data: gp } = await supabase
        .from('game_profiles')
        .select('*')
        .eq('user_id', p.id)
        .order('created_at', { ascending: true })

      setGameProfiles(gp ?? [])
      setLoading(false)
    }
    load()
  }, [username])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-24 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-24 flex items-center justify-center text-center">
        <div>
          <div className="text-5xl mb-4">👤</div>
          <h1 className="text-white text-xl font-semibold">Player not found</h1>
          <p className="text-gray-500 text-sm mt-1">@{username} doesn&apos;t exist.</p>
        </div>
      </div>
    )
  }

  const initials = (profile?.username ?? '?')
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0].toUpperCase())
    .join('')

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Profile header */}
        <div className="flex items-center gap-5 mb-10">
          <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold text-xl">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{profile?.username}</h1>
            <p className="text-gray-500 text-sm mt-0.5">{gameProfiles.length} game profile{gameProfiles.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {/* Game profiles */}
        {gameProfiles.length === 0 ? (
          <p className="text-gray-600 text-center py-16">This player hasn&apos;t set up any game profiles yet.</p>
        ) : (
          <div className="space-y-4">
            {gameProfiles.map((gp) => (
              <GameProfileCard key={gp.id} gp={gp} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function GameProfileCard({ gp }: { gp: GameProfile }) {
  const [showContact, setShowContact] = useState(false)

  return (
    <div className="bg-[#141414] border border-[#222] rounded-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-white font-semibold">{gp.game}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-yellow-400 font-semibold text-sm">{gp.rank}</span>
            {gp.role && <><span className="text-gray-600">·</span><span className="text-gray-400 text-sm">{gp.role}</span></>}
          </div>
        </div>
        {gp.is_looking && (
          <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">
            LFT
          </span>
        )}
      </div>

      {gp.behaviors.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {gp.behaviors.map((b) => (
            <span key={b} className="text-xs bg-[#1e1e1e] border border-[#2a2a2a] text-gray-300 px-2 py-0.5 rounded-md">
              {b}
            </span>
          ))}
        </div>
      )}

      {showContact ? (
        <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-3 space-y-1.5 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">IGN:</span>
            <span className="text-white font-medium">{gp.in_game_name}</span>
          </div>
          {gp.discord_tag && (
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Discord:</span>
              <span className="text-[#5865F2] font-medium">{gp.discord_tag}</span>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => setShowContact(true)}
          className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
        >
          Invite to Squad
        </button>
      )}
    </div>
  )
}
