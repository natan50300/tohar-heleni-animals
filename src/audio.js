// All sound on the site: recorded animal voices (public/sounds), small synthesised notes, Hebrew speech and background music.

const BASE = import.meta.env.BASE_URL;

// Long recordings: [start second, seconds to play]. Quiet ones get a gain.
const CLIP = {
  cow: [0, 2.6], duck: [0, 2.2], dog: [0, 1.8], lion: [0, 2.4], monkey: [0, 2.5], parrot: [0, 1.8], elephant: [0, 2.8],
  penguin: [0, 3], zebra: [0, 2.2], bird: [0, 1.5], pig: [0.1, 2.2], goat: [0, 1.6], bee: [0, 2.2],
  cricket: [0, 1.6], wolf: [0, 2.5], donkey: [0, 2.5], snore: [13.7, 2.5], seasplash: [0, 2], splash: [0, 1.6],
  pops: [0, 1.6], applause: [0, 2.5], success: [0, 1.8], bells: [0, 1.8], munch: [0.9, 1.6], musicbox: [0, 6],
  sheep: [0, 2], horse: [0, 2], rooster: [0, 2.6], hen: [0, 2], cat: [0, 1.6], frog: [0, 1.6], gull: [0, 1.8],
  sparkle: [0, 1.6], magic: [0, 1.6], whistlebird: [0, 1.4], peacock: [0, 1.4], rubberduck: [0, 1], kiss: [0, 1],
  boing: [0, 1.2], pop: [0, 0.8], mouse: [0, 1],
};
const GAIN = { lion: 0.6, applause: 0.5, bells: 0.7, success: 0.6, munch: 2.5, pops: 1.6, goat: 2, mouse: 3, splash: 2.5, seasplash: 2.5, cricket: 2.5, snore: 4, sparkle: 1.3 };

let ctx = null;
let voice = null;
const buffers = new Map();

export function audio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state !== 'running') ctx.resume?.();
  return ctx;
}

function load(name) {
  if (!buffers.has(name)) {
    buffers.set(
      name,
      fetch(`${BASE}sounds/${name}.mp3`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(name))))
        .then((data) => new Promise((ok, fail) => ctx.decodeAudioData(data, ok, fail)))
        .catch(() => {
          buffers.delete(name);
          return null;
        }),
    );
  }
  return buffers.get(name);
}

export function preload(names) {
  if (!audio()) return;
  names.filter((n) => n !== 'hoot').forEach(load);
}

// Play a recording. `solo` stops the previous animal voice, so voices do not pile up.
export async function play(name, { rate = 1, solo = false, volume = 1 } = {}) {
  if (!audio()) return 0;
  if (name === 'hoot') return hoot(rate);
  const buffer = await load(name);
  if (!buffer) return 0;
  const [offset, max] = CLIP[name] || [0, 3];
  const length = Math.min((buffer.duration - offset) / rate, max);
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  source.playbackRate.value = rate;
  source.connect(gain).connect(ctx.destination);
  const level = (GAIN[name] || 1) * volume;
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(level, now);
  gain.gain.setValueAtTime(level, now + Math.max(0.05, length - 0.3));
  gain.gain.linearRampToValueAtTime(0, now + length);
  source.start(now, offset);
  source.stop(now + length + 0.05);
  if (solo) {
    voice?.stop();
    voice = source;
  }
  return length;
}

// An owl's soft "hoo... hoo-hoo", synthesised (the recordings found were either forest noise or a scary shriek).
function hoot(rate = 1) {
  const t0 = ctx.currentTime + 0.02;
  [[0, 0.55], [0.75, 0.25], [1.05, 0.5]].forEach(([at, len]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = t0 + at;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(430 * rate, t);
    osc.frequency.linearRampToValueAtTime(370 * rate, t + len);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.35, t + 0.06);
    gain.gain.setValueAtTime(0.35, t + len - 0.12);
    gain.gain.linearRampToValueAtTime(0, t + len);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + len + 0.05);
  });
  return 1.6;
}

// ---------- synthesised notes (xylophone-like) ----------

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

export function note(midi, { at = 0, volume = 0.22, length = 1.1, type = 'triangle' } = {}) {
  if (!audio()) return;
  const t = ctx.currentTime + at;
  for (const [mult, vol, len] of [[1, volume, length], [4, volume * 0.18, length * 0.25]]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = mult === 1 ? type : 'sine';
    osc.frequency.value = hz(midi) * mult;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + len + 0.05);
  }
}

