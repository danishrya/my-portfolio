export interface NavItem {
  label: string
  href: string
  badge?: string
}

export interface ProjectItem {
  id: number
  slug: string
  plateNumber: string
  title: string
  subtitle: string
  clientType: string
  category: 'Mobile App' | 'Web App' | 'Fullstack' | 'Slicing UI'
  year: string
  role: string
  challenge: string
  solution: string
  impact: string
  technologies: string[]
  flyer: string
  liveUrl?: string
  githubUrl?: string
  mockupType: 'desktop' | 'mobile'
  featured?: boolean
}

export interface SkillCategory {
  title: string
  description: string
  skills: {
    name: string
    level: string
    note: string
    projectsUsed: string[]
  }[]
}

export interface ExperienceItem {
  period: string
  role: string
  organization: string
  description: string
  highlights: string[]
}

export interface ServiceOffering {
  id: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  estimatedDays: string
  idealFor: string
}

export const SITE_CONFIG = {
  name: 'Muhammad Danish Ardyanda',
  shortName: 'Danish Ardyanda',
  nickname: 'Danish',
  wordmark: 'DANISH ARDYANDA',
  title: 'Muhammad Danish Ardyanda — Web & Mobile App Developer',
  description:
    'Portofolio Muhammad Danish Ardyanda, web & mobile developer dari SMK IDN Boarding School yang sedang magang di Antaloka Mitra Solusi. Next.js, Flutter, Laravel.',
  url: 'https://danishardyanda.my.id',
  contacts: {
    whatsappNumber: '6287723759905',
    whatsappFormatted: '+62 877-2375-9905',
    whatsappUrl: 'https://wa.me/6287723759905',
    instagram: '@danishrya',
    instagramUrl: 'https://instagram.com/danishrya',
    github: 'danishrya',
    githubUrl: 'https://github.com/danishrya',
    linkedin: 'danishrya',
    linkedinUrl: 'https://linkedin.com/in/danishrya',
    email: 'danishardyanda@gmail.com',
    location: 'Bogor / Jonggol & Terbuka Remote',
    school: 'SMK IDN Boarding School',
    status: 'Magang di Antaloka Mitra Solusi · terbuka untuk freelance',
  },
  navItems: [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Proyek', href: '/proyek' },
    { label: 'Musik', href: '/music' },
    { label: 'Kontak', href: '/#ngobrol' },
  ] as NavItem[],
}

