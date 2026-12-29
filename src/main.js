import '@fontsource-variable/rubik';
import './style.css';
import { audio, hush, startMusic, stopMusic, musicPlaying, isSpeechOn, setSpeech, say, play, preload } from './audio.js';
import { el, img, tap, burst, shuffle, animalVoice } from './util.js';
import { ANIMALS, GROWNUPS } from './data.js';
import worlds from './games/worlds.js';
import album from './games/album.js';
import quiz from './games/quiz.js';
import babies from './games/babies.js';
import feed from './games/feed.js';
import hide from './games/hide.js';
import shadow from './games/shadow.js';
import memory, { mouseMemory } from './games/memory.js';
import mouseMaze from './games/mouse-maze.js';
import mouseDress from './games/mouse-dress.js';
import mouseCount from './games/mouse-count.js';
import bubbles from './games/bubbles.js';
import piano from './games/piano.js';
import count from './games/count.js';
import puzzle from './games/puzzle.js';
import night from './games/night.js';
import peekaboo from './games/peekaboo.js';
import magic from './games/magic.js';
import pet from './games/pet.js';
import train from './games/train.js';
import where from './games/where.js';

const BASE = import.meta.env.BASE_URL;
// Games for the littlest one (age 1-2): only touching, nothing to get wrong.
const LITTLE = [peekaboo, magic, pet, train, where];
const BIGGER = [worlds, album, quiz, babies, feed, hide, shadow, memory, bubbles, piano, count, puzzle, night];
// The mouse's own games open the list.
const MOUSE = [mouseDress, mouseMaze, mouseCount, mouseMemory];
const GAMES = [...MOUSE, ...LITTLE, ...BIGGER];
const BOOKS = 'https://natan50300.github.io/tohar-heleni-books/';

const ICONS = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11.2 12 3.5l9 7.7V20a1 1 0 0 1-1 1h-5.2v-6.2H9.2V21H4a1 1 0 0 1-1-1z"/></svg>',
  music: '<svg viewBox="0 0 24 24"><path d="M9 17.5a3 3 0 1 1-2-2.8V5.6L19 3v11.5a3 3 0 1 1-2-2.8V7.4L9 9.2z"/></svg>',
  speech: '<svg viewBox="0 0 24 24"><path d="M3 9.5h3.8L12 5v14l-5.2-4.5H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 4.5c2.8-.9 5.5-.6 8 1.2v14c-2.5-1.8-5.2-2.1-8-1.2zM20 4.5c-2.8-.9-5.5-.6-8 1.2v14c2.5-1.8 5.2-2.1 8-1.2z"/></svg>',
};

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
  document.querySelectorAll('.says, .particle, .confetti, .flyer, .drag-ghost').forEach((n) => n.remove());
  if (game) openGame(game);
  else home();
  window.scrollTo(0, 0);
}

// A game's picture: an animal, or a picture of its own (the mouse).
function gameIcon(g, cls) {
  const i = img(g.icon || 'cow', cls);
  if (g.iconSrc) i.src = g.iconSrc;
  return i;
}

// ---------- home ----------

