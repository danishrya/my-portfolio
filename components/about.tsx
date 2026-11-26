'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import {
  MapPin,
  Calendar,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Award,
  Layers,
  Code2
} from 'lucide-react'

interface Milestone {
  id: number
  year: string
  title: string
  role: string
  location: string
  summary: string
  details: string[]
  photo: string
  photoCaption: string
}

export default function About() {
  const [selectedMilestone, setSelectedMilestone] = useState(0)

  const milestones: Milestone[] = [
    {
      id: 0,
      year: '2023',
      title: 'Dormitory Code Immersion',
      role: 'Foundational Baseline',
      location: 'SMK IDN Boarding School, Bogor',
      summary: 'Entered SMK IDN Boarding School with zero background in writing code. Life shifted into a disciplined residential routine surrounded by peers building software day and night.',
      details: [
        'Spent 12–14 hours daily practicing semantic HTML, responsive CSS layouts, and basic programming algorithms.',
        'Overcame early debugging roadblocks through persistence and peer code reviews.',
        'Built fundamental muscle memory in Git version control and collaborative workflows.',
      ],
      photo: '/image/danish-portrait.png',
      photoCaption: 'Software engineering student at SMK IDN Boarding School.',
    },
    {
      id: 1,
      year: '2024',
      title: 'Full-Stack & Mobile Development',
      role: 'Production Architecture',
      location: 'Bogor & Remote',
      summary: 'Expanded from basic scripts into architecting complete web systems and cross-platform mobile apps with Next.js, Laravel 11, and Flutter.',
      details: [
        'Engineered responsive web applications utilizing React Server Components and Laravel RESTful APIs.',
        'Developed cross-platform mobile apps in Flutter with smooth 60 FPS performance and GetX state caching.',
        'Designed normalized relational database schemas in PostgreSQL and MySQL.',
      ],
      photo: '/image/meeting-client.jpg',
      photoCaption: 'Client discovery & architecture planning sessions.',
    },
    {
      id: 2,
      year: '2025',
      title: 'Putrajaya International Exchange',
      role: 'Student Tech Delegate',
      location: 'Putrajaya & Kuala Lumpur, Malaysia',
      summary: 'Selected as a student delegate representing SMK IDN Boarding School in an official bilateral educational exchange to Malaysia in December 2025.',
      details: [
        'Demonstrated modern web engineering workflows to international teachers and students.',
        'Broadened perspective on Southeast Asian tech education and cross-border developer communities.',
        'Represented Indonesian vocational students with technical pride.',
      ],
      photo: '/image/putrajaya.jpeg',
      photoCaption: 'Putrajaya bilateral educational delegation, Malaysia — Dec 2025.',
    },
    {
      id: 3,
      year: '2026',
      title: 'Teaching 40+ Students',
      role: 'Vocational High School Trainer',
      location: 'SMK Global Prima Islamic School, Bekasi',
      summary: 'Invited as a guest trainer to mentor vocational high school students in modern web development standards and responsive design.',
      details: [
        'Designed and taught interactive code labs covering HTML5 semantics, CSS Grid, and responsive layout hierarchies.',
        'Guided 100% of the workshop participants to deploy their first live web project on Vercel.',
        'Discovered a deep passion for technical mentorship and giving back to junior learners.',
      ],
      photo: '/image/sept-2024.jpg',
      photoCaption: 'Mentoring 40+ vocational students at SMK Global Prima Islamic School.',
    },
  ]

  const current = milestones[selectedMilestone]

  return (
    <section
      id="about"
      aria-label="About Danish Ardyanda"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto text-zinc-100"
    >
      {/* Giant Stylized Outline Heading (As seen in TikTok video Frame 4) */}
      <div className="relative text-center mb-16">
        <span className="text-6xl sm:text-8xl md:text-9xl font-black uppercase tracking-tight text-transparent select-none pointer-events-none block opacity-15"
          style={{
            WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.4)',
          }}
        >
          About Me
        </span>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold mb-1">
            ✦ PERSONAL DOSSIER
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
            Mengenal Lebih Dekat
          </h2>
        </div>
      </div>

      {/* THREE-COLUMN HERO SPOTLIGHT (Styled like TikTok Video Frame 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center mb-16 p-6 sm:p-10 rounded-3xl bg-[#0a0c10] border border-zinc-800/80 shadow-2xl relative overflow-hidden">
        
        {/* Ambient Aura Background (Hardware-accelerated radial glow, zero blur cost) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, transparent 70%)' }}
        />

        {/* Left Column: Greeting & Action */}
        <div className="lg:col-span-4 space-y-4 text-center lg:text-left z-10">
          <div className="space-y-1">
            <p className="text-sm font-mono text-sky-400 font-semibold uppercase tracking-wider">
              Halo Semuanya 👋
            </p>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Hi, I&apos;m <br className="hidden lg:block" />
              <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-white bg-clip-text text-transparent">
                Muhammad Danish Ardyanda
              </span>
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Siswa Rekayasa Perangkat Lunak (RPL) di SMK IDN Boarding School yang berdedikasi membangun aplikasi web modern dan ekosistem mobile responsif.
          </p>

          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-black font-semibold text-xs transition-all shadow-[0_0_20px_rgba(56,189,248,0.35)] cursor-pointer"
            >
              <span>Hubungi Saya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Center Column: Cutout Portrait Photo with Neon Aura */}
        <div className="lg:col-span-4 flex justify-center z-10 my-4 lg:my-0">
          <div className="relative w-56 sm:w-64 aspect-[4/5] rounded-3xl overflow-hidden p-2 bg-gradient-to-b from-sky-500/20 via-zinc-900 to-black border-2 border-sky-500/40 shadow-[0_0_50px_rgba(56,189,248,0.25)] group">
            
            <Image
              src="/image/danish-portrait.png"
              alt="Muhammad Danish Ardyanda"
              fill
              priority
              unoptimized
              className="object-cover object-[center_14%] filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500 rounded-2xl"
            />

            {/* Glowing Neon Chest Backlight (As seen in TikTok video Frame 4) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 inset-x-4 text-center z-10">
              <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-black/80 border border-sky-400/50 text-sky-300 backdrop-blur-md shadow">
                IDN Boarding School · 2026
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative & Stack */}
        <div className="lg:col-span-4 space-y-4 text-center lg:text-left z-10">
          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Saya adalah Developer yang berfokus pada pengembangan teknologi yang fungsional sekaligus menarik. Saya senang memadukan kode, arsitektur database, dan antarmuka interaktif untuk membangun produk digital yang berkesan.
          </p>
          <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Dengan <strong className="text-white font-medium">Next.js 16</strong>, <strong className="text-white font-medium">Flutter</strong>, dan <strong className="text-white font-medium">Laravel 11</strong>, saya mengubah ide menjadi pengalaman digital yang intuitif, responsif, dan berdampak nyata.
          </p>

          <div className="pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-mono transition-colors cursor-pointer"
            >
              <span>Lihat Projek Saya</span>
              <ArrowRight className="w-3 h-3 text-sky-400" />
            </a>
          </div>
        </div>

      </div>

      {/* Formative Stages Subheader */}
      <div className="space-y-2 mb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
          Formative Stages (2023 - 2026)
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Perjalanan Belajar &amp; Pengalaman Lapangan
        </h3>
      </div>

      {/* Milestone Tabs Navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {milestones.map((m, idx) => {
          const isActive = selectedMilestone === idx
          return (
            <button
              key={m.id}
              onClick={() => setSelectedMilestone(idx)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                isActive
                  ? 'bg-zinc-900 border-sky-500/80 shadow-lg'
                  : 'bg-zinc-950/60 border-zinc-800 hover:bg-zinc-900/50 hover:border-zinc-700 text-zinc-400'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    isActive
                      ? 'bg-sky-500/20 text-sky-400'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {m.year}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                )}
              </div>
              <div>
                <p className={`text-sm font-semibold truncate ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                  {m.title}
                </p>
                <p className="text-xs text-zinc-400 truncate mt-0.5">
                  {m.role}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected Milestone Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl bg-[#0a0c10] border border-zinc-800 shadow-xl">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
            <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-sky-400 font-semibold">
              {current.year}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              <span>{current.location}</span>
            </span>
            <span>·</span>
            <span className="text-zinc-300 font-medium">{current.role}</span>
          </div>

          <h4 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {current.title}
          </h4>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
            {current.summary}
          </p>

          <ul className="space-y-2 pt-2 border-t border-zinc-900">
            {current.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-md group">
            <Image
              src={current.photo}
              alt={current.photoCaption}
              fill
              unoptimized
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 filter contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 inset-x-3 text-xs font-mono text-zinc-300 bg-black/60 backdrop-blur-md p-2 rounded-lg border border-white/10">
              {current.photoCaption}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
