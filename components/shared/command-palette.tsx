'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  X,
  FileText,
  Briefcase,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import { SITE_CONFIG, PROJECTS_DATA } from '@/lib/site-config'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  // Global keydown handler for Esc to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  // Collect searchable items
  const pages = SITE_CONFIG.navItems.map((item) => ({
    type: 'Halaman',
    title: item.label,
    subtitle: `Navigasi ke ${item.href}`,
    href: item.href,
    icon: FileText,
  }))

  const projects = PROJECTS_DATA.map((p) => ({
    type: 'Proyek',
    title: p.title,
    subtitle: `${p.category} · ${p.technologies.slice(0, 3).join(', ')}`,
    href: `/proyek/${p.slug}`,
    icon: Briefcase,
  }))

  const quickActions = [
    {
      type: 'Aksi Cepat',
      title: 'Chat WhatsApp Danish',
      subtitle: SITE_CONFIG.contacts.whatsappFormatted,
      href: SITE_CONFIG.contacts.whatsappUrl,
      isExternal: true,
      icon: MessageCircle,
    },
    {
      type: 'Aksi Cepat',
      title: 'Kunjungi GitHub',
      subtitle: `github.com/${SITE_CONFIG.contacts.github}`,
      href: SITE_CONFIG.contacts.githubUrl,
      isExternal: true,
      icon: Github,
    },
    {
      type: 'Aksi Cepat',
      title: 'Kunjungi LinkedIn',
      subtitle: `linkedin.com/in/${SITE_CONFIG.contacts.linkedin}`,
      href: SITE_CONFIG.contacts.linkedinUrl,
      isExternal: true,
      icon: Linkedin,
    },
    {
      type: 'Aksi Cepat',
      title: 'Kirim Email',
      subtitle: SITE_CONFIG.contacts.email,
      href: `mailto:${SITE_CONFIG.contacts.email}`,
      isExternal: true,
      icon: Mail,
    },
  ]

  const allItems = [...pages, ...projects, ...quickActions]

  // Filter items based on query
  const filtered = query.trim()
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          item.type.toLowerCase().includes(query.toLowerCase())
      )
    : allItems

  const handleSelect = (item: (typeof allItems)[0]) => {
    onClose()
    if ('isExternal' in item && item.isExternal) {
      window.open(item.href, '_blank')
    } else {
      router.push(item.href)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault()
      handleSelect(filtered[selectedIndex])
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian Cepat Antar Halaman"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4 animate-fade-in-slide"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#141720] border border-zinc-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-zinc-800 gap-3 bg-[#0c0e12]/60">
          <Search className="w-5 h-5 text-amber-300 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Cari halaman, projek, keahlian, atau kontak..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-zinc-800/40 font-sans">
          {filtered.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm text-zinc-400 font-mono">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-zinc-500">
                Coba cari kata kunci seperti: &quot;KarirKu&quot;, &quot;Tentang&quot;, &quot;Keahlian&quot;, atau &quot;WhatsApp&quot;.
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const isSelected = idx === selectedIndex

              return (
                <div
                  key={`${item.type}-${item.title}`}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-300/15 text-white border border-amber-300/30 pl-4'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isSelected
                          ? 'bg-amber-300 text-zinc-950 shadow-md'
                          : 'bg-zinc-800/70 text-zinc-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold truncate text-zinc-100">
                          {item.title}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 font-mono shrink-0">
                          {item.type}
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-400 truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center pl-2 text-zinc-500">
                    {'isExternal' in item && item.isExternal ? (
                      <ExternalLink className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-[#0c0e12]/80 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigasi</span>
            <span>↵ Buka</span>
          </div>
          <span>Muhammad Danish Ardyanda</span>
        </div>
      </div>
    </div>
  )
}
