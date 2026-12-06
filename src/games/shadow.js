// Whose shadow is it? A dark shape waits; find the animal, and the shadow fills with color.
import { ANIMALS, GROWNUPS } from '../data.js';
import { say, tada, oops, preload } from '../audio.js';
import { el, img, backdrop, tap, bump, burst, sample, shuffle, wait, cheer, progress, landscape, animalVoice } from '../util.js';

const ROUNDS = 6;

export default {
  id: 'shadow',
  title: 'של מי הצל?',
  sub: 'מוצאים את החיה לפי הצורה',
  icon: 'cat',
  color: ['#c5b5ff', '#6a5acd'],
  mount(stage) {
    const prog = progress(ROUNDS);
    const box = el('div', 'shadow-box');
    const row = el('div', 'choices');
    stage.append(prog.node, box, row);
    let round = 0;
    let order = shuffle(GROWNUPS);

    async function next() {
      if (round === ROUNDS) {
        cheer(stage, 'עיניים של נשר!');
        say('כל הכבוד! מצאתן את כל הצללים');
        await wait(2600);
        if (!stage.isConnected) return;
        round = 0;
        prog.set(0);
        order = shuffle(GROWNUPS);
      }
      const id = order.pop();
      const others = sample(GROWNUPS.filter((o) => o !== id && ANIMALS[o].g !== ANIMALS[id].g), landscape() ? 3 : 2);
      preload([ANIMALS[id].snd]);
      let done = false;
      const sh = img(id, 'shadow-pic');
      stage.querySelector('.soft-bg')?.remove();
      stage.prepend(backdrop(ANIMALS[id].g, 'soft-bg'));
      box.replaceChildren(sh);
      bump(sh, 'arrive');
      row.replaceChildren();
      shuffle([id, ...others]).forEach((o, i) => {
        const card = el('button', 'choice');
        card.style.setProperty('--d', `${i * 70}ms`);
        const pic = img(o);
        card.append(pic, el('span', 'choice-name', ANIMALS[o].he));
        tap(card, async () => {
          if (done) return;
          if (o === id) {
            done = true;
            tada();
            card.classList.add('right');
            sh.classList.add('lit');
            burst(sh, ['star', 'spark'], 16);
            await wait(500);
            await animalVoice(id, sh);
            round++;
            prog.set(round);
            await wait(2100);
            if (stage.isConnected) next();
          } else {
            bump(card, 'shake');
            oops();
          }
        });
        row.append(card);
      });
      await wait(400);
      if (stage.isConnected && round === 0) say('של מי הצל הזה?');
    }
    next();
  },
};
