# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build + type check
npm run lint     # ESLint
```

There are no tests configured. TypeScript is checked as part of `npm run build`.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** — uses `@import "tailwindcss"` in globals.css, no config file needed
- **Supabase** (`@supabase/supabase-js` v2 + `@supabase/ssr`) — PostgreSQL, Auth, RLS
- Path alias: `@/*` → project root (e.g. `@/lib/supabase`, `@/types`)

## Environment

`.env.local` requires:
```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...   ← JWT anon key from Settings → API (NOT the publishable key)
```

## Architecture

### Data flow

All data access is **client-side only** — every page that reads/writes Supabase is a `'use client'` component calling `createClient()` directly. There are no server actions or API routes.

`lib/supabase.ts` exports a single `createClient()` factory using `createBrowserClient` from `@supabase/ssr`. Call it **inside `useEffect` or event handlers**, not at component render level, to avoid SSR errors during static generation.

### Database (Supabase)

Two public tables:

| Table | Key columns |
|-------|-------------|
| `profiles` | `id` (FK → auth.users), `username` (unique) |
| `game_profiles` | `user_id` (FK → profiles), `game`, `rank`, `role`, `behaviors text[]`, `in_game_name`, `discord_tag`, `is_looking` — unique on `(user_id, game)` |

RLS is enabled. Seed data lives in `supabase/seed.sql` (run in Supabase SQL Editor).

### Game configuration

`lib/gameData.ts` is the single source of truth for all game metadata — ranks, roles, and behavior tags per game. Any new game or changed rank/tag only needs to be updated here; all pages derive from it.

### Auth flow

1. `/auth/register` → `supabase.auth.signUp()` → if `data.session` is non-null (email confirm OFF), redirect to `/profile/setup`; otherwise show "check your email" screen.
2. `/profile/setup` — 2-step form: pick username (inserts into `profiles`) → create first game profile (inserts into `game_profiles`). Redirects to `/dashboard` on completion.
3. All protected pages check `supabase.auth.getUser()` inside `useEffect` and redirect to `/auth/login` if unauthenticated.

### Key component contracts

- **`GameProfileForm`** — controlled form for creating/editing a game profile. Accepts `onSubmit: (data: GameProfileData) => Promise<void>` and `initialGame?`. Re-used in `/profile/setup` and `/dashboard`.
- **`PlayerCard`** — displays a `game_profiles` row joined with `profiles`. Contact info (IGN + Discord) is hidden behind an "Invite to Squad" click — no navigation, just local state toggle.
- **`Header`** — initialises its Supabase client inside `useEffect` to avoid SSR issues with `/_not-found` prerendering.
