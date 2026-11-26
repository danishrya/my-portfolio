'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  ArrowUpRight,
  Send,
  Check,
  Copy,
  MapPin,
  ArrowUp,
  MessageSquare,
  Disc3,
  Sparkles,
  Heart,
  MessageCircle,
  User,
  Clock
} from 'lucide-react'

interface GuestComment {
  id: string
  name: string
  avatar: string
  message: string
  timestamp: string
  likes: number
}

const DEFAULT_COMMENTS: GuestComment[] = [
  {
    id: 'c1',
    name: 'Fari Yusuf',
    avatar: '🚀',
    message: 'Portofolionya gokil parah bro! ID card lanyard 3D-nya bisa di-drag dan di-flip halus banget 🔥 Semangat terus!',
    timestamp: '2 jam yang lalu',
    likes: 12,
  },
  {
    id: 'c2',
    name: 'Rian Pratama',
    avatar: '⚡',
    message: 'Kombinasi Flutter + Next.js 16 + Laravel 11-nya mantap. Jarang siswa SMK portofolionya se-detail dan se-clean ini!',
    timestamp: '5 jam yang lalu',
    likes: 8,
  },
  {
    id: 'c3',
    name: 'Alya Putri',
    avatar: '🎧',
    message: 'Music Loungenya aesthetic banget, piringan vinyl-nya bisa ditarik keluar dari cover. Keren parah Danish!',
    timestamp: 'Kemarin',
    likes: 15,
  },
  {
    id: 'c4',
    name: 'Budi Santoso',
    avatar: '💻',
    message: 'Salam dari sesama dev! Bangga liat anak IDN Boarding School karyanya sebagus ini. Sukses terus!',
    timestamp: '2 hari yang lalu',
    likes: 6,
  },
]

const AVATAR_OPTIONS = ['🚀', '💻', '⚡', '🎧', '👾', '🔥', '✨', '☕']

