'use client'

import React, { useState, useEffect, useRef, memo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { SITE_CONFIG, PROJECTS_DATA, CATEGORY_LABEL } from '@/lib/site-config'
import { soundFX } from '@/lib/sound-fx'
import LanyardBadge from '@/components/lanyard-badge'
import InteractiveTerminal from '@/components/interactive-terminal'
import StatBar from '@/components/shared/stat-bar'
import PixelPortrait from '@/components/pixel-portrait'
import DialogBox from '@/components/dialog-box'
import { useGame } from '@/context/game-context'

const LiveClock = memo(function LiveClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const update = () => setTime(fmt.format(new Date()))
    update()
    const t = setInterval(update, 15000)
    return () => clearInterval(t)
  }, [])
  return <span className="tabular-nums">{time || '--.--'} WIB</span>
})

// [left %, top %, delay s, big]
const SPARKS: [number, number, number, boolean][] = [
  [4, 8, 0, true], [18, 2, 0.8, false], [31, 88, 1.6, false], [46, 4, 0.4, false],
  [58, 92, 1.2, true], [72, 10, 2, false], [86, 6, 0.6, true], [95, 48, 1.4, false],
  [2, 60, 1.8, false], [64, 50, 2.2, false], [38, 40, 1, false], [90, 84, 0.2, false],
]

const HERO_STATS: [string, number][] = [
  ['Flutter', 8],
  ['Next.js', 8],
  ['Tailwind', 8],
  ['Laravel', 7],
]

// Stacks worth filtering by, in the order a visitor would scan them.
const STACK_FILTERS = ['Flutter', 'Laravel 11', 'Tailwind CSS', 'SQLite', 'REST API']

// Sentence builder: each slot cycles through its options on click.
const SLOTS = {
  who: [
    { label: 'recruiter', text: 'recruiter / HRD' },
    { label: 'pemilik usaha', text: 'pemilik usaha' },
    { label: 'sesama developer', text: 'sesama developer' },
  ],
  need: [
    { label: 'anak magang', text: 'membahas peluang magang' },
    { label: 'website', text: 'membuat website / landing page' },
    { label: 'aplikasi Flutter', text: 'membuat aplikasi mobile Flutter' },
    { label: 'teman ngoding', text: 'kolaborasi atau tukar ilmu' },
  ],
  when: [
    { label: 'bulan ini', text: 'bulan ini' },
    { label: 'bulan depan', text: 'bulan depan' },
    { label: 'belum tahu', text: 'waktunya masih fleksibel' },
  ],
} as const
type SlotKey = keyof typeof SLOTS

