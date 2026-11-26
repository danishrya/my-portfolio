import type { Metadata, Viewport } from 'next'
import './globals.css'
import { AudioProvider } from '@/context/audio-context'
import AppShell from '@/components/shared/app-shell'
import { SITE_CONFIG } from '@/lib/site-config'

export const viewport: Viewport = {
  themeColor: '#0c0e12',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: `%s · ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Muhammad Danish Ardyanda',
    'Danish Ardyanda',
    'Danish',
    'Web Developer Indonesia',
    'Flutter Mobile Engineer',
    'SMK IDN Boarding School',
    'Frontend Engineer',
    'Fullstack Laravel',
    'Next.js Developer',
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    creator: '@danishrya',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className="font-sans bg-[#0c0e12] text-zinc-100 antialiased min-h-screen selection:bg-amber-300 selection:text-zinc-950 overflow-x-hidden"
        suppressHydrationWarning
      >
        <AudioProvider>
          <AppShell>{children}</AppShell>
        </AudioProvider>
      </body>
    </html>
  )
}
