// What do the animals eat? A hungry animal waits; give it the right food and it munches happily.
import { ANIMALS, FOOD } from '../data.js';
import { play, say, tada, oops, preload } from '../audio.js';
import { el, img, foodImg, backdrop, tap, bump, burst, sample, shuffle, wait, cheer, progress, landscape, animalVoice } from '../util.js';
import { flyTo } from '../fly.js';

const EATERS = Object.keys(FOOD);
const ROUNDS = 5;

export default {
  id: 'feed',
  title: 'מה אוכלים?',
  sub: 'מאכילים כל חיה במה שהיא אוהבת',
  icon: 'rabbit',
  color: ['#ffe27a', '#ff9c4a'],
  mount(stage) {
    const prog = progress(ROUNDS);
    const diner = el('div', 'diner');
    const plate = el('div', 'plates');
    stage.append(prog.node, diner, plate);
    let round = 0;
    let order = shuffle(EATERS);
    preload(['munch']);

    async function next() {
      if (round === ROUNDS) {
        cheer(stage, 'כולם שבעים!');
        say('כל הכבוד! כל החיות אכלו');
        await wait(2600);
        if (!stage.isConnected) return;
        round = 0;
        prog.set(0);
        order = shuffle(EATERS);
      }
      const id = order.pop();
      const { food, he } = FOOD[id];
      const wrong = sample([...new Set(Object.values(FOOD).map((f) => f.food))].filter((f) => f !== food), landscape() ? 3 : 2);
      preload([ANIMALS[id].snd]);
      let done = false;

      const pic = img(id, 'diner-pic');
      const think = el('div', 'think');
      think.append(el('span', '', '?'));
      stage.querySelector('.soft-bg')?.remove();
      stage.prepend(backdrop(ANIMALS[id].g, 'soft-bg'));
      diner.replaceChildren(pic, think);
      bump(pic, 'arrive');
      tap(pic, () => animalVoice(id, pic));

      plate.replaceChildren();
      shuffle([food, ...wrong]).forEach((f, i) => {
        const b = el('button', 'plate');
        b.style.setProperty('--d', `${i * 80}ms`);
        const fp = foodImg(f);
        b.append(fp);
        tap(b, async () => {
          if (done) return;
          if (f === food) {
            done = true;
            think.remove();
            tada();
            await flyTo(fp, pic, { scale: 0.3, ms: 700 });
            b.classList.add('eaten');
            bump(pic, 'munching');
            play('munch', { volume: 0.9 });
            burst(pic, ['heart', 'spark', 'star'], 12);
            await wait(900);
            await animalVoice(id, pic, { name: false, text: 'יאמי!' });
            say(`${ANIMALS[id].he} ${ANIMALS[id].f ? 'אוהבת' : 'אוהב'} ${he}`, 300);
            round++;
            prog.set(round);
            await wait(2400);
            if (stage.isConnected) next();
          } else {
            bump(pic, 'no');
            bump(b, 'shake');
            oops(`לא תודה! ${ANIMALS[id].f ? 'היא רוצה' : 'הוא רוצה'} משהו אחר`);
          }
        });
        plate.append(b);
      });
      await wait(500);
      if (stage.isConnected) say(`${ANIMALS[id].he} ${ANIMALS[id].f ? 'רעבה' : 'רעב'}. מה ${ANIMALS[id].f ? 'היא אוכלת' : 'הוא אוכל'}?`);
    }
    next();
  },
};
