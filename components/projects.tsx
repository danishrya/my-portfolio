'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  ExternalLink,
  Github,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  LayoutGrid,
  Maximize2,
  X,
  Smartphone,
  Globe,
  SlidersHorizontal,
  Check,
  Copy
} from 'lucide-react'

export interface Project {
  id: number
  plateNumber: string
  title: string
  subtitle: string
  category: 'Web' | 'Mobile'
  year: string
  role: string
  architecture: string
  database: string
  description: string
  fullDescription: string
  technologies: string[]
  flyer: string
  githubUrl?: string
  liveUrl?: string
}

const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    plateNumber: '01',
    title: 'Karirku Career Development',
    subtitle: 'Career Discovery & Matching Platform for Vocational Students',
    category: 'Mobile',
    year: '2024',
    role: 'Lead Mobile Engineer',
    architecture: 'Clean MVC & Reactive State',
    database: 'SQLite & Cloud REST API',
    description: 'Mobile career development platform to help Indonesian vocational students and graduates discover career paths, apply to verified company openings, and track certification progress.',
    fullDescription: 'Karirku is an end-to-end career development application designed to bridge students with employment opportunities. Built with Flutter, it features dynamic job listings, professional profile building, skill certification tracking, achievement showcasing, and career training modules with seamless real-time search.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST API', 'SQLite'],
    flyer: '/image/karirku.png',
    githubUrl: 'https://github.com/danishrya/karirku_application.git',
    liveUrl: 'https://github.com/danishrya/karirku_application',
  },
  {
    id: 2,
    plateNumber: '02',
    title: 'Alla Moda Fashion E-Commerce',
    subtitle: 'High-Performance Frontend Storefront & Shopping Catalog',
    category: 'Web',
    year: '2024',
    role: 'Frontend UI/UX Engineer',
    architecture: 'Component Architecture & Responsive Layout',
    database: 'Local Storage State Sync',
    description: 'Modern e-commerce fashion marketplace featuring a clean, responsive layout, dynamic product discovery catalog, and intuitive shopping bag checkout.',
    fullDescription: 'Built a responsive e-commerce web platform emphasizing performance and accessibility. Includes curated product listings, responsive filter navigation, shopping cart interactions, and a clean checkout flow optimized for desktop and mobile viewports.',
    technologies: ['Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
    flyer: '/image/flyer-danish.png',
    githubUrl: 'https://github.com/danishrya/tailwind.e-commerce-punya-danish.git',
    liveUrl: 'https://github.com/danishrya/tailwind.e-commerce-punya-danish',
  },
  {
    id: 3,
    plateNumber: '03',
    title: 'E-Library Digital System',
    subtitle: 'Book Catalog & Borrowing Administration Platform',
    category: 'Web',
    year: '2024',
    role: 'Full-Stack Developer',
    architecture: 'Laravel MVC & Blade Templating',
    database: 'MySQL Relational Schema',
    description: 'A full-featured digital library platform enabling users to browse book collections, borrow titles, and track reading histories with role-based access control.',
    fullDescription: 'Full-featured web-based digital library system designed with Laravel. Enables readers to search catalogues, manage book loans, and monitor return deadlines. Features user authentication, administrative catalog management, and structured relational database schemas.',
    technologies: ['Laravel 11', 'PHP', 'MySQL', 'Tailwind CSS', 'Blade'],
    flyer: '/image/Promotional_Graphic.jpg',
    githubUrl: 'https://github.com/danishrya/library-laravel.git',
    liveUrl: 'https://github.com/danishrya/library-laravel',
  },
  {
    id: 4,
    plateNumber: '04',
    title: 'Business Invoice Manager',
    subtitle: 'Commercial Billing & Invoicing Automation',
    category: 'Web',
    year: '2025',
    role: 'Full-Stack Web Engineer',
    architecture: 'RESTful API & Service Repository',
    database: 'MySQL & Transaction Ledger',
    description: 'Web-based invoice automation application providing customizable templates, automatic numbering, payment status tracking, and financial records.',
    fullDescription: 'Engineered a business invoice application to streamline client billing. Includes dynamic invoice generation, payment status tracking (Paid, Unpaid, Pending), tax calculation, and financial summary reporting with secure relational database storage.',
    technologies: ['Laravel 11', 'PHP', 'Tailwind CSS', 'MySQL'],
    flyer: '/image/flyer-invoice.png',
    githubUrl: 'https://github.com/danishrya/invoice-finalproject.git',
    liveUrl: 'https://github.com/danishrya/invoice-finalproject',
  },
  {
    id: 5,
    plateNumber: '05',
    title: 'Payroll & HR System',
    subtitle: 'Automated Employee Salary & Tax Calculation System',
    category: 'Web',
    year: '2024',
    role: 'Backend & Systems Architect',
    architecture: 'Modular Monolith & RBAC',
    database: 'MySQL & Audit Logs',
    description: 'Comprehensive web-based payroll system designed to automate monthly salary calculations, allowance deductions, and digital pay stub generation.',
    fullDescription: 'Automated payroll and human resources management web app built for organizations. Supports multi-tiered employee data, automatic tax and bonus calculation, dynamic pay stub generation, and secure historical payment logs.',
    technologies: ['Laravel 11', 'PHP', 'MySQL', 'Tailwind CSS'],
    flyer: '/image/flyer-payroll.png',
    githubUrl: 'https://github.com/danishrya',
    liveUrl: 'https://github.com/danishrya',
  },
  {
    id: 6,
    plateNumber: '06',
    title: 'Barking News Mobile',
    subtitle: 'Real-Time News Reader & Curated Topic Feed',
    category: 'Mobile',
    year: '2024',
    role: 'Flutter Mobile Engineer',
    architecture: 'Clean Architecture with Dio & GetX',
    database: 'Hive Local Offline Cache',
    description: 'Mobile news application delivering real-time news updates with topic categorization, bookmarking, and responsive article layouts.',
    fullDescription: 'A mobile news platform delivering trending stories with speed and precision. Features category-based filtering, instant keyword search, offline article bookmarking, and a distraction-free reading typography engineered in Flutter.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST API', 'Dio'],
    flyer: '/image/barking-news.png',
    githubUrl: 'https://github.com/danishrya/news_app.git',
    liveUrl: 'https://github.com/danishrya/news_app',
  },
  {
    id: 7,
    plateNumber: '07',
    title: 'NexToDo Productivity Companion',
    subtitle: 'Distraction-Free Task & Schedule Planner',
    category: 'Mobile',
    year: '2025',
    role: 'Mobile UI/UX Developer',
    architecture: 'Reactive State & Local Persistence',
    database: 'Async Storage & SQLite',
    description: 'Productivity-focused daily task manager designed to organize activities, set schedule deadlines, and monitor completion progress in a distraction-free UI.',
    fullDescription: 'NexToDo is a task management application engineered for daily focus and productivity. Users can group tasks by priority, set due dates, search archived tasks, and track streak metrics with local persistent caching.',
    technologies: ['Flutter', 'Dart', 'GetX', 'HTTP', 'Local Storage'],
    flyer: '/image/flyer-todo.png',
    githubUrl: 'https://github.com/danishrya/todo_final.git',
    liveUrl: 'https://github.com/danishrya/todo_final',
  },
  {
    id: 8,
    plateNumber: '08',
    title: 'Event Pass & QR Scanner',
    subtitle: 'On-Site Admission Tracking & QR Verification',
    category: 'Mobile',
    year: '2025',
    role: 'Lead Systems Developer',
    architecture: 'Hardware Camera Scanner & Sync',
    database: 'Real-time WebSocket & SQLite',
    description: 'Event pass issuance and on-site entrance verification system with camera QR code scanning and real-time attendee admission tracking.',
    fullDescription: 'Mobile ticket verification solution built for campus events and exhibitions. Enables event organizers to validate digital passes using smartphone camera scanners, prevent duplicate admissions, and sync check-in data in real-time.',
    technologies: ['Flutter', 'Dart', 'Mobile Scanner', 'REST API', 'GetX'],
    flyer: '/image/@dnishrya.png',
    githubUrl: 'https://github.com/danishrya/todo_final.git',
    liveUrl: 'https://github.com/danishrya/todo_final',
  },
]

