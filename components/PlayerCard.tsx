'use client'

import { useState } from 'react'
import type { GameProfile } from '@/types'

interface PlayerCardProps {
  profile: GameProfile & { profiles: { username: string } }
}

export default function PlayerCard({ profile }: PlayerCardProps) {
  const [showContact, setShowContact] = useState(false)

  const initials = profile.profiles.username
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0].toUpperCase())
    .join('')

  return (
    <div className="bg-[#141414] border border-[#222] rounded-xl p-5 flex flex-col gap-4 hover:border-[#333] transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold text-sm flex-shrink-0">
          {initials}
        </div>
        <div>
          <div className="text-white font-semibold">{profile.profiles.username}</div>
          <div className="text-xs text-gray-500">{profile.game}</div>
        </div>
        {profile.is_looking && (
          <span className="ml-auto text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">
            LFT
          </span>
        )}
      </div>

      {/* Rank + role */}
      <div className="flex items-center gap-2">
        <span className="text-yellow-400 font-semibold text-sm">{profile.rank}</span>
        {profile.role && (
          <>
            <span className="text-gray-600">·</span>
            <span className="text-gray-400 text-sm">{profile.role}</span>
          </>
        )}
      </div>

      {/* Behaviors */}
      {profile.behaviors.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {profile.behaviors.map((b) => (
            <span key={b} className="text-xs bg-[#1e1e1e] border border-[#2a2a2a] text-gray-300 px-2 py-0.5 rounded-md">
              {b}
            </span>
          ))}
        </div>
      )}

      {/* Contact reveal */}
      {showContact ? (
        <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-3 space-y-1.5 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">IGN:</span>
            <span className="text-white font-medium">{profile.in_game_name}</span>
          </div>
          {profile.discord_tag && (
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Discord:</span>
              <span className="text-[#5865F2] font-medium">{profile.discord_tag}</span>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => setShowContact(true)}
          className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2 rounded-lg text-sm transition-colors"
        >
          Invite to Squad
        </button>
      )}
    </div>
  )
}
