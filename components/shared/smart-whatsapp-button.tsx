'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export default function SmartWhatsAppButton() {
  const pathname = usePathname()
  const [hovered, setHovered] = useState(false)

  // Generate dynamic message based on current page
  const getContextMessage = () => {
    if (pathname.startsWith('/proyek')) {
      return 'Halo Danish, saya baru melihat katalog proyek Anda dan tertarik berdiskusi mengenai proyek serupa.'
    }
    if (pathname.startsWith('/tentang')) {
      return 'Halo Danish, saya baru membaca perjalanan Anda di SMK IDN dan tertarik untuk terhubung.'
    }
    if (pathname.startsWith('/keahlian')) {
      return 'Halo Danish, saya melihat tech stack Anda dan ingin mendiskusikan kebutuhan developer untuk tim/proyek saya.'
    }
    if (pathname.startsWith('/pengalaman')) {
      return 'Halo Danish, saya melihat riwayat pengalaman Anda dan tertarik menawarkan peluang magang / kerjasama.'
    }
    if (pathname.startsWith('/kerja-bareng')) {
      return 'Halo Danish, saya ingin mendiskusikan kolaborasi proyek dan estimasi waktu pengerjaannya.'
    }
    if (pathname.startsWith('/kontak')) {
      return 'Halo Danish, salam kenal! Saya ingin berdiskusi langsung seputar proyek web/mobile.'
    }
    return 'Halo Danish, saya baru melihat website portofolio Anda dan ingin berdiskusi seputar peluang proyek web/mobile.'
  }

  const waUrl = `${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
    getContextMessage()
  )}`

  return (
    <aside aria-label="WhatsApp Quick Contact" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 select-none">
      {/* Dynamic Context Tooltip */}
      <div
        className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141720]/95 border border-white/10 text-xs font-mono text-zinc-200 shadow-xl backdrop-blur-md transition-all duration-300 pointer-events-none ${
          hovered
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span>Chat Danish langsung</span>
      </div>

      {/* Floating Action Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Chat WhatsApp dengan Muhammad Danish Ardyanda"
        className="w-12 h-12 rounded-full bg-zinc-100 text-zinc-950 flex items-center justify-center border border-white/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer group"
      >
        <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </aside>
  )
}
