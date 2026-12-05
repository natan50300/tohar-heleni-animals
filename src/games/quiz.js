// Who makes this sound? A voice plays; touch the animal that made it.
import { ANIMALS } from '../data.js';
import { play, say, tada, oops, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, sample, shuffle, wait, confetti } from '../util.js';

// Only animals with a real, easy-to-know voice.
const POOL = ['cow', 'pig', 'ewe', 'horse', 'rooster', 'duck', 'dog', 'cat', 'frog', 'lion', 'monkey', 'elephant', 'owl', 'honeybee', 'chicken', 'goat', 'parrot', 'bird', 'mouse'];

export default {
  id: 'quiz',
  title: 'מי עושה את הקול?',
  sub: 'שומעים קול ומנחשים',
  icon: 'parrot',
  color: ['#6fe3c1', '#3aa8d8'],
  mount(stage) {
    stage.classList.add('quiz-game');
    preload(POOL.map((id) => ANIMALS[id].snd));
    let last = null;
    let wins = 0;
    let alive = true;

    function round() {
      if (!alive) return;
      stage.replaceChildren();
      let who = pick(POOL);
      // Two animals with the same recording (sheep and goat) never meet in one round.
      while (who === last) who = pick(POOL);
      last = who;
      const ear = el('button', 'ear', '🔊');
      const hint = el('div', 'ear-hint', 'מי עושה ככה?');
      const row = el('div', 'options');
      const others = POOL.filter((p) => p !== who && ANIMALS[p].snd !== ANIMALS[who].snd);
      const opts = shuffle([who, ...sample(others, wins >= 4 ? 2 : 1)]);
      stage.append(ear, hint, row);
      const listen = () => {
        bump(ear, 'jump');
        play(ANIMALS[who].snd, { rate: ANIMALS[who].rate || 1, solo: true });
      };
      tap(ear, listen);
      say('מי עושה ככה?');
      setTimeout(() => alive && listen(), 1300);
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
          b.classList.add('right');
          bump(pic, 'jump');
          burst(pic, ['star', 'sparkles', 'red_heart'], 12);
          tada();
          say(`נכון! ה${ANIMALS[who].he}! ${ANIMALS[who].says || ''}`, 400);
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
