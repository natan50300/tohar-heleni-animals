import { ANIMALS } from './data.js';
import { play, say } from './audio.js';

const BASE = import.meta.env.BASE_URL;

// Realistic animal pictures (cut out of ChatGPT sheets), food pictures and painted backgrounds.
export const src = (id) => `${BASE}animals/${id}.webp`;
export const foodSrc = (id) => `${BASE}food/${id}.webp`;
export const bgSrc = (id) => `${BASE}bg/${id}.webp`;
export const propSrc = (id) => `${BASE}props/${id}.webp`;

export function el(tag, cls = '', html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

function picture(url, cls) {
  const i = new Image();
  i.src = url;
  i.alt = '';
  i.draggable = false;
  i.decoding = 'async';
  if (cls) i.className = cls;
  return i;
}
export const img = (id, cls = '') => picture(src(id), cls);
export const foodImg = (id, cls = '') => picture(foodSrc(id), cls);
export const propImg = (id, cls = '') => picture(propSrc(id), cls);

// A painted scene behind a game.
export function backdrop(id, cls = '') {
  const b = el('div', `backdrop ${cls}`);
  b.style.backgroundImage = `url(${bgSrc(id)})`;
  return b;
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = (arr, n) => shuffle(arr).slice(0, n);
export const landscape = () => innerWidth > innerHeight;

// Touch: answer on the finger going down (fast for little hands).
export function tap(node, fn) {
  node.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    fn(e);
  });
}

// Restart a CSS animation class on an element.
export function bump(node, cls = 'jump') {
  node.classList.remove(cls);
  void node.offsetWidth;
  node.classList.add(cls);
}

// An animal answers: its real voice, a speech bubble with its sound, and its name spoken.
export async function animalVoice(id, node, { name = true, text } = {}) {
  const a = ANIMALS[id];
  if (!a) return 0;
  if (node) {
    bump(node);
    bubble(node, text || a.says || a.he);
  }
  const length = await play(a.snd, { rate: a.rate || 1, solo: true });
  if (name) say(a.he, Math.min(1500, Math.max(450, length * 900)));
  return length;
}

export function bubble(node, text) {
  document.querySelectorAll('.says').forEach((n) => n.remove());
  const r = node.getBoundingClientRect();
  const b = el('div', 'says');
  b.textContent = text;
  b.style.left = `${Math.min(innerWidth - 60, Math.max(60, r.left + r.width / 2))}px`;
  b.style.top = `${Math.max(48, r.top + 6)}px`;
  document.body.append(b);
  setTimeout(() => b.remove(), 1600);
}

// Little shapes for bursts: drawn, not emoji.
const SHAPES = {
  star: '<svg viewBox="0 0 24 24"><path d="M12 1.5l3.1 6.9 7.4.7-5.6 5 1.7 7.4L12 17.6 5.4 21.5l1.7-7.4-5.6-5 7.4-.7z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21.4l-1.5-1.3C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.5 11.6z"/></svg>',
  dot: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 0c.8 6.5 4.6 10.6 12 12-7.4 1.4-11.2 5.5-12 12-.8-6.5-4.6-10.6-12-12C7.4 10.6 11.2 6.5 12 0z"/></svg>',
};
export const shape = (name) => SHAPES[name];
const COLORS = ['#ffd257', '#ff7aa2', '#7ee0b5', '#8cc8ff', '#c9a6ff', '#ffb067'];

// A burst of stars, hearts and sparks from a point or an element.
export function burst(at, kinds = ['star', 'spark', 'heart'], count = 12) {
  let x, y;
  if (at instanceof Element) {
    const r = at.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else ({ x, y } = at);
  for (let i = 0; i < count; i++) {
    const p = el('div', 'particle', SHAPES[kinds[i % kinds.length]] || SHAPES.star);
    const angle = (Math.PI * 2 * i) / count + rand(-0.3, 0.3);
    const dist = rand(70, 170);
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.color = pick(COLORS);
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    p.style.setProperty('--s', rand(0.6, 1.25).toFixed(2));
    document.body.append(p);
    setTimeout(() => p.remove(), 1000);
  }
}

// Confetti over the whole screen, for a big win.
export function confetti() {
  for (let i = 0; i < 70; i++) {
    const c = el('div', 'confetti');
    c.style.left = `${rand(0, 100)}vw`;
    c.style.background = pick(COLORS);
    c.style.borderRadius = Math.random() < 0.4 ? '50%' : '3px';
    c.style.animationDelay = `${rand(0, 0.5)}s`;
    c.style.animationDuration = `${rand(1.6, 2.8)}s`;
    c.style.setProperty('--r', `${rand(-720, 720)}deg`);
    c.style.setProperty('--x', `${rand(-80, 80)}px`);
    document.body.append(c);
    setTimeout(() => c.remove(), 3500);
  }
}

// A big "well done" moment, with applause.
export function cheer(stage, text = 'כל הכבוד!') {
  const c = el('div', 'cheer');
  c.textContent = text;
  stage.append(c);
  confetti();
  play('applause', { volume: 0.45 });
  setTimeout(() => c.remove(), 1900);
}

// Stars that fill up as a game goes on.
export function progress(total) {
  const row = el('div', 'progress');
  const stars = Array.from({ length: total }, () => {
    const s = el('span', 'pstar', SHAPES.star);
    row.append(s);
    return s;
  });
  return {
    node: row,
    set(n) {
      stars.forEach((s, i) => s.classList.toggle('on', i < n));
      if (n > 0) bump(stars[n - 1], 'pop');
    },
  };
}
