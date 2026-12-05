// Let's count: a row of animals; touch each one and count out loud together.
import { ANIMALS, NUMBERS } from '../data.js';
import { note, say, tada, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, wait, confetti, animalVoice } from '../util.js';

const POOL = ['duck', 'baby_chick', 'pig', 'cat', 'dog', 'frog', 'fish', 'butterfly', 'honeybee', 'lady_beetle', 'penguin', 'rabbit', 'turtle', 'monkey', 'ewe', 'snail', 'tropical_fish', 'octopus', 'owl', 'bird'];
// Plural forms for saying "three ducks!".
const MANY = { duck: 'ברווזים', baby_chick: 'אפרוחים', pig: 'חזירים', cat: 'חתולים', dog: 'כלבים', frog: 'צפרדעים', fish: 'דגים', butterfly: 'פרפרים', honeybee: 'דבורים', lady_beetle: 'פרות משה רבנו', penguin: 'פינגווינים', rabbit: 'ארנבים', turtle: 'צבים', monkey: 'קופים', ewe: 'כבשים', snail: 'חלזונות', tropical_fish: 'דגים', octopus: 'תמנונים', owl: 'ינשופים', bird: 'ציפורים' };
const MALE_NUMBERS = ['אחד', 'שניים', 'שלושה', 'ארבעה', 'חמישה', 'שישה'];
const FEMALE = new Set(['frog', 'honeybee', 'lady_beetle', 'ewe', 'bird']);

export default {
  id: 'count',
  title: 'סופרים חיות',
  sub: 'אחת, שתיים, שלוש...',
  icon: 'lady_beetle',
  color: ['#ffe36b', '#ffb03b'],
  mount(stage) {
    stage.classList.add('count-game');
    let alive = true;
    let last = null;

    function round() {
      if (!alive) return;
      stage.replaceChildren();
      let who = pick(POOL);
      while (who === last) who = pick(POOL);
      last = who;
      preload([ANIMALS[who].snd]);
      const total = 1 + Math.floor(Math.random() * 5);
      const big = el('div', 'count-num', '?');
      const row = el('div', 'count-row');
      stage.append(big, row);
      say('בואו נספור!', 200);
      let counted = 0;
      for (let i = 0; i < total; i++) {
        const b = el('button', 'counter');
        const pic = img(who);
        b.append(pic, el('span', 'tag', ''));
        b.style.animationDelay = `${i * 90}ms`;
        tap(b, async () => {
          if (b.classList.contains('done')) {
            bump(pic, 'jump');
            return;
          }
          b.classList.add('done');
          counted++;
          b.querySelector('.tag').textContent = counted;
          big.textContent = counted;
          bump(big, 'pop-in');
          bump(pic, 'jump');
          note(67 + counted * 2, { volume: 0.2 });
          const nums = FEMALE.has(who) ? NUMBERS : MALE_NUMBERS;
          say(nums[counted - 1]);
          if (counted === total) {
            await wait(900);
            tada();
            burst(big, ['star', 'sparkles', 'red_heart'], 14);
            const word = total === 1 ? (FEMALE.has(who) ? `${ANIMALS[who].he} אחת` : `${ANIMALS[who].he} אחד`) : `${nums[total - 1]} ${MANY[who]}`;
            big.textContent = `${total}`;
            row.after(el('div', 'count-say', `${word}!`));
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
