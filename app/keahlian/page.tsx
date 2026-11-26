import { redirect } from 'next/navigation'

export default function KeahlianRedirectPage() {
  // Sesuai keputusan arsitektur: Section Keahlian disatukan ke dalam Tentang (/tentang#keahlian)
  redirect('/tentang#keahlian')
}
