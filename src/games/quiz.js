// Whose voice is it? A real recording plays; find the animal that makes it.
import { ANIMALS } from '../data.js';
import { play, say, preload, tada, oops } from '../audio.js';
import { el, img, tap, bump, burst, sample, shuffle, wait, cheer, progress, landscape, animalVoice } from '../util.js';

// Only animals with their own clear recording (not a borrowed or quiet one).
const QUIET = new Set(['butterfly', 'dragonfly', 'snail', 'hedgehog', 'koala', 'panda', 'otter', 'camel', 'toucan', 'flamingo', 'grasshopper', 'beaver', 'arcticfox', 'seal', 'zebra', 'crab', 'reindeer']);
const VOICES = Object.keys(ANIMALS).filter((id) => ANIMALS[id].snd === id && !QUIET.has(id));
const ROUNDS = 6;

export default {
  id: 'quiz',
  title: 'של מי הקול?',
  sub: 'שומעים קול ומוצאים את החיה',
  icon: 'rooster',
  color: ['#8fd3ff', '#5a6fe0'],
  mount(stage) {
    const top = el('div', 'quiz-top');
    const again = el('button', 'listen', '<span class="ring"></span><svg viewBox="0 0 24 24"><path d="M3 9.5h3.8L12 5v14l-5.2-4.5H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
    const prog = progress(ROUNDS);
    top.append(again, prog.node);
    const row = el('div', 'choices');
    stage.append(top, row);
    let answer = null;
    let round = 0;
    let busy = false;
    let order = shuffle(VOICES);

    const listen = () => {
      bump(again, 'jump');
      again.classList.add('playing');
      play(ANIMALS[answer].snd, { solo: true }).then((len) => setTimeout(() => again.classList.remove('playing'), len * 1000));
    };
    tap(again, listen);

    async function next() {
      if (round === ROUNDS) {
        cheer(stage, 'אלופות!');
        say('כל הכבוד! ניחשתן את כל הקולות');
        await wait(2600);
        if (!stage.isConnected) return;
        round = 0;
        order = shuffle(VOICES);
        prog.set(0);
      }
      busy = false;
      answer = order.pop();
      const count = landscape() ? 4 : 3;
      const others = sample(VOICES.filter((id) => id !== answer && ANIMALS[id].g !== ANIMALS[answer].g), count - 1);
      const options = shuffle([answer, ...others]);
      preload(options.map((id) => ANIMALS[id].snd));
      row.replaceChildren();
      options.forEach((id, i) => {
        const card = el('button', 'choice');
        card.style.setProperty('--d', `${i * 70}ms`);
        const pic = img(id);
        card.append(pic, el('span', 'choice-name', ANIMALS[id].he));
        tap(card, async () => {
          if (busy) return;
          if (id === answer) {
            busy = true;
            card.classList.add('right');
            row.querySelectorAll('.choice').forEach((c) => c !== card && c.classList.add('fade'));
            tada();
            burst(pic, ['star', 'spark', 'heart'], 14);
            await wait(350);
            await animalVoice(id, pic);
            round++;
            prog.set(round);
            await wait(1900);
            if (stage.isConnected) next();
          } else {
            bump(card, 'shake');
            oops(`לא נורא, זה ${ANIMALS[id].he}. נסו שוב`);
          }
        });
        row.append(card);
      });
      await wait(450);
      if (stage.isConnected) {
        say('של מי הקול הזה?');
        setTimeout(() => stage.isConnected && listen(), 1300);
      }
    }
    next();
  },
};
