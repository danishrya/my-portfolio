'use client'

import React, { useEffect, useRef } from 'react'

interface TrailPoint {
  x: number
  y: number
  age: number
}

export default function AsciiField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let animId: number = 0
    let isRunning = false
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*+<>/~%&'
    const charWidth = 12
    const charHeight = 16
    let cols = 0
    let rows = 0
    let gridChars: string[] = []
    let width = 0
    let height = 0

    // Mouse and trail tracking
    const mouse = { x: -1000, y: -1000, active: false }
    const trail: TrailPoint[] = []
    const MAX_TRAIL = 12
    const RADIUS = 170 // Illumination radius around cursor

    // Resize handler
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / charWidth)
      rows = Math.ceil(height / charHeight)

      gridChars = new Array(cols * rows)
      for (let i = 0; i < cols * rows; i++) {
        gridChars[i] = glyphs[Math.floor(Math.random() * glyphs.length)]
      }

      ctx.font = '600 10.5px "SF Mono", "Sometype Mono", "Courier New", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    const wakeRender = () => {
      if (!isRunning) {
        isRunning = true
        cancelAnimationFrame(animId)
        animId = requestAnimationFrame(render)
      }
    }

    // Mouse movement handler: viewport coordinates (no bounding rect needed for fixed canvas)
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true

      // Add trail point
      trail.push({ x: e.clientX, y: e.clientY, age: 1.0 })
      if (trail.length > MAX_TRAIL) {
        trail.shift()
      }

      wakeRender()
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    // Scroll handler: waking render ensures smooth cursor illumination while user scrolls
    const handleScroll = () => {
      if (mouse.active) {
        trail.push({ x: mouse.x, y: mouse.y, age: 0.9 })
        if (trail.length > MAX_TRAIL) trail.shift()
        wakeRender()
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    // Render loop: ONLY computes & draws cells inside the mouse illumination radius!
    const render = () => {
      // Age existing trail points
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age -= 0.055
        if (trail[i].age <= 0) {
          trail.splice(i, 1)
        }
      }

      // If no mouse activity and no trail points left, clear canvas and sleep loop
      if (trail.length === 0 && (!mouse.active || mouse.x < -100)) {
        ctx.clearRect(0, 0, width, height)
        isRunning = false
        return
      }

      ctx.clearRect(0, 0, width, height)

      // Find bounding box across all active points to avoid looping over full screen
      let minX = mouse.active ? mouse.x - RADIUS : width
      let maxX = mouse.active ? mouse.x + RADIUS : 0
      let minY = mouse.active ? mouse.y - RADIUS : height
      let maxY = mouse.active ? mouse.y + RADIUS : 0

      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i]
        if (pt.x - RADIUS < minX) minX = pt.x - RADIUS
        if (pt.x + RADIUS > maxX) maxX = pt.x + RADIUS
        if (pt.y - RADIUS < minY) minY = pt.y - RADIUS
        if (pt.y + RADIUS > maxY) maxY = pt.y + RADIUS
      }

      const startCol = Math.max(0, Math.floor(minX / charWidth))
      const endCol = Math.min(cols - 1, Math.ceil(maxX / charWidth))
      const startRow = Math.max(0, Math.floor(minY / charHeight))
      const endRow = Math.min(rows - 1, Math.ceil(maxY / charHeight))

      let lastColor = ''

      // Only iterate over the active cursor bounding region (super fast: ~100-200 cells max)
      for (let r = startRow; r <= endRow; r++) {
        const y = r * charHeight + charHeight / 2

        for (let c = startCol; c <= endCol; c++) {
          const x = c * charWidth + charWidth / 2
          const idx = r * cols + c

          let maxIntensity = 0

          // Check direct mouse distance
          if (mouse.active) {
            const dx = x - mouse.x
            const dy = y - mouse.y
            const dist = Math.hypot(dx, dy)
            if (dist < RADIUS) {
              const factor = Math.pow(1 - dist / RADIUS, 1.6)
              if (factor > maxIntensity) maxIntensity = factor
            }
          }

          // Check trailing points
          for (let i = 0; i < trail.length; i++) {
            const pt = trail[i]
            const dx = x - pt.x
            const dy = y - pt.y
            const dist = Math.hypot(dx, dy)
            if (dist < RADIUS) {
              const factor = Math.pow(1 - dist / RADIUS, 1.8) * pt.age
              if (factor > maxIntensity) maxIntensity = factor
            }
          }

          // "kalo mousenya aj sisanya jangan": DO NOT draw outside the mouse brush!
          if (maxIntensity < 0.08) continue

          // Dynamic glyph scrambling under active cursor brush
          if (maxIntensity > 0.35 && Math.random() < 0.12) {
            gridChars[idx] = glyphs[Math.floor(Math.random() * glyphs.length)]
          }

          // Anthracite Studio signature electric illumination palette
          let color = '#172554'
          if (maxIntensity > 0.75) {
            color = '#93c5fd' // Bright ice cyan-blue
          } else if (maxIntensity > 0.5) {
            color = '#38bdf8' // Electric cyan
          } else if (maxIntensity > 0.3) {
            color = '#60a5fa' // Cobalt
          } else if (maxIntensity > 0.18) {
            color = '#3b82f6' // Royal blue
          } else {
            color = '#1d4ed8' // Deep navy edge
          }

          if (color !== lastColor) {
            ctx.fillStyle = color
            lastColor = color
          }

          ctx.fillText(gridChars[idx] || 'A', x, y)
        }
      }

      animId = requestAnimationFrame(render)
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 transform-gpu"
      style={{ willChange: 'transform' }}
    />
  )
}
