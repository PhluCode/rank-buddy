-- ============================================================
-- RankBuddy Seed Data — 5 profiles per game (40 total)
-- Paste this into: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- Clean up previous seed runs (safe to run multiple times)
DELETE FROM public.game_profiles
  WHERE user_id IN (
    SELECT id FROM auth.users WHERE email LIKE '%@seed.rankbuddy.gg'
  );
DELETE FROM public.profiles
  WHERE id IN (
    SELECT id FROM auth.users WHERE email LIKE '%@seed.rankbuddy.gg'
  );
DELETE FROM auth.users WHERE email LIKE '%@seed.rankbuddy.gg';

-- ============================================================
-- 1. AUTH USERS (40 dummy accounts)
-- ============================================================
INSERT INTO auth.users (
  id, instance_id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at
) VALUES
  -- Valorant (01–05)
  ('00000000-5eed-0000-0000-000000000001','00000000-0000-0000-0000-000000000000','authenticated','authenticated','neonsight@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000002','00000000-0000-0000-0000-000000000000','authenticated','authenticated','voidkeeper@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000003','00000000-0000-0000-0000-000000000000','authenticated','authenticated','solarrush@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000004','00000000-0000-0000-0000-000000000000','authenticated','authenticated','ghostctrl@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000005','00000000-0000-0000-0000-000000000000','authenticated','authenticated','ironentry@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- CS2 (06–10)
  ('00000000-5eed-0000-0000-000000000006','00000000-0000-0000-0000-000000000000','authenticated','authenticated','headshotx@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000007','00000000-0000-0000-0000-000000000000','authenticated','authenticated','fragdemon@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000008','00000000-0000-0000-0000-000000000000','authenticated','authenticated','silentsnake@seed.rankbuddy.gg',crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000009','00000000-0000-0000-0000-000000000000','authenticated','authenticated','flashpop@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000010','00000000-0000-0000-0000-000000000000','authenticated','authenticated','riflegod@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- Apex Legends (11–15)
  ('00000000-5eed-0000-0000-000000000011','00000000-0000-0000-0000-000000000000','authenticated','authenticated','predatorx@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000012','00000000-0000-0000-0000-000000000000','authenticated','authenticated','diamondops@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000013','00000000-0000-0000-0000-000000000000','authenticated','authenticated','masterrecon@seed.rankbuddy.gg',crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000014','00000000-0000-0000-0000-000000000000','authenticated','authenticated','ghostdive@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000015','00000000-0000-0000-0000-000000000000','authenticated','authenticated','stormanchor@seed.rankbuddy.gg',crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- League of Legends (16–20)
  ('00000000-5eed-0000-0000-000000000016','00000000-0000-0000-0000-000000000000','authenticated','authenticated','junglelord@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000017','00000000-0000-0000-0000-000000000000','authenticated','authenticated','midcarry@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000018','00000000-0000-0000-0000-000000000000','authenticated','authenticated','botadc@seed.rankbuddy.gg',     crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000019','00000000-0000-0000-0000-000000000000','authenticated','authenticated','supengage@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000020','00000000-0000-0000-0000-000000000000','authenticated','authenticated','topsplit@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- Dota 2 (21–25)
  ('00000000-5eed-0000-0000-000000000021','00000000-0000-0000-0000-000000000000','authenticated','authenticated','carrygod@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000022','00000000-0000-0000-0000-000000000000','authenticated','authenticated','midmaster@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000023','00000000-0000-0000-0000-000000000000','authenticated','authenticated','oflhero@seed.rankbuddy.gg',    crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000024','00000000-0000-0000-0000-000000000000','authenticated','authenticated','softsup5@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000025','00000000-0000-0000-0000-000000000000','authenticated','authenticated','hardsup4@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- Overwatch 2 (26–30)
  ('00000000-5eed-0000-0000-000000000026','00000000-0000-0000-0000-000000000000','authenticated','authenticated','tankgod@seed.rankbuddy.gg',    crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000027','00000000-0000-0000-0000-000000000000','authenticated','authenticated','dpsmain@seed.rankbuddy.gg',    crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000028','00000000-0000-0000-0000-000000000000','authenticated','authenticated','healpro@seed.rankbuddy.gg',    crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000029','00000000-0000-0000-0000-000000000000','authenticated','authenticated','flexgod@seed.rankbuddy.gg',    crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000030','00000000-0000-0000-0000-000000000000','authenticated','authenticated','shieldtank@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- PUBG (31–35)
  ('00000000-5eed-0000-0000-000000000031','00000000-0000-0000-0000-000000000000','authenticated','authenticated','sniperelite@seed.rankbuddy.gg',crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000032','00000000-0000-0000-0000-000000000000','authenticated','authenticated','rushking@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000033','00000000-0000-0000-0000-000000000000','authenticated','authenticated','ghostplay@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000034','00000000-0000-0000-0000-000000000000','authenticated','authenticated','tactlead@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000035','00000000-0000-0000-0000-000000000000','authenticated','authenticated','silentkill@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  -- Fortnite (36–40)
  ('00000000-5eed-0000-0000-000000000036','00000000-0000-0000-0000-000000000000','authenticated','authenticated','buildgod@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000037','00000000-0000-0000-0000-000000000000','authenticated','authenticated','shotgunx@seed.rankbuddy.gg',   crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000038','00000000-0000-0000-0000-000000000000','authenticated','authenticated','sniperelf@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000039','00000000-0000-0000-0000-000000000000','authenticated','authenticated','peekbuild@seed.rankbuddy.gg',  crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now()),
  ('00000000-5eed-0000-0000-000000000040','00000000-0000-0000-0000-000000000000','authenticated','authenticated','boxfighter@seed.rankbuddy.gg', crypt('Seed123!',gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now())
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- 2. PROFILES (public usernames)
-- ============================================================
INSERT INTO public.profiles (id, username, created_at) VALUES
  ('00000000-5eed-0000-0000-000000000001', 'NeonSight',    now()),
  ('00000000-5eed-0000-0000-000000000002', 'VoidKeeper',   now()),
  ('00000000-5eed-0000-0000-000000000003', 'SolarRush',    now()),
  ('00000000-5eed-0000-0000-000000000004', 'GhostCtrl',    now()),
  ('00000000-5eed-0000-0000-000000000005', 'IronEntry',    now()),
  ('00000000-5eed-0000-0000-000000000006', 'HeadshotX',    now()),
  ('00000000-5eed-0000-0000-000000000007', 'FragDemon',    now()),
  ('00000000-5eed-0000-0000-000000000008', 'SilentSnake',  now()),
  ('00000000-5eed-0000-0000-000000000009', 'FlashPop',     now()),
  ('00000000-5eed-0000-0000-000000000010', 'RifleGod',     now()),
  ('00000000-5eed-0000-0000-000000000011', 'PredatorX',    now()),
  ('00000000-5eed-0000-0000-000000000012', 'DiamondOps',   now()),
  ('00000000-5eed-0000-0000-000000000013', 'MasterRecon',  now()),
  ('00000000-5eed-0000-0000-000000000014', 'GhostDive',    now()),
  ('00000000-5eed-0000-0000-000000000015', 'StormAnchor',  now()),
  ('00000000-5eed-0000-0000-000000000016', 'JungleLord',   now()),
  ('00000000-5eed-0000-0000-000000000017', 'MidCarry',     now()),
  ('00000000-5eed-0000-0000-000000000018', 'BotADC',       now()),
  ('00000000-5eed-0000-0000-000000000019', 'SupEngage',    now()),
  ('00000000-5eed-0000-0000-000000000020', 'TopSplit',     now()),
  ('00000000-5eed-0000-0000-000000000021', 'CarryGod',     now()),
  ('00000000-5eed-0000-0000-000000000022', 'MidMaster',    now()),
  ('00000000-5eed-0000-0000-000000000023', 'OflHero',      now()),
  ('00000000-5eed-0000-0000-000000000024', 'SoftSup5',     now()),
  ('00000000-5eed-0000-0000-000000000025', 'HardSup4',     now()),
  ('00000000-5eed-0000-0000-000000000026', 'TankGod',      now()),
  ('00000000-5eed-0000-0000-000000000027', 'DPSMain',      now()),
  ('00000000-5eed-0000-0000-000000000028', 'HealPro',      now()),
  ('00000000-5eed-0000-0000-000000000029', 'FlexGod',      now()),
  ('00000000-5eed-0000-0000-000000000030', 'ShieldTank',   now()),
  ('00000000-5eed-0000-0000-000000000031', 'SniperElite',  now()),
  ('00000000-5eed-0000-0000-000000000032', 'RushKing',     now()),
  ('00000000-5eed-0000-0000-000000000033', 'GhostPlay',    now()),
  ('00000000-5eed-0000-0000-000000000034', 'TactLead',     now()),
  ('00000000-5eed-0000-0000-000000000035', 'SilentKill',   now()),
  ('00000000-5eed-0000-0000-000000000036', 'BuildGod',     now()),
  ('00000000-5eed-0000-0000-000000000037', 'ShotgunX',     now()),
  ('00000000-5eed-0000-0000-000000000038', 'SniperElf',    now()),
  ('00000000-5eed-0000-0000-000000000039', 'PeekBuild',    now()),
  ('00000000-5eed-0000-0000-000000000040', 'BoxFighter',   now())
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- 3. GAME PROFILES
-- ============================================================
INSERT INTO public.game_profiles (user_id, game, rank, role, behaviors, in_game_name, discord_tag, is_looking, created_at) VALUES

  -- ── Valorant ──────────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000001','Valorant','Radiant',   null, ARRAY['Duelist','Entry'],          'NeonSight#1234',  'NeonSight',   true, now()),
  ('00000000-5eed-0000-0000-000000000002','Valorant','Immortal',  null, ARRAY['Sentinel','IGL'],           'VoidKeeper#8888', 'VoidKeeper',  true, now()),
  ('00000000-5eed-0000-0000-000000000003','Valorant','Ascendant', null, ARRAY['Initiator','Support'],      'SolarRush#3210',  'SolarRush',   true, now()),
  ('00000000-5eed-0000-0000-000000000004','Valorant','Diamond',   null, ARRAY['Controller','Lurker'],      'GhostCtrl#5566',  'GhostCtrl',   true, now()),
  ('00000000-5eed-0000-0000-000000000005','Valorant','Immortal',  null, ARRAY['Duelist','Initiator'],      'IronEntry#7890',  'IronEntry',   true, now()),

  -- ── CS2 ───────────────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000006','CS2','Global Elite',               null, ARRAY['AWPer','IGL'],            'HeadshotX',    'HeadshotX',   true, now()),
  ('00000000-5eed-0000-0000-000000000007','CS2','Supreme Master First Class', null, ARRAY['Entry Fragger','Rifler'], 'FragDemon',    'FragDemon',   true, now()),
  ('00000000-5eed-0000-0000-000000000008','CS2','Legendary Eagle',            null, ARRAY['Lurker','Support'],       'SilentSnake',  'SilentSnake', true, now()),
  ('00000000-5eed-0000-0000-000000000009','CS2','Master Guardian Elite',      null, ARRAY['IGL','Support'],          'FlashPop',     'FlashPop',    true, now()),
  ('00000000-5eed-0000-0000-000000000010','CS2','Global Elite',               null, ARRAY['Rifler','Entry Fragger'], 'RifleGod',     'RifleGod',    true, now()),

  -- ── Apex Legends ──────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000011','Apex Legends','Predator', null, ARRAY['Aggressive','IGL'],     'PredatorX',   'PredatorX',   true, now()),
  ('00000000-5eed-0000-0000-000000000012','Apex Legends','Diamond',  null, ARRAY['Support','Anchor'],     'DiamondOps',  'DiamondOps',  true, now()),
  ('00000000-5eed-0000-0000-000000000013','Apex Legends','Master',   null, ARRAY['Recon','IGL'],          'MasterRecon', 'MasterRecon', true, now()),
  ('00000000-5eed-0000-0000-000000000014','Apex Legends','Platinum', null, ARRAY['Aggressive','Recon'],   'GhostDive',   'GhostDive',   true, now()),
  ('00000000-5eed-0000-0000-000000000015','Apex Legends','Master',   null, ARRAY['Support','Anchor'],     'StormAnchor', 'StormAnchor', true, now()),

  -- ── League of Legends ─────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000016','League of Legends','Challenger',  'Jungle',  ARRAY['Carry','Shotcaller'],  'JungleLord#LOL', 'JungleLord', true, now()),
  ('00000000-5eed-0000-0000-000000000017','League of Legends','Master',      'Mid',     ARRAY['Carry','Engage'],      'MidCarry#LOL',   'MidCarry',   true, now()),
  ('00000000-5eed-0000-0000-000000000018','League of Legends','Diamond',     'Bot',     ARRAY['Carry','Peel'],        'BotADC#LOL',     'BotADC',     true, now()),
  ('00000000-5eed-0000-0000-000000000019','League of Legends','Grandmaster', 'Support', ARRAY['Engage','Peel'],       'SupEngage#LOL',  'SupEngage',  true, now()),
  ('00000000-5eed-0000-0000-000000000020','League of Legends','Emerald',     'Top',     ARRAY['Split Push','Carry'],  'TopSplit#LOL',   'TopSplit',   true, now()),

  -- ── Dota 2 ────────────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000021','Dota 2','Immortal', 'Carry',        ARRAY['Carry','Pusher'],      'CarryGod',  'CarryGod',  true, now()),
  ('00000000-5eed-0000-0000-000000000022','Dota 2','Divine',   'Mid',          ARRAY['Initiator','Ganker'],  'MidMaster', 'MidMaster', true, now()),
  ('00000000-5eed-0000-0000-000000000023','Dota 2','Ancient',  'Offlane',      ARRAY['Initiator','Pusher'],  'OflHero',   'OflHero',   true, now()),
  ('00000000-5eed-0000-0000-000000000024','Dota 2','Legend',   'Soft Support', ARRAY['Shotcaller','Ganker'], 'SoftSup5',  'SoftSup5',  true, now()),
  ('00000000-5eed-0000-0000-000000000025','Dota 2','Ancient',  'Hard Support', ARRAY['Pusher','Carry'],      'HardSup4',  'HardSup4',  true, now()),

  -- ── Overwatch 2 ───────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000026','Overwatch 2','Top 500',     'Tank',    ARRAY['Dive','Aggressive'],  'TankGod',    'TankGod',    true, now()),
  ('00000000-5eed-0000-0000-000000000027','Overwatch 2','Grandmaster', 'DPS',     ARRAY['Brawl','Poke'],       'DPSMain',    'DPSMain',    true, now()),
  ('00000000-5eed-0000-0000-000000000028','Overwatch 2','Master',      'Support', ARRAY['Peel','Dive'],        'HealPro',    'HealPro',    true, now()),
  ('00000000-5eed-0000-0000-000000000029','Overwatch 2','Top 500',     'Flex',    ARRAY['Aggressive','Brawl'], 'FlexGod',    'FlexGod',    true, now()),
  ('00000000-5eed-0000-0000-000000000030','Overwatch 2','Diamond',     'Tank',    ARRAY['Brawl','Peel'],       'ShieldTank', 'ShieldTank', true, now()),

  -- ── PUBG ──────────────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000031','PUBG','Conqueror', null, ARRAY['Sniper','Passive'],     'SniperElite', 'SniperElite', true, now()),
  ('00000000-5eed-0000-0000-000000000032','PUBG','Ace',       null, ARRAY['Aggressive','IGL'],     'RushKing',    'RushKing',    true, now()),
  ('00000000-5eed-0000-0000-000000000033','PUBG','Master',    null, ARRAY['Passive','Sniper'],     'GhostPlay',   'GhostPlay',   true, now()),
  ('00000000-5eed-0000-0000-000000000034','PUBG','Diamond',   null, ARRAY['IGL','Support'],        'TactLead',    'TactLead',    true, now()),
  ('00000000-5eed-0000-0000-000000000035','PUBG','Ace',       null, ARRAY['Aggressive','Passive'], 'SilentKill',  'SilentKill',  true, now()),

  -- ── Fortnite ──────────────────────────────────────────────
  ('00000000-5eed-0000-0000-000000000036','Fortnite','Unreal',   null, ARRAY['Builder','Aggressive'],    'BuildGod',  'BuildGod',  true, now()),
  ('00000000-5eed-0000-0000-000000000037','Fortnite','Champion', null, ARRAY['Shotgunner','Aggressive'], 'ShotgunX',  'ShotgunX',  true, now()),
  ('00000000-5eed-0000-0000-000000000038','Fortnite','Elite',    null, ARRAY['Sniper','Passive'],        'SniperElf', 'SniperElf', true, now()),
  ('00000000-5eed-0000-0000-000000000039','Fortnite','Champion', null, ARRAY['Builder','Shotgunner'],    'PeekBuild', 'PeekBuild', true, now()),
  ('00000000-5eed-0000-0000-000000000040','Fortnite','Unreal',   null, ARRAY['Aggressive','Builder'],   'BoxFighter','BoxFighter', true, now())

ON CONFLICT DO NOTHING;
