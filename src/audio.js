// All sound on the site: recorded animal voices (public/sounds), small synthesised notes, Hebrew speech and background music.

const BASE = import.meta.env.BASE_URL;

// Loudest point of each recording (measured), so every animal plays at about the same loudness.
const PEAK = {
  cow: 0.162, pig: 0.100, piglet: 0.363, sheep: 0.341, lamb: 0.402, goat: 0.216, horse: 0.221, foal: 0.216, donkey: 0.294, rooster: 0.351, hen: 0.188, chick: 0.167, duck: 0.305, duckling: 0.129, goose: 0.158, turkey: 0.374, dog: 0.279, puppy: 0.302, cat: 0.208, kitten: 0.528, mouse: 0.174, parrot: 0.332, budgie: 0.145, lion: 0.221, tiger: 0.291, elephant: 0.248, zebra: 0.414, hippo: 0.401, monkey: 0.319, gorilla: 0.207, camel: 0.282, koala: 0.311, panda: 0.407, cheetah: 0.211, crocodile: 0.149, flamingo: 0.310, peacock: 0.462, toucan: 0.319, dolphin: 0.401, whale: 0.243, seal: 0.176, otter: 0.411, penguin: 0.489, penguinchick: 0.295, polarbear: 0.534, arcticfox: 0.309, reindeer: 0.348, snowyowl: 0.175, bear: 0.349, fox: 0.301, wolf: 0.206, deer: 0.311, squirrel: 0.339, hedgehog: 0.124, owl: 0.521, beaver: 0.145, frog: 0.448, bee: 0.408, butterfly: 0.077, woodpecker: 0.134, robin: 0.144, dragonfly: 0.065, grasshopper: 0.082, bubbles: 0.333, munch: 0.348, crab: 0.179, "laugh-girl": 0.215, "laugh-baby": 0.225,
};
const gainOf = (name) => (PEAK[name] ? Math.min(4.5, Math.max(0.6, 0.33 / PEAK[name])) : 1);
const MAX_SECONDS = 3.6;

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
  names.forEach(load);
}

// Play a recording. `solo` stops the previous animal voice, so voices do not pile up.
export async function play(name, { rate = 1, solo = false, volume = 1 } = {}) {
  if (!audio()) return 0;
  const buffer = await load(name);
  if (!buffer) return 0;
  const length = Math.min(buffer.duration / rate, MAX_SECONDS);
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  source.playbackRate.value = rate;
  source.connect(gain).connect(ctx.destination);
  const level = gainOf(name) * volume;
  const now = ctx.currentTime;
  gain.gain.setValueAtTime(level, now);
  gain.gain.setValueAtTime(level, now + Math.max(0.05, length - 0.3));
  gain.gain.linearRampToValueAtTime(0, now + length);
  source.start(now);
  source.stop(now + length + 0.05);
  if (solo) {
    voice?.stop();
    voice = source;
  }
  return length;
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
// A wrong answer: a soft, friendly "oh-oh" (two gentle notes) and a kind word. Never harsh.
const NEVER_MIND = ['לא נורא, נסו שוב', 'כמעט! עוד פעם', 'לא נורא, ננסה שוב'];
let neverMindTurn = 0;
export function oops(text) {
  [67, 64].forEach((n, i) => note(n, { at: i * 0.18, volume: 0.1, length: 0.7, type: 'sine' }));
  if (text === null) return;
  say(text || NEVER_MIND[neverMindTurn++ % NEVER_MIND.length], 350);
}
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
