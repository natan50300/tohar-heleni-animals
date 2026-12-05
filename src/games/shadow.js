// Whose shadow is it? A dark shape at the top; touch the animal that matches it.
import { ANIMALS } from '../data.js';
import { say, tada, oops, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, sample, shuffle, wait, animalVoice, confetti } from '../util.js';

const POOL = ['cow', 'pig', 'horse', 'rooster', 'duck', 'dog', 'cat', 'rabbit', 'elephant', 'giraffe', 'lion', 'monkey', 'zebra', 'penguin', 'turtle', 'snail', 'butterfly', 'dolphin', 'spouting_whale', 'octopus', 'crab', 'owl', 'kangaroo', 'camel', 'flamingo', 'hedgehog', 'bird', 'frog', 'unicorn', 'koala', 'sloth'];

export default {
  id: 'shadow',
  title: 'של מי הצל?',
  sub: 'מוצאים את החיה לפי הצל',
  icon: 'sun',
  color: ['#9aa7ff', '#5d6bd8'],
  mount(stage) {
    stage.classList.add('shadow-game');
    preload(POOL.map((id) => ANIMALS[id].snd));
    let last = null;
    let wins = 0;
    let alive = true;

    function round() {
      if (!alive) return;
      stage.replaceChildren();
      let who = pick(POOL);
      while (who === last) who = pick(POOL);
      last = who;
      const top = el('div', 'shadow-top');
      const shade = img(who, 'shade');
      top.append(shade);
      const row = el('div', 'options');
      const n = wins >= 6 ? 4 : wins >= 3 ? 3 : 2;
      const opts = shuffle([who, ...sample(POOL.filter((p) => p !== who), n - 1)]);
      stage.append(top, row);
      say('של מי הצל?', 300);
      let done = false;
      opts.forEach((o) => {
        const b = el('button', 'option');
        const pic = img(o);
        b.append(pic);
        tap(b, async () => {
          if (done) return;
          if (o !== who) {
            bump(b, 'shake');
            oops();
            return;
          }
          done = true;
          shade.classList.add('lit');
          b.classList.add('right');
          burst(shade, ['star', 'sparkles'], 12);
          tada();
          await wait(300);
          animalVoice(who, shade);
          if (++wins % 5 === 0) confetti();
          await wait(2800);
          round();
        });
        row.append(b);
      });
    }

    round();
    return () => (alive = false);
  },
};
