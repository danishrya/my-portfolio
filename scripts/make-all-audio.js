const fs = require('fs');
const path = require('path');

const sampleRate = 44100;
const dir = path.join(process.cwd(), 'public', 'audio');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function writeWav(filename, generateSample, totalDuration) {
  const numSamples = Math.floor(sampleRate * totalDuration);
  const buffer = Buffer.alloc(44 + numSamples * 2);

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

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample = generateSample(t);
    sample = Math.max(-0.95, Math.min(0.95, sample));
    buffer.writeInt16LE(Math.floor(sample * 32767), 44 + i * 2);
  }

  const filePath = path.join(dir, filename);
  fs.writeFileSync(filePath, buffer);
  console.log('Generated', filename, 'size:', buffer.length);
}

// ----------------------------------------------------
// Track 2: Midnight Cyber Synth (Synthwave / Chillwave)
// ----------------------------------------------------
const bpm2 = 80;
const beatSec2 = 60 / bpm2;
const duration2 = 4 * 4 * beatSec2; // 12.0s
const chords2 = [
  { bass: 87.31, pad: [174.61, 220.00, 261.63, 349.23], arp: [174.61, 220.00, 261.63, 349.23, 440.00] },
  { bass: 69.30, pad: [138.59, 207.65, 277.18, 329.63], arp: [138.59, 207.65, 277.18, 329.63, 415.30] },
  { bass: 58.27, pad: [116.54, 174.61, 233.08, 277.18], arp: [116.54, 174.61, 233.08, 277.18, 349.23] },
  { bass: 65.41, pad: [130.81, 164.81, 196.00, 246.94], arp: [130.81, 164.81, 196.00, 246.94, 329.63] }
];

writeWav('midnight-synth.wav', (t) => {
  const barDur = 4 * beatSec2;
  const bar = Math.floor(t / barDur) % 4;
  const barTime = t % barDur;
  const chord = chords2[bar];

  let s = 0;
  chord.pad.forEach((freq) => {
    const saw = (2 * ((freq * t) % 1) - 1);
    const soft = Math.sin(2 * Math.PI * freq * t);
    s += (saw * 0.025 + soft * 0.04) * (1 + 0.1 * Math.sin(2 * Math.PI * 3 * t));
  });

  const arpSpeed = beatSec2 / 4;
  const arpIndex = Math.floor(barTime / arpSpeed) % chord.arp.length;
  const arpTime = barTime % arpSpeed;
  const arpF呼 = chord.arp[arpIndex];
  const arpEnv = Math.exp(-arpTime * 14);
  s += (Math.sin(2 * Math.PI * arpF呼 * t) + 0.3 * Math.sin(2 * Math.PI * arpF呼 * 2 * t)) * 0.05 * arpEnv;

  const bassEnv = Math.exp(-barTime * 0.8);
  s += Math.sin(2 * Math.PI * chord.bass * t) * 0.16 * bassEnv;
  s += (Math.random() * 2 - 1) * 0.005;
  return s;
}, duration2);

// ----------------------------------------------------
// Track 3: Golden Hour Neo-Soul Groove
// ----------------------------------------------------
const bpm3 = 70;
const beatSec3 = 60 / bpm3;
const duration3 = 4 * 4 * beatSec3; // ~13.71s
const chords3 = [
  { bass: 77.78, notes: [155.56, 196.00, 233.08, 293.66, 349.23] },
  { bass: 65.41, notes: [130.81, 155.56, 196.00, 233.08, 293.66] },
  { bass: 87.31, notes: [174.61, 207.65, 261.63, 311.13, 349.23] },
  { bass: 58.27, notes: [116.54, 174.61, 207.65, 261.63, 329.63] }
];

writeWav('golden-groove.wav', (t) => {
  const barDur = 4 * beatSec3;
  const bar = Math.floor(t / barDur) % 4;
  const barTime = t % barDur;
  const chord = chords3[bar];

  let s = 0;
  const vibrato = 1 + 0.08 * Math.sin(2 * Math.PI * 5 * t);
  const env = Math.exp(-barTime * 0.65) * Math.min(1, barTime * 35);
  chord.notes.forEach((freq) => {
    const p1 = Math.sin(2 * Math.PI * freq * t);
    const p2 = 0.2 * Math.sin(2 * Math.PI * freq * 2 * t);
    const bell = 0.12 * Math.sin(2 * Math.PI * freq * 3.2 * t) * Math.exp(-barTime * 2.5);
    s += (p1 + p2 + bell) * 0.05 * env * vibrato;
  });

  const bassEnv = Math.exp(-barTime * 0.5);
  s += (Math.sin(2 * Math.PI * chord.bass * t) + 0.25 * Math.sin(2 * Math.PI * chord.bass * 2 * t)) * 0.15 * bassEnv;
  s += (Math.random() * 2 - 1) * 0.005;
  if (Math.random() < 0.0006) s += (Math.random() * 2 - 1) * 0.08;
  return s;
}, duration3);