// Realistic Wooden Clothespin (Jepit Jemuran Kayu) SVG Component
function WoodenClothesPeg({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="40"
      viewBox="0 0 20 40"
      className={`overflow-visible pointer-events-none ${className}`}
      style={{ filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.5))' }}
    >
      <defs>
        <linearGradient id="woodPegGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bf946e" />
          <stop offset="35%" stopColor="#dfba96" />
          <stop offset="70%" stopColor="#cf9f74" />
          <stop offset="100%" stopColor="#9a6e46" />
        </linearGradient>
        <linearGradient id="pegMetalSpring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Top Handles */}
      <path d="M 3 2 Q 3 1, 5 1 L 8 1 Q 9 1, 9 2 L 9 15 L 3 15 Z" fill="url(#woodPegGrad)" />
      <path d="M 11 2 Q 11 1, 12 1 L 15 1 Q 17 1, 17 2 L 17 15 L 11 15 Z" fill="url(#woodPegGrad)" />

      {/* Metal Spring Coil */}
      <rect x="2" y="14" width="16" height="6.5" rx="2" fill="url(#pegMetalSpring)" stroke="#334155" strokeWidth="0.8" />
      <line x1="5" y1="17.25" x2="15" y2="17.25" stroke="#cbd5e1" strokeWidth="1" />
      <line x1="7" y1="14" x2="7" y2="20.5" stroke="#475569" strokeWidth="0.8" />
      <line x1="13" y1="14" x2="13" y2="20.5" stroke="#475569" strokeWidth="0.8" />

      {/* Wire Clamp Groove */}
      <ellipse cx="10" cy="21" rx="2" ry="1.2" fill="#0f172a" />

      {/* Lower Clamping Jaws */}
      <path d="M 3.5 21 L 9 21 L 9 38 Q 9 39, 7.5 39 L 5 39 Q 3.5 39, 3.5 38 Z" fill="url(#woodPegGrad)" />
      <path d="M 11 21 L 16.5 21 L 16.5 38 Q 16.5 39, 15 39 L 12.5 39 Q 11 39, 11 38 Z" fill="url(#woodPegGrad)" />

      {/* Soft Wood Bevel Lines */}
      <line x1="6" y1="2" x2="6" y2="14" stroke="rgba(255,255,255,0.3)" strokeWidth="0.7" />
      <line x1="6" y1="22" x2="6" y2="38" stroke="rgba(255,255,255,0.25)" strokeWidth="0.7" />
    </svg>
  )
}

