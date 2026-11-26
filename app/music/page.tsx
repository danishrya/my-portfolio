'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react'
import { TRACKS } from '@/lib/tracks'
import { useAudio } from '@/context/audio-context'

// Tonearm geometry in degrees: 0 = resting, 13..28 = outer to inner groove
const ARM_REST = 0
const ARM_START = 13
const ARM_END = 28

const fmtTime = (s: number) =>
  Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00'

// Short synthesized foley; fails silently where WebAudio is unavailable.
function synth(kind: 'click' | 'drop' | 'slide') {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const t = ctx.currentTime
    if (kind === 'click') {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(650, t)
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.08)
      g.gain.setValueAtTime(0.05, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08)
      osc.connect(g).connect(ctx.destination)
      osc.start()
      osc.stop(t + 0.08)
      return
    }
    const len = kind === 'drop' ? 0.12 : 0.16
    const size = Math.floor(ctx.sampleRate * len)
    const buf = ctx.createBuffer(1, size, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < size; i++) {
      const env = kind === 'drop' ? Math.exp(-i / (ctx.sampleRate * 0.035)) : Math.sin((i / size) * Math.PI)
      d[i] = (Math.random() * 2 - 1) * env
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buf
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = kind === 'drop' ? 2400 : 1200
    const g = ctx.createGain()
    g.gain.setValueAtTime(kind === 'drop' ? 0.12 : 0.08, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + len)
    noise.connect(f).connect(g).connect(ctx.destination)
    noise.start()
    if (kind === 'drop') {
      const osc = ctx.createOscillator()
      const og = ctx.createGain()
      osc.frequency.setValueAtTime(75, t)
      osc.frequency.exponentialRampToValueAtTime(28, t + 0.06)
      og.gain.setValueAtTime(0.2, t)
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.07)
      osc.connect(og).connect(ctx.destination)
      osc.start()
      osc.stop(t + 0.07)
    }
  } catch {}
}

function Grooves() {
  return (
    <div
      className="absolute inset-0 rounded-full pointer-events-none opacity-60"
      style={{
        backgroundImage:
          'repeating-radial-gradient(circle at center, transparent 0px, transparent 2px, rgba(255,255,255,0.06) 2.5px, rgba(0,0,0,0.5) 3px)',
      }}
    />
  )
}

