'use client'

import React, { useEffect, useState } from 'react'
import { soundFX } from '@/lib/sound-fx'

export interface Choice {
  label: string
  href: string
  external?: boolean
}

// RPG-style speech box: types each line out, click / Enter / Space to advance.
export default function DialogBox({ speaker, lines, choices }: { speaker: string; lines: string[]; choices: Choice[] }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const line = lines[i]
  const typing = n < line.length
  const last = i === lines.length - 1

  useEffect(() => {
    if (!typing) return
    const t = setTimeout(() => setN((x) => x + 1), 22)
    return () => clearTimeout(t)
  }, [n, typing])

  const next = () => {
    if (typing) return setN(line.length) // first press finishes the line
    if (last) return
    soundFX.playPop()
    setI(i + 1)
    setN(0)
  }

  return (
    <div className="relative rounded-xl border-2 border-zinc-100 bg-[#0c0e12] p-5 pt-6 shadow-[6px_6px_0_0_#fcd34d]">
      <span className="absolute -top-3 left-4 px-2 py-0.5 bg-zinc-100 text-zinc-950 font-pixel text-[11px]">{speaker}</span>

      <button
        type="button"
        onClick={next}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            next()
          }
        }}
        aria-label={last && !typing ? line : 'Lanjut'}
        className="w-full text-left min-h-[5.5rem] cursor-pointer"
      >
        <p className="text-lg sm:text-xl leading-relaxed text-zinc-100" aria-live="polite">
          {line.slice(0, n)}
          {typing && <span className="inline-block w-2 h-5 align-middle bg-zinc-100 ml-0.5" />}
        </p>
      </button>

      <div className="flex items-center justify-between gap-3 pt-2">
        <span className="font-pixel text-[10px] text-zinc-600">
          {i + 1}/{lines.length}
        </span>
        {!last && !typing && (
          <span className="font-pixel text-[11px] text-amber-300 animate-[blink_1s_steps(2)_infinite]">▼ klik</span>
        )}
      </div>

      {last && !typing && (
        <div className="animate-fade-in-slide flex flex-wrap gap-2 pt-3 border-t border-white/10 mt-3">
          {choices.map((c, k) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              onClick={() => soundFX.playClick()}
              className="group flex items-center gap-2 px-3 py-2 rounded-md border border-white/15 hover:border-amber-300 hover:bg-amber-300 hover:text-zinc-950 text-sm text-zinc-200 transition-colors"
            >
              <span className="font-pixel text-[10px] opacity-0 group-hover:opacity-100 -ml-1">▶</span>
              {c.label}
              <span className="font-pixel text-[9px] text-zinc-500 group-hover:text-zinc-800">{k + 1}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
