'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Play, Pause, Copy, Check, Plus } from 'lucide-react'
import Breadcrumbs from '@/components/shared/breadcrumbs'
import { SITE_CONFIG, PROJECTS_DATA, SKILL_CATEGORIES, TIMELINE_JOURNEY } from '@/lib/site-config'
import { soundFX } from '@/lib/sound-fx'
import { useAudio } from '@/context/audio-context'
import { useGame } from '@/context/game-context'
import { SKILL_POINTS } from '@/lib/game'
import StatBar from '@/components/shared/stat-bar'
import PixelPortrait from '@/components/pixel-portrait'

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => ({ ...s, group: c.title })))

// Plain-language group names for non-technical visitors
const GROUP_LABEL: Record<string, string> = {
  'Frontend & UI Engineering': 'Website',
  'Mobile Development': 'Aplikasi HP',
  'Backend & Database': 'Server & database',
  'Workflow & Tools': 'Cara kerja',
}

const FACTS = [
  {
    title: 'Ngoding di asrama',
    body: 'Sekolah berasrama bikin saya terbiasa sama deadline, debugging bareng teman sampai malam, dan kerja tim lewat Git.',
  },
  {
    title: 'Kode yang gampang dibaca',
    body: 'Saya lebih milih kode sederhana yang dipahami rekan tim 6 bulan lagi daripada pasang library berat untuk hal kecil.',
  },
  {
    title: 'Selalu dites di HP',
    body: 'Setiap halaman saya cek di layar 360px dulu. Kebanyakan orang membuka web dari HP, jadi itu yang paling penting.',
  },
  {
    title: 'Di luar layar',
    body: 'Berburu kedai kopi, koleksi playlist, dan memperhatikan desain di kehidupan sehari-hari, dari menu kafe sampai rambu jalan.',
  },
]

// Counts up once when scrolled into view.
function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 900)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to])
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  )
}

