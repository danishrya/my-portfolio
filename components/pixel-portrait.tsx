'use client'

import React, { useEffect, useRef, useState } from 'react'

// Photo drawn as a low-res, colour-reduced sprite. Hover (or tap) resolves it to the real photo.
const STEPS = [40, 56, 80, 120, 200, 0] // cells across; 0 = full photo

function draw(canvas: HTMLCanvasElement, img: HTMLImageElement, cells: number) {
  const size = canvas.width
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  if (cells === 0) {
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(img, 0, 0, size, size)
    return
  }
  const tmp = document.createElement('canvas')
  tmp.width = tmp.height = cells
  const t = tmp.getContext('2d')!
  t.drawImage(img, 0, 0, cells, cells)
  // Posterize to a small palette so it reads as pixel art, not just blur
  const data = t.getImageData(0, 0, cells, cells)
  const levels = cells <= 56 ? 6 : 10
  const q = 255 / (levels - 1)
  for (let i = 0; i < data.data.length; i += 4) {
    data.data[i] = Math.round(data.data[i] / q) * q
    data.data[i + 1] = Math.round(data.data[i + 1] / q) * q
    data.data[i + 2] = Math.round(data.data[i + 2] / q) * q
  }
  t.putImageData(data, 0, 0)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(tmp, 0, 0, size, size)
}

export default function PixelPortrait({ src, alt }: { src: string; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [step, setStep] = useState(0)
  const [target, setTarget] = useState(0)

  useEffect(() => {
    const img = new Image()
    img.onload = () => {
      imgRef.current = img
      if (canvasRef.current) draw(canvasRef.current, img, STEPS[0])
    }
    img.src = src
  }, [src])

  // Walk one resolution step at a time towards the target for a "rendering" feel
  useEffect(() => {
    if (step === target) return
    const t = setTimeout(() => setStep((s) => s + (target > s ? 1 : -1)), 70)
    return () => clearTimeout(t)
  }, [step, target])

  useEffect(() => {
    if (canvasRef.current && imgRef.current) draw(canvasRef.current, imgRef.current, STEPS[step])
  }, [step])

  const sharp = STEPS.length - 1
  return (
    <button
      type="button"
      onMouseEnter={() => setTarget(sharp)}
      onMouseLeave={() => setTarget(0)}
      onClick={() => setTarget((t) => (t === 0 ? sharp : 0))}
      aria-label={alt}
      className="group relative block w-full aspect-square cursor-pointer"
    >
      <canvas ref={canvasRef} width={560} height={560} className="w-full h-full [image-rendering:pixelated] rounded-lg" />
      <span className="absolute bottom-3 left-3 px-2 py-1 rounded bg-black/75 font-pixel text-[10px] text-amber-300">
        {step === sharp ? 'hd mode' : `${STEPS[step]}px sprite`}
      </span>
    </button>
  )
}
