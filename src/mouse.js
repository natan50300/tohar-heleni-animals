// Our own little mouse (drawn in ChatGPT): poses in public/mouse, clothes and things in public/mouse too.
import { el, tap, bump, burst } from './util.js';
import { note, say } from './audio.js';

const BASE = import.meta.env.BASE_URL;

export const NAME = 'פיצי'; // placeholder until the girls choose a name
export const mouseSrc = (id) => `${BASE}mouse/${id}.webp`;
export const POSES = ['happy', 'wave', 'eat', 'run', 'sleep', 'surprised'];

export function mouseImg(id, cls = '') {
  const i = new Image();
  i.src = mouseSrc(id);
  i.alt = '';
  i.draggable = false;
  if (cls) i.className = cls;
  return i;
}

// A tiny squeak: two quick high notes.
export function squeak() {
  note(96, { volume: 0.07, length: 0.12, type: 'sine' });
  note(100, { at: 0.09, volume: 0.07, length: 0.16, type: 'sine' });
}

// The mouse as a friend that answers a touch.
export function friend(pose, cls, text) {
  const b = el('button', `pitzi ${cls}`);
  const pic = mouseImg(pose);
  b.append(pic);
  tap(b, () => {
    squeak();
    bump(pic, 'jump');
    burst(pic, ['heart', 'spark'], 8);
    if (text) say(text);
  });
  return b;
}
