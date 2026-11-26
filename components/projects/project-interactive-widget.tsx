'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import {
  Heart,
  Bookmark,
  Check,
  CheckCircle2,
  Scan,
  Sparkles,
  Calculator,
  Calendar,
  Layers,
  ShoppingBag,
  RotateCcw,
  Zap,
  WifiOff,
  Sun,
  Moon,
  Type,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
} from 'lucide-react'
import { soundFX } from '@/lib/sound-fx'
import BeforeAfterSlider from '@/components/before-after-slider'

interface WidgetProps {
  slug: string
  flyer: string
  title: string
}

/* =========================================================================
   1. KARIRKU WIDGET: Mobile Job Finder & SQLite Bookmark Simulator
   ========================================================================= */
function KarirKuWidget() {
  const [activeFilter, setActiveFilter] = useState<'Semua' | 'Flutter' | 'Web' | 'UI/UX'>('Semua')
  const [savedJobs, setSavedJobs] = useState<{ [key: number]: boolean }>({ 1: true })

  const jobs = [
    {
      id: 1,
      role: 'Junior Flutter Developer',
      company: 'PT Inovasi Digital Nusantara',
      category: 'Flutter',
      salary: 'Rp 6 — 8 Jt/bln',
      location: 'Jakarta / Remote',
      match: '98% Cocok',
    },
    {
      id: 2,
      role: 'Frontend UI/UX Engineer',
      company: 'Studio Kreatif Sinar',
      category: 'Web',
      salary: 'Rp 7 — 9 Jt/bln',
      location: 'Bandung / Hybrid',
      match: '94% Cocok',
    },
    {
      id: 3,
      role: 'Mobile UI Designer',
      company: 'TechVenture Labs',
      category: 'UI/UX',
      salary: 'Rp 5 — 7 Jt/bln',
      location: 'Bogor / Onsite',
      match: '91% Cocok',
    },
  ]

  const filtered =
    activeFilter === 'Semua' ? jobs : jobs.filter((j) => j.category === activeFilter)

  const toggleBookmark = (id: number) => {
    soundFX.playPop()
    setSavedJobs((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const savedCount = Object.values(savedJobs).filter(Boolean).length

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-zinc-200 font-semibold">KARIRKU APP · FLUTTER GETX</span>
        </div>
        <div className="flex items-center gap-1 text-amber-300">
          <Bookmark className="w-3 h-3 text-amber-300" />
          <span>{savedCount} Tersimpan</span>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1 overflow-x-auto pb-0.5">
        {(['Semua', 'Flutter', 'Web', 'UI/UX'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => {
              soundFX.playPop()
              setActiveFilter(filter)
            }}
            className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition-colors cursor-pointer shrink-0 ${
              activeFilter === filter
                ? 'bg-amber-300 text-zinc-950 font-bold'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Job Items List */}
      <div className="space-y-2">
        {filtered.map((j) => {
          const isBookmarked = !!savedJobs[j.id]
          return (
            <div
              key={j.id}
              className="p-2.5 rounded-lg bg-black/40 border border-white/5 hover:border-amber-300/30 transition-all flex items-start justify-between gap-2"
            >
              <div className="space-y-0.5 flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-white truncate">{j.role}</span>
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    {j.match}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate">{j.company}</p>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 pt-0.5">
                  <span className="text-zinc-300">{j.salary}</span>
                  <span>·</span>
                  <span>{j.location}</span>
                </div>
              </div>

              {/* Interactive Bookmark Button */}
              <button
                onClick={() => toggleBookmark(j.id)}
                title={isBookmarked ? 'Hapus dari bookmark SQLite' : 'Simpan ke bookmark SQLite'}
                className={`p-1.5 rounded-lg border transition-all cursor-pointer shrink-0 ${
                  isBookmarked
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                    : 'bg-white/5 border-white/10 text-zinc-500 hover:text-white hover:border-white/20'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-rose-400' : ''}`} />
              </button>
            </div>
          )
        })}
      </div>

      {/* Footer simulation notice */}
      <div className="text-[9px] font-mono text-zinc-500 text-center border-t border-white/5 pt-1.5 flex items-center justify-center gap-1">
        <span>Tekan tombol ❤️ untuk uji bookmark SQLite lokal</span>
      </div>
    </div>
  )
}

/* =========================================================================
   2. ALLA MODA WIDGET: Slicing Slider + Interactive Variant & Cart Counter
   ========================================================================= */
function AllaModaWidget() {
  const [selectedColor, setSelectedColor] = useState<string>('Obsidian')
  const [cartCount, setCartCount] = useState<number>(0)

  const colors = [
    { name: 'Obsidian', hex: '#111827' },
    { name: 'Cobalt', hex: '#2563eb' },
    { name: 'Cream', hex: '#fde68a' },
  ]

  const addToCart = () => {
    soundFX.playPop()
    setCartCount((c) => c + 1)
  }

  return (
    <div className="space-y-3">
      {/* Before After Slider */}
      <BeforeAfterSlider
        beforeImage="/image/flyer-danish.png"
        afterImage="/image/flyer-danish.png"
        beforeLabel="Figma Wireframe"
        afterLabel="Live Tailwind Sliced"
      />

      {/* Interactive Variant Bar */}
      <div className="p-2.5 rounded-xl bg-[#0e1117] border border-amber-300/20 flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-zinc-400">Varian:</span>
          <div className="flex items-center gap-1.5">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => {
                  soundFX.playPop()
                  setSelectedColor(c.name)
                }}
                className={`w-4 h-4 rounded-full border transition-all cursor-pointer ${
                  selectedColor === c.name
                    ? 'ring-2 ring-amber-300 scale-110 border-white'
                    : 'border-white/20 opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-zinc-300 ml-1">({selectedColor})</span>
        </div>

        <button
          onClick={addToCart}
          className="px-2.5 py-1 rounded-lg bg-amber-300 hover:bg-white active:scale-95 text-zinc-950 font-mono text-[10px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-sm"
        >
          <ShoppingBag className="w-3 h-3" />
          <span>+ Keranjang ({cartCount})</span>
        </button>
      </div>
    </div>
  )
}

/* =========================================================================
   3. BARKING NEWS WIDGET: Live Reader Theme & Font Stepper Simulator
   ========================================================================= */
function BarkingNewsWidget() {
  const [theme, setTheme] = useState<'oled' | 'sepia' | 'light'>('oled')
  const [fontSize, setFontSize] = useState<number>(13)
  const [offlineMode, setOfflineMode] = useState<boolean>(false)

  const themeStyles = {
    oled: 'bg-[#000000] text-zinc-200 border-zinc-800',
    sepia: 'bg-[#f4ecd8] text-[#2d241e] border-[#e2d5ba]',
    light: 'bg-[#f8fafc] text-[#0f172a] border-zinc-300',
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
          <span className="text-zinc-200 font-semibold">READER CUSTOMIZER · DIO &amp; HIVE</span>
        </div>

        {/* Offline Switch */}
        <button
          onClick={() => {
            soundFX.playPop()
            setOfflineMode(!offlineMode)
          }}
          className={`flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-mono transition-all cursor-pointer border ${
            offlineMode
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              : 'bg-white/5 border-white/10 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <WifiOff className="w-2.5 h-2.5" />
          <span>{offlineMode ? 'Mode Offline: On' : 'Offline: Off'}</span>
        </button>
      </div>

      {/* Reader Controls: Theme & Font Size */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-mono text-zinc-500 mr-1">Tema:</span>
          <button
            onClick={() => {
              soundFX.playPop()
              setTheme('oled')
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer border transition-colors ${
              theme === 'oled'
                ? 'bg-zinc-800 text-white border-zinc-600'
                : 'bg-black/30 text-zinc-500 border-white/5'
            }`}
          >
            OLED
          </button>
          <button
            onClick={() => {
              soundFX.playPop()
              setTheme('sepia')
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer border transition-colors ${
              theme === 'sepia'
                ? 'bg-[#e2d5ba] text-[#2d241e] font-bold border-[#c2b291]'
                : 'bg-black/30 text-zinc-500 border-white/5'
            }`}
          >
            Sepia
          </button>
          <button
            onClick={() => {
              soundFX.playPop()
              setTheme('light')
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer border transition-colors ${
              theme === 'light'
                ? 'bg-white text-zinc-900 font-bold border-zinc-300'
                : 'bg-black/30 text-zinc-500 border-white/5'
            }`}
          >
            Light
          </button>
        </div>

        {/* Font Stepper */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-mono text-zinc-500 mr-1">Ukuran:</span>
          <button
            onClick={() => {
              soundFX.playPop()
              setFontSize((s) => Math.max(11, s - 1))
            }}
            disabled={fontSize <= 11}
            className="w-5 h-5 rounded bg-white/5 hover:bg-white/10 text-zinc-300 flex items-center justify-center font-mono text-xs cursor-pointer disabled:opacity-40"
          >
            -
          </button>
          <span className="text-[10px] font-mono text-amber-300 w-6 text-center">{fontSize}px</span>
          <button
            onClick={() => {
              soundFX.playPop()
              setFontSize((s) => Math.min(16, s + 1))
            }}
            disabled={fontSize >= 16}
            className="w-5 h-5 rounded bg-white/5 hover:bg-white/10 text-zinc-300 flex items-center justify-center font-mono text-xs cursor-pointer disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      {/* Simulated Live Article Preview */}
      <div
        className={`p-3 rounded-lg border transition-all duration-300 ${themeStyles[theme]}`}
        style={{ fontSize: `${fontSize}px` }}
      >
        <span className="text-[9px] font-mono uppercase tracking-wider block opacity-70 mb-1">
          {offlineMode ? '📦 DIMUAT DARI CACHE LOKAL (HIVE)' : '🌐 REST API SYNCHRONIZED'}
        </span>
        <h4 className="font-bold leading-tight mb-1">
          Arsitektur Flutter Modern: Mengapa Clean MVC Menjaga Performa 60 FPS
        </h4>
        <p className="leading-snug opacity-80 text-[0.85em]">
          Pemisahan business logic dari widget antarmuka mencegah rendering ulang yang tidak perlu di smartphone berspesifikasi rendah...
        </p>
      </div>
    </div>
  )
}

/* =========================================================================
   4. E-LIBRARY WIDGET: Book Circulation & Due Date Calculator
   ========================================================================= */
function ELibraryWidget() {
  const [selectedBook, setSelectedBook] = useState<number>(0)
  const [isBorrowed, setIsBorrowed] = useState<boolean>(false)

  const catalog = [
    { title: 'Refactoring UI', author: 'Adam Wathan', code: 'BK-RFL-01', shelf: 'Rak A-02' },
    { title: 'Clean Architecture', author: 'Robert C. Martin', code: 'BK-ARC-09', shelf: 'Rak B-14' },
    { title: 'Flutter in Action', author: 'Eric Windmill', code: 'BK-FLT-04', shelf: 'Rak C-05' },
  ]

  const current = catalog[selectedBook]

  const handleBorrow = () => {
    soundFX.playPop()
    setIsBorrowed(true)
  }

  const handleReturn = () => {
    soundFX.playPop()
    setIsBorrowed(false)
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
          <span className="text-zinc-200 font-semibold">SISTEM SIRKULASI PERPUSTAKAAN · LARAVEL 11</span>
        </div>
        <span className="text-zinc-500">{current.shelf}</span>
      </div>

      {/* Book Selector Pills */}
      <div className="flex gap-1 overflow-x-auto">
        {catalog.map((b, idx) => (
          <button
            key={b.code}
            onClick={() => {
              soundFX.playPop()
              setSelectedBook(idx)
              setIsBorrowed(false)
            }}
            className={`px-2 py-1 rounded-md text-[10px] font-mono transition-colors cursor-pointer shrink-0 truncate max-w-[140px] ${
              selectedBook === idx
                ? 'bg-purple-600 text-white font-bold'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      {/* Book Status Ticket */}
      <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-white font-bold text-xs">{current.title}</h4>
            <span className="text-[10px] text-zinc-400">Penulis: {current.author}</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-purple-300 border border-purple-500/30">
            {current.code}
          </span>
        </div>

        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400">Status Sirkulasi:</span>
          {isBorrowed ? (
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              Dipinjam (Kembali: +7 Hari)
            </span>
          ) : (
            <span className="text-emerald-400 font-bold">✓ Tersedia di Rak</span>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className="flex items-center justify-between gap-2">
        {isBorrowed ? (
          <button
            onClick={handleReturn}
            className="w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kembalikan Buku ke Rak</span>
          </button>
        ) : (
          <button
            onClick={handleBorrow}
            className="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-purple-600/20"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Simulasikan Peminjaman (+7 Hari)</span>
          </button>
        )}
      </div>
    </div>
  )
}

/* =========================================================================
   5. INVOICE MANAGER WIDGET: Live Subtotal, Tax & Invoice No. Generator
   ========================================================================= */
function InvoiceManagerWidget() {
  const [itemCount, setItemCount] = useState<number>(3)
  const [includePpn, setIncludePpn] = useState<boolean>(true)
  const [invoiceNumber, setInvoiceNumber] = useState<string>('INV-2026-089')

  const ratePerPage = 450000
  const subtotal = itemCount * ratePerPage
  const ppn = includePpn ? subtotal * 0.11 : 0
  const grandTotal = subtotal + ppn

  const generateNewInvoice = () => {
    soundFX.playPop()
    const rand = Math.floor(100 + Math.random() * 900)
    setInvoiceNumber(`INV-2026-${rand}`)
  }

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-200 font-semibold">INVOICE CALCULATOR · LARAVEL 11</span>
        </div>
        <button
          onClick={generateNewInvoice}
          className="text-emerald-400 hover:underline cursor-pointer"
          title="Acak nomor invoice baru"
        >
          {invoiceNumber} ↻
        </button>
      </div>

      {/* Stepper for Item Count */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400">Komponen / Halaman:</span>
          <span className="text-white font-bold">{itemCount} Halaman Slicing</span>
        </div>
        <input
          type="range"
          min="1"
          max="8"
          value={itemCount}
          onChange={(e) => {
            soundFX.playPop()
            setItemCount(parseInt(e.target.value))
          }}
          className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg"
        />
      </div>

      {/* PPN Toggle Checkbox */}
      <div className="flex items-center justify-between pt-1">
        <label
          onClick={() => {
            soundFX.playPop()
            setIncludePpn(!includePpn)
          }}
          className="flex items-center gap-2 cursor-pointer text-[10px] font-mono text-zinc-300"
        >
          <div
            className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-colors ${
              includePpn ? 'bg-emerald-600 border-emerald-500 text-white' : 'border-zinc-600 bg-white/5'
            }`}
          >
            {includePpn && <Check className="w-2.5 h-2.5" />}
          </div>
          <span>Sertakan PPN 11%</span>
        </label>
        <span className="text-[10px] font-mono text-zinc-500">Rate: @ Rp 450rb</span>
      </div>

      {/* Receipt Breakdown Box */}
      <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 space-y-1 font-mono text-[10px]">
        <div className="flex justify-between text-zinc-400">
          <span>Subtotal ({itemCount} item):</span>
          <span>{formatIDR(subtotal)}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>PPN 11%:</span>
          <span className={includePpn ? 'text-amber-400' : 'text-zinc-600'}>{formatIDR(ppn)}</span>
        </div>
        <div className="flex justify-between text-white font-bold pt-1 border-t border-white/10 text-[11px]">
          <span className="text-emerald-400">Total Invoice:</span>
          <span className="text-emerald-400">{formatIDR(grandTotal)}</span>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   6. PAYROLL WIDGET: Employee Level & Overtime Net Salary Calculator
   ========================================================================= */
function PayrollWidget() {
  const [level, setLevel] = useState<'Junior' | 'Mid' | 'Lead'>('Junior')
  const [lemburHours, setLemburHours] = useState<number>(4)

  const baseRates = {
    Junior: 5500000,
    Mid: 8500000,
    Lead: 14000000,
  }

  const overtimeRate = 75000
  const baseSalary = baseRates[level]
  const overtimeTotal = lemburHours * overtimeRate
  const bpjsPotongan = baseSalary * 0.03
  const takeHomePay = baseSalary + overtimeTotal - bpjsPotongan

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-amber-300" />
          <span className="text-zinc-200 font-semibold">SIMULASI SLIP GAJI · LARAVEL AUDIT</span>
        </div>
        <span className="text-amber-300 font-mono">Bulan Berjalan</span>
      </div>

      {/* Role Level Switcher */}
      <div className="flex gap-1">
        {(['Junior', 'Mid', 'Lead'] as const).map((r) => (
          <button
            key={r}
            onClick={() => {
              soundFX.playPop()
              setLevel(r)
            }}
            className={`flex-1 py-1 rounded-md text-[10px] font-mono transition-colors cursor-pointer text-center ${
              level === r
                ? 'bg-amber-300 text-zinc-950 font-bold'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {r} Dev
          </button>
        ))}
      </div>

      {/* Overtime Stepper */}
      <div className="flex items-center justify-between p-2 rounded-lg bg-black/40 border border-white/5 text-[10px] font-mono">
        <span className="text-zinc-400">Jam Lembur:</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundFX.playPop()
              setLemburHours((h) => Math.max(0, h - 1))
            }}
            className="w-5 h-5 rounded bg-white/5 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
          >
            -
          </button>
          <span className="text-white font-bold w-12 text-center">{lemburHours} Jam</span>
          <button
            onClick={() => {
              soundFX.playPop()
              setLemburHours((h) => Math.min(20, h + 1))
            }}
            className="w-5 h-5 rounded bg-white/5 hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Net Pay Result Box */}
      <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 space-y-1 font-mono text-[10px]">
        <div className="flex justify-between text-zinc-400">
          <span>Gaji Pokok ({level}):</span>
          <span>{formatIDR(baseSalary)}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Uang Lembur ({lemburHours}j):</span>
          <span className="text-emerald-400">+{formatIDR(overtimeTotal)}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Potongan BPJS (3%):</span>
          <span className="text-rose-400">-{formatIDR(bpjsPotongan)}</span>
        </div>
        <div className="flex justify-between text-white font-bold pt-1 border-t border-white/10 text-[11px]">
          <span className="text-amber-300">Take-Home Pay:</span>
          <span className="text-amber-300">{formatIDR(takeHomePay)}</span>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   7. NEXTODO WIDGET: Real Working Checklist & Progress Meter
   ========================================================================= */
function NexToDoWidget() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Slicing antarmuka responsif 360px', done: true },
    { id: 2, text: 'Inisialisasi tabel lokal SQLite', done: true },
    { id: 3, text: 'Uji performa GetX reactive stream', done: false },
  ])

  const toggleTask = (id: number) => {
    soundFX.playPop()
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const completed = tasks.filter((t) => t.done).length
  const percent = Math.round((completed / tasks.length) * 100)

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-200 font-semibold">NEXTODO · SQLITE LOCAL COMPANION</span>
        </div>
        <span className="text-emerald-400 font-bold">{percent}% Selesai</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-zinc-200 transition-all duration-300 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Checkable Tasks */}
      <div className="space-y-1.5">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
              task.done
                ? 'bg-black/30 border-white/5 text-zinc-500'
                : 'bg-black/60 border-white/10 text-zinc-200 hover:border-amber-300/40'
            }`}
          >
            <div
              className={`w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                task.done
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : 'border-zinc-600 bg-white/5'
              }`}
            >
              {task.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
            </div>
            <span
              className={`text-[11px] leading-snug truncate ${
                task.done ? 'line-through text-zinc-500' : 'text-zinc-200'
              }`}
            >
              {task.text}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[9px] font-mono text-zinc-500 text-center border-t border-white/5 pt-1.5">
        Klik item untuk simulasi sinkronisasi SQLite lokal
      </div>
    </div>
  )
}

/* =========================================================================
   8. EVENT PASS QR WIDGET: Digital Ticket & Laser Verification Simulator
   ========================================================================= */
function EventPassQRWidget() {
  const [isScanned, setIsScanned] = useState<boolean>(false)
  const [isScanning, setIsScanning] = useState<boolean>(false)

  const handleScan = () => {
    soundFX.playPop()
    setIsScanning(true)
    setTimeout(() => {
      soundFX.playPop()
      setIsScanning(false)
      setIsScanned(true)
    }, 700)
  }

  const handleReset = () => {
    soundFX.playPop()
    setIsScanned(false)
  }

  return (
    <div className="p-3.5 rounded-xl bg-[#0e1117] border border-amber-300/20 text-xs font-sans space-y-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between text-[10px] font-mono border-b border-zinc-800 pb-2 text-zinc-400">
        <div className="flex items-center gap-1.5">
          <Scan className="w-3.5 h-3.5 text-amber-300" />
          <span className="text-zinc-200 font-semibold">TICKET SCANNER · FLUTTER CAMERA</span>
        </div>
        <span className="text-zinc-500 font-mono">GATE A</span>
      </div>

      {/* Ticket Pass Simulation Card */}
      <div className="relative p-3 rounded-xl bg-[#10131b] border border-white/10 space-y-2 overflow-hidden">
        {/* Animated Scanning Laser Line */}
        {isScanning && (
          <div className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-[bounce_0.8s_infinite] z-10" />
        )}

        <div className="flex items-center justify-between">
          <div>
            <span className="text-[9px] font-mono text-amber-300 uppercase tracking-widest block">
              TIKET RESMI ACARA
            </span>
            <h4 className="font-bold text-white text-xs">IDN Tech Summit 2026</h4>
          </div>
          <div className="w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
            {/* Mini Simulated QR code icon */}
            <div className="w-full h-full bg-black rounded-sm flex items-center justify-center text-[7px] text-white font-mono font-bold">
              QR
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-dashed border-white/10 flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400">Peserta: M. Danish</span>
          <span className="text-zinc-500">#PASS-8821</span>
        </div>

        {/* Verification Status Banner */}
        <div className="pt-1">
          {isScanned ? (
            <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono flex items-center justify-between">
              <span className="font-bold">✓ TIKET VALID (ACCESS GRANTED)</span>
              <span className="text-[9px] opacity-80">0.8 detik</span>
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-mono text-center">
              {isScanning ? '⏳ Memindai Kode Barcode...' : 'Tekan tombol di bawah untuk uji scan'}
            </div>
          )}
        </div>
      </div>

      {/* Trigger Button */}
      <div className="flex items-center gap-2">
        {isScanned ? (
          <button
            onClick={handleReset}
            className="w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Uji Tiket</span>
          </button>
        ) : (
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full py-1.5 rounded-lg bg-amber-300 hover:bg-white active:scale-95 text-zinc-950 text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md disabled:opacity-50"
          >
            <Scan className="w-3.5 h-3.5" />
            <span>Simulasikan Scan Kamera QR</span>
          </button>
        )}
      </div>
    </div>
  )
}

/* =========================================================================
   MAIN EXPORT: ProjectInteractiveWidget Router
   ========================================================================= */
export default function ProjectInteractiveWidget({ slug, flyer, title }: WidgetProps) {
  switch (slug) {
    case 'karirku':
      return <KarirKuWidget />
    case 'alla-moda-ecommerce':
      return <AllaModaWidget />
    case 'barking-news':
      return <BarkingNewsWidget />
    case 'elibrary-system':
      return <ELibraryWidget />
    case 'invoice-manager':
      return <InvoiceManagerWidget />
    case 'payroll-system':
      return <PayrollWidget />
    case 'nextodo':
      return <NexToDoWidget />
    case 'event-pass-qr':
      return <EventPassQRWidget />
    default:
      return (
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-950 border border-white/5">
          <Image
            src={flyer}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 350px"
            className="object-cover object-top"
          />
        </div>
      )
  }
}
