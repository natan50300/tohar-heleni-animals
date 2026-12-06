// Let's count: a few animals in a painted scene; touch each one and count out loud together.
import { ANIMALS, NUMBERS, NUMBERS_M } from '../data.js';
import { note, say, tada, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, wait, confetti, animalVoice, backdrop } from '../util.js';

// Plural forms for "three ducks!".
const MANY = {
  duck: 'ברווזים', duckling: 'ברווזונים', chick: 'אפרוחים', piglet: 'חזרזירים', kitten: 'חתלתולים', puppy: 'גורים', frog: 'צפרדעים',
  clownfish: 'דגי ליצן', butterfly: 'פרפרים', bee: 'דבורים', ladybug: 'פרות משה רבנו', penguin: 'פינגווינים', rabbit: 'ארנבים',
  tortoise: 'צבים', monkey: 'קופים', sheep: 'כבשים', snail: 'חלזונות', owl: 'ינשופים', robin: 'ציפורים', hen: 'תרנגולות',
  squirrel: 'סנאים', hedgehog: 'קיפודים', mouse: 'עכברים', starfish: 'כוכבי ים', lamb: 'טלאים', goldfish: 'דגי זהב', crab: 'סרטנים',
};
const POOL = Object.keys(MANY);
const SCENE = { farm: 'farm', home: 'home', sea: 'sea', snow: 'snow', forest: 'forest', garden: 'garden', safari: 'safari', jungle: 'jungle' };

export default {
  id: 'count',
  title: 'בואו נספור',
  sub: 'אחת, שתיים, שלוש...',
  icon: 'chick',
  color: ['#fff07a', '#f5a623'],
  mount(stage) {
    let alive = true;
    let last = null;
    const scene = el('div', 'count-scene');
    stage.append(scene);

    function round() {
      if (!alive) return;
      let who = pick(POOL);
      while (who === last) who = pick(POOL);
      last = who;
      const a = ANIMALS[who];
      preload([a.snd]);
      const total = 1 + Math.floor(Math.random() * 5);
      const big = el('div', 'count-num', '?');
      const row = el('div', 'count-row');
      scene.replaceChildren(backdrop(SCENE[a.g] || 'garden', 'count-bg'), big, row);
      say('בואו נספור!', 200);
      let counted = 0;
      const nums = a.f ? NUMBERS : NUMBERS_M;
      for (let i = 0; i < total; i++) {
        const b = el('button', 'counter');
        b.style.setProperty('--d', `${i * 90}ms`);
        const pic = img(who);
        if (i % 2) pic.classList.add('flip');
        b.append(pic, el('span', 'tag', ''));
        tap(b, async () => {
          if (b.classList.contains('done')) {
            bump(pic, 'jump');
            return;
          }
          b.classList.add('done');
          counted++;
          b.querySelector('.tag').textContent = counted;
          big.textContent = counted;
          bump(big, 'pop');
          bump(pic, 'jump');
          note(67 + counted * 2, { volume: 0.2 });
          say(nums[counted - 1]);
          if (counted === total) {
            await wait(900);
            if (!alive) return;
            tada();
            burst(big, ['star', 'spark', 'heart'], 14);
            const word = total === 1 ? `${a.he} ${a.f ? 'אחת' : 'אחד'}` : total === 2 ? `${a.f ? 'שתי' : 'שני'} ${MANY[who]}` : `${nums[total - 1]} ${MANY[who]}`;
            const line = el('div', 'count-say', `${word}!`);
            scene.append(line);
            say(`${word}!`);
            if (total >= 4) confetti();
            await wait(900);
            animalVoice(who, row.lastChild.querySelector('img'), { name: false });
            await wait(2600);
            round();
          }
        });
        row.append(b);
      }
    }

    round();
    return () => (alive = false);
  },
};