export default function TentangPage() {
  const [brief, setBrief] = useState(true)
  const [step, setStep] = useState(TIMELINE_JOURNEY.length - 1)
  const [skill, setSkill] = useState(ALL_SKILLS[0].name)
  const [fact, setFact] = useState<number | null>(0)
  const [copied, setCopied] = useState(false)
  const { isPlaying, currentTrack, togglePlay } = useAudio()
  const { track } = useGame()
  const pickSkill = (name: string) => {
    setSkill(name)
    track('skill', name)
  }

  const activeSkill = ALL_SKILLS.find((s) => s.name === skill)!
  const proof = PROJECTS_DATA.filter((p) => activeSkill.projectsUsed.includes(p.slug))
  const now = TIMELINE_JOURNEY[step]

  const copyEmail = () => {
    soundFX.playPop()
    navigator.clipboard.writeText(SITE_CONFIG.contacts.email)
    track('contact')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-28 sm:space-y-40">
      <Breadcrumbs items={[{ label: 'Tentang' }]} />

      {/* ============ HERO ============ */}
      <section aria-label="Profil" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center -mt-16">
        <div className="lg:col-span-5">
          <div className="relative rounded-xl border-2 border-zinc-100 p-2 bg-[#0c0e12] shadow-[6px_6px_0_0_#fcd34d] max-w-xs sm:max-w-sm mx-auto lg:max-w-none">
            <span className="absolute -top-3 left-4 z-10 px-2 py-0.5 bg-zinc-100 text-zinc-950 font-pixel text-[11px]">player 1</span>
            <PixelPortrait src="/image/danish-portrait.png" alt="Foto Danish, sentuh untuk melihat versi HD" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <p className="font-pixel text-[11px] text-amber-300">character sheet</p>
          <p className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-zinc-300">Magang di Antaloka Mitra Solusi</span>
            <span aria-hidden>/</span> SMK IDN Boarding School
          </p>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
            Saya Danish.
            <br />
            <span className="text-zinc-500">Saya suka bikin </span>
            <span className="font-editorial">hal yang dipakai orang.</span>
          </h1>

          {/* Visitor picks how much to read */}
          <div className="space-y-4">
            <div className="inline-flex p-1 rounded-full border border-white/10 text-xs" role="group" aria-label="Panjang cerita">
              {[
                [true, 'Versi singkat'],
                [false, 'Versi lengkap'],
              ].map(([v, label]) => (
                <button
                  key={String(v)}
                  onClick={() => {
                    soundFX.playPop()
                    setBrief(v as boolean)
                  }}
                  aria-pressed={brief === v}
                  className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                    brief === v ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {label as string}
                </button>
              ))}
            </div>
            <div key={String(brief)} className="animate-fade-in-slide text-base text-zinc-400 leading-relaxed max-w-xl space-y-3">
              {brief ? (
                <ul className="space-y-1.5">
                  <li>· Siswa RPL di SMK IDN, mulai 2024.</li>
                  <li>· Bikin website (Next.js) dan aplikasi HP (Flutter).</li>
                  <li>· Sejak Juni 2026 magang di Antaloka Mitra Solusi.</li>
                </ul>
              ) : (
                <>
                  <p>
                    Awalnya cuma penasaran gimana tombol di website bisa merespons klik. Penasaran itu bawa saya ke
                    jurusan RPL di SMK IDN Boarding School tahun 2024.
                  </p>
                  <p>
                    Sekarang saya bikin website dengan Next.js, aplikasi HP dengan Flutter, dan sistem bisnis dengan
                    Laravel. Sejak Juni 2026 saya magang di Antaloka Mitra Solusi, belajar langsung di tim profesional.
                  </p>
                </>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <dt className="font-pixel text-[10px] text-zinc-500">quest clear</dt>
              <dd className="text-3xl sm:text-4xl font-semibold text-white">
                <CountUp to={PROJECTS_DATA.length} />
              </dd>
            </div>
            <div>
              <dt className="font-pixel text-[10px] text-zinc-500">skill unlocked</dt>
              <dd className="text-3xl sm:text-4xl font-semibold text-white">
                <CountUp to={ALL_SKILLS.length} />
              </dd>
            </div>
            <div>
              <dt className="font-pixel text-[10px] text-zinc-500">tahun main</dt>
              <dd className="text-3xl sm:text-4xl font-semibold text-white">
                <CountUp to={new Date().getFullYear() - 2024} suffix="+" />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section aria-label="Perjalanan" className="space-y-10">
        <div className="space-y-2">
          <p className="font-pixel text-[11px] text-amber-300">story mode</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Perjalanan</h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-[7px] h-px bg-white/10" />
          <div
            className="absolute left-0 top-[7px] h-px bg-zinc-100 transition-all duration-700 ease-out"
            style={{ width: `${(step / (TIMELINE_JOURNEY.length - 1)) * 100}%` }}
          />
          <ol className="relative flex justify-between">
            {TIMELINE_JOURNEY.map((t, i) => (
              <li key={t.year} className={i === 0 ? 'text-left' : i === TIMELINE_JOURNEY.length - 1 ? 'text-right' : 'text-center'}>
                <button
                  onClick={() => {
                    soundFX.playPop()
                    setStep(i)
                  }}
                  aria-current={step === i ? 'step' : undefined}
                  className={`group inline-flex flex-col gap-3 cursor-pointer ${
                    i === 0 ? 'items-start' : i === TIMELINE_JOURNEY.length - 1 ? 'items-end' : 'items-center'
                  }`}
                >
                  <span
                    className={`w-[15px] h-[15px] rounded-full border-2 transition-all duration-300 ${
                      i <= step ? 'bg-zinc-100 border-zinc-100' : 'bg-[#0c0e12] border-zinc-600 group-hover:border-zinc-300'
                    } ${step === i ? 'scale-125' : ''}`}
                  />
                  <span className={`text-sm font-mono transition-colors ${step === i ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                    <span className="block font-pixel text-[10px] text-zinc-600">chapter {i + 1}</span>
                    {t.year}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div key={step} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 animate-fade-in-slide">
          <div className="md:col-span-5 space-y-2">
            <p className="font-pixel text-[10px] text-zinc-500">
              chapter {step + 1} · {now.period}
              {step === TIMELINE_JOURNEY.length - 1 && (
                <span className="ml-2 text-amber-300 animate-[blink_1.2s_steps(2)_infinite]">● sedang dimainkan</span>
              )}
            </p>
            <h3 className="text-2xl font-medium text-white">{now.title}</h3>
          </div>
          <div className="md:col-span-7 space-y-4">
            <p className="text-zinc-400 leading-relaxed">{now.story}</p>
            <ul className="flex flex-wrap gap-2">
              {now.milestones.map((m) => (
                <li key={m} className="px-3 py-1.5 rounded-full border border-white/10 text-sm text-zinc-300">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ SKILL MAP: skill -> proof ============ */}
      <section id="keahlian" aria-label="Keahlian" className="space-y-10 scroll-mt-28">
        <div className="space-y-2">
          <p className="font-pixel text-[11px] text-amber-300">skill tree</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Keahlian, lengkap dengan buktinya</h2>
          <p className="text-sm text-zinc-500">Pilih satu skill, lalu lihat proyek mana yang memakainya.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            {SKILL_CATEGORIES.map((c) => (
              <div key={c.title} className="space-y-2.5">
                <p className="text-xs text-zinc-500">{GROUP_LABEL[c.title] ?? c.title}</p>
                <div className="flex flex-wrap gap-2">
                  {c.skills.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => {
                        soundFX.playPop()
                        pickSkill(s.name)
                      }}
                      onMouseEnter={() => pickSkill(s.name)}
                      aria-pressed={skill === s.name}
                      className={`px-3 py-1.5 rounded-full border text-sm transition-colors cursor-pointer ${
                        skill === s.name
                          ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                          : 'border-white/10 text-zinc-400 hover:text-zinc-100 hover:border-white/25'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div key={skill} className="lg:col-span-7 space-y-5 animate-fade-in-slide lg:sticky lg:top-28 self-start">
            <div className="space-y-1">
              <p className="text-xs font-mono text-zinc-500">
                {activeSkill.level} · {proof.length ? `dipakai di ${proof.length} proyek` : 'dipakai di website ini'}
              </p>
              <h3 className="text-2xl font-medium text-white">{activeSkill.name}</h3>
              <p className="text-sm text-zinc-400">{activeSkill.note}</p>
            </div>
            <StatBar key={activeSkill.name} label="Level" value={SKILL_POINTS[activeSkill.level] ?? 6} />
            {proof.length === 0 && (
              <a
                href="https://github.com/danishrya/my-portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 rounded-lg border border-white/10 hover:border-white/25 transition-colors"
              >
                <span className="space-y-1">
                  <span className="block text-white">Website yang sedang kamu buka ini</span>
                  <span className="block text-sm text-zinc-500">Dibangun dengan Next.js dan TypeScript. Kodenya ada di GitHub.</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-white group-hover:rotate-45 transition-all" />
              </a>
            )}
            <div className="grid grid-cols-2 gap-4">
              {proof.map((p) => (
                <Link key={p.slug} href={`/proyek/${p.slug}`} onClick={() => soundFX.playClick()} className="group space-y-2">
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-zinc-900">
                    <Image
                      src={p.flyer}
                      alt={p.title}
                      fill
                      sizes="300px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="text-sm text-zinc-300 group-hover:text-white flex items-center gap-1">
                    <span className="truncate">{p.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:rotate-45" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ OFF-SCREEN ============ */}
      <section aria-label="Di luar kode" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-pixel text-[11px] text-amber-300">lore &amp; bgm</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">Di luar kode</h2>

          {/* Plays the site's own player; the full turntable is in /music */}
          <div className="flex items-center gap-4 p-3 rounded-xl border border-white/10">
            <div className={`relative w-14 h-14 rounded-full overflow-hidden shrink-0 animate-spin`} style={{ animationDuration: '4s', animationPlayState: isPlaying ? 'running' : 'paused' }}>
              <Image src={currentTrack.image} alt="" fill sizes="56px" className="object-cover" unoptimized />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0c0e12]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-zinc-500">lagu yang lagi sering saya putar</p>
              <p className="text-sm text-white truncate">{currentTrack.title}</p>
              <p className="text-xs text-zinc-500 truncate">{currentTrack.artist}</p>
            </div>
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Jeda' : 'Putar'}
              className="w-10 h-10 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center hover:bg-white active:scale-95 transition cursor-pointer shrink-0"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
          </div>
          <Link href="/music" className="inline-block text-sm text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700">
            Buka music lounge
          </Link>
        </div>

        <ul className="lg:col-span-7 border-t border-white/10">
          {FACTS.map((f, i) => {
            const open = fact === i
            return (
              <li key={f.title} className="border-b border-white/10">
                <button
                  onClick={() => {
                    soundFX.playPop()
                    setFact(open ? null : i)
                  }}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <span className={`text-lg transition-colors ${open ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-100'}`}>
                    {f.title}
                  </span>
                  <Plus className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${open ? 'rotate-45 text-white' : ''}`} />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-zinc-400 leading-relaxed">
                    <span className="block pb-5 max-w-lg">{f.body}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      {/* ============ CTA ============ */}
      <section aria-label="Hubungi" className="border-t border-white/10 pt-14 space-y-6">
        <p className="font-pixel text-[11px] text-amber-300">quest utama · +200 xp</p>
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-2xl leading-tight">
          Cari developer yang <span className="font-editorial">mau terus belajar?</span>
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
              'Halo Danish, saya baru membaca halaman Tentang Anda dan ingin ngobrol.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFX.playClick()}
            className="px-5 py-2.5 rounded-full bg-zinc-100 text-zinc-950 font-medium hover:bg-white active:scale-[0.97] transition"
          >
            Chat WhatsApp
          </a>
          <button onClick={copyEmail} className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer">
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span aria-live="polite">{copied ? 'Email tersalin' : SITE_CONFIG.contacts.email}</span>
          </button>
          <a href={SITE_CONFIG.contacts.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700">
            LinkedIn
          </a>
          <a href={SITE_CONFIG.contacts.githubUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700">
            GitHub
          </a>
        </div>
      </section>
    </div>
  )
}
