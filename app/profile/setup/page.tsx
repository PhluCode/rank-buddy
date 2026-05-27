'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import GameProfileForm, { type GameProfileData } from '@/components/GameProfileForm'

type Step = 'username' | 'game-profile'

export default function ProfileSetupPage() {
  const [step, setStep] = useState<Step>('username')
  const [username, setUsername] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [userId, setUserId] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/auth/login')
      else setUserId(data.user.id)
    })
  }, [])

  async function handleUsernameSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!userId) return
    setUsernameError('')

    const { error } = await supabase.from('profiles').insert({ id: userId, username: username.trim() })
    if (error) {
      setUsernameError(error.message.includes('unique') ? 'Username already taken.' : error.message)
      return
    }
    setStep('game-profile')
  }

  async function handleGameProfile(data: GameProfileData) {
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
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg">
        {/* Steps indicator */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          {(['username', 'game-profile'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                s === step ? 'bg-yellow-400 text-black' : step === 'game-profile' && i === 0 ? 'bg-green-500 text-black' : 'bg-[#222] text-gray-500'
              }`}>
                {step === 'game-profile' && i === 0 ? '✓' : i + 1}
              </div>
              <span className={`text-sm ${s === step ? 'text-white' : 'text-gray-600'}`}>
                {s === 'username' ? 'Choose Username' : 'Create Game Profile'}
              </span>
              {i < 1 && <div className="w-8 h-px bg-[#333]" />}
            </div>
          ))}
        </div>

        <div className="bg-[#141414] border border-[#222] rounded-xl p-8">
          {step === 'username' && (
            <>
              <h1 className="text-2xl font-bold text-white mb-1">Choose your username</h1>
              <p className="text-gray-400 text-sm mb-6">This will be your public display name on RankBuddy.</p>
              <form onSubmit={handleUsernameSubmit} className="space-y-5">
                {usernameError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
                    {usernameError}
                  </div>
                )}
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Username</label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={20}
                    pattern="[a-zA-Z0-9_-]+"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. ProSniper99"
                    className="w-full bg-[#0d0d0d] border border-[#333] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  />
                  <p className="text-xs text-gray-600 mt-1">Letters, numbers, _ and - only</p>
                </div>
                <button
                  type="submit"
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2.5 rounded-lg transition-colors"
                >
                  Continue
                </button>
              </form>
            </>
          )}

          {step === 'game-profile' && (
            <>
              <h1 className="text-2xl font-bold text-white mb-1">Create your first game profile</h1>
              <p className="text-gray-400 text-sm mb-6">Tell others what game you play and how you play it.</p>
              <GameProfileForm onSubmit={handleGameProfile} submitLabel="Finish Setup" />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
