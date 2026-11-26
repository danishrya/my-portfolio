'use client'

import React, { useState, useEffect } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // Only show once per session to respect user speed
    try {
      const shown = sessionStorage.getItem('danish_portfolio_preloader_seen')
      if (!shown) {
        setVisible(true)
        const timer1 = setTimeout(() => {
          setFading(true)
          const timer2 = setTimeout(() => {
            setVisible(false)
            sessionStorage.setItem('danish_portfolio_preloader_seen', 'true')
          }, 300)
          return () => clearTimeout(timer2)
        }, 950)
        return () => clearTimeout(timer1)
      }
    } catch {
      setVisible(false)
    }
  }, [])

  if (!visible) return null

  const handleSkip = () => {
    setFading(true)
    setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem('danish_portfolio_preloader_seen', 'true')
    }, 150)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 bg-[#0c0e12] flex flex-col items-center justify-center p-6 text-zinc-100 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center text-center space-y-4 max-w-sm">
        {/* Monogram Badge */}
        <div className="w-12 h-12 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center font-mono font-bold text-sm">
          DA
        </div>

        <div className="space-y-1">
          <h2 className="text-sm font-mono font-bold tracking-widest text-white uppercase">
            DANISH ARDYANDA
          </h2>
          <p className="font-pixel text-[11px] text-amber-300 animate-[blink_1.2s_steps(2)_infinite]">
            loading world...
          </p>
        </div>

        {/* Minimal Progress Line */}
        <div className="w-36 h-0.5 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-amber-300 animate-[pulse_1s_ease-in-out_infinite]" />
        </div>

        <button
          onClick={handleSkip}
          className="text-[10px] font-mono text-zinc-600 hover:text-zinc-400 underline underline-offset-4 pt-1 transition-colors"
        >
          Lewati [Esc]
        </button>
      </div>
    </div>
  )
}
