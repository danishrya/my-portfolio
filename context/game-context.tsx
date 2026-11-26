'use client'

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X, Check, Lock } from 'lucide-react'
import { QUESTS, Quest, XP_PER_LEVEL, MAX_XP, levelOf } from '@/lib/game'
import { useAudio } from '@/context/audio-context'
import { soundFX } from '@/lib/sound-fx'

type Progress = Record<string, string[]>
const STORE = 'danish-quests-v1'

interface GameContextType {
  xp: number
  level: number
  progress: Progress
  done: (id: string) => boolean
  track: (questId: string, key?: string) => void
  openLog: () => void
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Progress>({})
  const [loaded, setLoaded] = useState(false)
  const [toasts, setToasts] = useState<Quest[]>([])
  const [logOpen, setLogOpen] = useState(false)
  const pathname = usePathname()
  const { isPlaying } = useAudio()
  const progressRef = useRef(progress)
  progressRef.current = progress

  useEffect(() => {
    try {
      setProgress(JSON.parse(localStorage.getItem(STORE) || '{}'))
    } catch {}
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem(STORE, JSON.stringify(progress))
  }, [progress, loaded])

  const done = useCallback(
    (id: string) => {
      const q = QUESTS.find((x) => x.id === id)
      return !!q && (progress[id]?.length ?? 0) >= q.goal
    },
    [progress]
  )

  const track = useCallback((questId: string, key = 'x') => {
    const q = QUESTS.find((x) => x.id === questId)
    const cur = progressRef.current[questId] ?? []
    if (!q || cur.includes(key) || cur.length >= q.goal) return
    const next = [...cur, key]
    progressRef.current = { ...progressRef.current, [questId]: next }
    setProgress(progressRef.current)
    if (next.length === q.goal) {
      soundFX.playPop()
      setToasts((t) => [...t, q])
      setTimeout(() => setToasts((t) => t.filter((x) => x !== q)), 4200)
    }
  }, [])

  const xp = QUESTS.reduce((s, q) => s + ((progress[q.id]?.length ?? 0) >= q.goal ? q.xp : 0), 0)

  // Quests the site can detect on its own
  useEffect(() => {
    if (!loaded) return
    track('start')
    if (pathname.startsWith('/tentang')) track('about')
    const slug = pathname.match(/^\/proyek\/([^/]+)/)?.[1]
    if (slug) track('explorer', slug)
  }, [pathname, loaded, track])

  useEffect(() => {
    if (loaded && isPlaying) track('dj')
  }, [isPlaying, loaded, track])

  // Any WhatsApp or email link on the site completes the main quest
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      if (a && /^(https:\/\/wa\.me|mailto:)/.test(a.getAttribute('href') || '')) track('contact')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [track])

  useEffect(() => {
    if (!logOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLogOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [logOpen])

  const level = levelOf(xp)
  const intoLevel = xp % XP_PER_LEVEL

  return (
    <GameContext.Provider value={{ xp, level, progress, done, track, openLog: () => setLogOpen(true) }}>
      {children}

      {/* Achievement toasts */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center gap-2 pointer-events-none" aria-live="polite">
        {toasts.map((q) => (
          <div
            key={q.id}
            className="animate-fade-in-slide flex items-center gap-3 pl-3 pr-4 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 shadow-2xl"
          >
            <span className="w-8 h-8 rounded-md bg-zinc-950 text-amber-300 flex items-center justify-center font-pixel text-xs">
              ★
            </span>
            <span>
              <span className="block font-pixel text-[10px] text-zinc-500">achievement</span>
              <span className="block text-sm font-semibold">
                {q.title} <span className="text-zinc-500 font-normal">+{q.xp} XP</span>
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* Quest log */}
      {logOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 flex items-start sm:items-center justify-center p-4 pt-20 sm:pt-4"
          onClick={() => setLogOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Quest log"
            className="animate-fade-in-slide w-full max-w-md rounded-xl bg-[#111318] border border-white/10 p-6 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-pixel text-[10px] text-zinc-500">quest log</p>
                <p className="text-2xl font-semibold text-white">Level {level}</p>
              </div>
              <button onClick={() => setLogOpen(false)} aria-label="Tutup" className="p-1 text-zinc-500 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 rounded-sm bg-zinc-800 overflow-hidden">
                <div className="h-full bg-amber-300 transition-all duration-700" style={{ width: `${intoLevel}%` }} />
              </div>
              <p className="flex justify-between font-pixel text-[10px] text-zinc-500">
                <span>{intoLevel}/{XP_PER_LEVEL} xp</span>
                <span>total {xp}/{MAX_XP}</span>
              </p>
            </div>

            <ul className="space-y-1">
              {QUESTS.map((q) => {
                const n = Math.min(progress[q.id]?.length ?? 0, q.goal)
                const ok = n >= q.goal
                return (
                  <li key={q.id} className={`flex items-center gap-3 p-2.5 rounded-lg ${q.main && !ok ? 'border border-amber-300/40' : ''}`}>
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                        ok ? 'bg-amber-300 text-zinc-950' : 'bg-zinc-800 text-zinc-500'
                      }`}
                    >
                      {ok ? <Check className="w-3.5 h-3.5" /> : <Lock className="w-3 h-3" />}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className={`block text-sm ${ok ? 'text-zinc-400 line-through decoration-zinc-600' : 'text-white'}`}>
                        {q.main && <span className="font-pixel text-[9px] text-amber-300 mr-1.5">utama</span>}
                        {q.title}
                      </span>
                      <span className="block text-xs text-zinc-500">{q.hint}</span>
                    </span>
                    <span className="font-pixel text-[10px] text-zinc-500 shrink-0">
                      {q.goal > 1 && !ok ? `${n}/${q.goal}` : `+${q.xp}`}
                    </span>
                  </li>
                )
              })}
            </ul>

            <button
              onClick={() => setProgress({})}
              className="text-xs text-zinc-600 hover:text-zinc-300 underline underline-offset-4 cursor-pointer"
            >
              Mulai ulang progres
            </button>
          </div>
        </div>
      )}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within a GameProvider')
  return ctx
}