export default function Home() {
  const [isMuted, setIsMuted] = useState(false)
  useEffect(() => {
    soundFX.initMuteState()
    setIsMuted(soundFX.isMuted)
  }, [])
  const toggleSound = () => {
    const next = !isMuted
    setIsMuted(next)
    soundFX.setMuted(next)
    if (!next) soundFX.playPop()
  }

  const { progress } = useGame()
  const seen = progress.explorer ?? []
  const [heroMode, setHeroMode] = useState<'badge' | 'terminal'>('badge')

  // Project index: stack filter + cursor-following preview
  const [stack, setStack] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  // The list scrolls out from under a still cursor without firing mouseleave.
  useEffect(() => {
    if (!hovered) return
    const hide = () => setHovered(null)
    window.addEventListener('scroll', hide, { once: true, passive: true })
    return () => window.removeEventListener('scroll', hide)
  }, [hovered])
  const movePreview = (e: React.MouseEvent) => {
    if (previewRef.current) {
      previewRef.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 90}px)`
    }
  }

  // Sentence builder
  const [pick, setPick] = useState<Record<SlotKey, number>>({ who: 0, need: 0, when: 0 })
  const [copied, setCopied] = useState(false)
  const cycle = (key: SlotKey) => {
    soundFX.playPop()
    setPick((p) => ({ ...p, [key]: (p[key] + 1) % SLOTS[key].length }))
  }
  const message = `Halo Danish, saya ${SLOTS.who[pick.who].text}. Saya ingin ${
    SLOTS.need[pick.need].text
  }, targetnya ${SLOTS.when[pick.when].text}. Boleh kita ngobrol?`
  const copyMessage = () => {
    soundFX.playPop()
    navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const slot = (k: SlotKey) => (
    <button
      type="button"
      onClick={() => cycle(k)}
      aria-label={`Ganti pilihan: ${SLOTS[k][pick[k]].label}`}
      className="group/slot text-white hover:text-amber-300 transition-colors cursor-pointer"
    >
      <span
        key={pick[k]}
        className="inline-block animate-fade-in-slide underline decoration-zinc-500 decoration-dashed decoration-1 underline-offset-[8px] group-hover/slot:decoration-amber-300"
      >
        {SLOTS[k][pick[k]].label}
      </span>
    </button>
  )

  return (
    <div className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-28 sm:space-y-40">
      {/* ================= TITLE SCREEN: card centre stage ================= */}
      <section aria-label="Perkenalan" className="relative -mt-8 sm:-mt-12">
        {/* Giant name behind the card */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-[42%] -translate-y-1/2 text-center font-display font-bold leading-none text-[clamp(6rem,25vw,21rem)] text-[#1a1d25] select-none whitespace-nowrap overflow-hidden"
        >
          {'DANISH'.split('').map((ch, i) => (
            <span
              key={i}
              className="inline-block animate-[drop_0.6s_cubic-bezier(0.2,1.4,0.4,1)_both] hover:-translate-y-4 hover:text-amber-300/30 transition-[transform,color] duration-200"
              style={{ animationDelay: `${0.9 + i * 0.07}s` }}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* Twinkling pixel sparks */}
        {SPARKS.map(([x, y, d, big], i) => (
          <span
            key={i}
            aria-hidden
            className={`absolute bg-amber-300 animate-[twinkle_2.4s_steps(3)_infinite] ${big ? 'w-2 h-2' : 'w-1 h-1'}`}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }}
          />
        ))}

        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_360px_1fr] gap-8 lg:gap-6 items-center">
          {/* Centre: the ID card */}
          {/* Card + hint hang ~115px below the 450px physics box */}
          <div className="lg:order-2 relative pb-28">
            <LanyardBadge />
          </div>

          {/* Left: player panel */}
          <div className="lg:order-1 space-y-6 lg:pr-6">
            <p className="font-pixel text-[11px] text-amber-300 animate-[blink_1.2s_steps(2)_infinite]">player 1 · ready</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Muhammad
              <br />
              Danish <span className="text-amber-300">Ardyanda</span>
            </h1>
            <p className="text-zinc-400">Web &amp; mobile developer. Bikin web pakai Next.js, aplikasi HP pakai Flutter.</p>
            <div className="space-y-2 max-w-sm">
              {HERO_STATS.map(([label, v]) => (
                <StatBar key={label} label={label} value={v} />
              ))}
            </div>
          </div>

          {/* Right: status panel */}
          <div className="lg:order-3 space-y-6 lg:pl-6">
            <dl className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 bg-emerald-400 animate-[blink_1.2s_steps(2)_infinite]" />
                <div>
                  <dt className="font-pixel text-[10px] text-zinc-500">guild saat ini</dt>
                  <dd className="text-lg text-white">Antaloka Mitra Solusi</dd>
                  <dd className="text-sm text-zinc-500">magang sejak Juni 2026</dd>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                <div>
                  <dt className="font-pixel text-[10px] text-zinc-500">quest clear</dt>
                  <dd className="font-display text-4xl font-bold text-white">{PROJECTS_DATA.length}</dd>
                </div>
                <div>
                  <dt className="font-pixel text-[10px] text-zinc-500">base</dt>
                  <dd className="text-white leading-tight pt-1">SMK IDN Boarding School</dd>
                </div>
              </div>
            </dl>

            <a
              href="#proyek"
              onClick={() => soundFX.playClick()}
              className="inline-flex items-center gap-3 px-5 py-3 bg-amber-300 text-zinc-950 font-pixel text-sm border-2 border-zinc-950 shadow-[4px_4px_0_0_#f4f4f5] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#f4f4f5] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
            >
              ▶ press start
            </a>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-pixel text-[10px] text-zinc-500">
              <span>Jonggol, Bogor</span>
              <span aria-hidden>/</span>
              <LiveClock />
              <span aria-hidden>/</span>
              <button onClick={toggleSound} className="hover:text-zinc-200 cursor-pointer" aria-pressed={!isMuted}>
                sfx {isMuted ? 'off' : 'on'}
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* ================= TALK TO DANISH ================= */}
      <section aria-label="Ngobrol dengan Danish" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5">
          <div className="rounded-xl border-2 border-zinc-100 p-2 bg-[#0c0e12] shadow-[6px_6px_0_0_#fcd34d] max-w-sm mx-auto lg:max-w-none">
            <PixelPortrait src="/image/danish-face.png" alt="Foto Danish, sentuh untuk melihat versi HD" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="font-pixel text-[11px] text-amber-300">npc · ajak ngobrol</p>
          <DialogBox
            speaker="danish"
            lines={[
              'Halo, petualang! Aku Danish, siswa RPL di SMK IDN Boarding School.',
              'Aku bikin website pakai Next.js dan aplikasi HP pakai Flutter. Backend-nya biasanya Laravel.',
              'Sejak Juni 2026 aku magang di Antaloka Mitra Solusi. Sudah 8 quest proyek yang aku selesaikan.',
              'Mau ke mana sekarang?',
            ]}
            choices={[
              { label: 'Lihat proyek', href: '#proyek' },
              { label: 'Character sheet', href: '/tentang' },
              { label: 'Ajak ngobrol', href: '#ngobrol' },
            ]}
          />

          <div className="space-y-3">
            <button
              onClick={() => {
                soundFX.playPop()
                setHeroMode(heroMode === 'terminal' ? 'badge' : 'terminal')
              }}
              aria-expanded={heroMode === 'terminal'}
              className="font-pixel text-[11px] text-zinc-400 hover:text-white cursor-pointer"
            >
              {heroMode === 'terminal' ? '▼ tutup terminal' : '▶ buka terminal rahasia'}
            </button>
            {heroMode === 'terminal' && (
              <div className="animate-fade-in-slide">
                <InteractiveTerminal />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= PROJECT INDEX ================= */}
      <section id="proyek" aria-label="Proyek" className="space-y-8 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-pixel text-[11px] text-amber-300">quest selesai</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Proyek</h2>
            <p className="text-sm text-zinc-500">
              {PROJECTS_DATA.length} quest diselesaikan sejak 2024. Pilih skill untuk melihat quest yang memakainya.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono" role="group" aria-label="Saring berdasarkan stack">
            {STACK_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  soundFX.playPop()
                  setStack(stack === s ? null : s)
                }}
                aria-pressed={stack === s}
                className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                  stack === s
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'border-white/10 text-zinc-400 hover:text-zinc-100 hover:border-white/25'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <ul
          className="border-t border-white/10"
          onMouseMove={movePreview}
          onMouseLeave={() => setHovered(null)}
        >
          {PROJECTS_DATA.map((p, i) => {
            const dimmed = stack !== null && !p.technologies.includes(stack)
            return (
              <li key={p.slug} className="border-b border-white/10">
                <Link
                  href={`/proyek/${p.slug}`}
                  onClick={() => soundFX.playClick()}
                  onMouseEnter={() => !dimmed && setHovered(p.slug)}
                  onFocus={() => setHovered(null)}
                  tabIndex={dimmed ? -1 : undefined}
                  aria-disabled={dimmed}
                  className={`group grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3rem_1fr_14rem_4rem_1.5rem] items-center gap-4 py-5 transition-opacity duration-300 ${
                    dimmed ? 'opacity-20 pointer-events-none' : ''
                  }`}
                >
                  <span className="font-pixel text-[10px] text-zinc-600 tabular-nums">
                    q{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base sm:text-lg text-zinc-100 font-medium truncate transition-transform duration-300 group-hover:translate-x-2">
                      {p.title}
                      {seen.includes(p.slug) && (
                        <span className="ml-2 align-middle font-pixel text-[9px] text-amber-300">✓ dilihat</span>
                      )}
                    </span>
                    <span className="block text-xs text-zinc-500 truncate sm:hidden">
                      {CATEGORY_LABEL[p.category]} · {p.year}
                    </span>
                  </span>
                  <span className="hidden sm:block text-sm text-zinc-500 truncate">{CATEGORY_LABEL[p.category]}</span>
                  <span className="hidden sm:block text-sm font-mono text-zinc-600 tabular-nums">{p.year}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-100 group-hover:rotate-45 transition-all duration-300" />
                </Link>
              </li>
            )
          })}
        </ul>

        <Link
          href="/proyek"
          onClick={() => soundFX.playPop()}
          className="inline-block text-sm text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-300 transition-colors"
        >
          Katalog lengkap dengan studi kasus
        </Link>

        {/* Cursor-following preview, desktop pointer only */}
        <div
          ref={previewRef}
          aria-hidden
          className="hidden [@media(hover:hover)]:block fixed top-0 left-0 z-30 pointer-events-none w-72 aspect-[16/10] transition-transform duration-150 ease-out"
        >
          {PROJECTS_DATA.map((p) => (
            <div
              key={p.slug}
              className={`absolute inset-0 rounded-lg overflow-hidden border border-white/10 bg-zinc-900 transition-all duration-300 ${
                hovered === p.slug ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <Image src={p.flyer} alt="" fill sizes="288px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </section>

      {/* ================= SENTENCE BUILDER ================= */}
      <section id="ngobrol" aria-label="Hubungi saya" className="space-y-10 scroll-mt-28">
        <div className="space-y-2">
          <p className="font-pixel text-[11px] text-amber-300">quest utama · +200 xp</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Ngobrol, yuk</h2>
          <p className="text-sm text-zinc-500">Klik kata yang bergaris untuk menggantinya.</p>
        </div>

        <p className="text-2xl sm:text-4xl leading-snug sm:leading-snug text-zinc-500 max-w-3xl">
          Saya {slot('who')}, lagi butuh {slot('need')}, targetnya {slot('when')}.
        </p>

        <div className="max-w-3xl border-l-2 border-white/10 pl-5 space-y-5">
          <p className="text-sm text-zinc-400 leading-relaxed">{message}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="px-5 py-2.5 rounded-full bg-zinc-100 text-zinc-950 font-medium hover:bg-white active:scale-[0.97] transition"
            >
              Kirim lewat WhatsApp
            </a>
            <button
              onClick={copyMessage}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span aria-live="polite">{copied ? 'Tersalin' : 'Salin pesan'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
