// Bubbles under the sea: sea animals float up inside bubbles. Pop a bubble and the animal swims free.
import { ANIMALS, inGroup } from '../data.js';
import { play, preload } from '../audio.js';
import { el, img, tap, burst, pick, rand, backdrop, animalVoice, landscape } from '../util.js';

const SEA = [...inGroup('sea'), 'penguin', 'goldfish', 'frog', 'duckling'];

export default {
  id: 'bubbles',
  title: 'בועות בים',
  sub: 'מפוצצים בועות ומשחררים חיות',
  icon: 'clownfish',
  color: ['#7fd8ff', '#2a6fd6'],
  mount(stage) {
    const sea = el('div', 'sea');
    const count = el('div', 'bubble-count', '0');
    sea.append(backdrop('sea', 'sea-bg'), count);
    stage.append(sea);
    preload(['pop', 'bubbles', ...SEA.map((id) => ANIMALS[id].snd)]);
    let popped = 0;
    let timer = null;

    function blow() {
      if (!stage.isConnected) return;
      const live = sea.querySelectorAll('.bubble:not(.popped)').length;
      if (live < (landscape() ? 7 : 5)) {
        const id = pick(SEA);
        const size = rand(landscape() ? 17 : 24, landscape() ? 24 : 32);
        const b = el('button', 'bubble');
        b.style.setProperty('--size', `${size}vmin`);
        b.style.setProperty('--t', `${rand(8, 12)}s`);
        b.style.setProperty('--sway', `${rand(-6, 6)}vmin`);
        const widthPct = (size * Math.min(innerWidth, innerHeight)) / innerWidth;
        b.style.left = `${rand(2, 98 - widthPct)}%`;
        const pic = img(id);
        b.append(pic, el('span', 'shine'));
        tap(b, () => {
          if (b.classList.contains('popped')) return;
          b.classList.add('popped');
          play('pop', { rate: rand(0.9, 1.2) });
          burst(b, ['dot', 'dot', 'spark'], 10);
          // The animal stays where the bubble was, says hello, and swims away.
          const r = b.getBoundingClientRect();
          const s = sea.getBoundingClientRect();
          const free = img(id, 'free');
          Object.assign(free.style, { left: `${r.left - s.left + r.width * 0.15}px`, top: `${r.top - s.top + r.height * 0.15}px`, width: `${r.width * 0.7}px`, height: `${r.height * 0.7}px` });
          sea.append(free);
          b.remove();
          setTimeout(() => animalVoice(id, free), 120);
          setTimeout(() => free.classList.add('away'), 1400);
          setTimeout(() => free.remove(), 3200);
          popped++;
          count.textContent = popped;
          count.classList.remove('pop');
          void count.offsetWidth;
          count.classList.add('pop');
        });
        b.addEventListener('animationend', () => b.remove());
        sea.append(b);
      }
      timer = setTimeout(blow, rand(700, 1300));
    }
    blow();
    return () => clearTimeout(timer);
  },
};
