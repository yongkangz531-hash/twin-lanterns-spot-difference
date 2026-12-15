// audio.js — every sound is synthesized with WebAudio: a soft chime that
// climbs with your combo, a low thud for a wrong tap, a little fanfare
// when a scene is cleared. No audio files, nothing loaded.

let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, duration, type, gainPeak) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(gainPeak, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + duration + 0.05);
}

export function playFound(combo) {
  const step = Math.min(combo, 8);
  const base = 523.25 * Math.pow(2, step / 12);
  tone(base, 0, 0.34, "sine", 0.16);
  tone(base * 1.5, 0.06, 0.3, "sine", 0.1);
  tone(base * 2, 0.12, 0.36, "triangle", 0.07);
}

export function playWrong() {
  tone(146.83, 0, 0.22, "triangle", 0.14);
  tone(110, 0.05, 0.26, "sine", 0.12);
}

export function playHint() {
  tone(880, 0, 0.2, "sine", 0.08);
  tone(1174.66, 0.1, 0.24, "sine", 0.07);
}

export function playTick() {
  tone(1046.5, 0, 0.07, "square", 0.025);
}

export function playSceneClear() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((freq, i) => tone(freq, i * 0.11, 0.5, "triangle", 0.13));
}

export function playTimeUp() {
  const notes = [392, 329.63, 261.63];
  notes.forEach((freq, i) => tone(freq, i * 0.16, 0.42, "triangle", 0.12));
}