export default function MusicPage() {
  const {
    isPlaying,
    currentTrackIndex,
    currentTrack,
    currentTime,
    duration,
    progress,
    playAudio,
    pauseAudio,
    seekAudio,
    selectTrack,
    nextTrack,
    prevTrack,
  } = useAudio()

  const [armAngle, setArmAngle] = useState(ARM_REST)
  const [dragging, setDragging] = useState(false)
  const pivotRef = useRef<HTMLDivElement>(null)
  const armRef = useRef(armAngle)
  armRef.current = armAngle

  // Arm follows song progress unless the visitor is holding it.
  useEffect(() => {
    if (dragging) return
    setArmAngle(isPlaying ? ARM_START + (progress || 0) * (ARM_END - ARM_START) : ARM_REST)
  }, [isPlaying, progress, dragging])

  const start = useCallback(() => {
    synth('drop')
    playAudio()
  }, [playAudio])

  const toggle = useCallback(() => (isPlaying ? pauseAudio() : start()), [isPlaying, pauseAudio, start])

  const pick = (i: number) => {
    if (i === currentTrackIndex) return toggle()
    synth('slide')
    synth('drop')
    selectTrack(i)
  }

  // Keyboard: space = play/pause, arrows = prev/next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return
      if (e.key === ' ') {
        e.preventDefault()
        toggle()
      } else if (e.key === 'ArrowRight') nextTrack()
      else if (e.key === 'ArrowLeft') prevTrack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, nextTrack, prevTrack])

  const onArmDown = (e: React.PointerEvent) => {
    e.preventDefault()
    setDragging(true)
    let moved = false
    const x0 = e.clientX
    const y0 = e.clientY

    const move = (ev: PointerEvent) => {
      if (!pivotRef.current) return
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return
      moved = true
      const r = pivotRef.current.getBoundingClientRect()
      const deg = (Math.atan2(-(ev.clientX - (r.left + r.width / 2)), ev.clientY - (r.top + r.height / 2)) * 180) / Math.PI
      const a = Math.max(-3, Math.min(32, deg))
      setArmAngle(a)
      if (a >= ARM_START - 1 && a <= ARM_END + 1) seekAudio((a - ARM_START) / (ARM_END - ARM_START))
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      setDragging(false)
      // A press without movement is a click: lift or drop the needle.
      if (!moved) return toggle()
      const a = armRef.current
      if (a >= 9) {
        seekAudio((Math.max(ARM_START, Math.min(ARM_END, a)) - ARM_START) / (ARM_END - ARM_START))
        start()
      } else {
        setArmAngle(ARM_REST)
        pauseAudio()
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const onArm = armAngle >= 9

  return (
    <div className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-6xl mx-auto space-y-16">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3 max-w-xl">
          <p className="font-pixel text-[11px] text-amber-300">bgm room</p>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
            Music <span className="font-editorial">lounge</span>
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed">
            Lagu yang sering nemenin saya ngoding. Taruh jarumnya di piringan, atau pilih dari rak.
          </p>
        </div>
        <p className="text-xs font-mono text-zinc-600">
          spasi = putar/jeda · ← → = ganti lagu
        </p>
      </header>

      <section aria-label="Pemutar" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Turntable */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl bg-[#111318] border border-white/10 p-6 sm:p-10">
            <div className="flex justify-between text-[11px] font-mono text-zinc-600">
              <span>DA-01 · 33⅓ RPM</span>
              <span className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-400' : 'bg-zinc-700'}`} />
                {isPlaying ? 'putar' : 'siaga'}
              </span>
            </div>

            <div className="relative mx-auto my-8 aspect-square w-full max-w-[340px]">
              {/* Platter */}
              <div className="absolute inset-0 rounded-full bg-zinc-900 border border-white/10" />

              {/* Record: CSS spin, paused rather than reset so it stops where it is */}
              <button
                type="button"
                onClick={toggle}
                aria-label={isPlaying ? 'Jeda' : 'Putar'}
                className="absolute inset-[4%] rounded-full bg-[#0b0c0f] flex items-center justify-center cursor-pointer animate-spin"
                style={{
                  animationDuration: '1.8s',
                  animationPlayState: isPlaying ? 'running' : 'paused',
                }}
              >
                <Grooves />
                <span className="absolute inset-[30%] rounded-full border border-white/5" />
                <span className="relative w-[34%] aspect-square rounded-full overflow-hidden">
                  <Image src={currentTrack.image} alt="" fill sizes="120px" className="object-cover" unoptimized />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#0b0c0f] border border-zinc-600" />
                </span>
              </button>

              {/* Tonearm: drag onto the record to seek, click to lift/drop */}
              <div
                ref={pivotRef}
                onPointerDown={onArmDown}
                role="slider"
                aria-label="Jarum piringan"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round((progress || 0) * 100)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') toggle()
                }}
                className="absolute -top-4 -right-4 w-14 h-14 z-20 touch-none cursor-grab active:cursor-grabbing group focus-visible:outline focus-visible:outline-zinc-400 rounded-full"
                title={isPlaying ? 'Klik untuk angkat jarum' : 'Tarik jarum ke piringan'}
              >
                <div className="w-12 h-12 rounded-full bg-zinc-700 border border-zinc-500 flex items-center justify-center group-hover:border-zinc-300 transition-colors">
                  <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-500" />
                </div>
                <div className="absolute -top-2 left-3 w-6 h-3.5 rounded-sm bg-zinc-600 border border-zinc-500" />
                <div
                  className={`absolute top-6 left-6 w-2 origin-top-left transition-transform ${dragging ? 'duration-75' : 'duration-700'}`}
                  style={{ transform: `rotate(${armAngle}deg)` }}
                >
                  <div className="w-1.5 h-48 bg-zinc-300 rounded-full mx-auto" />
                  <div
                    className="w-5 h-8 -mt-1 -ml-1.5 rounded-md bg-zinc-950 border flex items-end justify-center pb-1 transition-colors"
                    style={{ borderColor: onArm ? currentTrack.accentColor : '#52525b' }}
                  >
                    <span className="w-1 h-1 rounded-full" style={{ backgroundColor: onArm ? currentTrack.accentColor : '#71717a' }} />
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-zinc-600">
              {isPlaying ? 'Klik jarum untuk mengangkat' : 'Tarik jarum ke piringan, atau klik piringannya'}
            </p>
          </div>
        </div>

        {/* Now playing */}
        <div className="lg:col-span-6 space-y-8">
          <div key={currentTrack.id} className="space-y-3 animate-fade-in-slide">
            <p className="text-xs font-mono text-zinc-500">
              {currentTrack.tapeNumber} · {currentTrack.side} · {currentTrack.bpm} BPM
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">{currentTrack.title}</h2>
            <p className="text-zinc-300">{currentTrack.artist}</p>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-md">{currentTrack.description}</p>
          </div>

          <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round((progress || 0) * 1000)}
              onChange={(e) => seekAudio(Number(e.target.value) / 1000)}
              aria-label="Posisi lagu"
              className="w-full h-1 appearance-none rounded-full bg-zinc-800 cursor-pointer accent-zinc-100"
              style={{
                background: `linear-gradient(to right, #f4f4f5 ${(progress || 0) * 100}%, #27272a ${(progress || 0) * 100}%)`,
              }}
            />
            <div className="flex justify-between text-xs font-mono text-zinc-500 tabular-nums">
              <span>{fmtTime(currentTime)}</span>
              <span>{fmtTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={prevTrack} aria-label="Lagu sebelumnya" className="p-3 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={toggle}
              aria-label={isPlaying ? 'Jeda' : 'Putar'}
              className="w-14 h-14 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center hover:bg-white active:scale-95 transition cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
            <button onClick={nextTrack} aria-label="Lagu berikutnya" className="p-3 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Record shelf: the chosen sleeve lifts and its disc slides out */}
      <section aria-label="Rak piringan" className="space-y-6">
        <div className="flex items-end justify-between border-b border-white/10 pb-4">
          <h2 className="text-xl font-semibold text-white">
            <span className="font-pixel text-[11px] text-amber-300 mr-2">inventory</span>Rak
          </h2>
          <span className="text-xs font-mono text-zinc-500">{TRACKS.length} piringan</span>
        </div>

        <div className="flex gap-4 sm:gap-6 overflow-x-auto pt-16 pb-4 -mx-5 px-5 sm:mx-0 sm:px-0">
          {TRACKS.map((t, i) => {
            const active = i === currentTrackIndex
            return (
              <button
                key={t.id}
                onClick={() => pick(i)}
                aria-pressed={active}
                aria-label={`${t.title} oleh ${t.artist}`}
                className={`group relative shrink-0 w-36 sm:w-44 text-left cursor-pointer transition-transform duration-500 ${
                  active ? '-translate-y-3' : 'hover:-translate-y-1.5'
                }`}
              >
                <div className="relative aspect-square">
                  {/* Disc peeking out of the sleeve */}
                  <div
                    className={`absolute inset-[4%] rounded-full bg-[#0b0c0f] transition-transform duration-700 ease-out ${
                      active ? '-translate-y-[28%]' : 'group-hover:-translate-y-[10%]'
                    }`}
                  >
                    <Grooves />
                  </div>
                  <div className="relative h-full rounded-md overflow-hidden border border-white/10 bg-zinc-900">
                    <Image src={t.image} alt="" fill sizes="176px" className="object-cover" unoptimized />
                    <span className="absolute left-0 inset-y-0 w-1" style={{ backgroundColor: t.accentColor }} />
                  </div>
                </div>
                <div className="pt-3 space-y-0.5">
                  <p className={`text-sm truncate ${active ? 'text-white' : 'text-zinc-300'}`}>{t.title}</p>
                  <p className="text-xs text-zinc-500 truncate">{t.artist}</p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Tracklist, like the back of a sleeve */}
        <ol className="border-t border-white/10">
          {TRACKS.map((t, i) => {
            const active = i === currentTrackIndex
            return (
              <li key={t.id} className="border-b border-white/10">
                <button
                  onClick={() => pick(i)}
                  className="w-full grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_14rem_4rem] items-center gap-4 py-3.5 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-mono text-zinc-600 flex items-center">
                    {active && isPlaying ? (
                      <span className="flex items-end gap-[2px] h-3" aria-label="Sedang diputar">
                        {[0, 1, 2].map((b) => (
                          <span
                            key={b}
                            className="w-[3px] bg-zinc-200 animate-[eq_0.9s_ease-in-out_infinite]"
                            style={{ animationDelay: `${b * 0.15}s` }}
                          />
                        ))}
                      </span>
                    ) : (
                      String(i + 1).padStart(2, '0')
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate ${active ? 'text-white' : 'text-zinc-300'}`}>{t.title}</span>
                    <span className="block text-xs text-zinc-500 truncate">{t.artist}</span>
                  </span>
                  <span className="hidden sm:block text-xs text-zinc-500 truncate">{t.genre}</span>
                  <span className="text-xs font-mono text-zinc-600 text-right tabular-nums">{t.bpm} bpm</span>
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
