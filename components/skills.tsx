'use client'

import React, { useState } from 'react'
import {
  Code2,
  Smartphone,
  Server,
  Database,
  GitBranch,
  Terminal,
  ExternalLink,
  Layers,
  CheckCircle2
} from 'lucide-react'

interface SkillCategory {
  name: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  items: {
    name: string
    experience: string
    description: string
    usedIn: string
  }[]
}

export default function Skills() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)

  const categories: SkillCategory[] = [
    {
      name: 'Web & Frontend',
      icon: Code2,
      description: 'Building fast, accessible, and responsive user interfaces with server-side rendering and clean design tokens.',
      items: [
        {
          name: 'Next.js 16',
          experience: '2+ Years',
          description: 'Leveraging the App Router, React Server Components (RSC), and Server Actions for minimal client bundle overhead.',
          usedIn: 'Karirku Career Portal, Personal Portfolio',
        },
        {
          name: 'TypeScript',
          experience: '2+ Years',
          description: 'Strict typing across application layers to prevent runtime bugs and ensure maintainable component APIs.',
          usedIn: 'All production web applications',
        },
        {
          name: 'Tailwind CSS',
          experience: '2.5+ Years',
          description: 'Crafting responsive layouts, dark theme tokens, and bespoke micro-interactions without bloated stylesheets.',
          usedIn: 'All web projects & client interfaces',
        },
        {
          name: 'React 19',
          experience: '2+ Years',
          description: 'Component architecture, optimistic state updates, and accessible UI patterns.',
          usedIn: 'Web platforms and dashboards',
        },
      ],
    },
    {
      name: 'Mobile Development',
      icon: Smartphone,
      description: 'Creating cross-platform mobile experiences for iOS and Android with smooth 60 FPS animations and offline support.',
      items: [
        {
          name: 'Flutter & Dart',
          experience: '2+ Years',
          description: 'Developing multi-screen native mobile apps with custom painters, slivers, and adaptive layouts.',
          usedIn: 'Habit Tracker, Smart POS Cashier, News App',
        },
        {
          name: 'State Management (GetX & Bloc)',
          experience: '2+ Years',
          description: 'Decoupling reactive state from UI widgets for clean architecture and predictable testing.',
          usedIn: 'All Flutter mobile applications',
        },
        {
          name: 'Offline Storage (SQLite & Hive)',
          experience: '1.5+ Years',
          description: 'Offline-first data caching with automatic synchronization when network reconnects.',
          usedIn: 'Habit Tracker, Retail POS',
        },
      ],
    },
    {
      name: 'Backend & APIs',
      icon: Server,
      description: 'Architecting RESTful API endpoints, request validation pipelines, and authentication systems.',
      items: [
        {
          name: 'Laravel 11',
          experience: '2+ Years',
          description: 'REST API design with Eloquent ORM relationships, Sanctum token authentication, and middleware security.',
          usedIn: 'School Expo Ticketing, Karirku API Backend',
        },
        {
          name: 'RESTful API Architecture',
          experience: '2+ Years',
          description: 'Structured JSON responses, error handling, rate limiting, and HTTP status codes.',
          usedIn: 'Web & mobile backend communication',
        },
        {
          name: 'Midtrans Payment Gateway',
          experience: '1+ Year',
          description: 'Integrating Snap API payment flows for Indonesian QRIS, bank transfers, and automated webhook verification.',
          usedIn: 'Vocational High School Expo & Ticketing',
        },
      ],
    },
    {
      name: 'Database & Tools',
      icon: Database,
      description: 'Designing normalized relational schemas and maintaining collaborative developer workflows.',
      items: [
        {
          name: 'PostgreSQL & MySQL',
          experience: '2+ Years',
          description: '3NF schema normalization, foreign key integrity, indexing, and complex JOIN queries.',
          usedIn: 'All backend databases',
        },
        {
          name: 'Git & GitHub',
          experience: '2.5+ Years',
          description: 'Feature branching, pull requests, semantic commits, and GitHub Actions CI pipelines.',
          usedIn: 'All software repositories',
        },
        {
          name: 'Figma to Code',
          experience: '2+ Years',
          description: 'Translating auto-layout wireframes and design systems into pixel-perfect responsive code.',
          usedIn: 'Web and mobile prototypes',
        },
      ],
    },
  ]

  const activeCategory = categories[activeCategoryIndex]

  return (
    <section
      id="skills"
      aria-label="Technical Skills and Stack"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-6xl mx-auto text-zinc-100"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block">
          Stack &amp; Tools
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Technologies I use to build and ship.
        </h2>
        <p className="text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
          The core languages, frameworks, and databases I rely on for production web and mobile software.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {categories.map((cat, idx) => {
          const isActive = activeCategoryIndex === idx
          const Icon = cat.icon
          return (
            <button
              key={cat.name}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                isActive
                  ? 'bg-zinc-100 text-zinc-900 border-zinc-100 font-semibold shadow-sm'
                  : 'bg-zinc-950/60 hover:bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          )
        })}
      </div>

      {/* Category Active Content Card */}
      <div className="rounded-3xl border border-zinc-800 bg-[#0a0c10] p-6 sm:p-10 shadow-xl space-y-8">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {activeCategory.name}
          </h3>
          <p className="text-sm text-zinc-400 mt-1 font-light">
            {activeCategory.description}
          </p>
        </div>

        {/* Stack Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeCategory.items.map((item) => (
            <div
              key={item.name}
              className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-semibold text-white">{item.name}</h4>
                  <span className="text-xs font-mono text-zinc-500">{item.experience}</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Applied in:</span>
                <span className="text-zinc-300 truncate max-w-[220px]">{item.usedIn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
