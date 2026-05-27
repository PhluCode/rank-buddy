'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import GameProfileForm, { type GameProfileData } from '@/components/GameProfileForm'
import type { GameProfile } from '@/types'

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [username, setUsername] = useState('')
  const [gameProfiles, setGameProfiles] = useState<GameProfile[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/auth/login'); return }
      setUserId(user.id)

      const { data: profile } = await supabase.from('profiles').select('username').eq('id', user.id).single()
      if (!profile) { router.push('/profile/setup'); return }
      setUsername(profile.username)

      await loadGameProfiles(user.id)
      setLoading(false)
    }
    load()
  }, [])

  async function loadGameProfiles(uid: string) {
    const { data } = await supabase
      .from('game_profiles')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: true })
    setGameProfiles(data ?? [])
  }

  async function handleAddProfile(data: GameProfileData) {
    if (!userId) return
    const { error } = await supabase.from('game_profiles').insert({
      user_id: userId,
      game: data.game,
      rank: data.rank,
      role: data.role || null,
      behaviors: data.behaviors,
      in_game_name: data.in_game_name,
      discord_tag: data.discord_tag || null,
    })
    if (error) throw new Error(error.message)
    setShowAddForm(false)
    await loadGameProfiles(userId)
  }

  async function toggleLooking(gp: GameProfile) {
    await supabase.from('game_profiles').update({ is_looking: !gp.is_looking }).eq('id', gp.id)
    setGameProfiles((prev) => prev.map((p) => p.id === gp.id ? { ...p, is_looking: !p.is_looking } : p))
  }

  async function deleteProfile(id: string) {
    if (!confirm('Delete this game profile?')) return
    await supabase.from('game_profiles').delete().eq('id', id)
    setGameProfiles((prev) => prev.filter((p) => p.id !== id))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] pt-24 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-0.5">@{username}</p>
          </div>
          <a
            href={`/profile/${username}`}
            className="text-xs text-gray-400 hover:text-yellow-400 border border-[#222] px-3 py-1.5 rounded-lg transition-colors"
          >
            View public profile
          </a>
        </div>

        {/* Game profiles list */}
        <div className="space-y-3 mb-6">
          {gameProfiles.map((gp) => (
            <div key={gp.id} className="bg-[#141414] border border-[#222] rounded-xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{gp.game}</span>
                    <span className="text-yellow-400 text-sm font-semibold">{gp.rank}</span>
                    {gp.role && <span className="text-gray-500 text-sm">{gp.role}</span>}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {gp.behaviors.map((b) => (
                      <span key={b} className="text-xs bg-[#1e1e1e] border border-[#2a2a2a] text-gray-300 px-2 py-0.5 rounded-md">
                        {b}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    IGN: <span className="text-gray-400">{gp.in_game_name}</span>
                    {gp.discord_tag && <> · Discord: <span className="text-gray-400">{gp.discord_tag}</span></>}
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                  <button
                    onClick={() => toggleLooking(gp)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      gp.is_looking
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-[#1e1e1e] text-gray-500 border-[#2a2a2a]'
                    }`}
                  >
                    {gp.is_looking ? 'LFT' : 'Not looking'}
                  </button>
                  <button
                    onClick={() => deleteProfile(gp.id)}
                    className="text-xs text-gray-600 hover:text-red-400 transition-colors px-2 py-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add profile */}
        {showAddForm ? (
          <div className="bg-[#141414] border border-[#222] rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold">Add Game Profile</h2>
              <button onClick={() => setShowAddForm(false)} className="text-gray-500 hover:text-white transition-colors text-sm">
                Cancel
              </button>
            </div>
            <GameProfileForm onSubmit={handleAddProfile} submitLabel="Add Profile" />
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full border border-dashed border-[#333] hover:border-yellow-400/40 rounded-xl py-4 text-gray-500 hover:text-gray-300 text-sm transition-all"
          >
            + Add another game profile
          </button>
        )}
      </div>
    </div>
  )
}