// Little tunes for feedback.
export const tada = () => [72, 76, 79, 84].forEach((n, i) => note(n, { at: i * 0.11, volume: 0.18 }));
export const oops = () => [64, 60].forEach((n, i) => note(n, { at: i * 0.14, volume: 0.12, type: 'sine' }));
export const blip = (n = 79) => note(n, { volume: 0.14, length: 0.4 });

// ---------- Hebrew speech ----------

let speechOn = true;
try {
  speechOn = localStorage.getItem('speech') !== 'off';
} catch {}
export const isSpeechOn = () => speechOn;
export function setSpeech(on) {
  speechOn = on;
  try {
    localStorage.setItem('speech', on ? 'on' : 'off');
  } catch {}
  if (!on) window.speechSynthesis?.cancel();
}

let hebrewVoice = null;
function findVoice() {
  const all = window.speechSynthesis?.getVoices() || [];
  hebrewVoice = all.find((v) => /^he|^iw/i.test(v.lang)) || null;
}
if (window.speechSynthesis) {
  findVoice();
  window.speechSynthesis.onvoiceschanged = findVoice;
}

let speakTimer = null;
export function say(text, delay = 0) {
  if (!speechOn || !window.speechSynthesis) return;
  clearTimeout(speakTimer);
  speakTimer = setTimeout(() => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'he-IL';
    if (hebrewVoice) u.voice = hebrewVoice;
    u.rate = 0.85;
    u.pitch = 1.15;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, delay);
}

export function hush() {
  clearTimeout(speakTimer);
  window.speechSynthesis?.cancel();
  voice?.stop();
  voice = null;
}

// ---------- background music (synthesised music box) ----------

const R = null;
const TUNES = {
  // A happy little tune for daytime.
  day: {
    beat: 0.3,
    melody: [72, 76, 79, 76, 77, 81, 79, R, 76, 79, 84, 81, 79, 77, 76, R, 74, 77, 81, 77, 76, 79, 77, 76, 74, 76, 72, R, 74, R, 72, R],
    bass: [48, R, 55, R, 53, R, 55, R, 48, R, 55, R, 53, R, 55, R, 50, R, 53, R, 48, R, 55, R, 50, R, 48, R, 43, R, 48, R],
    vol: 0.08,
  },
  // The bedtime lullaby from the books.
  night: {
    beat: 0.92,
    melody: [76, 79, 84, 83, 79, R, 81, 77, 81, 79, R, R, 76, 79, 84, 86, 83, R, 84, 81, 77, 79, R, R, 81, 84, 81, 79, 76, R, 77, 81, 77, 76, R, R, 74, 77, 81, 79, 76, 72, 74, 76, 74, 72, R, R],
    bass: [60, R, R, 55, R, R, 53, R, R, 60, R, R, 60, R, R, 55, R, R, 53, R, R, 60, R, R, 53, R, R, 60, R, R, 53, R, R, 60, R, R, 55, R, R, 60, R, R, 55, R, R, 60, R, R],
    vol: 0.14,
  },
};

let musicGain = null;
let musicTimer = null;
let tune = null;
let nextTime = 0;
let step = 0;

function musicTone(freq, at, volume, length) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(musicGain);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

function schedule() {
  while (nextTime < ctx.currentTime + 0.8) {
    const m = tune.melody[step % tune.melody.length];
    const b = tune.bass[step % tune.bass.length];
    const len = tune.beat * 3;
    if (m !== R) {
      musicTone(hz(m), nextTime, tune.vol, len);
      musicTone(hz(m) * 2, nextTime, tune.vol * 0.2, len * 0.3);
    }
    if (b !== R) musicTone(hz(b + 12), nextTime, tune.vol * 0.6, len);
    nextTime += tune.beat;
    step++;
  }
}

export function startMusic(name = 'day') {
  if (!audio()) return;
  if (!musicGain) {
    musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(ctx.destination);
  }
  if (musicTimer && tune === TUNES[name]) return;
  clearInterval(musicTimer);
  tune = TUNES[name];
  musicGain.gain.cancelScheduledValues(ctx.currentTime);
  musicGain.gain.setTargetAtTime(1, ctx.currentTime, 0.6);
  nextTime = ctx.currentTime + 0.15;
  step = 0;
  schedule();
  musicTimer = setInterval(schedule, 200);
}

export function stopMusic() {
  if (!ctx || !musicTimer) return;
  clearInterval(musicTimer);
  musicTimer = null;
  musicGain.gain.cancelScheduledValues(ctx.currentTime);
  musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
}

export const musicPlaying = () => !!musicTimer;
