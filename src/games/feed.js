// Feed the animals: the animal is hungry, which food does it want? Touch it (or drag it) to the animal.
import { ANIMALS, FOOD, g } from '../data.js';
import { play, say, tada, oops, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, sample, shuffle, wait, animalVoice, confetti } from '../util.js';
import { flyTo } from '../fly.js';

export default {
  id: 'feed',
  title: 'מאכילים את החיות',
  sub: 'מה כל חיה אוהבת לאכול?',
  icon: 'carrot',
  color: ['#ffb36b', '#ff6b8b'],
  mount(stage) {
    stage.classList.add('feed-game');
    const eaters = Object.keys(FOOD);
    preload([...eaters.map((id) => ANIMALS[id].snd), 'munch']);
    let last = null;
    let streak = 0;
    let alive = true;

    async function round() {
      if (!alive) return;
      stage.replaceChildren();
      let who = pick(eaters);
      while (who === last) who = pick(eaters);
      last = who;
      const hungry = el('div', 'hungry');
      const pic = img(who, 'eater');
      const tummy = el('div', 'tummy', 'רעב!');
      hungry.append(pic, tummy);
      const plate = el('div', 'plate');
      const others = sample(eaters.filter((e) => e !== who), streak >= 4 ? 2 : 1).map((e) => FOOD[e].food);
      const foods = shuffle([FOOD[who].food, ...others]);
      stage.append(hungry, plate);
      tummy.textContent = g(who, 'רעב!', 'רעבה!');
      say(`ה${ANIMALS[who].he} ${g(who, 'רעב! מה הוא אוכל?', 'רעבה! מה היא אוכלת?')}`, 300);
      let done = false;

      foods.forEach((f) => {
        const b = el('button', 'food');
        const fi = img(f);
        b.append(fi);
        tap(b, async () => {
          if (done) return;
          if (f !== FOOD[who].food) {
            bump(b, 'shake');
            bump(pic, 'no');
            oops();
            say('לא, תודה!');
            return;
          }
          done = true;
          await flyTo(fi, pic);
          b.style.visibility = 'hidden';
          bump(pic, 'munching');
          play('munch');
          burst(pic, ['red_heart', 'sparkles'], 10);
          await wait(1000);
          tada();
          animalVoice(who, pic, { name: false });
          say(`יאמי! ה${ANIMALS[who].he} ${g(who, 'אוכל', 'אוכלת')} ${FOOD[who].he}!`, 900);
          if (++streak % 5 === 0) confetti();
          await wait(3000);
          round();
        });
        plate.append(b);
      });
    }

    round();
    return () => (alive = false);
  },
};