function home() {
  const page = el('div', 'home');

  const head = el('header', 'home-head');
  const title = el('h1', 'home-title', '<small>העולם של</small>החיות של טוהר והלני');
  const tools = el('div', 'tools');
  tools.append(musicButton(), speechButton());
  head.append(title, tools);

  // Tohar and Heleni with the animals (drawn in ChatGPT from their character sheets). A touch makes them laugh.
  const hero = el('section', 'hero');
  const heroImg = new Image();
  heroImg.src = `${BASE}art/hero.webp`;
  heroImg.alt = 'טוהר והלני עם החיות';
  heroImg.draggable = false;
  const heroText = el('div', 'hero-text', `<b>בואו נכיר את החיות!</b><span>${Object.keys(ANIMALS).length} חיות, הקולות האמיתיים שלהן ו-${GAMES.length} משחקים</span>`);
  hero.append(heroImg, heroText);
  tap(hero, (e) => {
    play(Math.random() < 0.5 ? 'laugh-girl' : 'laugh-baby', { solo: true });
    burst({ x: e.clientX, y: e.clientY }, ['heart', 'spark', 'star'], 12);
  });

  // A ribbon of real animals; each one answers a touch.
  const strip = el('section', 'strip');
  const ribbon = el('div', 'ribbon');
  // Every animal on the site, in a row that scrolls sideways (finger swipe, mouse drag, mouse wheel or the arrows).
  const who = shuffle(GROWNUPS);
  let dragged = false;
  who.forEach((id, i) => {
    const b = el('button', 'friend');
    b.style.setProperty('--d', `${Math.min(i, 8) * 60}ms`);
    const pic = img(id);
    pic.loading = 'lazy';
    b.append(pic, el('span', 'friend-name', ANIMALS[id].he));
    // "click" (not touch-down), so a swipe along the row scrolls instead of playing a sound.
    b.addEventListener('click', () => {
      if (dragged) return;
      animalVoice(id, pic);
      burst(pic, ['spark', 'star'], 6);
    });
    ribbon.append(b);
  });
  // Mouse: drag the row with the button held down.
  ribbon.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    const x0 = e.clientX;
    const s0 = ribbon.scrollLeft;
    dragged = false;
    const move = (ev) => {
      if (Math.abs(ev.clientX - x0) > 6) dragged = true;
      if (dragged) ribbon.scrollLeft = s0 - (ev.clientX - x0);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      setTimeout(() => (dragged = false), 0);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });
  // Mouse wheel: up/down moves the row sideways.
  ribbon.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        ribbon.scrollLeft -= e.deltaY;
      }
    },
    { passive: false },
  );
  const step = (dir) => ribbon.scrollBy({ left: dir * ribbon.clientWidth * 0.8, behavior: 'smooth' });
  const toStart = el('button', 'ribbon-arrow start', '›');
  const toEnd = el('button', 'ribbon-arrow end', '‹');
  toStart.setAttribute('aria-label', 'קודם');
  toEnd.setAttribute('aria-label', 'עוד חיות');
  // Right-to-left page: "more" is to the left (negative scroll).
  toStart.addEventListener('click', () => step(1));
  toEnd.addEventListener('click', () => step(-1));
  const wrap = el('div', 'ribbon-wrap');
  wrap.append(ribbon, toStart, toEnd);
  strip.append(el('h2', 'section-title', 'נגעו בחיה ותשמעו אותה'), wrap);
  preload(who.slice(0, 8).map((id) => ANIMALS[id].snd));

  const card = (g, i) => {
    const a = el('a', 'game-card');
    a.href = `#/${g.id}`;
    a.style.setProperty('--a', g.color[0]);
    a.style.setProperty('--b', g.color[1]);
    a.style.setProperty('--d', `${i * 40}ms`);
    a.append(gameIcon(g, 'game-pop'), el('span', 'game-title', g.title), el('span', 'game-sub', g.sub));
    return a;
  };
  // All the games together in one list.
  const grid = el('div', 'games');
  GAMES.forEach((g, i) => grid.append(card(g, i)));
  const books = el('a', 'game-card books');
  books.href = BOOKS;
  books.style.setProperty('--a', '#f6e7cf');
  books.style.setProperty('--b', '#e4a98f');
  books.append(el('span', 'game-pop book-icon', ICONS.book), el('span', 'game-title', 'הספרים שלנו'), el('span', 'game-sub', 'סיפורים לפני השינה'));
  grid.append(books);

  const foot = el(
    'footer',
    'credits',
    'ציורי החיות והרקעים נוצרו במיוחד עם ChatGPT. קולות החיות הם הקלטות אמיתיות מארכיון BBC Sound Effects (רישיון RemArc, לשימוש אישי ומשפחתי).',
  );
  page.append(head, hero, strip, el('h2', 'section-title', 'משחקים'), grid, foot);
  app.replaceChildren(page);
  document.title = 'החיות של טוהר והלני';
}

function toolButton(icon, isOn, toggle, labels) {
  const b = el('button', 'tool', icon);
  const draw = () => {
    b.classList.toggle('off', !isOn());
    b.title = isOn() ? labels[0] : labels[1];
    b.setAttribute('aria-label', b.title);
  };
  b.addEventListener('click', () => {
    toggle();
    draw();
  });
  draw();
  return b;
}

const musicButton = () =>
  toolButton(
    ICONS.music,
    musicPlaying,
    () => (musicPlaying() ? stopMusic() : startMusic(location.hash.includes('night') ? 'night' : 'day')),
    ['מנגינה פועלת', 'מנגינה כבויה'],
  );

const speechButton = () =>
  toolButton(
    ICONS.speech,
    isSpeechOn,
    () => {
      setSpeech(!isSpeechOn());
      if (isSpeechOn()) say('שלום!');
    },
    ['אומרים את השמות', 'בלי דיבור'],
  );

// ---------- a game ----------

function openGame(g) {
  const page = el('div', `play p-${g.id}`);
  page.style.setProperty('--a', g.color[0]);
  page.style.setProperty('--b', g.color[1]);
  const bar = el('div', 'bar');
  const homeBtn = el('a', 'tool home-btn', ICONS.home);
  homeBtn.href = '#/';
  homeBtn.setAttribute('aria-label', 'הביתה');
  const tools = el('div', 'tools');
  tools.append(musicButton(), speechButton());
  const name = el('h2', 'bar-title');
  name.append(gameIcon(g, 'bar-icon'), document.createTextNode(g.title));
  bar.append(homeBtn, name, tools);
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
  const sw = navigator.serviceWorker;
  // Store all the pictures and sounds on the phone (public/sw.js). Asked again whenever the page opens, the internet
  // comes back or a new version takes over; files that are already stored are not downloaded again.
  const fill = () => sw.ready.then((r) => r.active?.postMessage('fill'));
  sw.register(BASE + 'sw.js', { scope: BASE }).then(fill).catch(() => {});
  sw.addEventListener('controllerchange', fill);
  window.addEventListener('online', fill);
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
