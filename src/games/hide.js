// Hide and seek: animals hide behind bushes, haystacks and rocks. Touch a hiding place to find them.
import { ANIMALS, GROWNUPS, sizeOf } from '../data.js';
import { play, say, preload, oops } from '../audio.js';
import { el, img, propImg, tap, bump, burst, sample, shuffle, wait, cheer, backdrop, landscape, animalVoice, pick } from '../util.js';

const SCENES = { farm: ['haystack', 'barrel', 'bush', 'flowerbush'], forest: ['bush', 'rock', 'log', 'flowerbush'], garden: ['flowerbush', 'bush', 'barrel', 'rock'] };
// Hiders must be small enough to fit behind a bush.
const HIDERS = GROWNUPS.filter((id) => sizeOf(id) <= 0.8 && ANIMALS[id].g !== 'sea');

export default {
  id: 'hide',
  title: 'מחבואים',
  sub: 'מי מתחבא מאחורי השיח?',
  icon: 'fox',
  color: ['#a7e08a', '#4f9a4a'],
  mount(stage) {
    const scene = el('div', 'hide-scene');
    stage.append(scene);

    async function round() {
      const where = pick(Object.keys(SCENES));
      const spots = landscape() ? 5 : 4;
      const hiding = landscape() ? 3 : 2;
      const props = shuffle(Array.from({ length: spots }, (_, i) => SCENES[where][i % SCENES[where].length]));
      const who = sample(HIDERS, hiding);
      preload(who.map((id) => ANIMALS[id].snd));
      const holders = shuffle([...who, ...Array(spots - hiding).fill(null)]);
      let found = 0;
      scene.replaceChildren(backdrop(where, 'hide-bg'));
      holders.forEach((id, i) => {
        const spot = el('div', 'hide-spot');
        // Wide screen: one row, zig-zag. Tall screen: two rows of two.
        const wide = landscape();
        const back = wide ? i % 2 : i < 2 ? 1 : 0;
        const x = wide ? ((i + 0.5) / spots) * 100 : (i % 2 ? 72 : 28) + (back ? -4 : 4);
        Object.assign(spot.style, { left: `${x}%`, bottom: back ? (wide ? '20%' : '30%') : '5%', zIndex: back ? 2 : 4 });
        spot.style.setProperty('--k', back ? 0.82 : 1);
        const cover = propImg(props[i], 'cover');
        spot.append(cover);
        if (id) {
          const peek = img(id, 'peeker');
          peek.style.setProperty('--h', `${Math.max(0.75, sizeOf(id)) * 100}%`);
          spot.prepend(peek);
          spot.classList.add('has');
          // Now and then the hider peeks out a little.
          spot.style.setProperty('--peek-delay', `${1 + Math.random() * 3}s`);
        }
        tap(spot, async () => {
          if (spot.classList.contains('found')) {
            if (id) animalVoice(id, spot.querySelector('.peeker'));
            return;
          }
          bump(cover, 'rustle');
          play('pop', { rate: 0.8 + Math.random() * 0.4, volume: 0.5 });
          if (!id) {
            oops('אין פה אף אחד. נחפש במקום אחר');
            return;
          }
          spot.classList.add('found');
          const peek = spot.querySelector('.peeker');
          burst(peek, ['star', 'spark', 'heart'], 12);
          await wait(250);
          await animalVoice(id, peek, { text: 'מצאת אותי!' });
          found++;
          if (found === who.length) {
            await wait(1400);
            if (!stage.isConnected) return;
            cheer(stage, 'מצאתן את כולם!');
            say('כל הכבוד! מצאתן את כל החיות');
            await wait(2800);
            if (stage.isConnected) round();
          }
        });
        scene.append(spot);
      });
      await wait(400);
      if (stage.isConnected) say(who.length === 2 ? 'שתי חיות מתחבאות. איפה הן?' : 'שלוש חיות מתחבאות. איפה הן?');
    }
    round();
  },
};

