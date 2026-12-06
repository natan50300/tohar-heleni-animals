// Peekaboo (for the youngest): touch the big bush and an animal jumps out, "Peekaboo!". Nothing to get wrong.
import { ANIMALS, GROWNUPS, sizeOf } from '../data.js';
import { play, say, preload } from '../audio.js';
import { el, img, propImg, tap, bump, burst, pick, wait, backdrop, animalVoice } from '../util.js';

const SPOTS = [['bush', 'garden'], ['haystack', 'farm'], ['flowerbush', 'garden'], ['log', 'forest'], ['rock', 'forest'], ['barrel', 'farm']];
const WHO = GROWNUPS.filter((id) => sizeOf(id) <= 0.8 && ANIMALS[id].g !== 'sea');

export default {
  id: 'peekaboo',
  title: 'קוקו!',
  sub: 'לגילאי שנה-שנתיים: מי מתחבא?',
  icon: 'rabbit',
  color: ['#ffd1e8', '#ff8fb8'],
  mount(stage) {
    const scene = el('div', 'peek-scene');
    stage.append(scene);
    let busy = false;
    let n = 0;

    function setup() {
      const [prop, where] = SPOTS[n++ % SPOTS.length];
      const who = pick(WHO);
      preload([ANIMALS[who].snd]);
      const spot = el('div', 'peek-spot');
      const pic = img(who, 'peek-animal');
      spot.append(pic, propImg(prop, 'peek-cover'));
      scene.replaceChildren(backdrop(where), spot, el('div', 'peek-hint', 'נוגעים כאן!'));
      tap(spot, async () => {
        if (busy) return;
        busy = true;
        scene.querySelector('.peek-hint')?.remove();
        bump(spot.querySelector('.peek-cover'), 'rustle');
        spot.classList.add('out');
        play('pop', { volume: 0.6 });
        burst(pic, ['star', 'heart', 'spark'], 14);
        say('קוקו!');
        await wait(700);
        await animalVoice(who, pic, { text: 'קוקו!' });
        await wait(2200);
        if (!stage.isConnected) return;
        spot.classList.remove('out');
        await wait(600);
        busy = false;
        if (stage.isConnected) setup();
      });
    }
    say('מי מתחבא שם? נוגעים בשיח', 300);
    setup();
  },
};
