'use client'

import React, { useEffect, useRef, useState } from 'react'

// 10-block game-style stat bar that fills in when scrolled into view.
export default function StatBar({ label, value, max = 10 }: { label: string; value: number; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let n = 0
      const t = setInterval(() => {
        n += 1
        setShown(n)
        if (n >= value) clearInterval(t)
      }, 70)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <div ref={ref} className="flex items-center gap-3" aria-label={`${label}: ${value} dari ${max}`}>
      <span className="w-24 sm:w-28 shrink-0 text-sm text-zinc-300 truncate">{label}</span>
      <span className="flex gap-[3px] flex-1" aria-hidden>
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            className={`h-3 flex-1 rounded-[2px] transition-colors duration-150 ${i < shown ? 'bg-amber-300' : 'bg-zinc-800'}`}
          />
        ))}
      </span>
      <span className="w-5 text-right font-pixel text-[11px] text-zinc-400 tabular-nums">{shown}</span>
    </div>
  )
}