export default function Projects() {
  const [viewMode, setViewMode] = useState<'clothesline' | 'grid'>('clothesline')
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filterTab, setFilterTab] = useState<'All' | 'Web' | 'Mobile'>('All')
  const [copied, setCopied] = useState(false)

  const lineContainerRef = useRef<HTMLDivElement>(null)
  const isDraggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragCurrentXRef = useRef(0)

  const projects = PROJECTS_DATA
  const filteredProjects =
    filterTab === 'All'
      ? projects
      : projects.filter((p) => p.category === filterTab)

  const activeProject = projects[activeIndex] || projects[0]

  // Navigation handlers
  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0))
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === 'Escape') setSelectedProject(null)
        if (e.key === 'ArrowRight') {
          const nextIdx = (selectedProject.id % projects.length) + 1
          setSelectedProject(projects.find((p) => p.id === nextIdx) || null)
        }
        if (e.key === 'ArrowLeft') {
          const prevIdx =
            selectedProject.id === 1 ? projects.length : selectedProject.id - 1
          setSelectedProject(projects.find((p) => p.id === prevIdx) || null)
        }
        return
      }

      if (viewMode === 'clothesline') {
        if (e.key === 'ArrowLeft') handlePrev()
        if (e.key === 'ArrowRight') handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject, viewMode, activeIndex, projects])

  // Mouse wheel scroll to advance line
  const handleWheel = (e: React.WheelEvent) => {
    if (viewMode !== 'clothesline' || selectedProject) return
    if (Math.abs(e.deltaY) > 30 || Math.abs(e.deltaX) > 30) {
      if (e.deltaY > 0 || e.deltaX > 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  // Touch & Pointer Drag mechanics along the line
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true
    dragStartXRef.current = e.clientX
    dragCurrentXRef.current = e.clientX
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    dragCurrentXRef.current = e.clientX
  }

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    const diff = dragStartXRef.current - dragCurrentXRef.current
    if (diff > 50) {
      handleNext()
    } else if (diff < -50) {
      handlePrev()
    }
  }

  const handleCopyLink = (url?: string) => {
    if (!url) return
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Preset 3D Clothesline trajectory slots along diagonal perspective wire
  // Runs from bottom-left up to top-right receding in depth (Farline Framer style)
  const getSlotStyle = (offset: number) => {
    // Offset 0: Primary focused print (Front, large, fully clear)
    if (offset === 0) {
      return {
        transform: 'translate3d(0px, 0px, 0px) scale(1) rotate(-1.5deg)',
        zIndex: 40,
        opacity: 1,
        pointerEvents: 'auto' as const,
      }
    }
    // Offset > 0: Prints hanging in line receding into the distance
    if (offset === 1) {
      return {
        transform: 'translate3d(240px, -70px, 0px) scale(0.83) rotate(-0.5deg)',
        zIndex: 35,
        opacity: 0.95,
        pointerEvents: 'auto' as const,
      }
    }
    if (offset === 2) {
      return {
        transform: 'translate3d(450px, -135px, 0px) scale(0.68) rotate(0.5deg)',
        zIndex: 30,
        opacity: 0.88,
        pointerEvents: 'auto' as const,
      }
    }
    if (offset === 3) {
      return {
        transform: 'translate3d(630px, -190px, 0px) scale(0.55) rotate(1.2deg)',
        zIndex: 25,
        opacity: 0.75,
        pointerEvents: 'auto' as const,
      }
    }
    if (offset === 4) {
      return {
        transform: 'translate3d(780px, -235px, 0px) scale(0.44) rotate(1.8deg)',
        zIndex: 20,
        opacity: 0.6,
        pointerEvents: 'auto' as const,
      }
    }
    if (offset === 5) {
      return {
        transform: 'translate3d(900px, -270px, 0px) scale(0.35) rotate(2.2deg)',
        zIndex: 15,
        opacity: 0.45,
        pointerEvents: 'auto' as const,
      }
    }
    if (offset >= 6) {
      return {
        transform: 'translate3d(1000px, -300px, 0px) scale(0.28) rotate(2.5deg)',
        zIndex: 10,
        opacity: 0,
        pointerEvents: 'none' as const,
      }
    }
    // Offset < 0: Prints that moved past the viewer to the left
    if (offset === -1) {
      return {
        transform: 'translate3d(-240px, 75px, 0px) scale(1.15) rotate(-3deg)',
        zIndex: 45,
        opacity: 0,
        pointerEvents: 'none' as const,
      }
    }
    return {
      transform: 'translate3d(-400px, 150px, 0px) scale(1.3) rotate(-4deg)',
      zIndex: 5,
      opacity: 0,
      pointerEvents: 'none' as const,
    }
  }

  return (
    <section
      id="projects"
      aria-label="Portfolio Projects"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto text-zinc-100 relative z-10 select-none"
    >
      {/* ================= HEADER SECTION (FARLINE STYLE) ================= */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono tracking-widest text-sky-400 uppercase">
              ✦ CLOTHESLINE EXHIBITION
            </span>
            <span className="text-xs font-mono text-zinc-500">8 WORKS HUNG</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white">
            FARLINE ARCHIVE
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 font-light max-w-xl leading-relaxed">
            Fullstack &amp; Mobile engineering work. Eight production prints, hung on one line running away from you.
          </p>
        </div>

        {/* Right Controls: Counter & View Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Active Plate Counter (01 - 08 Farline pill) */}
          <div className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono font-bold tracking-widest text-zinc-200 shadow-sm">
            {activeProject.plateNumber} — 08
          </div>

          {/* Prev / Next Buttons */}
          {viewMode === 'clothesline' && (
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-full p-1 shadow-sm">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Project"
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Project"
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Toggle View Mode: 3D Clothesline vs Classic Grid */}
          <div className="flex items-center rounded-full bg-zinc-900 border border-zinc-800 p-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setViewMode('clothesline')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'clothesline'
                  ? 'bg-sky-500 text-black font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>3D Line</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'grid'
                  ? 'bg-sky-500 text-black font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= VIEW MODE 1: 3D CLOTHESLINE EXHIBITION ================= */}
      {viewMode === 'clothesline' ? (
        <div
          ref={lineContainerRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative w-full h-[520px] sm:h-[600px] rounded-3xl bg-[#090b10] border border-zinc-800/80 overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing"
          style={{ perspective: 1400 }}
        >
          {/* Background Ambient Depth Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle 600px at 75% 25%, rgba(56, 189, 248, 0.07), transparent 70%)',
            }}
          />

          {/* Diagonal Hanging Cable / Clothesline Wire (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
            {/* The Main Steel Cable */}
            <path
              d="M -50 480 Q 520 250, 1400 35"
              fill="none"
              stroke="#64748b"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Subtle Cable Core Highlight */}
            <path
              d="M -50 480 Q 520 250, 1400 35"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>

          {/* Active Project Meta Info (Floating on Left of the line) */}
          <div className="absolute top-8 left-8 sm:left-12 z-30 max-w-sm pointer-events-none">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold block mb-1">
              PLATE {activeProject.plateNumber} · {activeProject.category.toUpperCase()}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 font-light line-clamp-2">
              {activeProject.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 mt-3 pointer-events-auto">
              {activeProject.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300"
                >
                  {tech}
                </span>
              ))}
              <button
                type="button"
                onClick={() => setSelectedProject(activeProject)}
                className="ml-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-500 hover:bg-sky-400 text-black text-xs font-bold font-mono transition-all cursor-pointer shadow-[0_0_15px_rgba(56,189,248,0.35)]"
              >
                <span>Inspect</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* 3D Hanging Prints Staged Along the Diagonal Line */}
          <div className="absolute left-[12%] sm:left-[18%] bottom-[12%] w-[320px] sm:w-[420px] aspect-[16/10] z-20">
            {projects.map((project, i) => {
              const offset = i - activeIndex
              const slot = getSlotStyle(offset)
              const isActive = offset === 0

              return (
                <div
                  key={project.id}
                  onClick={() => {
                    if (isActive) {
                      setSelectedProject(project)
                    } else {
                      setActiveIndex(i)
                    }
                  }}
                  className="absolute inset-0 transition-all duration-500 ease-out group cursor-pointer will-change-transform"
                  style={{
                    transform: slot.transform,
                    zIndex: slot.zIndex,
                    opacity: slot.opacity,
                    pointerEvents: slot.pointerEvents,
                  }}
                >
                  {/* Two Wooden Clothespins (Clamping the card top to the line) */}
                  <div className="absolute -top-7 left-12 z-30 transition-transform group-hover:-translate-y-1">
                    <WoodenClothesPeg />
                  </div>
                  <div className="absolute -top-7 right-12 z-30 transition-transform group-hover:-translate-y-1">
                    <WoodenClothesPeg />
                  </div>

                  {/* The Hanging Print Frame (Fine Art / Museum Exhibition Matte Frame) */}
                  <div className="relative w-full h-full rounded-2xl p-2.5 sm:p-3 bg-[#ece8df] border-2 border-[#dfd9cc] shadow-[0_30px_60px_rgba(0,0,0,0.85)] group-hover:shadow-[0_35px_70px_rgba(56,189,248,0.25)] transition-shadow duration-300 overflow-hidden flex flex-col justify-between">
                    {/* Realistic Paper Texture Grain */}
                    <div
                      className="absolute inset-0 opacity-[0.04] pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
                        backgroundSize: '4px 4px',
                      }}
                    />

                    {/* Project Flyer Screenshot */}
                    <div className="relative w-full h-[78%] rounded-xl overflow-hidden bg-zinc-950 border border-black/10">
                      <Image
                        src={project.flyer}
                        alt={project.title}
                        fill
                        unoptimized
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <span className="text-[11px] font-mono text-white font-medium flex items-center gap-1 drop-shadow">
                          <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                          <span>Klik untuk lihat detail</span>
                        </span>
                      </div>
                    </div>

                    {/* Bottom Print Label */}
                    <div className="flex items-center justify-between pt-1 px-1 text-black">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-extrabold tracking-wider">
                          PLATE {project.plateNumber}
                        </span>
                        <span className="text-[11px] font-medium truncate max-w-[170px] sm:max-w-[220px]">
                          {project.title}
                        </span>
                      </div>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/10 text-black/80 font-semibold uppercase">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom Floating Navigation Pill (Farline style) */}
          <div className="absolute bottom-6 inset-x-0 flex justify-center z-30 pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-4 px-5 py-2.5 rounded-full bg-zinc-950/90 border border-zinc-800 shadow-xl backdrop-blur-md text-xs font-mono text-zinc-300">
              <button
                type="button"
                onClick={handlePrev}
                className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <span className="text-zinc-600">·</span>

              <span className="text-sky-400 font-semibold">
                Scroll atau Drag untuk jelajah
              </span>

              <span className="text-zinc-600">·</span>

              <button
                type="button"
                onClick={handleNext}
                className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ================= VIEW MODE 2: CLASSIC GRID VIEW ================= */
        <div className="space-y-8">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 pb-2">
            {(['All', 'Web', 'Mobile'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  filterTab === tab
                    ? 'bg-sky-500 text-black font-semibold shadow-sm'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {tab === 'All' ? 'All Works (8)' : `${tab} Apps (${projects.filter((p) => p.category === tab).length})`}
              </button>
            ))}
          </div>

          {/* Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="p-5 rounded-3xl bg-[#0a0c10] border border-zinc-800 hover:border-zinc-700 transition-all shadow-xl group cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                  <Image
                    src={project.flyer}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/10 text-[10px] font-mono text-zinc-200">
                    PLATE {project.plateNumber}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-sky-400 font-semibold uppercase">
                      {project.category} · {project.year}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {project.role}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-2 font-light">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-900">
                  {project.technologies.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-zinc-900 text-[10px] font-mono text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="ml-auto text-xs font-mono text-sky-400 group-hover:translate-x-1 transition-transform">
                    Inspect ➔
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= FARLINE DETAIL DOSSIER VIEW (MODAL) ================= */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#090b10] border border-zinc-800 shadow-2xl p-6 sm:p-10 text-zinc-100">
            {/* Top Bar: Back Button & Counter */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-5 mb-8">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Clothesline</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
                  PLATE {selectedProject.plateNumber} — 08
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dossier Grid (Modeled after Farline /work detail) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Huge Number, Narrative & Specs Table (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-7xl sm:text-8xl font-black text-white/90 tracking-tighter block leading-none select-none">
                    {selectedProject.plateNumber}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1.5 leading-relaxed">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed border-t border-zinc-800 pt-4">
                  {selectedProject.fullDescription}
                </p>

                {/* Specs Table (Farline Style) */}
                <div className="border-t border-zinc-800 pt-4 space-y-2.5 text-xs font-mono">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                    <span className="text-zinc-500 uppercase">CATEGORY</span>
                    <span className="text-zinc-200 font-semibold">{selectedProject.category} Application</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                    <span className="text-zinc-500 uppercase">ROLE</span>
                    <span className="text-zinc-200">{selectedProject.role}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                    <span className="text-zinc-500 uppercase">YEAR</span>
                    <span className="text-zinc-200">{selectedProject.year}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                    <span className="text-zinc-500 uppercase">ARCHITECTURE</span>
                    <span className="text-zinc-200">{selectedProject.architecture}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                    <span className="text-zinc-500 uppercase">DATA STORE</span>
                    <span className="text-zinc-200">{selectedProject.database}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 space-y-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(56,189,248,0.35)] cursor-pointer"
                    >
                      <Github className="w-4 h-4" />
                      <span>Inspect Source Code ➔</span>
                    </a>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(selectedProject.githubUrl)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-zinc-400" />
                          <span>Copy Repo Link</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const nextId = (selectedProject.id % projects.length) + 1
                        setSelectedProject(projects.find((p) => p.id === nextId) || null)
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Next Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Large Exhibition Artwork Display (7 cols) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black border-2 border-zinc-800 shadow-2xl">
                  <Image
                    src={selectedProject.flyer}
                    alt={selectedProject.title}
                    fill
                    unoptimized
                    priority
                    className="object-contain bg-zinc-950"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-1">
                  <span>
                    PLATE {selectedProject.plateNumber} — {selectedProject.title.toUpperCase()}
                  </span>
                  <span>VERIFIED IDN CODEBASE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
