'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'

export interface DiscItem {
  id: number
  title: string
  subtitle: string
  description: string
  category: string
  year: string
  stack: string[]
  metrics: string
  image: string
  quote: string
  publication: string
  rating: number
  github?: string
  liveUrl?: string
}

interface A24DiscProps {
  item: DiscItem
  index: number
  onNext: () => void
  onPrev: () => void
  onPlaySound?: (type: 'tick' | 'slide') => void
  showLoupe?: boolean
}

export default function A24Disc({
  item,
  index,
  onNext,
  onPrev,
  onPlaySound,
  showLoupe = true,
}: A24DiscProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const discRef = useRef<HTMLDivElement>(null)

  // 3D Tilt state (cursor tracking)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  // Rotation angle in degrees
  const [rotation, setRotation] = useState(index * 45)
  // Dragging state
  const isDraggingRef = useRef(false)
  const dragStartRef = useRef({ x: 0, y: 0, startAngle: 0 })
  const velocityRef = useRef(0)
  const lastPosRef = useRef({ x: 0, time: 0 })
  const animFrameRef = useRef<number | null>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isGrabbed, setIsGrabbed] = useState(false)

  // Anthracite Studio: Pixel Lens Loupe coordinates
  const [lensPos, setLensPos] = useState({ x: 0, y: 0, normX: '0.50', normY: '0.50' })

  // Subtle continuous idle rotation & inertia damping
  useEffect(() => {
    let lastTime = performance.now()

    const updatePhysics = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1)
      lastTime = now

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.05) {
          // Inertial spin decay
          setRotation((prev) => prev + velocityRef.current * dt * 60)
          velocityRef.current *= 0.94
        } else {
          // Ambient idle spin (gentle continuous revolution)
          velocityRef.current = 0
          setRotation((prev) => (prev + 0.15) % 360)
        }
      }

      animFrameRef.current = requestAnimationFrame(updatePhysics)
    }

    animFrameRef.current = requestAnimationFrame(updatePhysics)
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  // Parallax tilt & Anthracite Studio Lens Tracker
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const normX = x / rect.width - 0.5
    const normY = y / rect.height - 0.5

    // Max 14 degrees tilt
    setTilt({
      x: -normY * 14,
      y: normX * 14,
    })

    // Track lens position inside container
    setLensPos({
      x,
      y,
      normX: (x / rect.width).toFixed(2),
      normY: (y / rect.height).toFixed(2),
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }, [])

  // Drag to spin handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true
    setIsGrabbed(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startAngle: rotation,
    }
    lastPosRef.current = { x: e.clientX, time: performance.now() }
    velocityRef.current = 0

    e.currentTarget.setPointerCapture(e.pointerId)
    onPlaySound?.('tick')
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return

    const now = performance.now()
    const dt = (now - lastPosRef.current.time) / 1000
    const dx = e.clientX - lastPosRef.current.x

    if (dt > 0.005) {
      velocityRef.current = (dx / dt) * 0.06
      lastPosRef.current = { x: e.clientX, time: now }
    }

    const totalDeltaX = e.clientX - dragStartRef.current.x
    setRotation(dragStartRef.current.startAngle + totalDeltaX * 0.75)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setIsGrabbed(false)

    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignored if capture already lost
    }

    const totalDeltaX = e.clientX - dragStartRef.current.x
    if (Math.abs(totalDeltaX) > 90) {
      if (totalDeltaX > 90) {
        onPrev()
      } else {
        onNext()
      }
    }
  }

  // Specular flare angle based on cursor and disc rotation
  const flareAngle = (rotation + tilt.y * 3) % 360

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center select-none py-4 px-2"
      style={{ perspective: '1100px' }}
    >
      {/* Studio Ambient Backlight Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[320px] sm:w-[420px] md:w-[480px] h-[320px] sm:h-[420px] md:h-[480px] rounded-full bg-radial from-emerald-500/10 via-sky-500/05 to-transparent blur-3xl opacity-70 transition-opacity duration-700" />
      </div>

      {/* Floating 3D Disc Container with Tilt */}
      <div
        className="relative transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.02 : 1})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Soft Floor Drop Shadow */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-14 bg-black/60 rounded-full blur-2xl pointer-events-none transition-all duration-300"
          style={{
            transform: `translateX(${-tilt.y * 1.5}px) scale(${isHovered ? 1.06 : 1})`,
            opacity: isHovered ? 0.75 : 0.5,
          }}
        />

        {/* The Physical Disc Element */}
        <div
          ref={discRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-[290px] sm:w-[380px] md:w-[440px] lg:w-[480px] xl:w-[510px] aspect-square rounded-full cursor-grab active:cursor-grabbing touch-none select-none overflow-hidden transition-shadow duration-300 ${
            isGrabbed ? 'shadow-[0_25px_60px_rgba(0,0,0,0.8)]' : 'shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
          }`}
          style={{
            background: 'radial-gradient(circle at 50% 50%, #16171d 0%, #0e0f14 42%, #08090c 70%, #050608 100%)',
            boxShadow: `
              0 30px 70px -15px rgba(0, 0, 0, 0.8),
              inset 0 0 0 1px rgba(255, 255, 255, 0.16),
              inset 0 0 0 2px rgba(0, 0, 0, 0.8)
            `,
          }}
        >
          {/* Layer 1: Concentric Micro-Grooves (Vinyl Grooves) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-45"
            style={{
              backgroundImage: `repeating-radial-gradient(
                circle at center,
                rgba(255, 255, 255, 0.04) 0px,
                rgba(255, 255, 255, 0.04) 1px,
                transparent 1px,
                transparent 3px
              )`,
            }}
          />

          {/* Layer 2: Secondary Fine Micro-Groove Sheen */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-30"
            style={{
              backgroundImage: `repeating-radial-gradient(
                circle at center,
                rgba(255, 255, 255, 0.08) 0px,
                rgba(255, 255, 255, 0.08) 2px,
                transparent 2px,
                transparent 7px
              )`,
            }}
          />

          {/* Layer 3: Rotating Disc Base (Internal Artwork & Grooves) */}
          <div
            className="absolute inset-0 rounded-full will-change-transform"
            style={{
              transform: `rotate(${rotation}deg)`,
            }}
          >
            {/* Run-out groove track rings */}
            <div className="absolute inset-[10%] rounded-full border border-white/5 pointer-events-none" />
            <div className="absolute inset-[15%] rounded-full border border-white/8 pointer-events-none" />

            {/* Center Label (Expanded Picture Disc Area - 68% of disc) */}
            <div
              className="absolute inset-[16%] rounded-full overflow-hidden bg-slate-900 border border-white/20 flex items-center justify-center"
              style={{
                boxShadow: `
                  0 0 0 3px rgba(15, 23, 42, 0.95),
                  0 0 0 5px rgba(255, 255, 255, 0.18),
                  inset 0 0 25px rgba(0, 0, 0, 0.4)
                `,
              }}
            >
              {/* Artwork / Portrait Image - framed clearly so Danish's face and songkok are 100% visible */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-[center_8%] filter contrast-[1.04] brightness-[1.02] select-none pointer-events-none"
                draggable={false}
              />

              {/* Protective glass rim reflection */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_15px_rgba(0,0,0,0.25)] pointer-events-none" />

              {/* CARTER OGUNSOLA REFERENCE: Official Rubber Postmark / Stamp Overlay (Positioned elegantly on edge) */}
              <div
                className="absolute top-1.5 right-1.5 rotate-[-12deg] pointer-events-none select-none opacity-80 z-10"
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))',
                }}
              >
                <svg
                  viewBox="0 0 130 65"
                  className="w-16 sm:w-20 h-auto text-emerald-300 mix-blend-screen"
                >
                  <defs>
                    <path id="stamp-arc-top" d="M 6 32 A 26 26 0 0 1 58 32" />
                    <path id="stamp-arc-bot" d="M 10 32 A 22 22 0 0 0 54 32" />
                  </defs>
                  {/* Concentric ink circles */}
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.2" fill="none" strokeDasharray="3 1.5" />
                  <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="0.8" fill="none" />

                  {/* Arc text */}
                  <text className="text-[5.5px] font-mono tracking-widest fill-current font-bold">
                    <textPath href="#stamp-arc-top" startOffset="50%" textAnchor="middle">
                      IDN BOGOR · ID
                    </textPath>
                  </text>
                  <text className="text-[5px] font-mono tracking-widest fill-current font-bold">
                    <textPath href="#stamp-arc-bot" startOffset="50%" textAnchor="middle">
                      MALAYSIA · MY
                    </textPath>
                  </text>

                  {/* Center Postmark Status */}
                  <text x="32" y="30" textAnchor="middle" className="text-[6px] font-mono font-bold fill-current">
                    DELEGATE
                  </text>
                  <text x="32" y="37" textAnchor="middle" className="text-[5.5px] font-mono font-bold fill-current">
                    2025
                  </text>

                  {/* 4 Wavy Postal Cancellation Lines */}
                  <path d="M64 22 q 6 -2.5 12 0 t 12 0 t 12 0 t 12 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
                  <path d="M64 29 q 6 -2.5 12 0 t 12 0 t 12 0 t 12 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
                  <path d="M64 36 q 6 -2.5 12 0 t 12 0 t 12 0 t 12 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
                  <path d="M64 43 q 6 -2.5 12 0 t 12 0 t 12 0 t 12 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
                </svg>
              </div>

              {/* Minimalist Optical Center Ring (Transparent glass rim, NEVER obscuring Danish's chin/neck) */}
              {item.id !== 1 ? (
                <div
                  className="absolute w-5 h-5 rounded-full bg-[#08090c] shadow-[inset_0_2px_4px_rgba(0,0,0,1)] flex items-center justify-center border border-white/40 z-20"
                  style={{
                    boxShadow: `
                      inset 0 1px 3px rgba(0, 0, 0, 1),
                      0 0 0 1.5px rgba(255, 255, 255, 0.3),
                      0 0 0 4px rgba(15, 23, 42, 0.85)
                    `,
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-slate-950 border border-white/30" />
                </div>
              ) : (
                <div className="absolute w-6 h-6 rounded-full border border-white/20 pointer-events-none z-20 flex items-center justify-center shadow-[0_0_8px_rgba(255,255,255,0.15)]">
                  <div className="w-2 h-2 rounded-full border border-white/30" />
                </div>
              )}
            </div>
          </div>

          {/* Layer 4: Anisotropic Specular Light Reflection (Dual-Cone Sheen) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none mix-blend-screen opacity-55 transition-transform duration-75"
            style={{
              background: `conic-gradient(
                from ${flareAngle}deg at 50% 50%,
                transparent 0deg,
                rgba(255, 255, 255, 0.22) 40deg,
                rgba(255, 255, 255, 0.35) 45deg,
                rgba(255, 255, 255, 0.22) 50deg,
                transparent 90deg,
                transparent 180deg,
                rgba(255, 255, 255, 0.22) 220deg,
                rgba(255, 255, 255, 0.35) 225deg,
                rgba(255, 255, 255, 0.22) 230deg,
                transparent 270deg,
                transparent 360deg
              )`,
            }}
          />

          {/* Layer 5: Holographic Iridescent Sheen */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none mix-blend-color-dodge opacity-25"
            style={{
              background: `conic-gradient(
                from ${-rotation * 0.7}deg at 50% 50%,
                rgba(255, 99, 132, 0.2) 0deg,
                rgba(255, 205, 86, 0.25) 60deg,
                rgba(75, 192, 192, 0.25) 120deg,
                rgba(54, 162, 235, 0.25) 180deg,
                rgba(153, 102, 255, 0.25) 240deg,
                rgba(255, 99, 132, 0.2) 360deg
              )`,
            }}
          />

          {/* Layer 6: Glass Beveled Rim Highlight */}
          <div className="absolute inset-0 rounded-full pointer-events-none border border-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),inset_0_-1px_2px_rgba(0,0,0,0.8)]" />
        </div>

        {/* ANTHRACITE STUDIO REFERENCE: Interactive Pixel Lens Loupe on Hover */}
        {showLoupe && isHovered && !isGrabbed && (
          <div
            className="absolute pointer-events-none transition-opacity duration-200 z-30"
            style={{
              left: `${lensPos.x}px`,
              top: `${lensPos.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Loupe Glass Circle */}
            <div className="relative w-28 h-28 rounded-full border border-emerald-400/50 bg-emerald-950/20 backdrop-blur-xs shadow-[0_0_25px_rgba(16,185,129,0.3)] overflow-hidden flex items-center justify-center">
              {/* Pixel Grid Pattern (Anthracite Studio data-pixel-lens) */}
              <div className="absolute inset-0 pixel-lens-grid opacity-35" />

              {/* Digital Optical Crosshairs */}
              <div className="absolute w-full h-[1px] bg-emerald-400/40" />
              <div className="absolute h-full w-[1px] bg-emerald-400/40" />
              <div className="w-3 h-3 rounded-full border border-emerald-300/60" />

              {/* Lens HUD Coordinates Readout */}
              <div className="absolute bottom-1.5 left-0 right-0 text-center">
                <span className="text-[7.5px] font-mono font-bold tracking-widest text-emerald-300 bg-black/70 px-1.5 py-0.5 rounded border border-emerald-500/30">
                  {lensPos.normX} · {lensPos.normY} [2.5X]
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Interaction Hint Pill */}
        <div
          className={`absolute -bottom-4 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-white/15 backdrop-blur-md text-[10px] font-mono tracking-wider text-slate-300 uppercase shadow-lg ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 sm:opacity-80 sm:translate-y-0'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{isGrabbed ? 'SPINNING 360°' : 'DRAG TO ROTATE 360°'}</span>
        </div>
      </div>
    </div>
  )
}
