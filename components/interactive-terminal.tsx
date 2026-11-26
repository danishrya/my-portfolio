'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Terminal, Send, CornerDownLeft, Sparkles, Check, Trash2 } from 'lucide-react'
import { soundFX } from '@/lib/sound-fx'
import { SITE_CONFIG, PROJECTS_DATA } from '@/lib/site-config'

interface CommandHistory {
  cmd: string
  output: React.ReactNode
}

export default function InteractiveTerminal() {
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      cmd: 'welcome',
      output: (
        <div className="space-y-1 text-zinc-300">
          <p className="text-emerald-400 font-bold">
            Danish OS v2.6 — IDN edition
          </p>
          <p className="text-zinc-400 text-xs">
            Ketik perintah atau klik tombol cepat di bawah untuk mengeksplorasi profil dan karya saya.
          </p>
          <p className="text-[11px] text-zinc-500">
            Perintah tersedia: <span className="text-amber-300">about</span>,{' '}
            <span className="text-amber-300">skills</span>,{' '}
            <span className="text-amber-300">projects</span>,{' '}
            <span className="text-amber-300">contact</span>,{' '}
            <span className="text-amber-300">clear</span>
          </p>
        </div>
      ),
    },
  ])

  const terminalEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Scroll the terminal box only; scrollIntoView would also scroll the page
    const el = terminalEndRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [history])

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim().toLowerCase()
    if (!trimmed) return

    soundFX.playClick()
    let output: React.ReactNode = null

    switch (trimmed) {
      case 'about':
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p className="text-amber-300 font-semibold">
              Muhammad Danish Ardyanda
            </p>
            <p className="text-zinc-400 leading-relaxed">
              Siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK IDN Boarding School.
              Berfokus pada pengembangan antarmuka web modern yang kencang serta mobile app Flutter yang stabil.
            </p>
            <p className="text-[11px] text-amber-400">
              Lokasi: Jonggol, Bogor / Terbuka untuk magang &amp; kerja remote.
            </p>
          </div>
        )
        break

      case 'skills':
        output = (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-amber-300 font-bold block">Frontend</span>
                <span className="text-zinc-300">Next.js 16, React, Tailwind CSS, TypeScript</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-emerald-400 font-bold block">Mobile</span>
                <span className="text-zinc-300">Flutter, Dart, GetX, Dio HTTP, SQLite</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-amber-400 font-bold block">Backend</span>
                <span className="text-zinc-300">Laravel 11, PHP, MySQL, REST API</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <span className="text-purple-400 font-bold block">Workflow</span>
                <span className="text-zinc-300">Git, GitHub, Figma to Code, Linux</span>
              </div>
            </div>
          </div>
        )
        break

      case 'projects':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-zinc-400">Proyek terdaftar dalam repositori:</p>
            <ul className="space-y-1 pl-2 text-zinc-300 font-mono text-[11px]">
              {PROJECTS_DATA.slice(0, 4).map((p) => (
                <li key={p.id} className="flex items-center gap-2">
                  <span className="text-amber-300 font-bold">›</span>
                  <span className="text-white font-medium">{p.title}</span>
                  <span className="text-zinc-500">({p.category})</span>
                </li>
              ))}
            </ul>
          </div>
        )
        break

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono text-zinc-300">
            <p>
              WhatsApp:{' '}
              <a
                href={SITE_CONFIG.contacts.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-400 hover:underline"
              >
                {SITE_CONFIG.contacts.whatsappFormatted}
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                href={`mailto:${SITE_CONFIG.contacts.email}`}
                className="text-amber-400 hover:underline"
              >
                {SITE_CONFIG.contacts.email}
              </a>
            </p>
            <p>
              GitHub:{' '}
              <a
                href={SITE_CONFIG.contacts.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-amber-300 hover:underline"
              >
                github.com/{SITE_CONFIG.contacts.github}
              </a>
            </p>
          </div>
        )
        break

      case 'hire':
        output = (
          <div className="space-y-1.5 text-xs text-zinc-300">
            <p className="text-emerald-400 font-semibold">
              ● Status: Siap untuk Peluang Magang &amp; Freelance Project
            </p>
            <p className="text-zinc-400">
              Silakan hubungi saya via WhatsApp untuk diskusi jadwal wawancara atau brief kebutuhan proyek.
            </p>
            <a
              href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
                'Halo Danish, saya tertarik untuk mendiskusikan peluang kerja sama.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-mono hover:bg-emerald-600/50"
            >
              Kirim pesan WhatsApp
            </a>
          </div>
        )
        break

      case 'clear':
        setHistory([])
        setInputVal('')
        return

      default:
        output = (
          <p className="text-red-400 text-xs">
            Perintah &quot;{trimmed}&quot; tidak dikenali. Ketik &quot;about&quot;, &quot;skills&quot;, &quot;projects&quot;, atau &quot;contact&quot;.
          </p>
        )
        break
    }

    setHistory((prev) => [...prev, { cmd: trimmed, output }])
    setInputVal('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    soundFX.playKeyBlip()
    if (e.key === 'Enter') {
      handleCommand(inputVal)
    }
  }

  return (
    <div className="w-full rounded-2xl bg-[#090b10] border border-zinc-800 shadow-2xl overflow-hidden flex flex-col font-mono text-xs">
      
      {/* Terminal Title Bar */}
      <div className="px-4 py-2.5 bg-[#12151d] border-b border-zinc-800 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-[11px] text-zinc-400 font-semibold ml-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-amber-300" />
            <span>danish@portfolio-idn:~</span>
          </span>
        </div>

        <button
          onClick={() => {
            soundFX.playClick()
            setHistory([])
          }}
          title="Bersihkan Terminal"
          className="p-1 rounded text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Command Chips */}
      <div className="px-3 py-2 bg-[#0d0f15] border-b border-zinc-800/60 flex items-center gap-1.5 overflow-x-auto text-[11px] select-none">
        <span className="text-zinc-500 shrink-0 text-[10px] uppercase font-bold">
          Cepat:
        </span>
        {['about', 'skills', 'projects', 'contact', 'hire'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleCommand(cmd)}
            className="px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-amber-300 hover:text-zinc-950 border border-white/5 hover:border-amber-300 text-zinc-400 transition-colors shrink-0"
          >
            ${cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Area */}
      <div ref={terminalEndRef} className="p-4 h-64 overflow-y-auto overscroll-contain space-y-3 scrollbar-thin">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-amber-300 font-bold">›</span>
              <span className="text-zinc-300 font-semibold">{item.cmd}</span>
            </div>
            <div className="pl-4">{item.output}</div>
          </div>
        ))}
      </div>

      {/* Terminal Prompt Input */}
      <div className="p-3 bg-[#0c0e14] border-t border-zinc-800 flex items-center gap-2">
        <span className="text-emerald-400 font-bold">danish@idn:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ketik perintah (contoh: skills, contact, about)..."
          className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none text-xs"
        />
        <button
          onClick={() => handleCommand(inputVal)}
          className="p-1 rounded bg-amber-300 hover:bg-white text-zinc-950 transition-colors"
          title="Kirim Perintah"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
