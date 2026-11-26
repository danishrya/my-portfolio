'use client'

import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import { QrCode, Sparkles, RotateCw } from 'lucide-react'

export default function LanyardBadge() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardOuterRef = useRef<HTMLDivElement>(null)
  const innerCardRef = useRef<HTMLDivElement>(null)
  const strapLeftRef = useRef<SVGPathElement>(null)
  const strapRightRef = useRef<SVGPathElement>(null)
  const strapStitchRef = useRef<SVGPathElement>(null)
  const metalClipRef = useRef<SVGGElement>(null)
  const dragHintRef = useRef<HTMLSpanElement>(null)

  // Physics simulation state (calibrated for stable, realistic lanyard tether)
  const stateRef = useRef({
    x: 0,
    y: 135,
    vx: 0,
    vy: 0,
    rotX: 0,
    rotY: 0,
    rotZ: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    cardStartX: 0,
    cardStartY: 0,
    lastMouseX: 0,
    lastMouseY: 0,
    lastTime: performance.now(),
    targetY: 135,
    flipAngle: 0,
    isVisible: true,
  })

  useEffect(() => {
    const s = stateRef.current
    const anchorX = 170
    const anchorY = 0

    // Direct DOM sync function (Bypasses React Virtual DOM diffing for 120 FPS performance)
    const updateDOM = () => {
      const cardCenterX = anchorX + s.x
      const cardTopY = s.y

      // 1. Update Card 3D transform directly on GPU
      if (cardOuterRef.current) {
        cardOuterRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotateX(${s.rotX}deg) rotateY(${s.rotY}deg) rotateZ(${s.rotZ}deg)`
      }

      // 2. Update Bezier curves for flexible fabric strap
      const cp1X = anchorX + s.x * 0.2
      const cp1Y = cardTopY * 0.35
      const cp2X = anchorX + s.x * 0.75
      const cp2Y = cardTopY * 0.75

      const dLeft = `M ${anchorX - 10} ${anchorY} C ${cp1X - 10} ${cp1Y}, ${cp2X - 6} ${cp2Y}, ${cardCenterX - 4} ${cardTopY - 14}`
      const dRight = `M ${anchorX + 10} ${anchorY} C ${cp1X + 10} ${cp1Y}, ${cp2X + 6} ${cp2Y}, ${cardCenterX + 4} ${cardTopY - 14}`
      const dStitch = `M ${anchorX} ${anchorY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${cardCenterX} ${cardTopY - 14}`

      if (strapLeftRef.current) strapLeftRef.current.setAttribute('d', dLeft)
      if (strapRightRef.current) strapRightRef.current.setAttribute('d', dRight)
      if (strapStitchRef.current) strapStitchRef.current.setAttribute('d', dStitch)

      // 3. Update Metal Clip rotation
      if (metalClipRef.current) {
        metalClipRef.current.setAttribute(
          'transform',
          `translate(${cardCenterX}, ${cardTopY - 10}) rotate(${s.rotZ})`
        )
      }
    }

    // Initial render position
    updateDOM()

    // Physics loop controller (sleeps when settled at 0% CPU)
    let animId: number = 0
    let isLoopRunning = false

    const startPhysicsLoop = () => {
      if (isLoopRunning) return
      isLoopRunning = true
      animId = requestAnimationFrame(updatePhysics)
    }

    const stopPhysicsLoop = () => {
      isLoopRunning = false
      if (animId) cancelAnimationFrame(animId)
    }

    const updatePhysics = () => {
      if (!isLoopRunning) return

      if (s.isVisible) {
        if (!s.isDragging) {
          const k = 0.082 // spring restoring force
          const damping = 0.82 // air friction
          const gravity = 0.45 // gravity pulling down

          const fx = -k * s.x
          const fy = -k * (s.y - s.targetY) + gravity

          s.vx = (s.vx + fx) * damping
          s.vy = (s.vy + fy) * damping

          s.x += s.vx
          s.y += s.vy

          // Clamp max swing amplitude
          s.x = Math.max(-80, Math.min(80, s.x))
          s.y = Math.max(90, Math.min(185, s.y))

          s.rotZ = (s.x / 140) * 18 + s.vx * 0.12
          s.rotY = (s.x / 160) * 14 + s.vx * 0.12
          s.rotX = s.vy * 0.1

          updateDOM()

          // If kinetic energy is below threshold, card has settled to sleep
          if (
            Math.abs(s.vx) < 0.04 &&
            Math.abs(s.vy) < 0.04 &&
            Math.abs(s.x) < 0.4 &&
            Math.abs(s.y - s.targetY) < 0.4
          ) {
            s.x = 0
            s.y = s.targetY
            s.vx = 0
            s.vy = 0
            s.rotX = 0
            s.rotY = 0
            s.rotZ = 0
            updateDOM()
            stopPhysicsLoop()
            return
          }
        }
      }

      animId = requestAnimationFrame(updatePhysics)
    }

    // Drag handlers with tight, realistic tether bounds
    const cardEl = cardOuterRef.current
    if (!cardEl) return

    const handlePointerDown = (e: PointerEvent) => {
      e.preventDefault()
      s.isDragging = true
      s.dragStartX = e.clientX
      s.dragStartY = e.clientY
      s.cardStartX = s.x
      s.cardStartY = s.y
      s.lastMouseX = e.clientX
      s.lastMouseY = e.clientY
      s.lastTime = performance.now()
      s.vx = 0
      s.vy = 0

      if (dragHintRef.current) {
        dragHintRef.current.innerText = 'Lepas untuk ayunkan'
      }
      cardEl.style.transition = 'none'

      const handlePointerMove = (ev: PointerEvent) => {
        if (!s.isDragging) return
        const now = performance.now()
        const dt = Math.max((now - s.lastTime) / 1000, 0.016)

        const dx = ev.clientX - s.dragStartX
        const dy = ev.clientY - s.dragStartY

        // Controlled drag with resistance (doesn't fly off screen)
        s.x = Math.max(-75, Math.min(75, s.cardStartX + dx * 0.45))
        s.y = Math.max(90, Math.min(195, s.cardStartY + dy * 0.45))

        // Clamped release velocity (prevents violent flinging)
        s.vx = Math.max(-140, Math.min(140, ((ev.clientX - s.lastMouseX) / dt) * 0.14))
        s.vy = Math.max(-90, Math.min(90, ((ev.clientY - s.lastMouseY) / dt) * 0.14))
        s.lastMouseX = ev.clientX
        s.lastMouseY = ev.clientY
        s.lastTime = now

        // Subtler, weighted tilt
        s.rotX = Math.max(-18, Math.min(18, -s.vy * 0.05))
        s.rotY = Math.max(-22, Math.min(22, s.vx * 0.06))
        s.rotZ = Math.max(-20, Math.min(20, (s.x / 140) * 18))

        updateDOM()
      }

      const handlePointerUp = () => {
        s.isDragging = false
        if (dragHintRef.current) {
          dragHintRef.current.innerText = 'Tarik / geser kartu ini'
        }
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', handlePointerUp)
        startPhysicsLoop()
      }

      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerup', handlePointerUp)
    }

    cardEl.addEventListener('pointerdown', handlePointerDown)

    // Start initially to settle into resting position
    startPhysicsLoop()

    // Pause physics when Hero leaves viewport (Zero CPU consumption when scrolling below)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        s.isVisible = entry ? entry.isIntersecting : true
      },
      { threshold: 0.05 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      cancelAnimationFrame(animId)
      cardEl.removeEventListener('pointerdown', handlePointerDown)
      observer.disconnect()
    }
  }, [])

  const handleFlipCard = (e: React.MouseEvent) => {
    e.stopPropagation()
    const s = stateRef.current
    s.flipAngle += 180
    if (innerCardRef.current) {
      innerCardRef.current.style.transform = `rotateY(${s.flipAngle}deg)`
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[360px] h-[450px] mx-auto select-none overflow-visible flex justify-center will-change-transform"
      style={{ perspective: 1200 }}
    >
      {/* SVG Lanyard Fabric Ribbon (No drop-shadow filter on SVG to keep GPU rasterization zero) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10"
      >
        <defs>
          <linearGradient id="lanyardStrapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e222d" />
            <stop offset="50%" stopColor="#2a3040" />
            <stop offset="100%" stopColor="#12151c" />
          </linearGradient>
          <linearGradient id="metalClipGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>

        {/* Left Strap Band */}
        <path
          ref={strapLeftRef}
          d="M 160 0 C 160 40, 166 80, 166 121"
          fill="none"
          stroke="url(#lanyardStrapGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Right Strap Band */}
        <path
          ref={strapRightRef}
          d="M 180 0 C 180 40, 174 80, 174 121"
          fill="none"
          stroke="url(#lanyardStrapGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Strap Stitching Line */}
        <path
          ref={strapStitchRef}
          d="M 170 0 C 170 40, 170 80, 170 121"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          opacity="0.8"
        />

        {/* Chrome Metal Carabiner Clip */}
        <g ref={metalClipRef} transform="translate(170, 125)">
          <rect x="-6" y="-12" width="12" height="12" rx="3" fill="url(#metalClipGrad)" stroke="#334155" strokeWidth="1" />
          <ellipse cx="0" cy="0" rx="4.5" ry="5.5" fill="none" stroke="url(#metalClipGrad)" strokeWidth="2.5" />
          <line x1="-3" y1="5" x2="3" y2="5" stroke="#cbd5e1" strokeWidth="2" />
        </g>
      </svg>

      {/* The 3D Interactive Hanging ID Badge Outer (Swinging & Dragging) */}
      <div
        ref={cardOuterRef}
        className="absolute top-0 z-20 cursor-grab active:cursor-grabbing touch-none select-none will-change-transform"
        style={{
          transform: 'translate3d(0px, 135px, 0)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Inner Card Wrapper (Flipping in 3D) */}
        <div
          ref={innerCardRef}
          className="relative w-[260px] sm:w-[280px] h-[370px] sm:h-[390px] transition-transform duration-700 will-change-transform"
          style={{
            transform: 'rotateY(0deg)',
            transformStyle: 'preserve-3d',
            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {/* ================= FRONT SIDE ================= */}
          <div
            className="absolute inset-0 rounded-3xl p-3.5 bg-zinc-950 border-2 border-zinc-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.85)] group overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {/* Top Lanyard Slot Clip Hole */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-3 rounded-full bg-zinc-950 border border-zinc-700/90 shadow-inner flex items-center justify-center">
              <div className="w-5 h-1 rounded-full bg-zinc-800" />
            </div>

            {/* Holographic Security Sheen Overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity"
              style={{
                background: `linear-gradient(135deg, transparent 20%, rgba(255, 255, 255, 0.10) 45%, rgba(255, 255, 255, 0.06) 60%, transparent 80%)`,
              }}
            />

            {/* Flip Trigger Button */}
            <button
              type="button"
              onClick={handleFlipCard}
              className="absolute top-3.5 right-3.5 z-30 p-1.5 rounded-full bg-zinc-800/90 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer border border-zinc-700 shadow"
              title="Balik ID Card"
            >
              <RotateCw className="w-3 h-3" />
            </button>

            {/* Front Contents */}
            <div className="relative z-10 flex flex-col justify-between h-full pt-4 text-zinc-100">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-semibold uppercase">
                    SMK IDN · PASS
                  </span>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-300/10 text-amber-300 border border-amber-300/40">
                  DEVELOPER
                </span>
              </div>

              {/* Developer Photo */}
              <div className="relative my-2 aspect-[4/4.4] w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-700/80 shadow-md">
                <Image
                  src="/image/danish-portrait.png"
                  alt="Muhammad Danish Ardyanda"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-[center_16%] filter contrast-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-white font-bold text-sm tracking-tight drop-shadow">
                    Muhammad Danish A.
                  </p>
                  <p className="text-[10px] text-zinc-300 font-mono drop-shadow">
                    Software Engineering (RPL)
                  </p>
                </div>
              </div>

              {/* Credentials */}
              <div className="space-y-1 py-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-zinc-500 uppercase">Track</span>
                  <span className="text-zinc-200 font-medium">Fullstack &amp; Mobile</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-zinc-500 uppercase">Status</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <span>●</span> Magang · Antaloka
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-zinc-500 uppercase">Location</span>
                  <span className="text-zinc-300">Bogor, Indonesia</span>
                </div>
              </div>

              {/* Barcode & Hologram Bottom */}
              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 h-6">
                    {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1].map((w, i) => (
                      <span
                        key={i}
                        className="bg-zinc-400 rounded-xs"
                        style={{ width: `${w}px`, height: '100%' }}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-zinc-500">IDN-2026-DEV</span>
                </div>

                <span className="text-[9px] font-mono text-zinc-400 flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                  <span>VERIFIED</span>
                </span>
              </div>
            </div>
          </div>

          {/* ================= BACK SIDE ================= */}
          <div
            className="absolute inset-0 rounded-3xl p-3.5 bg-zinc-950 border-2 border-zinc-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.85)] group overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Top Lanyard Slot Clip Hole */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-3 rounded-full bg-zinc-950 border border-zinc-700/90 shadow-inner flex items-center justify-center">
              <div className="w-5 h-1 rounded-full bg-zinc-800" />
            </div>

            {/* Flip Trigger Button */}
            <button
              type="button"
              onClick={handleFlipCard}
              className="absolute top-3.5 right-3.5 z-30 p-1.5 rounded-full bg-zinc-800/90 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer border border-zinc-700 shadow"
              title="Balik ID Card"
            >
              <RotateCw className="w-3 h-3" />
            </button>

            {/* Back Contents */}
            <div className="relative z-10 flex flex-col justify-between h-full pt-4 text-zinc-100">
              <div className="border-b border-zinc-800/80 pb-2 flex items-center justify-between">
                <span className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wider">
                  DEVELOPER DOSSIER
                </span>
                <span className="text-[9px] font-mono text-zinc-500">BACK SIDE</span>
              </div>

              <div className="my-2 space-y-3 text-xs">
                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">Primary Stack</p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {['Next.js 16', 'Flutter', 'Laravel 11', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">Focus Areas</p>
                  <p className="text-[11px] text-zinc-300 leading-relaxed font-light mt-0.5">
                    Building robust web platforms, cross-platform mobile apps, and fluid user interfaces with tactile interactive aesthetics.
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">Education</p>
                  <p className="text-[11px] text-zinc-300 font-medium">SMK IDN Boarding School</p>
                  <p className="text-[10px] text-zinc-500 font-mono">Rekayasa Perangkat Lunak (2024 - 2027)</p>
                </div>
              </div>

              {/* QR Code & Scan Bottom */}
              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-white p-0.5 flex items-center justify-center">
                    <QrCode className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-zinc-400">Scan to Connect</p>
                    <p className="text-[8px] font-mono text-zinc-500">github.com/danishrya</p>
                  </div>
                </div>

                <a
                  href="/#ngobrol"
                  className="px-2.5 py-1 rounded-full bg-amber-300 text-zinc-950 hover:bg-white text-[10px] font-mono transition-colors"
                >
                  Kontak
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Drag Hint Pill */}
        <div className="mt-3 text-center pointer-events-none">
          <span
            ref={dragHintRef}
            className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400 shadow"
          >
            Tarik / geser kartu ini
          </span>
        </div>
      </div>
    </div>
  )
}
