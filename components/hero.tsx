'use client'

import React from 'react'
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ArrowRight,
  Sparkles,
  MapPin
} from 'lucide-react'
import LanyardBadge from '@/components/lanyard-badge'

type Section = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'contact'

interface HeroProps {
  setActiveSection: (section: Section) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[95vh] pt-32 sm:pt-36 pb-16 px-4 sm:px-8 max-w-6xl mx-auto flex flex-col justify-center text-zinc-100 overflow-visible"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center overflow-visible">
        
        {/* LEFT COLUMN: Modern Luminous Typography & Bio (7 cols) */}
        <div className="lg:col-span-7 space-y-6 z-10">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-300 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for Projects &amp; Internships</span>
            <span className="text-zinc-600">·</span>
            <span className="flex items-center gap-1 text-zinc-400">
              <MapPin className="w-3 h-3 text-sky-400" />
              <span>Bogor, ID</span>
            </span>
          </div>

          {/* Heading Style like TikTok Video (Welcome to My Portfolio with luminous gradient) */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
              <span className="text-white block">Welcome to</span>
              <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent block drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
                My Portfolio
              </span>
            </h1>

            <div className="flex items-center gap-2 text-base sm:text-lg font-mono font-medium text-sky-400 pt-1">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Fullstack &amp; Mobile Engineer</span>
            </div>

            {/* Warm Indonesian Bio from TikTok Reference */}
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed font-light pt-1">
              Berawal dari rasa penasaran, sekarang jadi passion. Aku suka bereksperimen dengan kode, mengeksplorasi teknologi baru, dan mengubah ide menjadi sesuatu yang nyata. Dari tampilan web modern hingga aplikasi mobile yang tangguh, aku selalu berusaha bikin karya yang bukan cuma keren dilihat, tapi juga nyaman digunakan.
            </p>
          </div>

          {/* Core Tech Stack Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-300 pt-1">
            <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors">
              Next.js 16
            </span>
            <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors">
              Flutter &amp; Dart
            </span>
            <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors">
              Laravel 11
            </span>
            <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors">
              TypeScript
            </span>
            <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors text-zinc-400">
              SMK IDN Boarding School
            </span>
          </div>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#projects"
              onClick={() => setActiveSection('projects')}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-sm transition-all duration-300 flex items-center gap-2 group cursor-pointer shadow-[0_0_25px_rgba(56,189,248,0.4)] active:scale-95"
            >
              <span>Lihat Projek</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              onClick={() => setActiveSection('contact')}
              className="px-6 py-3 rounded-full bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-medium text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer shadow backdrop-blur-md"
            >
              <span>Hubungi Saya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pl-2 border-l border-zinc-800">
              <a
                href="https://github.com/danishrya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-sky-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/danishrya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-sky-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:danishardyanda@gmail.com"
                aria-label="Send Email"
                className="w-9 h-9 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-sky-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: The 3D Interactive Physics Hanging Lanyard Developer Badge (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center overflow-visible">
          <LanyardBadge />
        </div>

      </div>

      {/* 3 STATS METRIC CARDS (Directly below Hero like TikTok Frame 5) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-14 border-t border-zinc-900/80 mt-10">
        <div className="p-4 rounded-2xl bg-[#0e1017] border border-zinc-800/80 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">8+</p>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">Projects Completed</p>
          </div>
          <span className="text-[10px] font-mono px-2 py-1 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Web &amp; Mobile
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#0e1017] border border-zinc-800/80 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">3+</p>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">Frameworks Mastered</p>
          </div>
          <span className="text-[10px] font-mono px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Flutter · Next · Laravel
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#0e1017] border border-zinc-800/80 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">17</p>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">Years Old · Class of &apos;26</p>
          </div>
          <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            SMK IDN Boarding
          </span>
        </div>
      </div>
    </section>
  )
}
