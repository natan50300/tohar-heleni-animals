// Where is my mother? A real baby animal looks for its mother; touch the right one and the baby runs to her.
import { ANIMALS, BABIES } from '../data.js';
import { play, say, tada, oops, preload } from '../audio.js';
import { el, img, backdrop, tap, bump, burst, sample, shuffle, wait, cheer, progress, landscape, animalVoice } from '../util.js';
import { flyTo } from '../fly.js';

const MOTHERS = Object.keys(BABIES);
const ROUNDS = 5;

export default {
  id: 'babies',
  title: 'איפה אמא?',
  sub: 'מחזירים כל תינוק לאמא שלו',
  icon: 'babyelephant',
  color: ['#ffb4c8', '#c86dd7'],
  mount(stage) {
    const prog = progress(ROUNDS);
    const baby = el('div', 'baby-spot');
    const moms = el('div', 'moms');
    stage.append(prog.node, baby, moms);
    let round = 0;
    let order = shuffle(MOTHERS);

    async function next() {
      if (round === ROUNDS) {
        cheer(stage, 'כל התינוקות עם אמא!');
        say('כל הכבוד! כל התינוקות מצאו את אמא');
        await wait(2700);
        if (!stage.isConnected) return;
        round = 0;
        prog.set(0);
        order = shuffle(MOTHERS);
      }
      const mom = order.pop();
      const kid = BABIES[mom];
      const others = sample(MOTHERS.filter((m) => m !== mom), landscape() ? 3 : 2);
      preload([ANIMALS[kid].snd, ANIMALS[mom].snd]);
      let done = false;

      const kidPic = img(kid, 'baby-pic');
      const ask = el('div', 'ask', 'איפה אמא שלי?');
      stage.querySelector('.soft-bg')?.remove();
      stage.prepend(backdrop(ANIMALS[mom].g, 'soft-bg'));
      baby.replaceChildren(kidPic, ask);
      bump(kidPic, 'arrive');
      tap(kidPic, () => animalVoice(kid, kidPic, { name: false }));

      moms.replaceChildren();
      shuffle([mom, ...others]).forEach((id, i) => {
        const card = el('button', 'mom');
        card.style.setProperty('--d', `${i * 80}ms`);
        const pic = img(id);
        card.append(pic, el('span', 'choice-name', ANIMALS[id].he));
        tap(card, async () => {
          if (done) return;
          if (id === mom) {
            done = true;
            ask.remove();
            tada();
            card.classList.add('right');
            await flyTo(kidPic, pic, { scale: 0.55, ms: 800 });
            kidPic.style.visibility = 'hidden';
            const small = img(kid, 'with-mom');
            card.append(small);
            burst(card, ['heart', 'heart', 'spark'], 14);
            await animalVoice(mom, pic, { name: false });
            say(`${ANIMALS[kid].he} ו${ANIMALS[mom].he}`, 200);
            round++;
            prog.set(round);
            await wait(2600);
            if (stage.isConnected) next();
          } else {
            bump(card, 'shake');
            oops(`לא נורא. זאת לא אמא שלי, נסו שוב`);
          }
        });
        moms.append(card);
      });
      await wait(500);
      if (stage.isConnected && !done) {
        animalVoice(kid, kidPic, { name: false, text: 'איפה אמא?' });
        say(`${ANIMALS[kid].he} מחפש את אמא`.replace('מחפש', ANIMALS[kid].f ? 'מחפשת' : 'מחפש'), 1400);
      }
    }
    next();
  },
};
