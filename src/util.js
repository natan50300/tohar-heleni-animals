import { ANIMALS } from './data.js';
import { play, say } from './audio.js';

const BASE = import.meta.env.BASE_URL;

export const src = (id) => `${BASE}img/${id}.webp`;

export function el(tag, cls = '', html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function img(id, cls = '') {
  const i = new Image();
  i.src = src(id);
  i.alt = '';
  i.draggable = false;
  if (cls) i.className = cls;
  return i;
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

// Touch: answer on the finger going down (fast for little hands).
export function tap(node, fn) {
  node.addEventListener('pointerdown', (e) => {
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

// An animal answers: its voice, a speech bubble with its sound, and its name spoken.
export async function animalVoice(id, node, { name = true } = {}) {
  const a = ANIMALS[id];
  if (!a) return;
  if (node) {
    bump(node);
    if (a.says) bubble(node, a.says);
  }
  const length = await play(a.snd, { rate: a.rate || 1, solo: true });
  if (name) say(a.he, Math.min(1600, Math.max(500, length * 1000)));
}

export function bubble(node, text) {
  const r = node.getBoundingClientRect();
  const b = el('div', 'says', text);
  b.style.left = `${r.left + r.width / 2}px`;
  b.style.top = `${Math.max(8, r.top)}px`;
  document.body.append(b);
  setTimeout(() => b.remove(), 1500);
}

// A burst of little pictures (stars, hearts) from a point or an element.
export function burst(at, kinds = ['star', 'sparkles', 'red_heart'], count = 10) {
  let x, y;
  if (at instanceof Element) {
    const r = at.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else ({ x, y } = at);
  for (let i = 0; i < count; i++) {
    const p = img(kinds[i % kinds.length], 'particle');
    const angle = (Math.PI * 2 * i) / count + rand(-0.3, 0.3);
    const dist = rand(70, 160);
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    p.style.setProperty('--s', rand(0.6, 1.2).toFixed(2));
    document.body.append(p);
    setTimeout(() => p.remove(), 1000);
  }
}

// Confetti over the whole screen, for a big win.
export function confetti() {
  const colors = ['#ff6b8b', '#ffc94d', '#5ed39b', '#5cb8ff', '#b78cff', '#ff9a4d'];
  for (let i = 0; i < 60; i++) {
    const c = el('div', 'confetti');
    c.style.left = `${rand(0, 100)}vw`;
    c.style.background = pick(colors);
    c.style.animationDelay = `${rand(0, 0.5)}s`;
    c.style.animationDuration = `${rand(1.6, 2.8)}s`;
    c.style.setProperty('--r', `${rand(-720, 720)}deg`);
    c.style.setProperty('--x', `${rand(-80, 80)}px`);
    document.body.append(c);
    setTimeout(() => c.remove(), 3500);
  }
}
