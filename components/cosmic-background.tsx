'use client'

import React, { useEffect, useRef } from 'react'

export default function CosmicBackground() {
  const starsCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const meteorCanvasRef = useRef<HTMLCanvasElement | null>(null)

  // 1. Draw static stars ONCE on mount / resize (Zero frame-by-frame redraw overhead!)
  useEffect(() => {
    const canvas = starsCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const drawStars = () => {
      ctx.clearRect(0, 0, width, height)
      const colors = ['#ffffff', '#fde68a', '#e0e7ff', '#bae6fd']
      const count = 55

      for (let i = 0; i < count; i++) {
        const x = Math.random() * width
        const y = Math.random() * height
        const size = Math.random() < 0.85 ? 0.8 + Math.random() * 0.7 : 1.8 + Math.random() * 0.7
        const color = colors[i % colors.length]
        const alpha = (0.25 + Math.random() * 0.6).toFixed(2)

        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = parseFloat(alpha)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    drawStars()

    let resizeTimer: NodeJS.Timeout
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth
        height = canvas.height = window.innerHeight
        drawStars()
      }, 200)
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 2. Meteor Canvas: Only runs RAF when shooting stars are active!
  useEffect(() => {
    const canvas = meteorCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let animId: number = 0
    let isTabVisible = !document.hidden

    const onVisibility = () => {
      isTabVisible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    interface Meteor {
      x: number
      y: number
      len: number
      speed: number
      cos: number
      sin: number
      opacity: number
      maxOpacity: number
      life: number
      maxLife: number
    }

    let activeMeteors: Meteor[] = []
    let spawnTimer: NodeJS.Timeout

    const spawnMeteor = (customX?: number, customY?: number) => {
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3
      activeMeteors.push({
        x: customX ?? (Math.random() * (width * 0.9) - width * 0.05),
        y: customY ?? (Math.random() * (height * 0.3) - 20),
        len: 120 + Math.random() * 80,
        speed: 15 + Math.random() * 7,
        cos: Math.cos(angle),
        sin: Math.sin(angle),
        opacity: 0,
        maxOpacity: 0.85,
        life: 0,
        maxLife: 42,
      })
      if (!animId) {
        animId = requestAnimationFrame(renderMeteors)
      }
    }

    const scheduleNextMeteor = () => {
      if (spawnTimer) clearTimeout(spawnTimer)
      const delay = 4000 + Math.random() * 4000
      spawnTimer = setTimeout(() => {
        if (!isTabVisible) {
          scheduleNextMeteor()
          return
        }
        spawnMeteor()
        scheduleNextMeteor()
      }, delay)
    }

    // Easter Egg listener: Meteor shower when triggered
    const onTriggerShower = () => {
      for (let i = 0; i < 7; i++) {
        setTimeout(() => {
          spawnMeteor(Math.random() * width, Math.random() * (height * 0.3))
        }, i * 250)
      }
    }
    window.addEventListener('trigger-meteor-shower', onTriggerShower)

    const renderMeteors = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = activeMeteors.length - 1; i >= 0; i--) {
        const m = activeMeteors[i]
        m.life++

        if (m.life < 8) {
          m.opacity = (m.life / 8) * m.maxOpacity
        } else {
          m.opacity = ((m.maxLife - m.life) / (m.maxLife - 8)) * m.maxOpacity
        }

        m.x += m.cos * m.speed
        m.y += m.sin * m.speed

        const tailX = m.x - m.cos * m.len
        const tailY = m.y - m.sin * m.len

        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y)
        grad.addColorStop(0, 'rgba(245, 158, 11, 0)')
        grad.addColorStop(0.7, `rgba(251, 191, 36, ${m.opacity * 0.4})`)
        grad.addColorStop(1, `rgba(255, 255, 255, ${m.opacity})`)

        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(m.x, m.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(m.x, m.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${m.opacity})`
        ctx.fill()

        if (m.life >= m.maxLife || m.x > width + 100 || m.y > height + 100) {
          activeMeteors.splice(i, 1)
        }
      }

      if (activeMeteors.length > 0) {
        animId = requestAnimationFrame(renderMeteors)
      } else {
        ctx.clearRect(0, 0, width, height)
        animId = 0
      }
    }

    scheduleNextMeteor()

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (spawnTimer) clearTimeout(spawnTimer)
      if (animId) cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('trigger-meteor-shower', onTriggerShower)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Hardware-accelerated GPU Radial Nebulae in Warm Solaris & Amber */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background: `
            radial-gradient(circle 500px at 20% 15%, rgba(245, 158, 11, 0.06), transparent 70%),
            radial-gradient(circle 550px at 85% 35%, rgba(217, 119, 6, 0.05), transparent 70%),
            radial-gradient(circle 450px at 25% 75%, rgba(56, 189, 248, 0.04), transparent 70%),
            radial-gradient(circle 600px at 80% 95%, rgba(245, 158, 11, 0.04), transparent 70%)
          `,
        }}
      />

      {/* 2. Grid overlay subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* 3. Static stars layer with subtle CSS opacity breathe */}
      <canvas
        ref={starsCanvasRef}
        className="absolute inset-0 w-full h-full block animate-pulse duration-[8000ms]"
        style={{ opacity: 0.85 }}
      />

      {/* 4. Meteor layer */}
      <canvas
        ref={meteorCanvasRef}
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  )
}
