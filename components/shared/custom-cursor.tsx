'use client'

import React, { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return
    setEnabled(true)

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let isMoving = false
    let animId: number = 0

    const step = () => {
      const dx = mouseX - ringX
      const dy = mouseY - ringY

      ringX += dx * 0.22
      ringY += dy * 0.22

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }

      // If the ring is still catching up, keep looping. Otherwise, sleep.
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        animId = requestAnimationFrame(step)
      } else {
        isMoving = false
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Dot follows immediately with zero delay
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }

      // Wake up the ring loop if sleeping
      if (!isMoving) {
        isMoving = true
        animId = requestAnimationFrame(step)
      }

      // Check for clickable targets
      const target = e.target as HTMLElement | null
      const clickable = target?.closest('a, button, [data-cursor], [role="button"]')
      if (clickable) {
        setIsHovering(true)
        const customLabel = clickable.getAttribute('data-cursor') || ''
        setCursorText(customLabel)
      } else {
        setIsHovering(false)
        setCursorText('')
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      if (animId) cancelAnimationFrame(animId)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* Central pinpoint dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-blue-500 pointer-events-none z-50 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />

      {/* Outer trailing aura ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 -ml-4 -mt-4 rounded-full border border-blue-400/40 pointer-events-none z-50 flex items-center justify-center transition-[width,height,background-color,border-color] duration-150 ${
          isHovering
            ? 'w-10 h-10 -ml-5 -mt-5 bg-blue-500/15 border-blue-400'
            : 'w-8 h-8 bg-transparent'
        }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span className="text-[9px] font-mono font-bold text-blue-300 uppercase tracking-tighter">
            {cursorText}
          </span>
        )}
      </div>
    </>
  )
}
