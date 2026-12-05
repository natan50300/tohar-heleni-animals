import '@fontsource/varela-round';
import './style.css';
import { audio, hush, startMusic, stopMusic, musicPlaying, isSpeechOn, setSpeech, say, play, preload } from './audio.js';
import { el, img, tap, bump, burst, rand } from './util.js';
import { ANIMALS } from './data.js';
import worlds from './games/worlds.js';
import board from './games/board.js';
import hide from './games/hide.js';
import bubbles from './games/bubbles.js';
import piano from './games/piano.js';
import quiz from './games/quiz.js';
import feed from './games/feed.js';
import babies from './games/babies.js';
import shadow from './games/shadow.js';
import count from './games/count.js';
import color from './games/color.js';
import night from './games/night.js';

const BASE = import.meta.env.BASE_URL;
const GAMES = [worlds, board, hide, bubbles, piano, quiz, feed, babies, shadow, count, color, night];
const BOOKS = 'https://natan50300.github.io/tohar-heleni-books/';

const app = document.getElementById('app');
let cleanup = null;

// Sound on iPhone starts only after a first touch.
window.addEventListener('pointerdown', () => audio(), { once: true, capture: true });

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  const game = GAMES.find((g) => g.id === id);
  cleanup?.();
  cleanup = null;
  hush();
  document.querySelectorAll('.says, .particle, .confetti, .flyer, .freed').forEach((n) => n.remove());
  if (game) openGame(game);
  else home();
  window.scrollTo(0, 0);
}

// ---------- home ----------

const PARADE = ['cow', 'duck', 'rabbit', 'elephant', 'monkey', 'penguin', 'lion', 'pig', 'cat', 'dog', 'giraffe', 'frog', 'unicorn', 'turtle'];

function home() {
  const page = el('div', 'home');
  const head = el('header', 'home-head');
  const title = el('h1', 'home-title', '<span>החיות של</span> טוהר והלני');
  const tools = el('div', 'tools');
  tools.append(musicButton(), speechButton());
  head.append(title, tools);

  // Tohar and Heleni with the animals (drawn in ChatGPT from their character sheets). A touch makes them laugh.
  const hero = el('div', 'hero');
  const heroImg = new Image();
  heroImg.src = `${BASE}art/hero.webp`;
  heroImg.alt = 'טוהר והלני עם החיות';
  heroImg.draggable = false;
  hero.append(heroImg);
  tap(hero, (e) => {
    play(Math.random() < 0.5 ? 'laugh-girl' : 'laugh-baby', { solo: true });
    burst({ x: e.clientX, y: e.clientY }, ['red_heart', 'sparkles', 'star'], 10);
  });

  const parade = el('div', 'parade');
  PARADE.forEach((id, i) => {
    const p = img(id, 'parader');
    p.style.animationDelay = `${i * 0.18}s`;
    tap(p, () => {
      bump(p, 'jump');
      burst(p, ['sparkles'], 5);
      play(ANIMALS[id].snd, { rate: ANIMALS[id].rate || 1, solo: true });
      say(ANIMALS[id].he, 700);
    });
    parade.append(p);
  });
  preload(PARADE.map((id) => ANIMALS[id].snd));

  const grid = el('div', 'games');
  GAMES.forEach((g, i) => {
    const a = el('a', 'game-card');
    a.href = `#/${g.id}`;
    a.style.setProperty('--a', g.color[0]);
    a.style.setProperty('--b', g.color[1]);
    a.style.animationDelay = `${i * 45}ms`;
    a.append(img(g.icon, 'game-icon'), el('span', 'game-title', g.title), el('span', 'game-sub', g.sub));
    grid.append(a);
  });
  const books = el('a', 'game-card books');
  books.href = BOOKS;
  books.style.setProperty('--a', '#f1e6d2');
  books.style.setProperty('--b', '#e9b9a8');
  books.append(img('books', 'game-icon'), el('span', 'game-title', 'הספרים שלנו'), el('span', 'game-sub', 'ספרי חיות לפני השינה'));
  grid.append(books);

  const foot = el('footer', 'credits', 'ציורי החיות: Microsoft Fluent Emoji (רישיון MIT). צלילים: Mixkit, Suno ו-Wikimedia Commons.');
  page.append(head, hero, parade, grid, foot);
  app.replaceChildren(page);
  document.title = 'החיות של טוהר והלני';
}

function musicButton() {
  const b = el('button', 'tool');
  const draw = () => {
    b.innerHTML = musicPlaying() ? '♪' : '<s>♪</s>';
    b.title = musicPlaying() ? 'מנגינה: פועלת' : 'מנגינה: כבויה';
    b.classList.toggle('off', !musicPlaying());
  };
  b.addEventListener('click', () => {
    if (musicPlaying()) stopMusic();
    else startMusic(location.hash.includes('night') ? 'night' : 'day');
    draw();
  });
  draw();
  return b;
}

function speechButton() {
  const b = el('button', 'tool');
  const draw = () => {
    b.innerHTML = isSpeechOn() ? '🗣️' : '<s>🗣️</s>';
    b.title = isSpeechOn() ? 'אומרים את השמות' : 'בלי דיבור';
    b.classList.toggle('off', !isSpeechOn());
  };
  b.addEventListener('click', () => {
    setSpeech(!isSpeechOn());
    draw();
    if (isSpeechOn()) say('שלום!');
  });
  draw();
  return b;
}

// ---------- a game ----------

function openGame(g) {
  const page = el('div', 'play');
  page.style.setProperty('--a', g.color[0]);
  page.style.setProperty('--b', g.color[1]);
  const bar = el('div', 'bar');
  const homeBtn = el('a', 'home-btn');
  homeBtn.href = '#/';
  homeBtn.append(img('house'));
  const tools = el('div', 'tools');
  tools.append(musicButton(), speechButton());
  bar.append(homeBtn, el('h2', 'bar-title', g.title), tools);
  const stage = el('div', `stage s-${g.id}`);
  page.append(bar, stage);
  app.replaceChildren(page);
  document.title = `${g.title} · החיות של טוהר והלני`;
  cleanup = g.mount(stage) || null;
}

window.addEventListener('hashchange', route);
route();

// ---------- offline and updates ----------

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(BASE + 'sw.js', { scope: BASE }).catch(() => {});
}

// A newer version on the site? Reload when the app comes back to the screen.
async function checkVersion() {
  if (!import.meta.env.PROD) return;
  try {
    const { build } = await fetch(BASE + 'version.json', { cache: 'no-store' }).then((r) => r.json());
    if (build && build !== __BUILD__) location.reload();
  } catch {}
}
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && checkVersion());
