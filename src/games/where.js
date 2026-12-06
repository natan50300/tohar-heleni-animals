// Where is the...? (for a two-year-old): two big animals; the voice asks for one of them. Learning first words.
import { ANIMALS, GROWNUPS } from '../data.js';
import { say, tada, oops, preload } from '../audio.js';
import { el, img, tap, bump, burst, sample, shuffle, wait, cheer, progress, animalVoice, pick } from '../util.js';

// Familiar first-word animals.
const FIRST = ['dog', 'cat', 'cow', 'duck', 'sheep', 'horse', 'pig', 'hen', 'rooster', 'lion', 'elephant', 'monkey', 'rabbit', 'fish', 'frog', 'bear', 'giraffe', 'penguin', 'butterfly', 'bee', 'owl', 'mouse', 'donkey', 'goat', 'tiger', 'zebra', 'turtle', 'snail'].filter((id) => GROWNUPS.includes(id));
const ROUNDS = 5;

export default {
  id: 'where',
  title: 'איפה ה...?',
  sub: 'לגיל שנתיים: מוצאים חיה',
  icon: 'dog',
  color: ['#b8f0a0', '#45b36b'],
  mount(stage) {
    const prog = progress(ROUNDS);
    const pair = el('div', 'pair');
    stage.append(prog.node, pair);
    let round = 0;
    let last = null;

    async function next() {
      if (round === ROUNDS) {
        cheer(stage, 'כל הכבוד!');
        say('כל הכבוד! מצאת את כולם');
        await wait(2600);
        if (!stage.isConnected) return;
        round = 0;
        prog.set(0);
      }
      let [a, b] = sample(FIRST, 2);
      if (a === last) [a, b] = [b, a];
      const target = pick([a, b]);
      last = target;
      preload([ANIMALS[a].snd, ANIMALS[b].snd]);
      let done = false;
      const ask = () => say(`איפה ה${ANIMALS[target].he}?`);
      pair.replaceChildren();
      shuffle([a, b]).forEach((id, i) => {
        const card = el('button', 'big-card');
        card.style.setProperty('--d', `${i * 100}ms`);
        const pic = img(id);
        card.append(pic, el('span', 'big-name', ANIMALS[id].he));
        tap(card, async () => {
          if (done) return;
          if (id === target) {
            done = true;
            card.classList.add('right');
            tada();
            burst(pic, ['star', 'heart', 'spark'], 16);
            await animalVoice(id, pic, { name: false });
            say(`נכון! ${ANIMALS[id].he}`, 200);
            round++;
            prog.set(round);
            await wait(2300);
            if (stage.isConnected) next();
          } else {
            bump(card, 'shake');
            oops(`זה ${ANIMALS[id].he}. איפה ה${ANIMALS[target].he}?`);
          }
        });
        pair.append(card);
      });
      await wait(500);
      if (stage.isConnected) ask();
    }
    next();
  },
};
