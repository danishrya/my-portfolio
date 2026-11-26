'use client'

import React, { useState, useEffect } from 'react'
import Header from './header'
import Footer from './footer'
import ScrollProgress from './scroll-progress'
import SmartWhatsAppButton from './smart-whatsapp-button'
import CommandPalette from './command-palette'
import Preloader from './preloader'
import EditorialBackground from '@/components/editorial-background'
import { GameProvider } from '@/context/game-context'

interface AppShellProps {
  children: React.ReactNode
}

export default function AppShell({ children }: AppShellProps) {
  const [searchOpen, setSearchOpen] = useState(false)

  // Global keyboard shortcut '/' or 'Ctrl+K' / 'Cmd+K' to open Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isInputActive =
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'

      if (
        (e.key === '/' && !searchOpen && !isInputActive) ||
        ((e.metaKey || e.ctrlKey) && e.key === 'k')
      ) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [searchOpen])

  return (
    <GameProvider>
    <div className="relative min-h-screen bg-[#0c0e12] text-zinc-100 flex flex-col font-sans selection:bg-amber-300 selection:text-zinc-950">
      {/* 1. Global Preloader (Once per session, 0.95s max) */}
      <Preloader />

      {/* 2. Top Scroll Hairline Progress */}
      <ScrollProgress />

      {/* 3. Global Non-Space Editorial Tactile Background (0% idle CPU) */}
      <EditorialBackground />

      {/* 4. Film Grain Texture Overlay */}
      <div className="fixed inset-0 fine-grain-overlay pointer-events-none z-10" />

      {/* 6. Unified Global Header */}
      <Header onOpenSearch={() => setSearchOpen(true)} />

      {/* 7. Page Content (Multi-Page Route Content) */}
      <main className="flex-1 relative z-10">{children}</main>

      {/* 8. Unified Global Footer */}
      <Footer />

      {/* 9. Smart Contextual WhatsApp Floating Button */}
      <SmartWhatsAppButton />

      {/* 10. Command Palette Modal (Shortcut: / or Cmd+K) */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </div>
    </GameProvider>
  )
}