// Plain-language labels for visitors who don't know "Fullstack" or "Web App"
export const CATEGORY_LABEL: Record<ProjectItem['category'], string> = {
  'Mobile App': 'Aplikasi HP',
  'Web App': 'Website',
  Fullstack: 'Sistem untuk bisnis & sekolah',
  'Slicing UI': 'Website',
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    slug: 'karirku',
    plateNumber: '01',
    title: 'KarirKu Career Platform',
    subtitle: 'Aplikasi Penyaluran Karir & Tracking Sertifikasi Siswa Kejuruan',
    clientType: 'Projek Portofolio Unggulan',
    category: 'Mobile App',
    year: '2024',
    role: 'Lead Mobile Developer',
    challenge:
      'Siswa SMK dan lulusan vokasi sering kesulitan nemuin lowongan magang yang terverifikasi serta bingung nyusun portofolio keahlian yang terstruktur.',
    solution:
      'Saya merancang dan membangun aplikasi mobile berbasis Flutter dengan manajemen state GetX, integrasi REST API, dan local cache SQLite untuk bookmark lowongan secara offline.',
    impact:
      'Arsitektur bersih MVC, waktu muat data di bawah 300ms, dan navigasi pencarian instan berdasarkan kategori industri kejuruan.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST API', 'SQLite'],
    flyer: '/image/karirku.png',
    githubUrl: 'https://github.com/danishrya/karirku_application.git',
    liveUrl: 'https://github.com/danishrya/karirku_application',
    mockupType: 'mobile',
    featured: true,
  },
  {
    id: 2,
    slug: 'alla-moda-ecommerce',
    plateNumber: '02',
    title: 'Alla Moda Fashion Storefront',
    subtitle: 'Storefront E-Commerce Fashion Cepat dengan Slicing Presisi',
    clientType: 'Komersial / Eksplorasi Frontend',
    category: 'Web App',
    year: '2024',
    role: 'Frontend UI Engineer',
    challenge:
      'Banyak tampilan e-commerce toko fashion terasa berat, layout patah di layar HP kecil (360px), dan interaksi keranjang belanja terasa kaku.',
    solution:
      'Saya melakukan slicing dari awal menggunakan Tailwind CSS murni dengan arsitektur modular, sinkronisasi keranjang interaktif di LocalStorage, dan layout responsif multi-device.',
    impact:
      'Skor Lighthouse Accessibility & Performance 95+, pengalaman belanja lancar di mobile tanpa re-render berlebih.',
    technologies: ['Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
    flyer: '/image/flyer-danish.png',
    githubUrl: 'https://github.com/danishrya/tailwind.e-commerce-punya-danish.git',
    liveUrl: 'https://github.com/danishrya/tailwind.e-commerce-punya-danish',
    mockupType: 'desktop',
    featured: true,
  },
  {
    id: 3,
    slug: 'barking-news',
    plateNumber: '03',
    title: 'Barking News Mobile Reader',
    subtitle: 'Aplikasi Pembaca Berita Cepat & Bebas Distraksi',
    clientType: 'Projek Mobile Mandiri',
    category: 'Mobile App',
    year: '2024',
    role: 'Flutter Mobile Engineer',
    challenge:
      'Aplikasi berita konvensional sering lambat memuat artikel panjang saat jaringan seluler lemah dan penuh iklan mengganggu.',
    solution:
      'Saya mengembangkan reader app mobile yang mengutamakan kenyamanan membaca tipografi, caching artikel offline dengan Dio dan Hive, serta pencarian instan berita per kategori.',
    impact:
      'Artikel bisa dibaca offline seketika, konsumsi RAM perangkat sangat minim, dan transisi antar tab berita terasa instan.',
    technologies: ['Flutter', 'Dart', 'Dio HTTP', 'GetX', 'REST API'],
    flyer: '/image/barking-news.png',
    githubUrl: 'https://github.com/danishrya/news_app.git',
    liveUrl: 'https://github.com/danishrya/news_app',
    mockupType: 'mobile',
    featured: true,
  },
  {
    id: 4,
    slug: 'elibrary-system',
    plateNumber: '04',
    title: 'E-Library Digital System',
    subtitle: 'Platform Katalog Buku & Manajemen Peminjaman Sekolah',
    clientType: 'Sistem Institusi / Sekolah',
    category: 'Fullstack',
    year: '2024',
    role: 'Fullstack Laravel Developer',
    challenge:
      'Pencatatan sirkulasi peminjaman buku perpustakaan secara manual sering memicu selisih stok dan keterlambatan pengembalian buku yang tidak terpantau.',
    solution:
      'Saya membangun sistem web perpustakaan lengkap dengan Laravel 11 MVC, skema relasional MySQL, otentikasi role-based (Admin vs Siswa), dan kalkulasi denda otomatis.',
    impact:
      'Admin perpustakaan bisa melacak status pinjam dalam satu dashboard real-time dan katalog buku bisa dicari siswa dalam hitungan detik.',
    technologies: ['Laravel 11', 'PHP', 'MySQL', 'Tailwind CSS', 'Blade'],
    flyer: '/image/Promotional_Graphic.jpg',
    githubUrl: 'https://github.com/danishrya/library-laravel.git',
    liveUrl: 'https://github.com/danishrya/library-laravel',
    mockupType: 'desktop',
    featured: false,
  },
  {
    id: 5,
    slug: 'invoice-manager',
    plateNumber: '05',
    title: 'Business Invoice Manager',
    subtitle: 'Aplikasi Otomasi Penagihan & Laporan Keuangan UMKM',
    clientType: 'Projek Aplikasi Web',
    category: 'Fullstack',
    year: '2025',
    role: 'Fullstack Engineer',
    challenge:
      'Pemilik usaha kecil sering repot membuat nota tagihan manual satu per satu di spreadsheet dan sulit mengecek invoice mana yang belum terbayar.',
    solution:
      'Membangun sistem penomoran invoice otomatis, kalkulator pajak terintegrasi, filter status bayar (Lunas/Pending/Jatuh Tempo), dan ekspor tagihan siap kirim.',
    impact:
      'Mempersingkat waktu administrasi pembuatan invoice hingga 70% dengan database transaksi yang aman dan rapi.',
    technologies: ['Laravel 11', 'PHP', 'Tailwind CSS', 'MySQL'],
    flyer: '/image/flyer-invoice.png',
    githubUrl: 'https://github.com/danishrya/invoice-finalproject.git',
    liveUrl: 'https://github.com/danishrya/invoice-finalproject',
    mockupType: 'desktop',
    featured: false,
  },
  {
    id: 6,
    slug: 'payroll-system',
    plateNumber: '06',
    title: 'Payroll & HR System',
    subtitle: 'Sistem Penggajian Karyawan & Slip Gaji Digital',
    clientType: 'Internal System Enterprise',
    category: 'Fullstack',
    year: '2024',
    role: 'Backend & Systems Architect',
    challenge:
      'Perhitungan slip gaji karyawan dengan komponen tunjangan, potongan absensi, dan lembur sering terjadi human error.',
    solution:
      'Saya merancang struktur database relasional dan logika perhitungan modular berbasis Laravel 11 dengan audit log transaksi yang tidak dapat dimanipulasi.',
    impact:
      'Proses generate slip gaji puluhan staf dapat diselesaikan secara otomatis dalam sekali klik.',
    technologies: ['Laravel 11', 'PHP', 'MySQL', 'Tailwind CSS'],
    flyer: '/image/flyer-payroll.png',
    githubUrl: 'https://github.com/danishrya',
    liveUrl: 'https://github.com/danishrya',
    mockupType: 'desktop',
    featured: false,
  },
  {
    id: 7,
    slug: 'nextodo',
    plateNumber: '07',
    title: 'NexToDo Companion',
    subtitle: 'Aplikasi Manajemen Tugas Harian Cepat & Ringan',
    clientType: 'Personal Productivity Tool',
    category: 'Mobile App',
    year: '2025',
    role: 'Mobile UI/UX Developer',
    challenge:
      'Banyak to-do list terlalu kompleks dan butuh login online rumit hanya untuk mencatat deadline harian.',
    solution:
      'Saya mengembangkan aplikasi to-do native Flutter dengan penyimpanan lokal SQLite instan, filter prioritas warna, dan checklist animasi halus.',
    impact:
      'Bisa dipakai 100% tanpa internet, ukuran binary kecil, dan zero-friction saat menambahkan catatan baru.',
    technologies: ['Flutter', 'Dart', 'GetX', 'SQLite'],
    flyer: '/image/flyer-todo.png',
    githubUrl: 'https://github.com/danishrya/todo_final.git',
    liveUrl: 'https://github.com/danishrya/todo_final',
    mockupType: 'mobile',
    featured: false,
  },
  {
    id: 8,
    slug: 'event-pass-qr',
    plateNumber: '08',
    title: 'Event Pass & QR Scanner',
    subtitle: 'Verifikasi Tiket Acara Cepat dengan Kamera Mobile',
    clientType: 'Campus Event Application',
    category: 'Mobile App',
    year: '2025',
    role: 'Lead Systems Developer',
    challenge:
      'Antrean masuk acara sering menumpuk panjang akibat verifikasi tiket manual berbasis daftar kertas.',
    solution:
      'Aplikasi mobile pemindai QR code via kamera smartphone yang terhubung ke server validasi real-time untuk mencegah tiket ganda.',
    impact:
      'Waktu check-in per peserta dipangkas menjadi di bawah 2 detik dengan feedback suara dan visual sukses.',
    technologies: ['Flutter', 'Dart', 'Mobile Scanner', 'REST API'],
    flyer: '/image/@dnishrya.png',
    githubUrl: 'https://github.com/danishrya/todo_final.git',
    liveUrl: 'https://github.com/danishrya/todo_final',
    mockupType: 'mobile',
    featured: false,
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend & UI Engineering',
    description:
      'Membangun antarmuka web modern yang cepat, aksesibel, dan nyaman diakses dari smartphone.',
    skills: [
      {
        name: 'Next.js & React',
        level: 'Mahir',
        note: 'App Router, Server Components, SSR & Client State',
        projectsUsed: [],
      },
      {
        name: 'Tailwind CSS',
        level: 'Mahir',
        note: 'Slicing pixel-perfect, sistem responsif, token kustom',
        projectsUsed: ['alla-moda-ecommerce', 'elibrary-system', 'invoice-manager', 'payroll-system'],
      },
      {
        name: 'TypeScript & JavaScript',
        level: 'Menengah-Tinggi',
        note: 'Type-safety, async data fetching, DOM manipulation',
        projectsUsed: ['alla-moda-ecommerce'],
      },
      {
        name: 'HTML5 Semantic & Web A11y',
        level: 'Mahir',
        note: 'Struktur kode SEO-friendly, kontras WCAG, semantic tag',
        projectsUsed: ['alla-moda-ecommerce'],
      },
    ],
  },
  {
    title: 'Mobile Development',
    description:
      'Pengembangan aplikasi mobile cross-platform Android & iOS dengan performa native.',
    skills: [
      {
        name: 'Flutter & Dart',
        level: 'Mahir',
        note: 'Custom widgets, layout responsif, animasi 60fps',
        projectsUsed: ['karirku', 'barking-news', 'nextodo', 'event-pass-qr'],
      },
      {
        name: 'GetX State Management',
        level: 'Mahir',
        note: 'Reactive programming, route navigation, dependency injection',
        projectsUsed: ['karirku', 'barking-news', 'nextodo'],
      },
      {
        name: 'REST API & Dio / HTTP',
        level: 'Mahir',
        note: 'Interceptors, payload serialization, error handling',
        projectsUsed: ['karirku', 'barking-news', 'event-pass-qr'],
      },
      {
        name: 'Local Storage & SQLite',
        level: 'Menengah',
        note: 'Offline caching, relasi tabel lokal, persistensi data',
        projectsUsed: ['karirku', 'nextodo'],
      },
    ],
  },
  {
    title: 'Backend & Database',
    description:
      'Merancang arsitektur server, API endpoints, dan relasi data yang aman serta terstruktur.',
    skills: [
      {
        name: 'Laravel & PHP',
        level: 'Menengah-Tinggi',
        note: 'MVC Architecture, Eloquent ORM, Blade, Migrations',
        projectsUsed: ['elibrary-system', 'invoice-manager', 'payroll-system'],
      },
      {
        name: 'MySQL Relational Schema',
        level: 'Menengah',
        note: 'Query optimization, foreign keys, indeks, dan transaksi',
        projectsUsed: ['elibrary-system', 'invoice-manager', 'payroll-system'],
      },
      {
        name: 'RESTful API Architecture',
        level: 'Mahir',
        note: 'Payload JSON terstruktur, status code konsisten, validasi input',
        projectsUsed: ['karirku', 'barking-news', 'event-pass-qr'],
      },
    ],
  },
  {
    title: 'Workflow & Tools',
    description:
      'Perangkat dan metode kerja yang mendukung produktivitas dan kolaborasi tim.',
    skills: [
      {
        name: 'Git & GitHub Workflow',
        level: 'Mahir',
        note: 'Branching, pull request, merge conflict resolution, repo management',
        projectsUsed: ['karirku', 'alla-moda-ecommerce', 'barking-news'],
      },
      {
        name: 'Figma to Code Slicing',
        level: 'Mahir',
        note: 'Membaca design tokens, auto layout, dan translasi ke komponen kode',
        projectsUsed: ['alla-moda-ecommerce'],
      },
      {
        name: 'Postman & API Testing',
        level: 'Mahir',
        note: 'Automated testing endpoint, headers authorization, mock server',
        projectsUsed: ['karirku', 'barking-news'],
      },
      {
        name: 'Linux & Terminal Command',
        level: 'Menengah',
        note: 'Shell scripting, npm/composer package management, CLI tools',
        projectsUsed: ['elibrary-system', 'invoice-manager'],
      },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'Jun 2026 — Sekarang',
    role: 'Magang Web & Mobile Developer',
    organization: 'Antaloka Mitra Solusi',
    description:
      'Menjalani program magang industri dan terlibat langsung dalam pengembangan proyek bersama tim profesional.',
    highlights: ['Bekerja bersama tim di proyek nyata.'],
  },
  {
    period: '2024 — Sekarang',
    role: 'Siswa Rekayasa Perangkat Lunak (RPL)',
    organization: 'SMK IDN Boarding School, Jonggol',
    description:
      'Mendalami ilmu rekayasa perangkat lunak secara intensif, mencakup frontend modern, backend sistem informasi, hingga mobile application development dengan standar industri.',
    highlights: [
      'Membangun berbagai projek aplikasi nyata berbasis Flutter, Laravel, dan Next.js.',
      'Terbiasa dengan deadline projek mandiri dan kerja kelompok berbasis Git workflow.',
      'Aktif mengeksplorasi UI/UX interaktif dan optimasi performa web di perangkat mobile.',
    ],
  },
  {
    period: '2024 — Sekarang',
    role: 'Freelance Web & Mobile Developer',
    organization: 'Independent / Self-Employed',
    description:
      'Membantu klien personal, UMKM, dan rekan pelajar dalam pembuatan landing page, slicing desain Figma, serta modul aplikasi mobile fungsional.',
    highlights: [
      'Menyelesaikan slicing desain e-commerce dengan skor Lighthouse 95+.',
      'Membangun sistem informasi katalog dan invoice untuk efisiensi bisnis lokal.',
      'Konsultasi kebutuhan teknis dari tahap ide kasar sampai aplikasi siap rilis.',
    ],
  },
]

export const SERVICES_OFFERED: ServiceOffering[] = [
  {
    id: 'web-development',
    title: 'Pembuatan Website & Landing Page',
    tagline: 'Tampilan rapi, buka cepat di HP, dan mudah ditemukan calon klien.',
    description:
      'Saya siap membantu Anda membuat website modern menggunakan Next.js atau Tailwind CSS. Sangat cocok untuk portofolio personal, profil bisnis, UMKM, maupun landing page produk.',
    deliverables: [
      'Website responsif (optimal di HP 360px sampai desktop 1920px)',
      'Performa kencang (target skor Lighthouse 90+)',
      'Integrasi tombol WhatsApp & formulir kontak langsung',
      'Optimasi SEO dasar & meta tag Open Graph',
    ],
    estimatedDays: '3 — 7 hari kerja',
    idealFor: 'Pemilik bisnis, UMKM, freelancer, dan profesional yang butuh web kredibel.',
  },
  {
    id: 'mobile-app',
    title: 'Pengembangan Aplikasi Mobile (Flutter)',
    tagline: 'Aplikasi Android & iOS yang mulus, stabil, dan siap pakai.',
    description:
      'Pengembangan aplikasi mobile berbasis Flutter dari tahap integrasi API, perancangan antarmuka pengguna, hingga fitur offline cache lokal.',
    deliverables: [
      'Aplikasi cross-platform (Android APK / Bundle)',
      'Manajemen state rapi dan navigasi responsif',
      'Integrasi REST API backend atau SQLite lokal',
      'Panduan setup dan serah terima source code rapi',
    ],
    estimatedDays: '7 — 14 hari kerja',
    idealFor: 'Startup tahap awal, instansi sekolah, atau projek inovasi digital.',
  },
  {
    id: 'figma-slicing',
    title: 'Slicing Figma ke Kode (Pixel-Perfect)',
    tagline: 'Desain di Figma diubah jadi kode bersih yang siap di-deploy.',
    description:
      'Memiliki rancangan desain Figma dan memerlukan implementasi kode? Saya mengonversi desain Anda menjadi komponen React/Tailwind yang terstruktur rapi, modular, dan siap dikembangkan.',
    deliverables: [
      'Komponen kode terstruktur dan ber-komentar jelas',
      'Presisi ukuran, tipografi, dan warna sesuai file Figma',
      'Animasi hover dan transisi interaktif buatan tangan',
      'Preview online sebelum serah terima final',
    ],
    estimatedDays: '2 — 5 hari kerja',
    idealFor: 'UI/UX desainer atau tim developer yang butuh bantuan ekstra di frontend.',
  },
]

export const TIMELINE_JOURNEY = [
  {
    year: '2024',
    period: 'Fase Pondasi',
    title: 'Masuk SMK IDN Boarding School',
    subtitle: 'Logika Pemrograman, Fundamental Web & Framework Pertama',
    story:
      'Memulai perjalanan di jurusan Rekayasa Perangkat Lunak (RPL) SMK IDN. Belajar logika pemrograman dari dasar, HTML5 semantik, layout CSS modern, dan Git, lalu langsung mencoba framework industri: Laravel untuk backend, Tailwind CSS untuk slicing, dan Flutter untuk mobile.',
    milestones: [
      'Merilis aplikasi KarirKu Career Platform (Flutter + SQLite)',
      'Membangun sistem perpustakaan digital berbasis Laravel 11',
      'Mencapai skor Lighthouse 95+ pada proyek slicing Alla Moda',
    ],
  },
  {
    year: '2025',
    period: 'Fase Framework',
    title: 'Arsitektur Modern & Proyek Mandiri',
    subtitle: 'Next.js, TypeScript & Freelance',
    story:
      'Mendalami ekosistem Next.js (App Router, Turbopack) dan strict typing dengan TypeScript, sambil mengerjakan proyek freelance untuk klien personal dan UMKM.',
    milestones: [
      'Menyelesaikan aplikasi Business Invoice Manager',
      'Membangun NexToDo dan Event Pass QR Scanner dengan Flutter',
      'Mengerjakan proyek freelance dari ide sampai rilis',
    ],
  },
  {
    year: 'Jun 2026 — Sekarang',
    period: 'Magang Industri',
    title: 'Magang di Antaloka Mitra Solusi',
    subtitle: 'Belajar Langsung di Tim Profesional',
    story:
      'Sejak Juni 2026 menjalani magang di Antaloka Mitra Solusi, menerapkan web dan mobile development langsung di lingkungan kerja profesional.',
    milestones: [
      'Mulai magang di Antaloka Mitra Solusi, Juni 2026',
      'Bekerja bersama tim di proyek nyata',
      'Tetap terbuka untuk proyek freelance',
    ],
  },
]

export const CURRENTLY_EXPLORING = [
  {
    iconName: 'Code2',
    category: 'Sedang Didalami',
    items: [
      'Next.js 16 Server Components & Actions',
      'Flutter State Management & Clean MVC',
      'Dasar Bahasa Go (Golang) untuk Microservices',
      'Optimasi Performa Web di Mobile 360px',
    ],
  },
  {
    iconName: 'Headphones',
    category: 'Sedang Didengarkan',
    items: [
      'Daniel Caesar — Rearrange My World',
      'Dongker — Metafora Berpelukan',
      'Malcolm Todd — Sweetie Mixtape',
      'Lo-Fi Beats untuk Sesi Koding Malam',
    ],
  },
  {
    iconName: 'Terminal',
    category: 'Tools Sehari-hari',
    items: [
      'VS Code & Cursor (Font: JetBrains Mono)',
      'Figma (Auto Layout & Design Tokens)',
      'Postman untuk Testing REST API',
      'Warp Terminal & Git Workflow',
    ],
  },
  {
    iconName: 'BookOpen',
    category: 'Buku & Bacaan Pilihan',
    items: [
      'Refactoring UI oleh Adam Wathan & Steve Schoger',
      'Dokumentasi Resmi Next.js & Flutter Dev',
      'Prinsip Clean Architecture & Clean Code',
    ],
  },
]
