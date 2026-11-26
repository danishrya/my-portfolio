'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { Disc3, ArrowDown, Play, Pause, Radio, Music, Sparkles } from 'lucide-react'
import { TRACKS, Track } from '@/lib/tracks'

interface SplashScreenProps {
  onDismiss: () => void
  isPlaying: boolean
  setIsPlaying: (playing: boolean) => void
  audioRef: React.RefObject<HTMLAudioElement | null>
  currentTrackIndex: number
  setCurrentTrackIndex: (index: number) => void
}

export default function SplashScreen({
  onDismiss,
  isPlaying,
  setIsPlaying,
  audioRef,
  currentTrackIndex,
  setCurrentTrackIndex,
}: SplashScreenProps) {
  const [isDismissing, setIsDismissing] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [isDraggingDisc, setIsDraggingDisc] = useState(false)
  const [dragStartAngle, setDragStartAngle] = useState(0)
  const [currentVelocity, setCurrentVelocity] = useState(0)
  const [isSwitchingRecord, setIsSwitchingRecord] = useState(false)

  // Interactive Draggable Tonearm State (0° = resting off-record, 22° = playing on-record)
  const [tonearmAngle, setTonearmAngle] = useState(isPlaying ? 22 : 0)
  const [isDraggingArm, setIsDraggingArm] = useState(false)
  const [armHovered, setArmHovered] = useState(false)
  const [hoveredRecord, setHoveredRecord] = useState<number | null>(null)

  // Active track information
  const activeTrack: Track = TRACKS[currentTrackIndex] || TRACKS[0]

  // DOM Refs
  const discRef = useRef<HTMLDivElement>(null)
  const tonearmAnchorRef = useRef<HTMLDivElement>(null)
  const animFrameRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(performance.now())

  // Gesture State Refs to avoid re-render lag or click glitches
  const pivotPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const hasMovedRef = useRef<boolean>(false)
  const justFinishedDragRef = useRef<boolean>(false)
  const currentAngleRef = useRef<number>(tonearmAngle)
  currentAngleRef.current = tonearmAngle

  // Keep tonearm in sync with isPlaying when not dragging
  useEffect(() => {
    if (!isDraggingArm) {
      setTonearmAngle(isPlaying ? 22 : 0)
    }
  }, [isPlaying, isDraggingArm])

  // Track switching handler (Swap Cassette on Platter)
  const handleSelectTrack = useCallback(
    (index: number) => {
      if (index === currentTrackIndex) return

      // Visual swap feedback
      setIsSwitchingRecord(true)
      setTimeout(() => setIsSwitchingRecord(false), 400)

      setCurrentTrackIndex(index)
      const nextTrack = TRACKS[index]

      if (audioRef.current) {
        const wasPlaying = isPlaying
        audioRef.current.pause()
        audioRef.current.src = nextTrack.audioSrc
        audioRef.current.load()

        if (wasPlaying) {
          audioRef.current
            .play()
            .then(() => {
              setIsPlaying(true)
              setTonearmAngle(22)
            })
            .catch(() => {
              setIsPlaying(false)
            })
        }
      }
    },
    [currentTrackIndex, isPlaying, audioRef, setCurrentTrackIndex, setIsPlaying]
  )

  // Audio Play/Pause Toggle
  const handleTogglePlay = useCallback(() => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
      setTonearmAngle(0)
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
          setTonearmAngle(22)
        })
        .catch(() => {
          setIsPlaying(false)
        })
    }
  }, [isPlaying, setIsPlaying, audioRef])

  // Continuous relaxed rotation physics loop
  useEffect(() => {
    const updateRotation = (time: number) => {
      const dt = (time - lastTimeRef.current) / 1000
      lastTimeRef.current = time

      if (!isDraggingDisc) {
        if (isPlaying) {
          // Slow, gentle, hypnotic vinyl spin (~36 deg/sec = ~6 RPM)
          setRotation((prev) => (prev + 36 * dt) % 360)
        } else if (Math.abs(currentVelocity) > 0.5) {
          // Inertia decay when spun manually
          setRotation((prev) => (prev + currentVelocity * dt) % 360)
          setCurrentVelocity((prev) => prev * 0.94)
        }
      }

      animFrameRef.current = requestAnimationFrame(updateRotation)
    }

    lastTimeRef.current = performance.now()
    animFrameRef.current = requestAnimationFrame(updateRotation)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [isPlaying, isDraggingDisc, currentVelocity])

  // ==========================================
  // DISC 360° MANUAL ROTATION DRAG
  // ==========================================
  const getDiscAngle = (clientX: number, clientY: number) => {
    if (!discRef.current) return 0
    const rect = discRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const rad = Math.atan2(clientY - cy, clientX - cx)
    return (rad * 180) / Math.PI
  }

  const handleDiscPointerDown = (e: React.PointerEvent) => {
    setIsDraggingDisc(true)
    const angle = getDiscAngle(e.clientX, e.clientY)
    setDragStartAngle(angle - rotation)
    setCurrentVelocity(0)
  }

  const handleDiscPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingDisc) return
    const currentAngle = getDiscAngle(e.clientX, e.clientY)
    const newRotation = currentAngle - dragStartAngle
    const delta = newRotation - rotation
    setCurrentVelocity(delta * 20)
    setRotation(newRotation % 360)
  }

  const handleDiscPointerUp = () => {
    setIsDraggingDisc(false)
  }

  // ==========================================
  // ROCK-SOLID NON-GLITCHING TONEARM DRAG
  // ==========================================
  const handleNeedlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // Calculate fixed pivot from the STATIC non-rotating anchor
    if (tonearmAnchorRef.current) {
      const anchorRect = tonearmAnchorRef.current.getBoundingClientRect()
      pivotPosRef.current = {
        x: anchorRect.left + 32,
        y: anchorRect.top + 32,
      }
    }

    hasMovedRef.current = false
    setIsDraggingArm(true)

    // Use global window pointer listeners for 100% fluid drag without losing capture
    const onWindowPointerMove = (moveEv: PointerEvent) => {
      hasMovedRef.current = true
      const dx = moveEv.clientX - pivotPosRef.current.x
      const dy = moveEv.clientY - pivotPosRef.current.y

      // Moving left towards the vinyl record produces positive rotation
      const rawAngle = (Math.atan2(-dx, dy) * 180) / Math.PI
      // Clamp safely between 0° (rest cradle) and 25° (inner groove limit)
      const clampedAngle = Math.max(0, Math.min(25, rawAngle))
      setTonearmAngle(clampedAngle)
    }

    const onWindowPointerUp = () => {
      window.removeEventListener('pointermove', onWindowPointerMove)
      window.removeEventListener('pointerup', onWindowPointerUp)

      setIsDraggingArm(false)
      justFinishedDragRef.current = true
      setTimeout(() => {
        justFinishedDragRef.current = false
      }, 150)

      // Snap logic: if released over vinyl grooves (angle >= 8°) -> engage and play!
      if (currentAngleRef.current >= 8) {
        setTonearmAngle(22)
        if (!isPlaying && audioRef.current) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
        }
      } else {
        // Returned towards rest post -> park needle and pause
        setTonearmAngle(0)
        if (isPlaying && audioRef.current) {
          audioRef.current.pause()
          setIsPlaying(false)
        }
      }
    }

    window.addEventListener('pointermove', onWindowPointerMove)
    window.addEventListener('pointerup', onWindowPointerUp)
  }

  // Safe click handler that NEVER triggers right after a drag
  const handleNeedleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (justFinishedDragRef.current || hasMovedRef.current) {
      return
    }
    handleTogglePlay()
  }

  // Handle Dismiss trigger (Scroll or Click)
  const triggerDismiss = useCallback(() => {
    if (isDismissing) return
    setIsDismissing(true)
    setTimeout(() => {
      onDismiss()
    }, 700)
  }, [isDismissing, onDismiss])

  // Wheel listener to unlock and transition down into the site
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 15) {
        triggerDismiss()
      }
    }

    let touchStartY = 0
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }
    const handleTouchMove = (e: TouchEvent) => {
      const touchY = e.touches[0].clientY
      if (touchStartY - touchY > 30) {
        triggerDismiss()
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [triggerDismiss])

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between items-center px-4 py-3 sm:px-6 sm:py-5 lg:px-8 lg:py-6 bg-[#04040a] text-white overflow-y-auto lg:overflow-hidden select-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isDismissing ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Background Ambient Glows & Vinyl Studio Atmosphere */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[170px] pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: `${activeTrack.accentColor}12` }}
      />
      <div className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] bg-indigo-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      {/* TOP HEADER: Hi-Fi Master Telemetry (Clean, isolated from global nav) */}
      <header className="w-full max-w-5xl flex items-center justify-between font-mono text-xs border-b border-white/10 pb-2.5 sm:pb-3 shrink-0 z-10">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full animate-ping"
            style={{ backgroundColor: activeTrack.accentColor }}
          />
          <span className="text-white font-bold tracking-wider text-[11px] sm:text-xs">
            DANISH ARDYANDA // HI-FI VINYL ARCHIVE
          </span>
          <span className="hidden sm:inline-block text-[10px] text-slate-500 font-mono">
            33⅓ RPM · STEREO
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px] sm:text-[11px]">
          <span
            className="font-bold tracking-wider"
            style={{ color: activeTrack.accentColor }}
          >
            {activeTrack.side} · {activeTrack.code}
          </span>
          <span className="text-white/20">|</span>
          <span className="text-slate-300 font-mono">{activeTrack.frequency}</span>
        </div>
      </header>

      {/* CENTER STAGE: BALANCED 2-COLUMN AUDIO CONSOLE */}
      <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-8 lg:gap-14 my-auto py-1 sm:py-2 z-10">

        {/* ============================================================== */}
        {/* LEFT COLUMN: THE PHYSICAL WOODEN VINYL CRATE & ACTIVE SHOWCASE */}
        {/* ============================================================== */}
        <div className="w-full max-w-[440px] flex flex-col gap-2.5 sm:gap-3.5 select-none order-2 lg:order-1">
          
          {/* 1. DEDICATED POP-UP RECORD SHOWCASE */}
          <div
            className="w-full rounded-2xl border p-2.5 sm:p-3.5 bg-gradient-to-r from-[#0c0c14] via-[#111320] to-[#0c0c14] shadow-2xl flex items-center gap-3 sm:gap-4 transition-all duration-300"
            style={{
              borderColor: `${(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).accentColor}40`,
              boxShadow: `0 12px 35px -10px ${(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).accentColor}30`,
            }}
          >
            {/* Album Cover Jacket with sliding Vinyl Record */}
            <div className="relative w-16 h-16 sm:w-24 sm:h-24 rounded-xl shrink-0">
              {/* Sliding Vinyl Record Disc */}
              <div
                className="absolute -top-2 -right-2 sm:-top-2.5 sm:-right-2.5 w-13 h-13 sm:w-20 sm:h-20 rounded-full bg-[#08080d] border border-neutral-700 shadow-xl flex items-center justify-center transition-transform duration-500 pointer-events-none"
                style={{
                  transform: `rotate(${isPlaying && (hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).id === activeTrack.id ? rotation : 0}deg)`,
                }}
              >
                {/* Grooves */}
                <div
                  className="absolute inset-0 rounded-full opacity-40 pointer-events-none"
                  style={{
                    backgroundImage: `repeating-radial-gradient(circle at center, transparent 0px, transparent 1.5px, rgba(255,255,255,0.08) 2px, rgba(0,0,0,0.5) 2.5px)`,
                  }}
                />
                {/* Center label photo */}
                <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full overflow-hidden border border-white/30">
                  <Image
                    src={(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).image}
                    alt={(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).title}
                    width={40}
                    height={40}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Front Album Jacket Cover */}
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/20 shadow-lg z-10 bg-neutral-900">
                <Image
                  src={(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).image}
                  alt={(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).title}
                  width={96}
                  height={96}
                  unoptimized
                  className="w-full h-full object-cover filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                <span
                  className="absolute top-1 left-1 sm:top-1.5 sm:left-1.5 px-1 sm:px-1.5 py-0.5 rounded text-[7.5px] sm:text-[8px] font-mono font-bold bg-black/85"
                  style={{ color: (hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).accentColor }}
                >
                  {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).tapeNumber}
                </span>
              </div>
            </div>

            {/* Metadata Readout */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
              <div>
                <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-1">
                  <span
                    className="text-[8px] sm:text-[9px] font-mono font-bold tracking-wider uppercase px-1.5 sm:px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: `${(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).accentColor}20`,
                      color: (hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).accentColor,
                    }}
                  >
                    {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).frequency}
                  </span>
                  <span className="text-[8.5px] sm:text-[9.5px] font-mono text-slate-400">
                    {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).bpm} BPM
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-white font-sans tracking-tight truncate">
                  {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).title}
                </h4>
                <p className="text-[9px] sm:text-[10px] font-mono text-slate-400 truncate mt-0.5">
                  {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).genre}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 mt-1 sm:mt-2 pt-1 sm:pt-1.5 border-t border-white/10 text-[8.5px] sm:text-[9px] font-mono">
                <span className="text-slate-400 truncate">
                  {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).code}
                </span>
                <span
                  className="px-1.5 sm:px-2 py-0.5 rounded-full font-bold flex items-center gap-1 sm:gap-1.5 shrink-0"
                  style={{
                    backgroundColor:
                      (hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).id === activeTrack.id
                        ? `${activeTrack.accentColor}25`
                        : 'rgba(255,255,255,0.08)',
                    color:
                      (hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).id === activeTrack.id
                        ? activeTrack.accentColor
                        : '#cbd5e1',
                  }}
                >
                  {(hoveredRecord !== null ? TRACKS[hoveredRecord] : activeTrack).id === activeTrack.id ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: activeTrack.accentColor }} />
                      <span>ON TURNTABLE ♫</span>
                    </>
                  ) : (
                    <>
                      <span>CLICK TO PLAY</span>
                      <span>↵</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* 2. THE AUTHENTIC WOODEN VINYL CRATE (Open-top clearance so lifted sleeves pop up naturally) */}
          <div className="relative w-full pt-4 sm:pt-6">
            <div className="relative w-full h-[145px] sm:h-[185px] bg-[#120a06] rounded-xl border-3 sm:border-4 border-[#3b2315] shadow-[0_20px_50px_rgba(0,0,0,0.95)] flex flex-col justify-end">
              {/* Brass Corner Reinforcements */}
              <div className="absolute top-0 left-0 w-3 sm:w-3.5 h-3 sm:h-3.5 bg-[#b58b54] rounded-tl-sm border-r border-b border-[#78532f] z-30" />
              <div className="absolute top-0 right-0 w-3 sm:w-3.5 h-3 sm:h-3.5 bg-[#b58b54] rounded-tr-sm border-l border-b border-[#78532f] z-30" />
              <div className="absolute bottom-0 left-0 w-3 sm:w-3.5 h-3 sm:h-3.5 bg-[#b58b54] rounded-bl-sm border-r border-t border-[#78532f] z-30" />
              <div className="absolute bottom-0 right-0 w-3 sm:w-3.5 h-3 sm:h-3.5 bg-[#b58b54] rounded-br-sm border-l border-t border-[#78532f] z-30" />

              {/* Interior Crate Depth Shadow */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/80 rounded-lg pointer-events-none z-0" />

              {/* RECORD SLEEVES PACKED VERTICALLY */}
              <div className="relative w-full flex items-end justify-between gap-1 sm:gap-2 px-2.5 sm:px-3 pb-2 sm:pb-3 z-10 overflow-visible">
                {TRACKS.map((track, idx) => {
                  const isActive = idx === currentTrackIndex
                  const isHovered = hoveredRecord === idx

                  return (
                    <div
                      key={track.id}
                      onClick={() => handleSelectTrack(idx)}
                      onMouseEnter={() => setHoveredRecord(idx)}
                      onMouseLeave={() => setHoveredRecord(null)}
                      className="relative flex-1 max-w-[55px] sm:max-w-[60px] h-[120px] sm:h-[155px] cursor-pointer group transition-all duration-300 overflow-visible"
                      style={{
                        zIndex: isActive || isHovered ? 25 : 10,
                      }}
                    >
                      {/* SLEEVE CONTAINER (Smooth vertical slide-out on hover/active) */}
                      <div
                        className={`w-full h-full rounded-md border flex flex-col items-center justify-between py-1.5 sm:py-2 shadow-lg transition-transform duration-300 ease-out select-none ${
                          isActive
                            ? '-translate-y-4 sm:-translate-y-6 ring-2 shadow-2xl scale-[1.02]'
                            : isHovered
                            ? '-translate-y-3.5 sm:-translate-y-5 border-white/40 shadow-xl'
                            : 'translate-y-0 border-white/10 hover:-translate-y-1.5'
                        }`}
                        style={{
                          backgroundColor: track.spineColor,
                          borderColor: isActive ? track.accentColor : undefined,
                          boxShadow: isActive ? `0 -5px 20px ${track.accentColor}60` : undefined,
                        }}
                      >
                        {/* Catalog Code */}
                        <span
                          className="text-[7.5px] sm:text-[8.5px] font-mono font-bold tracking-wider"
                          style={{ color: track.spineTextColor }}
                        >
                          {track.tapeNumber}
                        </span>

                        {/* Vertical Title printed down the spine */}
                        <div
                          className="flex-1 my-0.5 sm:my-1 flex items-center justify-center overflow-hidden"
                          style={{
                            writingMode: 'vertical-rl',
                            transform: 'rotate(180deg)',
                          }}
                        >
                          <span
                            className="text-[7.5px] sm:text-[8.5px] font-mono tracking-widest uppercase font-semibold whitespace-nowrap truncate max-h-[70px] sm:max-h-[95px]"
                            style={{ color: track.spineTextColor }}
                          >
                            {track.title}
                          </span>
                        </div>

                        {/* Status Dot */}
                        <div
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            isActive ? 'animate-ping' : ''
                          }`}
                          style={{ backgroundColor: track.accentColor }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Front Wooden Crate Rim Plaque (Covers bottom of records authentically) */}
              <div className="relative w-full py-1 sm:py-1.5 px-2.5 sm:px-3 bg-[#1b1008] border-t-2 border-[#3b2315] flex items-center justify-between text-[8px] sm:text-[9.5px] font-mono text-amber-200/80 z-20 shadow-inner rounded-b-lg">
                <span className="font-bold tracking-wider text-amber-100 flex items-center gap-1 sm:gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  DANISH ARDYANDA // CRATE ({String(TRACKS.length).padStart(2, '0')} LPs)
                </span>
                <span className="text-[8px] sm:text-[9px] text-amber-300/70 hidden sm:inline">
                  PILIH KASET UNTUK PUTAR
                </span>
              </div>
            </div>
          </div>

          <p className="text-[9.5px] sm:text-[10px] font-mono text-slate-400 text-center w-full">
            Klik piringan di kotak kayu untuk memutar musik di turntable
          </p>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: THE TURNTABLE & ROCK-SOLID TONEARM               */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center order-1 lg:order-2">

          {/* Turntable Platter Enclosure */}
          <div className="relative flex items-center justify-center">

            {/* THE VINYL RECORD DISC (Rotates at gentle ~36 deg/sec) */}
            <div
              ref={discRef}
              onPointerDown={handleDiscPointerDown}
              onPointerMove={handleDiscPointerMove}
              onPointerUp={handleDiscPointerUp}
              onPointerCancel={handleDiscPointerUp}
              style={{
                transform: `rotate(${rotation}deg) scale(${isSwitchingRecord ? 0.96 : 1})`,
                touchAction: 'none',
                transition: isSwitchingRecord ? 'transform 0.2s ease-out' : 'none',
              }}
              className="relative w-[210px] h-[210px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px] rounded-full bg-[#0a0a0f] border-4 border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_80px_rgba(16,185,129,0.08)] cursor-grab active:cursor-grabbing select-none"
            >
              {/* Concentric Vinyl Micro-Grooves */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none opacity-40"
                style={{
                  backgroundImage: `repeating-radial-gradient(
                    circle at center,
                    transparent 0px,
                    transparent 2px,
                    rgba(255, 255, 255, 0.05) 2.5px,
                    rgba(0, 0, 0, 0.4) 3px
                  )`,
                }}
              />

              {/* Dual-Cone Anisotropic Specular Light Sheen */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none opacity-30"
                style={{
                  background: `conic-gradient(
                    from 45deg at 50% 50%,
                    rgba(255, 255, 255, 0.25) 0deg,
                    transparent 60deg,
                    rgba(255, 255, 255, 0.2) 180deg,
                    transparent 240deg,
                    rgba(255, 255, 255, 0.25) 360deg
                  )`,
                }}
              />

              {/* Runout Groove Ring */}
              <div className="absolute inset-[24%] rounded-full border border-neutral-700/60 pointer-events-none" />

              {/* CENTER SPINDLE LABEL (Updates with selected cassette's artwork) */}
              <div
                className="absolute inset-[26%] rounded-full overflow-hidden bg-neutral-900 border-2 shadow-xl flex items-center justify-center transition-all duration-300"
                style={{ borderColor: activeTrack.accentColor }}
              >
                {/* Active Cassette / Record Artwork */}
                <Image
                  src={activeTrack.image}
                  alt={activeTrack.title}
                  width={300}
                  height={300}
                  priority
                  unoptimized
                  className="w-full h-full object-cover object-[center_12%] pointer-events-none select-none filter contrast-105"
                />

                {/* Minimal Center Optical Hairline Ring */}
                <div
                  className="absolute w-7 h-7 rounded-full border-2 bg-black/50 backdrop-blur-xs flex items-center justify-center pointer-events-none transition-colors"
                  style={{ borderColor: activeTrack.accentColor }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: activeTrack.accentColor }}
                  />
                </div>

                {/* Circular Label Typography Stamp */}
                <div className="absolute bottom-1 sm:bottom-2 inset-x-0 text-center pointer-events-none bg-gradient-to-t from-black/90 via-black/65 to-transparent pt-1 pb-0.5 px-1.5">
                  <span
                    className="font-mono text-[8px] sm:text-[9.5px] font-bold tracking-wider uppercase drop-shadow"
                    style={{ color: activeTrack.accentColor }}
                  >
                    {activeTrack.tapeNumber} · {activeTrack.code}
                  </span>
                </div>
              </div>
            </div>

            {/* STATIC NON-ROTATING TONEARM ANCHOR (Zero Glitch Origin) */}
            <div
              ref={tonearmAnchorRef}
              className="hidden sm:block absolute -top-8 -right-8 sm:-right-12 w-16 h-16 select-none z-30"
            >
              {/* Draggable Hint Tooltip */}
              <div
                className={`absolute -top-7 -left-16 px-3 py-1 rounded-full bg-black/90 border text-[10px] font-mono font-bold whitespace-nowrap transition-opacity duration-200 pointer-events-none shadow-xl ${
                  armHovered || isDraggingArm ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  borderColor: activeTrack.accentColor,
                  color: activeTrack.accentColor,
                }}
              >
                {isDraggingArm
                  ? tonearmAngle >= 8
                    ? 'RELEASE TO DROP & PLAY ♫'
                    : 'RELEASE TO REST NEEDLE'
                  : 'DRAG OR CLICK NEEDLE'}
              </div>

              {/* Tonearm Base Pivot */}
              <div
                onClick={handleTogglePlay}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-950 border-2 border-neutral-600 shadow-2xl flex items-center justify-center cursor-pointer group-hover:border-emerald-400/80 transition-colors"
                title="Click pivot to toggle play"
              >
                <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-500 shadow-inner flex items-center justify-center">
                  <div
                    className="w-2.5 h-2.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: tonearmAngle >= 8 ? activeTrack.accentColor : '#525252',
                      boxShadow: tonearmAngle >= 8 ? `0 0 8px ${activeTrack.accentColor}` : 'none',
                    }}
                  />
                </div>
              </div>

              {/* ROTATING TONEARM ASSEMBLY (Rotates smoothly from fixed (32px, 32px)) */}
              <div
                style={{
                  transform: `rotate(${tonearmAngle}deg)`,
                  transformOrigin: '32px 32px',
                  transition: isDraggingArm ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                className="absolute top-0 left-0 w-16 pointer-events-none"
              >
                {/* Arm Pole */}
                <div className="w-2.5 h-48 sm:h-56 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-500 rounded-full mx-auto shadow-xl" />

                {/* Cartridge & Stylus Needle Head */}
                <div
                  onPointerDown={handleNeedlePointerDown}
                  onClick={handleNeedleClick}
                  onMouseEnter={() => setArmHovered(true)}
                  onMouseLeave={() => setArmHovered(false)}
                  className="relative -mt-2 mx-auto w-10 h-16 bg-neutral-950 border-2 rounded-md shadow-2xl flex flex-col items-center justify-between p-1.5 cursor-grab active:cursor-grabbing pointer-events-auto transition-all duration-200"
                  style={{
                    borderColor: tonearmAngle >= 8 ? activeTrack.accentColor : '#525252',
                    boxShadow: tonearmAngle >= 8 ? `0 0 20px ${activeTrack.accentColor}70` : 'none',
                  }}
                >
                  <span
                    className="text-[8px] font-mono font-bold select-none tracking-wider"
                    style={{ color: activeTrack.accentColor }}
                  >
                    DA
                  </span>
                  <div
                    className="w-2 h-4 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: tonearmAngle >= 8 ? activeTrack.accentColor : '#525252',
                      boxShadow: tonearmAngle >= 8 ? `0 0 8px ${activeTrack.accentColor}` : 'none',
                    }}
                  />
                </div>
              </div>
            </div>

          </div>

          {/* AUDIO CONTROLLER & TRACK DETAILS */}
          <div className="mt-5 flex flex-col items-center gap-2">
            {/* Play / Pause Disc Button */}
            <button
              onClick={handleTogglePlay}
              className="group px-7 py-2.5 sm:py-3 rounded-full flex items-center gap-3 text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-xl"
              style={{
                backgroundColor: isPlaying ? activeTrack.accentColor : 'rgba(255,255,255,0.08)',
                color: isPlaying ? '#000' : '#fff',
                borderColor: isPlaying ? activeTrack.accentColor : 'rgba(255,255,255,0.2)',
                borderWidth: '1px',
                boxShadow: isPlaying ? `0 10px 25px -5px ${activeTrack.accentColor}60` : 'none',
              }}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>PAUSE GROOVE</span>
                </>
              ) : (
                <>
                  <Play
                    className="w-4 h-4 fill-current group-hover:scale-110 transition-transform"
                    style={{ color: activeTrack.accentColor }}
                  />
                  <span>DROP NEEDLE // PLAY MUSIC</span>
                </>
              )}

              {/* Audio Waveform Equalizer */}
              <div className="flex items-center gap-0.5 h-4 ml-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      isPlaying ? 'bg-black animate-pulse' : 'bg-white/30 h-1'
                    }`}
                    style={{
                      height: isPlaying ? `${(i * 4 + 6) % 16 + 4}px` : '4px',
                      animationDelay: `${i * 140}ms`,
                    }}
                  />
                ))}
              </div>
            </button>

            <p className="font-mono text-[11px] text-slate-400 text-center flex items-center gap-1.5 max-w-md px-2">
              <Radio className="w-3.5 h-3.5 shrink-0" style={{ color: activeTrack.accentColor }} />
              <span className="truncate">
                Sedang Diputar: <strong className="text-white">{activeTrack.title}</strong>
              </span>
            </p>
          </div>

        </div>

      </div>

      {/* BOTTOM FOOTER: SCROLL DOWN TO ENTER ARCHIVE */}
      <footer className="w-full flex flex-col items-center gap-1.5 sm:gap-2 z-10 pt-2 pb-1 shrink-0">
        <button
          onClick={triggerDismiss}
          className="group flex flex-col items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <span
            className="font-mono text-[11px] sm:text-xs tracking-widest uppercase font-semibold transition-colors"
            style={{ color: activeTrack.accentColor }}
          >
            SCROLL DOWN TO ENTER PORTFOLIO
          </span>

          <div
            className="w-6 h-9 sm:w-7 sm:h-10 rounded-full border-2 flex items-start justify-center p-1 transition-colors"
            style={{ borderColor: `${activeTrack.accentColor}80` }}
          >
            <div
              className="w-1.5 h-2.5 rounded-full animate-bounce"
              style={{ backgroundColor: activeTrack.accentColor }}
            />
          </div>

          <ArrowDown
            className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform"
            style={{ color: activeTrack.accentColor }}
          />
        </button>

        <span className="text-[9.5px] font-mono text-slate-400">
          Scroll down once to unlock · The splash screen locks away permanently
        </span>
      </footer>
    </div>

  )
}
