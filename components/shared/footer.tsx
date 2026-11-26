'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { QUESTS } from '@/lib/game'
import { useGame } from '@/context/game-context'
import { soundFX } from '@/lib/sound-fx'

// Arcade "CONTINUE?" screen: counts down once it scrolls into view.
export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const [count, setCount] = useState(9)
  const [running, setRunning] = useState(false)
  const [declined, setDeclined] = useState(false)
  const { level, done, openLog } = useGame()
  const cleared = QUESTS.filter((q) => done(q.id)).length

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running || declined || count === 0) return
    const t = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [running, declined, count])

  const ended = declined || count === 0
  const restart = () => {
    soundFX.playPop()
    setCount(9)
    setDeclined(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer ref={ref} className="relative z-20 border-t-2 border-zinc-100 bg-[#0c0e12] select-none">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center space-y-10">
        {!ended ? (
          <div className="space-y-6">
            <p className="font-pixel text-xs text-zinc-500">suka sama yang kamu lihat?</p>
            <h2 className="font-bold text-white leading-none text-[clamp(3rem,12vw,8rem)]">CONTINUE?</h2>
            <p
              key={count}
              className="font-display font-bold text-amber-300 leading-none text-[clamp(4rem,14vw,9rem)] animate-fade-in-slide tabular-nums"
              aria-live="polite"
            >
              {count}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
                  'Halo Danish, saya sudah main di portofolio Anda dan ingin ngobrol.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick()}
                className="px-6 py-3 bg-amber-300 text-zinc-950 font-pixel text-sm border-2 border-zinc-950 shadow-[4px_4px_0_0_#f4f4f5] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#f4f4f5] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
              >
                ▶ yes, chat danish
              </a>
              <button
                onClick={() => {
                  soundFX.playPop()
                  setDeclined(true)
                }}
                className="px-6 py-3 font-pixel text-sm text-zinc-500 hover:text-white border-2 border-transparent hover:border-white/20 transition-colors cursor-pointer"
              >
                no
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in-slide">
            <h2 className="font-bold text-white leading-none text-[clamp(2.5rem,9vw,6rem)]">
              Terima kasih
              <br />
              <span className="text-amber-300">sudah main!</span>
            </h2>
            <p className="text-zinc-400">
              Kamu sampai level {level} dan menyelesaikan {cleared}/{QUESTS.length} quest.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={restart}
                className="px-5 py-2.5 bg-zinc-100 text-zinc-950 font-pixel text-xs border-2 border-zinc-950 shadow-[4px_4px_0_0_#fcd34d] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#fcd34d] transition-all cursor-pointer"
              >
                ↺ main lagi
              </button>
              <button onClick={openLog} className="font-pixel text-xs text-zinc-400 hover:text-white cursor-pointer">
                lihat quest log
              </button>
            </div>
          </div>
        )}

        {/* Credits */}
        <div className="pt-12 border-t border-white/10 space-y-6">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {SITE_CONFIG.navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-zinc-400 hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <a href={SITE_CONFIG.contacts.githubUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-amber-300 transition-colors">
              GitHub
            </a>
            <a href={SITE_CONFIG.contacts.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-amber-300 transition-colors">
              LinkedIn
            </a>
            <a href={SITE_CONFIG.contacts.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-amber-300 transition-colors">
              Instagram
            </a>
            <a href={`mailto:${SITE_CONFIG.contacts.email}`} className="text-zinc-400 hover:text-amber-300 transition-colors">
              {SITE_CONFIG.contacts.email}
            </a>
          </div>
          <p className="font-pixel text-[10px] text-zinc-600">
            dibuat oleh danish · smk idn boarding school · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
