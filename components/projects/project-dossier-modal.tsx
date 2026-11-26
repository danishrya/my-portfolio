'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  X,
  Layers,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Database,
  Smartphone,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react'
import { ProjectItem, SITE_CONFIG } from '@/lib/site-config'
import { soundFX } from '@/lib/sound-fx'

interface ProjectDossierModalProps {
  project: ProjectItem | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectDossierModal({
  project,
  isOpen,
  onClose,
}: ProjectDossierModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'benchmark'>('overview')

  if (!isOpen || !project) return null

  const handleClose = () => {
    soundFX.playPop()
    onClose()
  }

  // Dynamic architecture notes based on project
  const getArchitectureSpecs = (slug: string) => {
    switch (slug) {
      case 'karirku':
        return {
          stateManagement: 'GetX Controller dengan RxList & Workers',
          database: 'SQLite (sqflite) untuk offline bookmarks + REST API',
          apiEndpoints: ['GET /api/v1/jobs', 'POST /api/v1/auth', 'GET /api/v1/categories'],
          perfTarget: 'Load time < 350ms, Smooth 60 FPS transitions',
        }
      case 'alla-moda-ecommerce':
        return {
          stateManagement: 'React State + LocalStorage Shopping Cart persistence',
          database: 'Client-side Static Catalog JSON + CDN Assets',
          apiEndpoints: ['Client-side Cart Sync', 'Mock Stripe/Midtrans Checkout'],
          perfTarget: 'Lighthouse Performance 98, Accessibility 100',
        }
      case 'barking-news':
        return {
          stateManagement: 'GetX Reactive State + Dio HTTP Interceptor',
          database: 'Hive NoSQL Box Cache untuk artikel offline',
          apiEndpoints: ['GET /api/v2/top-headlines', 'GET /api/v2/sources'],
          perfTarget: 'Instant zero-lag offline reader, 12MB binary size',
        }
      case 'elibrary-system':
        return {
          stateManagement: 'Laravel 11 Session & Blade UI State',
          database: 'MySQL Relasional (14 Tabel berelasi + Foreign Keys)',
          apiEndpoints: ['POST /circulation/borrow', 'POST /circulation/return', 'GET /catalog'],
          perfTarget: 'Query response < 80ms dengan indexing B-Tree',
        }
      case 'invoice-manager':
        return {
          stateManagement: 'Livewire/Alpine reactive calculator + Laravel',
          database: 'MySQL Transactions (Invoices, Items, Taxes, Customers)',
          apiEndpoints: ['POST /invoices/generate', 'GET /invoices/export-pdf'],
          perfTarget: 'Otomasi pembuatan nota dari 10 menit menjadi 1 klik',
        }
      case 'payroll-system':
        return {
          stateManagement: 'Service Layer Architecture Laravel 11',
          database: 'MySQL Audit Trail (Employees, Salaries, Overtime, Cuts)',
          apiEndpoints: ['POST /payroll/calculate-bulk', 'GET /payroll/slip/{id}'],
          perfTarget: 'Zero human error calculation, cryptographic audit log',
        }
      case 'nextodo':
        return {
          stateManagement: 'GetX Reactive Streams + Haptic Feedback',
          database: 'SQLite Local Tables dengan Auto-increment ID',
          apiEndpoints: ['100% Offline-first local execution'],
          perfTarget: 'Cold start < 200ms di Android spesifikasi rendah',
        }
      case 'event-pass-qr':
        return {
          stateManagement: 'Flutter Camera Controller + Mobile Scanner stream',
          database: 'REST API Auth server + SQLite verification queue',
          apiEndpoints: ['POST /api/v1/ticket/verify', 'GET /api/v1/attendees'],
          perfTarget: 'Waktu verifikasi barcode < 1.2 detik per pengunjung',
        }
      default:
        return {
          stateManagement: 'Standard MVC / Clean Architecture',
          database: 'Relational DB / Local Cache',
          apiEndpoints: ['RESTful standard JSON APIs'],
          perfTarget: 'High responsiveness on mobile devices',
        }
    }
  }

  const specs = getArchitectureSpecs(project.slug)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#121620] border border-amber-300/30 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-300/10 border border-amber-300/30 text-amber-300 font-mono text-[10px] font-bold">
                PLATE {project.plateNumber} · {project.category}
              </span>
              <span className="text-zinc-500 text-xs font-mono">{project.year}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs text-zinc-400 font-sans">{project.subtitle}</p>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dossier Tabs */}
        <div className="flex gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5 font-mono text-xs select-none">
          <button
            onClick={() => {
              soundFX.playPop()
              setActiveTab('overview')
            }}
            className={`flex-1 py-2 rounded-lg text-center transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-amber-300 text-zinc-950 font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            01. Narasi Solusi
          </button>
          <button
            onClick={() => {
              soundFX.playPop()
              setActiveTab('architecture')
            }}
            className={`flex-1 py-2 rounded-lg text-center transition-all cursor-pointer ${
              activeTab === 'architecture'
                ? 'bg-amber-300 text-zinc-950 font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            02. Arsitektur Teknis
          </button>
          <button
            onClick={() => {
              soundFX.playPop()
              setActiveTab('benchmark')
            }}
            className={`flex-1 py-2 rounded-lg text-center transition-all cursor-pointer ${
              activeTab === 'benchmark'
                ? 'bg-amber-300 text-zinc-950 font-bold shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            03. Metrik &amp; Kualitas
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-4 font-sans text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-1.5">
              <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider font-bold block">
                Tantangan Utama (The Problem)
              </span>
              <p className="text-zinc-300 leading-relaxed">{project.challenge}</p>
            </div>

            <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-1.5">
              <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-bold block">
                Solusi Rekayasa (Engineering Solution)
              </span>
              <p className="text-zinc-300 leading-relaxed">{project.solution}</p>
            </div>

            <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-1.5">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold block">
                Dampak &amp; Hasil Nyata (The Impact)
              </span>
              <p className="text-zinc-300 leading-relaxed">{project.impact}</p>
            </div>
          </div>
        )}

        {/* Tab 2: Technical Architecture */}
        {activeTab === 'architecture' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase">State Management:</span>
                <p className="text-zinc-200 font-semibold">{specs.stateManagement}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase">Database &amp; Storage:</span>
                <p className="text-zinc-200 font-semibold">{specs.database}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold block">
                Endpoint API / Layer Data Kunci:
              </span>
              <ul className="space-y-1.5 font-mono text-[11px]">
                {specs.apiEndpoints.map((ep, i) => (
                  <li key={i} className="flex items-center gap-2 text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                    <span>{ep}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">
                Teknologi yang Terintegrasi:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-amber-300/10 border border-amber-300/20 text-amber-300 text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Benchmark & Quality */}
        {activeTab === 'benchmark' && (
          <div className="space-y-4 font-sans text-xs">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Standar Kualitas &amp; Performa</span>
              </div>
              <p className="text-zinc-300 leading-relaxed font-mono text-[11px]">
                {specs.perfTarget}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-center">
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] text-zinc-500 block">Mobile Responsive:</span>
                <span className="text-xs text-white font-bold mt-1 block">Optimal di 360px</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] text-zinc-500 block">Aksesibilitas:</span>
                <span className="text-xs text-white font-bold mt-1 block">WCAG AA Standard</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer Actions */}
        <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick()}
                className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white font-mono text-xs flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            )}

            <a
              href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
                `Halo Danish, saya tertarik dengan arsitektur projek ${project.title} dan ingin berdiskusi.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Tanya via WA</span>
            </a>
          </div>

          <Link
            href={`/proyek/${project.slug}`}
            onClick={() => soundFX.playClick()}
            className="px-5 py-2 rounded-xl bg-amber-300 hover:bg-white text-zinc-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-colors shadow-lg"
          >
            <span>Buka Studi Kasus Lengkap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
