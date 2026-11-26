const fs = require('fs');
const path = require('path');

const sampleRate = 44100;
const bpm = 72;
const beatSec = 60 / bpm;
const totalBars = 4;
const beatsPerBar = 4;
const totalDuration = totalBars * beatsPerBar * beatSec; // ~13.33s
const numSamples = Math.floor(sampleRate * totalDuration);

const buffer = Buffer.alloc(44 + numSamples * 2);

// WAV Header (PCM 16-bit Mono)
buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + numSamples * 2, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20); // PCM
buffer.writeUInt16LE(1, 22); // Mono
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(numSamples * 2, 40);

// Chord progression: Cmaj9 -> Am9 -> Dm9 -> G13sus
const chords = [
  { bass: 65.41, notes: [130.81, 196.00, 246.94, 293.66, 392.00] }, // C2 bass, C3 G3 B3 D4 G4
  { bass: 55.00, notes: [110.00, 164.81, 220.00, 261.63, 329.63] }, // A1 bass, A2 E3 A3 C4 E4
  { bass: 73.42, notes: [146.83, 220.00, 261.63, 329.63, 440.00] }, // D2 bass, D3 A3 C4 E4 A4
  { bass: 49.00, notes: [98.00, 146.83, 196.00, 246.94, 349.23] }   // G1 bass, G2 D3 G3 B3 F4
];

const barDuration = beatsPerBar * beatSec;

for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  const currentBar = Math.floor(t / barDuration) % totalBars;
  const barTime = t % barDuration;
  const chord = chords[currentBar];

  let sample = 0;
  const tremolo = 1 + 0.12 * Math.sin(2 * Math.PI * 4.2 * t);
  const noteEnvelope = Math.exp(-barTime * 0.75) * Math.min(1, barTime * 40);

  // Electric piano Rhodes chords
  chord.notes.forEach((freq, idx) => {
    const fundamental = Math.sin(2 * Math.PI * freq * t);
    const harmonic2 = 0.25 * Math.sin(2 * Math.PI * freq * 2 * t);
    const harmonic3 = 0.1 * Math.sin(2 * Math.PI * freq * 3 * t);
    const bell = 0.18 * Math.sin(2 * Math.PI * freq * 3.8 * t) * Math.exp(-barTime * 3.0);
    sample += (fundamental + harmonic2 + harmonic3 + bell) * 0.055 * noteEnvelope * tremolo;
  });

  // Warm deep sub-bass
  const bassEnv = Math.exp(-barTime * 0.45) * Math.min(1, barTime * 25);
  const bass = (Math.sin(2 * Math.PI * chord.bass * t) + 0.2 * Math.sin(2 * Math.PI * chord.bass * 2 * t)) * 0.14 * bassEnv;
  sample += bass;

  // Authentic vinyl hiss & crackle pops
  const hiss = (Math.random() * 2 - 1) * 0.005;
  let crackle = 0;
  if (Math.random() < 0.0006) {
    crackle = (Math.random() * 2 - 1) * 0.09;
  }
  sample += hiss + crackle;

  // Soft limiting
  sample = Math.max(-0.95, Math.min(0.95, sample));
  const intSample = Math.floor(sample * 32767);
  buffer.writeInt16LE(intSample, 44 + i * 2);
}

const dir = path.join(process.cwd(), 'public', 'audio');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const filePath = path.join(dir, 'lofi-vinyl.wav');
fs.writeFileSync(filePath, buffer);
console.log('Successfully wrote lofi-vinyl.wav to', filePath, 'size:', buffer.length);
