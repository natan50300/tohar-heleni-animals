// Magic touch (for babies): touch anywhere on the screen and an animal appears right there, with its voice.
import { ANIMALS, GROWNUPS, GROUPS } from '../data.js';
import { play, preload } from '../audio.js';
import { el, img, burst, pick, rand, backdrop } from '../util.js';

export default {
  id: 'magic',
  title: 'מגע קסם',
  sub: 'לתינוקות: נוגעים איפה שרוצים',
  icon: 'butterfly',
  color: ['#c9b6ff', '#7f8cff'],
  mount(stage) {
    const field = el('div', 'magic-field');
    field.append(backdrop(pick(GROUPS).id), el('div', 'peek-hint', 'נוגעים בכל מקום!'));
    stage.append(field);
    preload(GROWNUPS.slice(0, 10).map((id) => ANIMALS[id].snd));
    let last = 0;

    field.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      field.querySelector('.peek-hint')?.remove();
      // Little hands bang the screen: at most one new animal every 300 ms.
      const now = performance.now();
      if (now - last < 300) return;
      last = now;
      const r = field.getBoundingClientRect();
      const id = pick(GROWNUPS);
      const a = img(id, 'magic-animal');
      const size = Math.min(r.width, r.height) * rand(0.3, 0.42);
      Object.assign(a.style, { left: `${e.clientX - r.left - size / 2}px`, top: `${e.clientY - r.top - size / 2}px`, width: `${size}px`, height: `${size}px` });
      a.style.setProperty('--r', `${rand(-10, 10)}deg`);
      field.append(a);
      burst({ x: e.clientX, y: e.clientY }, ['star', 'heart', 'spark'], 10);
      play(ANIMALS[id].snd, { rate: ANIMALS[id].rate || 1, solo: true });
      setTimeout(() => a.classList.add('gone'), 2600);
      setTimeout(() => a.remove(), 3300);
      const all = field.querySelectorAll('.magic-animal:not(.gone)');
      if (all.length > 7) all[0].classList.add('gone');
    });
  },
};
