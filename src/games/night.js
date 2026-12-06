// Good night, animals: touch each animal and it falls asleep. When all are asleep, the lullaby plays.
import { ANIMALS, GROWNUPS, sizeOf, FLIERS } from '../data.js';
import { note, say, startMusic, stopMusic, preload, play } from '../audio.js';
import { el, img, tap, bump, burst, sample, rand, backdrop, landscape } from '../util.js';

const HUSH = [79, 76, 72, 74, 76, 72];
const SLEEPY = GROWNUPS.filter((id) => ANIMALS[id].g !== 'sea' && !FLIERS.has(id) && sizeOf(id) >= 0.45);

export default {
  id: 'night',
  title: 'לילה טוב, חיות',
  sub: 'משכיבים את החיות לישון',
  icon: 'owl',
  color: ['#6a74e0', '#20245a'],
  mount(stage) {
    let started = false;

    function begin() {
      stage.replaceChildren();
      const sky = el('div', 'night-scene');
      sky.append(backdrop('night', 'night-bg'));
      for (let i = 0; i < 18; i++) {
        const s = el('span', 'firefly');
        Object.assign(s.style, { left: `${rand(0, 100)}%`, top: `${rand(35, 90)}%`, animationDelay: `${rand(0, 4)}s`, animationDuration: `${rand(3, 6)}s` });
        sky.append(s);
      }
      const bed = el('div', 'sleepers');
      const who = sample(SLEEPY, landscape() ? 5 : 4);
      preload(who.map((id) => ANIMALS[id].snd));
      let asleep = 0;
      say('בואו נשכיב את החיות לישון', 300);
      who.forEach((id, i) => {
        const b = el('button', 'sleeper');
        b.style.setProperty('--h', `${(0.55 + sizeOf(id) * 0.45) * 100}%`);
        b.style.setProperty('--d', `${i * 90}ms`);
        const pic = img(id);
        const z = el('span', 'zzz', 'Z<small>z</small><small>z</small>');
        b.append(pic, z);
        tap(b, () => {
          if (b.classList.contains('asleep')) {
            bump(z, 'jump');
            return;
          }
          b.classList.add('asleep');
          asleep++;
          play(ANIMALS[id].snd, { rate: (ANIMALS[id].rate || 1) * 0.85, volume: 0.35, solo: true });
          note(HUSH[i % HUSH.length], { volume: 0.16, length: 2.2, type: 'sine' });
          burst(b, ['star', 'spark'], 6);
          say(`לילה טוב, ${ANIMALS[id].he}`, 900);
          if (asleep === who.length) setTimeout(allAsleep, 2200);
        });
        bed.append(b);
      });
      sky.append(bed);
      stage.append(sky);

      function allAsleep() {
        if (!stage.isConnected) return;
        sky.classList.add('all-asleep');
        const end = el('div', 'goodnight');
        const pic = new Image();
        pic.src = `${import.meta.env.BASE_URL}art/night.webp`;
        pic.alt = '';
        pic.className = 'night-art';
        const again = el('button', 'glass-btn', 'עוד פעם');
        again.addEventListener('click', begin);
        end.append(pic, el('div', 'goodnight-text', 'לילה טוב, טוהר והלני'), again);
        stage.append(end);
        say('לילה טוב, טוהר והלני. חלומות פז');
        startMusic('night');
        started = true;
      }
    }

    begin();
    return () => started && stopMusic();
  },
};
