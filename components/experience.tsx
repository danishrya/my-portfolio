'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { MapPin, Calendar, CheckCircle2, ChevronRight } from 'lucide-react'

interface Milestone {
  id: number
  period: string
  role: string
  organization: string
  location: string
  type: string
  summary: string
  bulletPoints: string[]
  photo: string
  photoCaption: string
}

export default function Experience() {
  const [selectedIdx, setSelectedIdx] = useState(0)

  const timeline: Milestone[] = [
    {
      id: 0,
      period: '2023 — Present',
      role: 'Software Engineering Student',
      organization: 'SMK IDN Boarding School',
      location: 'Bogor, West Java',
      type: 'Education',
      summary: 'Enrolled in an intensive residential software engineering boarding school curriculum focusing on full-stack web and cross-platform mobile application development.',
      bulletPoints: [
        'Over 1,200+ disciplined git commits across open-source and campus development repositories',
        'Built full-stack platforms with Next.js 16, React Server Components, and Laravel 11 backends',
        'Engineered responsive mobile apps with Flutter and reactive GetX state management',
        'Collaborated daily with dormitory peers in pair-programming and technical review sessions',
      ],
      photo: '/image/danish-portrait.png',
      photoCaption: 'SMK IDN Boarding School software engineering campus.',
    },
    {
      id: 1,
      period: 'December 2025',
      role: 'International Student Delegate',
      organization: 'Bilateral Technology Exchange',
      location: 'Putrajaya & Kuala Lumpur, Malaysia',
      type: 'International',
      summary: 'Selected as an official student delegate representing Indonesian vocational education in Putrajaya and Kuala Lumpur for international tech discussions and school visits.',
      bulletPoints: [
        'Presented live technical demonstrations showcasing modern web engineering workflows',
        'Engaged with Malaysian educators and high school students on bilateral developer curricula',
        'Broadened understanding of Southeast Asian student developer ecosystems',
      ],
      photo: '/image/putrajaya.jpeg',
      photoCaption: 'Putrajaya international bilateral student delegation — Dec 2025.',
    },
    {
      id: 2,
      period: '2025 — 2026',
      role: 'Web Development Workshop Trainer',
      organization: 'SMK Global Prima Islamic School',
      location: 'Bekasi, West Java',
      type: 'Mentorship',
      summary: 'Invited as a guest trainer to guide 40+ vocational high school students through the fundamentals of modern responsive web development.',
      bulletPoints: [
        'Taught semantic HTML5, modern CSS Grid/Flexbox layouts, and responsive design principles',
        'Prepared practical hands-on exercises bridging theory with live browser debugging',
        'Guided 100% of participants to successfully deploy their personal portfolio sites to Vercel',
      ],
      photo: '/image/sept-2024.jpg',
      photoCaption: 'Web development workshop session at SMK Global Prima.',
    },
    {
      id: 3,
      period: '2024 — 2026',
      role: 'Hackathon & Community Builder',
      organization: 'Developer Community Sprints',
      location: 'Jakarta & Remote',
      type: 'Community',
      summary: 'Collaborated with student developer teams during sprint competitions to rapidly prototype and launch software solutions under tight time constraints.',
      bulletPoints: [
        'Rapidly architected authenticated REST APIs and database schemas within 24-hour sprints',
        'Built intuitive frontend user flows with Next.js and Tailwind CSS',
        'Mentored younger students on resolving merge conflicts and debugging API responses',
      ],
      photo: '/image/meeting-client.jpg',
      photoCaption: 'Collaborative development sprints & architecture planning.',
    },
  ]

  const active = timeline[selectedIdx]

  return (
    <section
      id="experience"
      aria-label="Experience & Milestones"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-6xl mx-auto text-zinc-100"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
          Experience &amp; Milestones
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Education, delegations, and community.
        </h2>
        <p className="text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
          A chronological record of boarding school immersion, international student delegations, and teaching workshops.
        </p>
      </div>

      {/* Main Experience Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Timeline List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {timeline.map((item, idx) => {
            const isSelected = selectedIdx === idx
            return (
              <button
                key={item.id}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'bg-zinc-900 border-zinc-600 shadow-md text-white'
                    : 'bg-zinc-950/60 hover:bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-400">{item.period}</span>
                  <span className={`text-[11px] font-semibold ${isSelected ? 'text-emerald-400' : 'text-zinc-500'}`}>
                    {item.type}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white truncate">{item.role}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{item.organization}</p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right: Detailed Active Milestone (7 cols) */}
        <div className="lg:col-span-7 rounded-3xl border border-zinc-800 bg-[#0a0c10] p-6 sm:p-9 shadow-xl space-y-6">
          
          <div className="space-y-1 pb-4 border-b border-zinc-800/80">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>{active.period} · {active.type}</span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                <span>{active.location}</span>
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight mt-2">{active.role}</h3>
            <p className="text-sm font-medium text-zinc-300">{active.organization}</p>
          </div>

          {/* Photo */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/80">
            <Image
              src={active.photo}
              alt={active.role}
              fill
              className="object-cover object-center filter contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 text-xs text-zinc-300">
              {active.photoCaption}
            </div>
          </div>

          <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
            {active.summary}
          </p>

          <div className="space-y-2.5 pt-2">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
              Key Contributions &amp; Activities
            </span>
            <ul className="space-y-2 text-sm text-zinc-300 font-light">
              {active.bulletPoints.map((pt, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  )
}
