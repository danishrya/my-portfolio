'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowUpRight, Disc3, Volume2 } from 'lucide-react'
import { useAudio } from '@/context/audio-context'

type Section = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'contact'

interface NavigationProps {
  activeSection?: Section
  setActiveSection?: (section: Section) => void
}

export default function Navigation({
  activeSection = 'hero',
  setActiveSection,
}: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isPlaying, currentTrack, togglePlay } = useAudio()

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 20
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev))
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks: { id: Section | 'music'; label: string; href: string }[] = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Stack', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'music', label: 'Music Lounge', href: '/music' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = (link: { id: Section | 'music'; href: string }) => {
    setMenuOpen(false)
    if (link.id === 'music') {
      return // Link handles navigation to /music
    }
    if (setActiveSection) {
      setActiveSection(link.id as Section)
    }
    const section = document.getElementById(link.id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-8 pt-4">
      <nav
        aria-label="Main Navigation"
        className={`max-w-6xl mx-auto rounded-full transition-all duration-300 border ${
          scrolled
            ? 'bg-zinc-950/85 backdrop-blur-xl border-zinc-800 shadow-[0_12px_40px_rgba(0,0,0,0.6)] py-2.5 px-5'
            : 'bg-zinc-950/60 backdrop-blur-md border-zinc-800/80 py-3 px-6'
        } flex items-center justify-between gap-4`}
      >
        {/* Brand Logo & Name */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-zinc-100 hover:text-white transition-colors group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-700/80 text-white flex items-center justify-center font-bold text-xs group-hover:border-zinc-500 transition-colors">
            DA
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white">
              Danish Ardyanda
            </span>
            <span className="text-[10px] text-zinc-400 font-mono hidden sm:block">
              Software &amp; Mobile
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 text-xs">
          {navLinks.map((link) => {
            const isMusic = link.id === 'music'
            const isActive = !isMusic && activeSection === link.id

            if (isMusic) {
              return (
                <Link
                  key={link.id}
                  href="/music"
                  className="px-3.5 py-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-900/80 transition-all flex items-center gap-1.5 font-medium"
                >
                  <Disc3 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin text-emerald-400' : 'text-zinc-400'}`} />
                  <span>{link.label}</span>
                </Link>
              )
            }

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link)
                }}
                className={`px-3.5 py-1.5 rounded-full transition-all font-medium ${
                  isActive
                    ? 'bg-zinc-800 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Right Status & Audio / Contact Action */}
        <div className="flex items-center gap-2.5">
          {/* Subtle Live Audio Playing Indicator */}
          {isPlaying && (
            <Link
              href="/music"
              className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300 hover:border-zinc-700 transition-colors"
              title="Listening to vinyl playlist"
            >
              <div className="flex items-center gap-0.5 h-3">
                <span className="w-0.5 h-2 bg-emerald-400 animate-pulse" />
                <span className="w-0.5 h-3 bg-emerald-400 animate-pulse delay-75" />
                <span className="w-0.5 h-1.5 bg-emerald-400 animate-pulse delay-150" />
              </div>
              <span className="text-[11px] truncate max-w-[120px]">{currentTrack.title}</span>
            </Link>
          )}

          {/* Direct Email Action */}
          <a
            href="mailto:danishardyanda@gmail.com"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-zinc-100 text-zinc-900 text-xs font-semibold hover:bg-white transition-all shadow-sm"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-zinc-950/95 border border-zinc-800 backdrop-blur-xl shadow-2xl flex flex-col gap-2 text-sm font-medium">
          {navLinks.map((link) => {
            if (link.id === 'music') {
              return (
                <Link
                  key={link.id}
                  href="/music"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Disc3 className="w-4 h-4 text-emerald-400" />
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                </Link>
              )
            }

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link)
                }}
                className="px-4 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>
            )
          })}
        </div>
      )}
    </header>
  )
}