export default function Contact() {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Web Development (Next.js / Laravel)',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Guestbook Comment State
  const [comments, setComments] = useState<GuestComment[]>(DEFAULT_COMMENTS)
  const [selectedAvatar, setSelectedAvatar] = useState('🚀')
  const [guestName, setGuestName] = useState('')
  const [guestMessage, setGuestMessage] = useState('')
  const [commentSuccess, setCommentSuccess] = useState(false)
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({})

  // Load comments from localStorage on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem('danish_portfolio_comments')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setComments(parsed)
        }
      }
    } catch {
      // Fallback to default
    }
  }, [])

  const emailAddress = 'danishardyanda@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          topic: 'Web Development (Next.js / Laravel)',
          message: '',
        })
      }, 3000)
    }, 600)
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!guestName.trim() || !guestMessage.trim()) return

    const newComment: GuestComment = {
      id: 'c_' + Date.now(),
      name: guestName.trim(),
      avatar: selectedAvatar,
      message: guestMessage.trim(),
      timestamp: 'Baru saja',
      likes: 1,
    }

    const updated = [newComment, ...comments]
    setComments(updated)
    try {
      localStorage.setItem('danish_portfolio_comments', JSON.stringify(updated))
    } catch {
      // Storage unavailable
    }

    setGuestName('')
    setGuestMessage('')
    setCommentSuccess(true)
    setTimeout(() => setCommentSuccess(false), 3500)
  }

  const handleToggleLike = (id: string) => {
    const isLiked = likedComments[id]
    setLikedComments((prev) => ({ ...prev, [id]: !isLiked }))
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, likes: c.likes + (isLiked ? -1 : 1) } : c
      )
    )
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="contact"
      aria-label="Contact Muhammad Danish Ardyanda"
      className="py-24 sm:py-32 px-4 sm:px-8 max-w-6xl mx-auto text-zinc-100 relative z-10"
    >
      {/* Section Header styled like TikTok Video Frame 7 */}
      <div className="space-y-3 mb-14 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-mono text-sky-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CONTACT &amp; GUESTBOOK</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Hubungi Saya &amp; Tinggalkan Pesan
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
          Punya ide projek, tawaran magang, atau sekadar ingin menyapa? Kamu bisa kirim pesan langsung atau tulis komentar kamu di guestbook interaktif di bawah!
        </p>
      </div>

      {/* Main Two-Column Contact Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* LEFT COLUMN: Contact Form & FIND ME Social Cards (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Kirim Pesan Direct Message Form */}
          <form
            onSubmit={handleSubmitContact}
            className="p-6 sm:p-8 rounded-3xl border border-zinc-800/80 bg-[#0a0c10] shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Mail className="w-5 h-5 text-sky-400" />
                  <span>Kirim Pesan</span>
                </h3>
                <p className="text-xs text-zinc-400 font-light">
                  Kirimkan detail pesanmu langsung ke email saya.
                </p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                Direct Inbox
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-mono text-zinc-400 block">
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Masukkan nama Anda..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/30 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-mono text-zinc-400 block">
                  Alamat Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/30 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="topic" className="text-xs font-mono text-zinc-400 block">
                  Kategori
                </label>
                <select
                  id="topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white text-sm focus:outline-none focus:border-sky-500/60 transition-all cursor-pointer"
                >
                  <option value="Web Development (Next.js / Laravel)">Web Application (Next.js / Laravel)</option>
                  <option value="Mobile App (Flutter)">Mobile App Development (Flutter)</option>
                  <option value="Internship / Work Opportunity">Peluang Magang / Kolaborasi</option>
                  <option value="Workshop & Mentorship">Workshop &amp; Technical Mentorship</option>
                  <option value="General Conversation">Diskusi &amp; Networking</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-mono text-zinc-400 block">
                  Pesan
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Ceritakan ide, kebutuhan projek, atau pertanyaan Anda..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/30 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.3)] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Mengirim...</span>
                ) : submitted ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Pesan Terkirim! Terima kasih</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Pesan</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* FIND ME Cards (Styled like TikTok Frame 7) */}
          <div className="p-6 rounded-3xl border border-zinc-800/80 bg-[#0a0c10] shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1.5">
                <span>✦ FIND ME</span>
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-[11px] font-mono text-zinc-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              >
                {copied ? (
                  <span className="text-emerald-400">Email Disalin!</span>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Instagram Card */}
              <a
                href="https://instagram.com/danishrya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-800/80 hover:border-pink-500/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-sm">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-pink-400 transition-colors">
                      Instagram
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono">@danishrya</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-pink-400 transition-colors" />
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/danishrya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-800/80 hover:border-sky-500/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white shadow-sm">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-sky-400 transition-colors">
                      GitHub
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono">danishrya</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-sky-400 transition-colors" />
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://linkedin.com/in/danishrya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-800/80 hover:border-blue-500/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">
                      LinkedIn
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono">danishrya</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
              </a>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/6287723759905"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-800/80 hover:border-emerald-500/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      WhatsApp
                    </p>
                    <p className="text-[10px] text-zinc-400 font-mono">+62 812...</p>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
              </a>
            </div>

            {/* Music Lounge Quick Banner */}
            <Link
              href="/music"
              className="p-3.5 rounded-2xl border border-zinc-800/90 bg-gradient-to-r from-zinc-900/80 to-zinc-900/40 hover:border-sky-500/40 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:rotate-45 transition-transform duration-300">
                  <Disc3 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Music Lounge</p>
                  <p className="text-[10px] text-zinc-400 font-light">Koleksi piringan hitam vinyl &amp; playlist santai</p>
                </div>
              </div>
              <span className="text-xs font-mono text-sky-400 group-hover:translate-x-1 transition-transform">
                Buka ➔
              </span>
            </Link>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Guestbook / Kirim Komentar (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Guestbook Form */}
          <div className="p-6 sm:p-8 rounded-3xl border border-zinc-800/80 bg-[#0a0c10] shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-indigo-400" />
                  <span>Kirim Komentar</span>
                </h3>
                <p className="text-xs text-zinc-400 font-light">
                  Tinggalkan jejak, impresi, atau masukan di portofolio ini.
                </p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                Live Guestbook
              </span>
            </div>

            <form onSubmit={handleSubmitComment} className="space-y-4">
              
              {/* Avatar Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-zinc-400 block">
                  Pilih Avatar Kamu:
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_OPTIONS.map((avatar) => (
                    <button
                      key={avatar}
                      type="button"
                      onClick={() => setSelectedAvatar(avatar)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-base transition-all cursor-pointer ${
                        selectedAvatar === avatar
                          ? 'bg-sky-500/20 border-2 border-sky-400 scale-110 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                          : 'bg-zinc-900 border border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="guestName" className="text-xs font-mono text-zinc-400 block">
                  Nama Kamu
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">
                    {selectedAvatar}
                  </div>
                  <input
                    id="guestName"
                    type="text"
                    required
                    placeholder="Nama atau alias..."
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                  />
                </div>
              </div>

              {/* Comment Input */}
              <div className="space-y-1.5">
                <label htmlFor="guestMessage" className="text-xs font-mono text-zinc-400 block">
                  Pesan Komentar
                </label>
                <textarea
                  id="guestMessage"
                  required
                  rows={3}
                  placeholder="Ketik komentar kamu di sini..."
                  value={guestMessage}
                  onChange={(e) => setGuestMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                />
              </div>

              {commentSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 animate-fadeIn">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Komentar kamu berhasil ditambahkan ke daftar!</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              >
                <span>Kirim Komentar</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Comment Stream Feed */}
          <div className="p-6 rounded-3xl border border-zinc-800/80 bg-[#0a0c10] shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-medium flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                <span>Semua Komentar ({comments.length})</span>
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                Terbaru
              </span>
            </div>

            {/* Scrollable Comments List */}
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {comments.map((comment) => {
                const isLiked = likedComments[comment.id]
                return (
                  <div
                    key={comment.id}
                    className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/70 hover:border-zinc-700/80 transition-all space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-sm">
                          {comment.avatar}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white leading-none">
                            {comment.name}
                          </p>
                          <p className="text-[10px] text-zinc-500 font-mono mt-0.5 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            <span>{comment.timestamp}</span>
                          </p>
                        </div>
                      </div>

                      {/* Like button */}
                      <button
                        type="button"
                        onClick={() => handleToggleLike(comment.id)}
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                          isLiked
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                            : 'bg-zinc-800/60 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800'
                        }`}
                      >
                        <Heart className={`w-3 h-3 ${isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
                        <span>{comment.likes}</span>
                      </button>
                    </div>

                    <p className="text-xs text-zinc-300 font-light leading-relaxed pl-9">
                      {comment.message}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Footer Bar */}
      <div className="pt-8 border-t border-zinc-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Muhammad Danish Ardyanda · SMK IDN Boarding School</span>
        </div>

        <div className="flex items-center gap-4">
          <span>Bogor, Jawa Barat · 2026</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
