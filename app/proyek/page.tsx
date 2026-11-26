'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Breadcrumbs from '@/components/shared/breadcrumbs'
import { SITE_CONFIG, PROJECTS_DATA, CATEGORY_LABEL as KIND } from '@/lib/site-config'
import { soundFX } from '@/lib/sound-fx'
import { useGame } from '@/context/game-context'

const FILTERS = ['Semua', ...Array.from(new Set(PROJECTS_DATA.map((p) => KIND[p.category])))]
const qn = (slug: string) => String(PROJECTS_DATA.findIndex((p) => p.slug === slug) + 1).padStart(2, '0')

export default function ProyekPage() {
  const [filter, setFilter] = useState('Semua')
  const [active, setActive] = useState(PROJECTS_DATA[0].slug)
  const { progress } = useGame()
  const seen = progress.explorer ?? []

  const list = PROJECTS_DATA.filter((p) => filter === 'Semua' || KIND[p.category] === filter)
  const current = PROJECTS_DATA.find((p) => p.slug === active)!

  const insert = (slug: string) => {
    if (slug === active) return
    soundFX.playClick()
    setActive(slug)
  }

  const step = (dir: 1 | -1) => {
    const i = list.findIndex((p) => p.slug === active)
    const next = list[(i + dir + list.length) % list.length]
    if (next) insert(next.slug)
  }

  // Arrow keys flip through cartridges like a level select
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-12">
      <Breadcrumbs items={[{ label: 'Proyek' }]} />

      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 -mt-6">
        <div className="space-y-3">
          <p className="font-pixel text-[11px] text-amber-300">
            stage select · {Math.min(seen.length, 3)}/3 studi kasus dibuka
          </p>
          <h1 className="font-bold text-white leading-[0.95] text-[clamp(2.75rem,8vw,5.5rem)]">
            Pilih <span className="text-amber-300">kaset</span>
          </h1>
          <p className="text-zinc-400 max-w-md">
            {PROJECTS_DATA.length} proyek yang sudah saya selesaikan. Klik kaset untuk dimasukkan ke konsol, atau pakai tombol ← →.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih jenis">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                soundFX.playPop()
                setFilter(f)
                const first = PROJECTS_DATA.find((p) => f === 'Semua' || KIND[p.category] === f)
                if (first) setActive(first.slug)
              }}
              aria-pressed={filter === f}
              className={`px-3 py-1.5 border-2 font-pixel text-[10px] transition-colors cursor-pointer ${
                filter === f ? 'bg-zinc-100 text-zinc-950 border-zinc-100' : 'border-white/15 text-zinc-400 hover:text-white hover:border-white/40'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* ============ CONSOLE ============ */}
        <section aria-label="Konsol" className="lg:col-span-7 lg:sticky lg:top-24 self-start">
          <div className="rounded-2xl border-2 border-zinc-100 bg-[#16181e] p-4 sm:p-6 shadow-[8px_8px_0_0_#fcd34d]">
            <div className="flex items-center justify-between pb-3">
              <span className="font-pixel text-[10px] text-zinc-500">danish-boy</span>
              <span className="flex items-center gap-2 font-pixel text-[10px] text-zinc-500">
                <span className="w-2 h-2 bg-red-500 animate-[blink_1.2s_steps(2)_infinite]" /> power
              </span>
            </div>

            {/* Screen: re-keyed per cartridge so it "boots" each time */}
            <div className="rounded-lg bg-black p-2 sm:p-3 border-4 border-zinc-900">
              <div key={current.slug} className="relative aspect-[16/10] overflow-hidden rounded-sm origin-center animate-[boot_0.45s_steps(6)_both]">
                <Image src={current.flyer} alt={current.title} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover object-top" />
                <span className="absolute top-2 left-2 px-2 py-1 bg-black/80 font-pixel text-[10px] text-amber-300">
                  stage {qn(current.slug)}
                </span>
                {seen.includes(current.slug) && (
                  <span className="absolute top-2 right-2 px-2 py-1 bg-amber-300 font-pixel text-[10px] text-zinc-950">✓ clear</span>
                )}
              </div>
            </div>

            <div key={`info-${current.slug}`} className="pt-5 space-y-3 animate-fade-in-slide" aria-live="polite">
              <p className="font-pixel text-[10px] text-zinc-500">
                {KIND[current.category]} · {current.year} · {current.role}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{current.title}</h2>
              <p className="text-zinc-400 leading-relaxed">{current.subtitle}</p>
              <p className="text-sm text-zinc-500">
                <span className="font-pixel text-[10px] text-zinc-600 mr-2">equipment</span>
                {current.technologies.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 mt-5 border-t border-white/10">
              <Link
                href={`/proyek/${current.slug}`}
                onClick={() => soundFX.playClick()}
                className="inline-flex items-center gap-2 px-5 py-3 bg-amber-300 text-zinc-950 font-pixel text-xs border-2 border-zinc-950 shadow-[4px_4px_0_0_#f4f4f5] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#f4f4f5] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
              >
                ▶ main (studi kasus)
              </Link>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => step(-1)}
                  aria-label="Kaset sebelumnya"
                  className="w-10 h-10 bg-zinc-800 border-2 border-zinc-600 text-zinc-300 hover:bg-zinc-700 active:translate-y-0.5 font-pixel text-xs cursor-pointer"
                >
                  ◀
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Kaset berikutnya"
                  className="w-10 h-10 bg-zinc-800 border-2 border-zinc-600 text-zinc-300 hover:bg-zinc-700 active:translate-y-0.5 font-pixel text-xs cursor-pointer"
                >
                  ▶
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CARTRIDGE SHELF ============ */}
        <section aria-label="Daftar kaset" className="lg:col-span-5">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6">
            {list.map((p) => {
              const on = p.slug === active
              return (
                <li key={p.slug}>
                  <button
                    onClick={() => insert(p.slug)}
                    aria-pressed={on}
                    aria-label={`${p.title}, ${KIND[p.category]}`}
                    className={`group w-full text-left cursor-pointer transition-transform duration-300 ${
                      on ? '-translate-y-2' : 'hover:-translate-y-1.5'
                    }`}
                  >
                    <div
                      className={`relative rounded-t-lg rounded-b-sm border-2 p-2 pt-4 transition-colors ${
                        on ? 'bg-zinc-200 border-amber-300 shadow-[4px_4px_0_0_#fcd34d]' : 'bg-zinc-800 border-zinc-600 group-hover:border-zinc-400'
                      }`}
                    >
                      <span aria-hidden className="absolute top-1.5 left-1/2 -translate-x-1/2 flex gap-1">
                        {[0, 1, 2, 3].map((r) => (
                          <span key={r} className={`w-3 h-0.5 ${on ? 'bg-zinc-400' : 'bg-zinc-600'}`} />
                        ))}
                      </span>
                      <div className="relative aspect-[4/3] overflow-hidden border-2 border-zinc-950 bg-zinc-900">
                        <Image src={p.flyer} alt="" fill sizes="220px" className="object-cover object-top" />
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2">
                        <span className={`font-pixel text-[9px] ${on ? 'text-zinc-700' : 'text-zinc-500'}`}>{qn(p.slug)}</span>
                        {seen.includes(p.slug) && <span className="font-pixel text-[9px] text-amber-500">✓</span>}
                      </div>
                    </div>
                    <p className={`pt-2 text-sm leading-snug truncate ${on ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                      {p.title}
                    </p>
                    {on && <p className="font-pixel text-[9px] text-amber-300">● terpasang</p>}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section aria-label="Ajakan diskusi" className="border-t border-white/10 pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-pixel text-[11px] text-amber-300">stage bonus</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Butuh proyek yang mirip?</h2>
        </div>
        <a
          href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
            'Halo Danish, saya baru melihat proyek-proyek Anda dan ingin ngobrol soal kebutuhan saya.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundFX.playClick()}
          className="self-start sm:self-auto px-5 py-2.5 bg-zinc-100 text-zinc-950 font-pixel text-xs border-2 border-zinc-950 shadow-[4px_4px_0_0_#fcd34d] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#fcd34d] transition-all"
        >
          ▶ chat whatsapp
        </a>
      </section>
    </div>
  )
}
