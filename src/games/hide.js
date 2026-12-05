// Peekaboo: an animal hides behind one of the things in the garden and peeks out. Find it!
import { ANIMALS } from '../data.js';
import { play, say, tada, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, sample, wait, animalVoice } from '../util.js';

const SPOTS = ['deciduous_tree', 'evergreen_tree', 'rock', 'wrapped_gift', 'hut', 'wood', 'sunflower', 'mushroom', 'cloud', 'house'];
const HIDERS = ['cat', 'dog', 'rabbit', 'monkey', 'fox', 'bear', 'pig', 'cow', 'lion', 'penguin', 'duck', 'mouse', 'elephant', 'frog', 'owl', 'tiger', 'koala', 'unicorn', 'baby_chick', 'giraffe'];

export default {
  id: 'hide',
  title: 'קוּקוּ! מי מתחבא?',
  sub: 'מוצאים את החיה שמציצה',
  icon: 'wrapped_gift',
  color: ['#ffb4d0', '#c58bff'],
  mount(stage) {
    stage.classList.add('hide-game');
    const field = el('div', 'hide-field');
    const reveal = el('div', 'reveal');
    stage.append(field, reveal);
    let busy = false;
    let alive = true;
    preload(HIDERS.map((id) => ANIMALS[id].snd));

    function round() {
      busy = false;
      reveal.className = 'reveal';
      reveal.replaceChildren();
      field.replaceChildren();
      const count = window.innerWidth > window.innerHeight ? 4 : 3;
      const spots = sample(SPOTS, count);
      const hiding = Math.floor(Math.random() * count);
      const who = pick(HIDERS);
      spots.forEach((s, i) => {
        const spot = el('button', 'spot');
        if (i === hiding) {
          const peek = img(who, 'peeker');
          peek.style.animationDelay = `${Math.random() * 1.5}s`;
          spot.append(peek);
        }
        spot.append(img(s, 'cover'));
        tap(spot, () => (i === hiding ? found(spot, who) : nope(spot)));
        field.append(spot);
      });
      say('מי מתחבא?', 300);
    }

    function nope(spot) {
      if (busy) return;
      bump(spot, 'wiggle');
      play('boing', { volume: 0.6 });
      say('לא כאן!');
    }

    async function found(spot, who) {
      if (busy) return;
      busy = true;
      burst(spot, ['sparkles', 'star', 'red_heart'], 12);
      const big = img(who, 'reveal-pic');
      reveal.replaceChildren(big, el('div', 'reveal-name', `קוּקוּ! ${ANIMALS[who].he}!`));
      reveal.className = 'reveal show';
      tada();
      await wait(350);
      animalVoice(who, big, { name: false });
      say(`קוקו! הנה ה${ANIMALS[who].he}!`, 1200);
      await wait(3200);
      if (alive) round();
    }

    tap(reveal, () => busy && reveal.classList.contains('show') && round());
    round();
    return () => (alive = false);
  },
};