// ----------------------------------------------------
// Track 4: Bandung Rain Chillhop (Acoustic piano + vinyl rain)
// ----------------------------------------------------
const bpm4 = 74;
const beatSec4 = 60 / bpm4;
const duration4 = 4 * 4 * beatSec4; // ~12.97s
const chords4 = [
  { bass: 65.41, piano: [261.63, 329.63, 392.00, 493.88] }, // C4, E4, G4, B4 (Cmaj7)
  { bass: 55.00, piano: [220.00, 261.63, 329.63, 392.00] }, // A3, C4, E4, G4 (Am7)
  { bass: 87.31, piano: [174.61, 220.00, 261.63, 329.63] }, // F3, A3, C4, E4 (Fmaj7)
  { bass: 98.00, piano: [196.00, 246.94, 293.66, 349.23] }  // G3, B3, D4, F4 (G7)
];

writeWav('bandung-rain.wav', (t) => {
  const barDur = 4 * beatSec4;
  const bar = Math.floor(t / barDur) % 4;
  const barTime = t % barDur;
  const chord = chords4[bar];

  let s = 0;
  // Mellow acoustic piano with subtle tremolo
  const pianoEnv = Math.exp(-barTime * 0.7) * Math.min(1, barTime * 40);
  chord.piano.forEach((freq) => {
    const tone = Math.sin(2 * Math.PI * freq * t) + 0.3 * Math.sin(2 * Math.PI * freq * 2 * t);
    s += tone * 0.045 * pianoEnv;
  });

  // Soft low warm bass
  s += Math.sin(2 * Math.PI * chord.bass * t) * 0.14 * Math.exp(-barTime * 0.6);

  // Rain texture & vinyl drops
  s += (Math.random() * 2 - 1) * 0.008;
  if (Math.random() < 0.001) {
    s += (Math.random() * 2 - 1) * 0.05;
  }
  return s;
}, duration4);

// ----------------------------------------------------
// Track 5: Tokyo Drift Cyber Electro (Retro 80s lead & FM bass)
// ----------------------------------------------------
const bpm5 = 85;
const beatSec5 = 60 / bpm5;
const duration5 = 4 * 4 * beatSec5; // ~11.29s
const chords5 = [
  { bass: 73.42, bell: 587.33 }, // D2, D5
  { bass: 82.41, bell: 659.25 }, // E2, E5
  { bass: 65.41, bell: 523.25 }, // C2, C5
  { bass: 55.00, bell: 440.00 }  // A1, A4
];

writeWav('tokyo-drift.wav', (t) => {
  const barDur = 4 * beatSec5;
  const bar = Math.floor(t / barDur) % 4;
  const barTime = t % barDur;
  const chord = chords5[bar];

  let s = 0;
  // Punchy synth bass with punchy decay
  const beatTime = barTime % beatSec5;
  const kickEnv = Math.exp(-beatTime * 8);
  s += Math.sin(2 * Math.PI * chord.bass * t) * 0.22 * kickEnv;

  // Cosmic FM Bell
  const bellEnv = Math.exp(-barTime * 1.2);
  s += Math.sin(2 * Math.PI * chord.bell * t + 0.5 * Math.sin(2 * Math.PI * (chord.bell * 2.5) * t)) * 0.06 * bellEnv;

  // Retro cyber tape hiss
  s += (Math.random() * 2 - 1) * 0.006;
  return s;
}, duration5);

// ----------------------------------------------------
// Track 6: Deep Focus Code Sessions (Ambient warm pad drone)
// ----------------------------------------------------
const bpm6 = 65;
const beatSec6 = 60 / bpm6;
const duration6 = 4 * 4 * beatSec6; // ~14.77s
const chords6 = [
  { bass: 65.41, drones: [130.81, 196.00, 261.63, 392.00] }, // C
  { bass: 58.27, drones: [116.54, 174.61, 233.08, 349.23] }, // Bb
  { bass: 69.30, drones: [138.59, 207.65, 277.18, 415.30] }, // Db
  { bass: 65.41, drones: [130.81, 164.81, 246.94, 329.63] }  // C (maj7)
];

writeWav('deep-focus.wav', (t) => {
  const barDur = 4 * beatSec6;
  const bar = Math.floor(t / barDur) % 4;
  const chord = chords6[bar];

  let s = 0;
  // Ethereal slow warm drone with organic breathing pulse
  const pulse = 1 + 0.15 * Math.sin(2 * Math.PI * 0.3 * t);
  chord.drones.forEach((freq, idx) => {
    s += Math.sin(2 * Math.PI * freq * t + idx) * 0.03 * pulse;
  });

  // Deep meditation fundamental sub
  s += Math.sin(2 * Math.PI * chord.bass * t) * 0.14;

  // Gentle room tape breath
  s += (Math.random() * 2 - 1) * 0.004;
  return s;
}, duration6);
