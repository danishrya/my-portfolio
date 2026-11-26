// Visitor quests. A quest completes once `goal` distinct keys were tracked for it.
export interface Quest {
  id: string
  title: string
  hint: string
  xp: number
  goal: number
  main?: boolean
}

export const QUESTS: Quest[] = [
  { id: 'start', title: 'Pemain Baru', hint: 'Masuk ke dunia Danish', xp: 20, goal: 1 },
  { id: 'about', title: 'Kenalan Dulu', hint: 'Buka halaman Tentang', xp: 50, goal: 1 },
  { id: 'skill', title: 'Detektif Skill', hint: 'Cek 5 skill di character sheet', xp: 75, goal: 5 },
  { id: 'explorer', title: 'Penjelajah', hint: 'Buka 3 studi kasus proyek', xp: 100, goal: 3 },
  { id: 'dj', title: 'DJ Dadakan', hint: 'Putar satu lagu', xp: 50, goal: 1 },
  { id: 'secret', title: 'Rahasia Logo', hint: 'Klik logo DA 5 kali', xp: 100, goal: 1 },
  { id: 'contact', title: 'Hubungi Danish', hint: 'Kirim pesan atau salin email', xp: 200, goal: 1, main: true },
]

export const XP_PER_LEVEL = 100
export const MAX_XP = QUESTS.reduce((s, q) => s + q.xp, 0)

export const levelOf = (xp: number) => Math.floor(xp / XP_PER_LEVEL) + 1

// Skill level words in site-config mapped to a 10-point bar
export const SKILL_POINTS: Record<string, number> = {
  Mahir: 8,
  'Menengah-Tinggi': 7,
  Menengah: 6,
}

// Self-check, runs once in dev
if (process.env.NODE_ENV === 'development') {
  console.assert(levelOf(0) === 1 && levelOf(99) === 1 && levelOf(100) === 2, 'levelOf')
  console.assert(new Set(QUESTS.map((q) => q.id)).size === QUESTS.length, 'quest ids unique')
}
