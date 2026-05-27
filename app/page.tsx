import Link from 'next/link'
import { GAMES } from '@/lib/gameData'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-36 pb-24 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="inline-block text-xs font-semibold tracking-widest text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-4 py-1.5 mb-6">
            FIND YOUR SQUAD
          </div>

          <h1 className="text-5xl sm:text-7xl font-black text-white leading-none tracking-tight mb-6">
            RANK<span className="text-yellow-400">BUDDY</span>
          </h1>

          <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
            Connect with competitive teammates who match your rank, playstyle, and vibe.
            No more random queues — find your squad.
          </p>

          <div className="flex items-center gap-4 justify-center">
            <Link
              href="/browse"
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-8 py-3 rounded-lg transition-colors text-sm tracking-wide"
            >
              Find Teammates
            </Link>
            <Link
              href="/auth/register"
              className="border border-[#333] hover:border-[#555] text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
            >
              Create Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Game picker */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-center text-sm font-semibold tracking-widest text-gray-500 uppercase mb-8">
          Browse by game
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {GAMES.map((game) => (
            <Link
              key={game.name}
              href={`/browse?game=${encodeURIComponent(game.name)}`}
              className="group bg-[#141414] border border-[#222] hover:border-yellow-400/40 rounded-xl p-5 flex flex-col items-center gap-3 transition-all hover:bg-[#1a1a1a]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={game.icon} alt={game.name} className="w-12 h-12 object-contain" />
              <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors text-center">
                {game.name}
              </span>
              <span className="text-xs text-gray-600 uppercase tracking-wider">
                {game.type === 'moba' ? 'MOBA' : game.type === 'team-fps' ? 'Team FPS' : game.type === 'fps' ? 'FPS' : 'Battle Royale'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-[#111] bg-[#0d0d0d] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-12">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create your profile', desc: 'Register and set up your game profiles with your rank, role, and playstyle.' },
              { step: '02', title: 'Browse teammates', desc: 'Filter by game, rank, and behavior tags to find players who match your vibe.' },
              { step: '03', title: 'Invite & play', desc: 'Tap "Invite to Squad" to see their Discord and in-game name — then get in game.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center gap-4">
                <div className="text-4xl font-black text-yellow-400/20">{step}</div>
                <h3 className="text-white font-semibold">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
