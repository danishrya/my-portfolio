import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Github, ExternalLink } from 'lucide-react'
import Breadcrumbs from '@/components/shared/breadcrumbs'
import { SITE_CONFIG, CATEGORY_LABEL, PROJECTS_DATA } from '@/lib/site-config'
import ProjectInteractiveWidget from '@/components/projects/project-interactive-widget'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const project = PROJECTS_DATA.find((p) => p.slug === slug)
  if (!project) return { title: 'Proyek tidak ditemukan' }
  return {
    title: `${project.title} — Studi kasus`,
    description: `${project.subtitle}. Dibangun dengan ${project.technologies.join(', ')}.`,
    openGraph: {
      title: `${project.title} · Danish Ardyanda`,
      description: project.subtitle,
      images: [project.flyer],
    },
  }
}

const arcadeBtn =
  'inline-flex items-center gap-2 px-5 py-3 bg-amber-300 text-zinc-950 font-pixel text-xs border-2 border-zinc-950 shadow-[4px_4px_0_0_#f4f4f5] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#f4f4f5] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all'

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const i = PROJECTS_DATA.findIndex((p) => p.slug === slug)
  if (i === -1) notFound()

  const project = PROJECTS_DATA[i]
  const prev = PROJECTS_DATA[(i - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length]
  const next = PROJECTS_DATA[(i + 1) % PROJECTS_DATA.length]

  const steps = [
    { label: 'Masalah', text: project.challenge },
    { label: 'Solusi', text: project.solution },
    { label: 'Hasil', text: project.impact },
  ]

  return (
    <div className="relative pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-5xl mx-auto space-y-20 sm:space-y-28">
      <Breadcrumbs items={[{ label: 'Proyek', href: '/proyek' }, { label: project.title }]} />

      {/* Quest header */}
      <header className="space-y-8 -mt-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 bg-amber-300 text-zinc-950 font-pixel text-[11px]">
            quest {String(i + 1).padStart(2, '0')} · clear
          </span>
          <span className="px-2.5 py-1 border border-white/15 text-zinc-300 text-xs">{CATEGORY_LABEL[project.category]}</span>
          <span className="px-2.5 py-1 border border-white/15 text-zinc-400 text-xs">{project.year}</span>
        </div>

        <div className="space-y-4">
          <h1 className="font-bold text-white leading-[0.95] text-[clamp(2.5rem,7vw,5rem)]">{project.title}</h1>
          <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">{project.subtitle}</p>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-y border-white/10 py-5 text-sm">
          <div>
            <dt className="font-pixel text-[10px] text-zinc-500">peran</dt>
            <dd className="text-white">{project.role}</dd>
          </div>
          <div>
            <dt className="font-pixel text-[10px] text-zinc-500">untuk</dt>
            <dd className="text-white">{project.clientType}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="font-pixel text-[10px] text-zinc-500">equipment</dt>
            <dd className="text-white">{project.technologies.join(' · ')}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`${SITE_CONFIG.contacts.whatsappUrl}?text=${encodeURIComponent(
              `Halo Danish, saya baru membaca studi kasus ${project.title} dan ingin ngobrol soal proyek serupa.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={arcadeBtn}
          >
            ▶ mau yang mirip?
          </a>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
              <Github className="w-4 h-4" /> Kode di GitHub
            </a>
          )}
          {project.liveUrl && project.liveUrl !== project.githubUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
              <ExternalLink className="w-4 h-4" /> Buka demo
            </a>
          )}
        </div>
      </header>

      {/* Playable demo */}
      <section aria-label="Coba langsung" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-pixel text-[11px] text-amber-300">mini game</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Coba fiturnya langsung</h2>
          </div>
          <p className="hidden sm:block text-sm text-zinc-500">Ini simulasi, jalan di browser kamu.</p>
        </div>
        <div className="rounded-xl border-2 border-zinc-100 bg-[#0c0e12] p-3 sm:p-5 shadow-[6px_6px_0_0_#fcd34d]">
          <ProjectInteractiveWidget slug={project.slug} flyer={project.flyer} title={project.title} />
        </div>
      </section>

      {/* Quest log: problem -> solution -> result */}
      <section aria-label="Cerita proyek" className="space-y-10">
        <div className="space-y-1">
          <p className="font-pixel text-[11px] text-amber-300">quest log</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Gimana ceritanya</h2>
        </div>
        <ol className="relative space-y-10 pl-12">
          <span aria-hidden className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-white/10" />
          {steps.map((s, k) => (
            <li key={s.label} className="relative">
              <span
                className={`absolute -left-12 top-0 w-8 h-8 flex items-center justify-center font-pixel text-xs border-2 ${
                  k === steps.length - 1 ? 'bg-amber-300 text-zinc-950 border-amber-300' : 'bg-[#0c0e12] text-zinc-300 border-zinc-500'
                }`}
              >
                {k + 1}
              </span>
              <h3 className="text-xl font-medium text-white">{s.label}</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed max-w-2xl">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Screenshot */}
      <section aria-label="Tampilan" className="space-y-5">
        <div className="space-y-1">
          <p className="font-pixel text-[11px] text-amber-300">screenshot</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Tampilannya</h2>
        </div>
        {project.mockupType === 'mobile' ? (
          <div className="mx-auto max-w-xs rounded-[2.5rem] bg-zinc-950 p-3 border-4 border-zinc-700">
            <div className="relative aspect-[9/16] rounded-[2rem] overflow-hidden bg-black">
              <Image src={project.flyer} alt={project.title} fill sizes="320px" className="object-cover object-top" />
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 overflow-hidden bg-zinc-950">
            <div className="px-4 py-2.5 border-b border-white/10 flex gap-1.5" aria-hidden>
              <span className="w-2.5 h-2.5 bg-zinc-700" />
              <span className="w-2.5 h-2.5 bg-zinc-700" />
              <span className="w-2.5 h-2.5 bg-zinc-700" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image src={project.flyer} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 960px" className="object-cover object-top" />
            </div>
          </div>
        )}
      </section>

      {/* Prev / next */}
      <nav aria-label="Proyek lain" className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
        <Link href={`/proyek/${prev.slug}`} className="group space-y-1">
          <span className="font-pixel text-[10px] text-zinc-500 group-hover:text-amber-300">◀ quest sebelumnya</span>
          <span className="block text-white group-hover:underline underline-offset-4">{prev.title}</span>
        </Link>
        <Link href={`/proyek/${next.slug}`} className="group space-y-1 text-right">
          <span className="font-pixel text-[10px] text-zinc-500 group-hover:text-amber-300">quest berikutnya ▶</span>
          <span className="block text-white group-hover:underline underline-offset-4">{next.title}</span>
        </Link>
      </nav>
    </div>
  )
}
