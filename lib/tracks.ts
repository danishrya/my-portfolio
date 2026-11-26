export interface Track {
  id: string
  tapeNumber: string
  side: string
  title: string
  genre: string
  bpm: number
  frequency: string
  audioSrc: string
  image: string
  artist: string
  code: string
  accentColor: string
  spineColor: string
  spineTextColor: string
  description: string
}

export const TRACKS: Track[] = [
  {
    id: 'daniel-caesar-rearrange',
    tapeNumber: 'LP 01',
    side: 'SIDE A',
    title: 'Rearrange My World',
    genre: 'R&B / Soul & Neo-Chords',
    bpm: 76,
    frequency: '104.2 MHz',
    audioSrc: '/audio/daniel-caesar-rearrange-my-world.mp3',
    image: '/image/cover-daniel-caesar.jpg',
    artist: 'Daniel Caesar ft. Rex Orange County',
    code: "CAESAR // REX '25",
    accentColor: '#38bdf8', // sky cyan
    spineColor: '#0c2b48',
    spineTextColor: '#bae6fd',
    description: 'Warm soulful R&B groove by Daniel Caesar featuring Rex Orange County with gentle Rhodes chords and lush vocals.',
  },
  {
    id: 'dongker-lautan-bunga',
    tapeNumber: 'LP 02',
    side: 'SIDE B',
    title: 'Lautan Bunga Warna Terang',
    genre: 'Post-Punk & Melodic Riffs',
    bpm: 140,
    frequency: '98.4 MHz',
    audioSrc: '/audio/dongker-lautan-bunga.mp3',
    image: '/image/cover-dongker-lautan-bunga.jpg',
    artist: 'Dongker',
    code: 'DONGKER // BDG 2024',
    accentColor: '#10b981', // emerald
    spineColor: '#0a3322',
    spineTextColor: '#a7f3d0',
    description: 'High-energy Bandung punk rock with fast driving guitar riffs, loud melodic choruses, and raw indie spirit.',
  },
  {
    id: 'dongker-metafora-berpelukan',
    tapeNumber: 'LP 03',
    side: 'SIDE C',
    title: 'Metafora Berpelukan',
    genre: 'Indie Rock & Punk Anthems',
    bpm: 132,
    frequency: '101.5 MHz',
    audioSrc: '/audio/dongker-metafora-berpelukan.mp3',
    image: '/image/cover-dongker-metafora.jpg',
    artist: 'Dongker',
    code: 'MENYERANG // DNGKR',
    accentColor: '#f59e0b', // amber
    spineColor: '#4a2506',
    spineTextColor: '#fef08a',
    description: 'Passionate energetic Indonesian indie punk anthems with catchy rhythmic hooks and vibrant underground energy.',
  },
  {
    id: 'malcolm-todd-4me',
    tapeNumber: 'LP 04',
    side: 'SIDE D',
    title: '4Me 4Me',
    genre: 'Indie Pop & Bedroom R&B',
    bpm: 95,
    frequency: '94.7 MHz',
    audioSrc: '/audio/malcolm-todd-4me-4me.mp3',
    image: '/image/cover-malcolm-todd.jpg',
    artist: 'Malcolm Todd',
    code: 'MALCOLM // SWEETIE',
    accentColor: '#ec4899', // pink magenta
    spineColor: '#4a0e2e',
    spineTextColor: '#fbcfe8',
    description: 'Smooth bouncy bedroom pop and infectious funky basslines crafted by Malcolm Todd.',
  },
  {
    id: 'acdc-tnt',
    tapeNumber: 'LP 05',
    side: 'SIDE E',
    title: 'T.N.T.',
    genre: 'Hard Rock & Classic Power',
    bpm: 126,
    frequency: '108.0 MHz',
    audioSrc: '/audio/acdc-tnt.mp3',
    image: '/image/cover-acdc-tnt.jpg',
    artist: 'AC/DC',
    code: "HIGH VOLTAGE // '75",
    accentColor: '#ef4444', // crimson red
    spineColor: '#4a0e0e',
    spineTextColor: '#fecdd3',
    description: "Legendary hard rock anthem powered by Bon Scott and Angus Young's thunderous classic guitar power chords.",
  },
]
