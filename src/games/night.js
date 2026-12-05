// Good night, animals: touch each animal and it falls asleep. When all are asleep, the lullaby plays.
import { ANIMALS } from '../data.js';
import { note, say, startMusic, stopMusic } from '../audio.js';
import { el, img, tap, bump, burst, sample, rand } from '../util.js';

const SLEEPY = ['cow', 'pig', 'ewe', 'dog', 'cat', 'rabbit', 'bear', 'monkey', 'elephant', 'lion', 'penguin', 'koala', 'duck', 'owl', 'fox', 'turtle', 'baby_chick', 'giraffe', 'panda', 'unicorn'];
const HUSH = [79, 76, 72, 74, 76, 72];

export default {
  id: 'night',
  title: 'לילה טוב, חיות',
  sub: 'משכיבים את החיות לישון',
  icon: 'crescent_moon',
  color: ['#5a63c9', '#26295e'],
  mount(stage) {
    stage.classList.add('night-game');
    let started = false;

    function begin() {
      stage.replaceChildren();
      const sky = el('div', 'sky');
      for (let i = 0; i < 26; i++) {
        const s = el('span', 'twinkle');
        Object.assign(s.style, { left: `${rand(0, 100)}%`, top: `${rand(0, 55)}%`, animationDelay: `${rand(0, 3)}s` });
        sky.append(s);
      }
      const moon = img('crescent_moon', 'moon');
      sky.append(moon);
      const ground = el('div', 'meadow');
      const bed = el('div', 'sleepers');
      const who = sample(SLEEPY.filter((s) => ANIMALS[s]), window.innerWidth > window.innerHeight ? 6 : 4);
      let asleep = 0;
      say('בואו נשכיב את החיות לישון', 300);
      who.forEach((id, i) => {
        const b = el('button', 'sleeper');
        const pic = img(id);
        const z = img('zzz', 'zzz');
        b.append(pic, z);
        tap(b, () => {
          if (b.classList.contains('asleep')) {
            bump(z, 'jump');
            return;
          }
          b.classList.add('asleep');
          asleep++;
          note(HUSH[i % HUSH.length], { volume: 0.18, length: 2, type: 'sine' });
          burst(b, ['star', 'sparkles'], 6);
          say(`לילה טוב, ${ANIMALS[id].he}`);
          if (asleep === who.length) setTimeout(allAsleep, 1600);
        });
        bed.append(b);
      });
      ground.append(bed);
      stage.append(sky, ground);

      function allAsleep() {
        if (!stage.isConnected) return;
        moon.classList.add('glow');
        const end = el('div', 'goodnight');
        const pic = new Image();
        pic.src = `${import.meta.env.BASE_URL}art/night.webp`;
        pic.alt = '';
        pic.className = 'night-art';
        end.append(pic, el('div', 'goodnight-text', 'לילה טוב, טוהר והלני 💤'));
        const again = el('button', 'pill', 'עוד פעם');
        again.addEventListener('click', begin);
        end.append(again);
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
