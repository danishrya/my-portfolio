'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  Github,
  Linkedin,
  Instagram,
  Mail,
} from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useGame } from '@/context/game-context'
import { XP_PER_LEVEL } from '@/lib/game'

interface HeaderProps {
  onOpenSearch: () => void
  onTriggerEasterEgg?: () => void
}

export default function Header({ onOpenSearch, onTriggerEasterEgg }: HeaderProps) {
  const pathname = usePathname()
  const { level, xp, openLog, track } = useGame()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [easterEggCount, setEasterEggCount] = useState(0)

  // Track scroll position for header glass & shrink
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  // Easter egg: Click wordmark 5 times
  const handleWordmarkClick = (e: React.MouseEvent) => {
    const newCount = easterEggCount + 1
    setEasterEggCount(newCount)
    if (newCount === 5) {
      if (onTriggerEasterEgg) onTriggerEasterEgg()
      track('secret')
      setEasterEggCount(0)
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-3 sm:px-8 pt-3.5">
        <nav
          aria-label="Main Navigation"
          className={`max-w-6xl mx-auto rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-[#0c0e12]/95 backdrop-blur-md border-white/10 py-2.5 px-5'
              : 'bg-[#12151c]/80 backdrop-blur-sm border-white/10 py-3 px-6'
          } flex items-center justify-between gap-3`}
        >
          {/* Wordmark Personal Danish */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={handleWordmarkClick}
              className="flex items-center gap-2.5 group cursor-pointer"
              title="Klik 5x untuk easter egg rahasia!"
            >
              <div className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center font-mono font-bold text-xs group-hover:scale-105 transition-transform duration-300">
                DA
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white group-hover:text-zinc-300 transition-colors flex items-center gap-1.5 font-mono">
                  <span>DANISH</span>
                  <span className="text-zinc-500 text-xs font-normal">.dev</span>
                </span>
                <span className="text-[10px] text-zinc-400 hidden sm:block">
                  Muhammad Danish A.
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 text-xs font-medium">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full transition-all relative flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-white bg-white/10'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={openLog}
              className="group flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-white/10 hover:border-amber-300/50 transition-colors cursor-pointer"
              title="Quest log kamu"
            >
              <span className="font-pixel text-[10px] text-amber-300">lv{level}</span>
              <span className="w-12 h-1.5 rounded-sm bg-zinc-800 overflow-hidden">
                <span className="block h-full bg-amber-300 transition-all duration-700" style={{ width: `${xp % XP_PER_LEVEL}%` }} />
              </span>
              <span className="font-pixel text-[10px] text-zinc-400 group-hover:text-white">quest</span>
            </button>
            {/* Quick Search Shortcut Button */}
            <button
              onClick={onOpenSearch}
              className="px-2.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-400 hover:text-white text-xs flex items-center gap-2 transition-colors cursor-pointer"
              title="Cari cepat halaman atau projek (tekan '/')"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px] font-mono">Cari</span>
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-300 border border-zinc-700">
                /
              </kbd>
            </button>

            {/* CTA Button: Hubungi Saya */}
            <a
              href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
                'Halo Danish, saya baru melihat portofolio Anda dan tertarik berdiskusi soal projek / peluang kerja.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full bg-zinc-100 hover:bg-white active:scale-95 text-zinc-950 font-medium text-xs flex items-center gap-1.5 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Hubungi Saya</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={openLog}
              className="px-2.5 py-1.5 rounded-full border border-white/10 font-pixel text-[10px] text-amber-300"
              aria-label="Buka quest log"
            >
              lv{level}
            </button>
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-full bg-white/5 text-zinc-300 hover:text-white"
              aria-label="Cari Halaman"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-zinc-200" />
              ) : (
                <Menu className="w-5 h-5 text-zinc-200" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Animated Drawer Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#0c0e12]/98 backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between p-6 sm:hidden ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="pt-20 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex flex-col">
              <span className="text-sm font-mono font-bold text-white tracking-wider">
                DANISH ARDYANDA
              </span>
              <span className="text-[11px] text-zinc-400">
                Web &amp; Mobile Developer · IDN Boarding School
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
              ● Open for Work
            </span>
          </div>

          {/* Navigation Links List */}
          <ul className="space-y-2">
            {SITE_CONFIG.navItems.map((item, idx) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href)

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-2.5 px-4 rounded-xl text-base transition-all ${
                      isActive
                        ? 'text-amber-300 font-bold bg-amber-300/10 border border-amber-300/20 pl-6'
                        : 'text-zinc-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-zinc-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Mobile Menu Footer Actions */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <a
            href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
              'Halo Danish, saya ingin berdiskusi mengenai projek / tawaran magang.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-amber-300 active:scale-98 text-zinc-950 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat WhatsApp Danish</span>
          </a>

          <div className="flex items-center justify-center gap-5 text-zinc-400 text-xs pt-1 font-mono">
            <a
              href={SITE_CONFIG.contacts.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span>·</span>
            <a
              href={SITE_CONFIG.contacts.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>·</span>
            <a
              href={SITE_CONFIG.contacts.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
