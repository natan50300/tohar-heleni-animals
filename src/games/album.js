// The animal album: every animal on the site, by place. A touch opens a big card with its real voice.
import { ANIMALS, GROUPS, inGroup, BABIES } from '../data.js';
import { preload } from '../audio.js';
import { el, img, tap, animalVoice, burst, bump } from '../util.js';

const MOTHER = Object.fromEntries(Object.entries(BABIES).map(([m, b]) => [b, m]));

export default {
  id: 'album',
  title: 'אלבום החיות',
  sub: 'כל החיות והקולות שלהן',
  icon: 'panda',
  color: ['#ffd37a', '#f08a5d'],
  mount(stage) {
    const chips = el('div', 'chips');
    const grid = el('div', 'album-grid');
    const all = { id: 'all', he: 'כולן', icon: 'lion', color: '#ffe08a' };
    let list = [];
    stage.append(chips, grid);

    function fill(group) {
      chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.g === group.id));
      list = group.id === 'all' ? Object.keys(ANIMALS) : inGroup(group.id);
      grid.replaceChildren();
      list.forEach((id, i) => {
        const card = el('button', 'acard');
        card.style.setProperty('--d', `${Math.min(i, 24) * 25}ms`);
        card.style.setProperty('--c', (GROUPS.find((g) => g.id === ANIMALS[id].g) || all).color);
        card.append(img(id), el('span', 'acard-name', ANIMALS[id].he));
        card.addEventListener('click', () => open(list.indexOf(id)));
        grid.append(card);
      });
      grid.scrollTop = 0;
    }

    [all, ...GROUPS].forEach((g) => {
      const c = el('button', 'chip');
      c.dataset.g = g.id;
      c.append(img(g.icon), el('span', '', g.he));
      c.addEventListener('click', () => fill(g));
      chips.append(c);
    });

    // The big card.
    function open(i) {
      i = (i + list.length) % list.length;
      const id = list[i];
      const a = ANIMALS[id];
      stage.querySelector('.spot')?.remove();
      const spot = el('div', 'spot');
      const card = el('div', 'spot-card');
      card.style.setProperty('--c', (GROUPS.find((g) => g.id === a.g) || all).color);
      const pic = img(id, 'spot-pic');
      const name = el('div', 'spot-name', a.he);
      const says = el('div', 'spot-says', a.says || '');
      const extra = el('div', 'spot-extra');
      const kin = BABIES[id] || MOTHER[id];
      if (kin) {
        const k = el('button', 'kin');
        k.append(img(kin), el('span', '', BABIES[id] ? 'התינוק' : 'אמא'));
        k.addEventListener('click', (e) => {
          e.stopPropagation();
          list = list.includes(kin) ? list : [...list, kin];
          open(list.indexOf(kin));
        });
        extra.append(k);
      }
      const prev = el('button', 'round nav-prev', '›');
      const next = el('button', 'round nav-next', '‹');
      const close = el('button', 'round close', '✕');
      prev.addEventListener('click', () => open(i - 1));
      next.addEventListener('click', () => open(i + 1));
      close.addEventListener('click', () => spot.remove());
      tap(pic, () => {
        animalVoice(id, pic);
        burst(pic, ['spark', 'star', 'heart'], 8);
      });
      card.append(pic, name, says, extra);
      spot.append(card, prev, next, close);
      spot.addEventListener('click', (e) => e.target === spot && spot.remove());
      stage.append(spot);
      preload([ANIMALS[list[(i + 1) % list.length]].snd]);
      setTimeout(() => {
        bump(pic, 'arrive');
        animalVoice(id, pic);
      }, 60);
    }

    fill(all);
  },
};

