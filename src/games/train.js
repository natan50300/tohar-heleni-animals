// The animal train (for the youngest): a train full of animals rolls in. Touch an animal to hear it, touch the engine to toot.
// When every animal has been touched, the train goes "choo-choo" away and a new one arrives.
import { ANIMALS, GROWNUPS, sizeOf } from '../data.js';
import { note, say, preload, audio } from '../audio.js';
import { el, img, tap, bump, burst, sample, wait, backdrop, animalVoice, landscape } from '../util.js';

const CARS = ['#ff6f91', '#ffb347', '#6fcf6f', '#5aa8ff', '#b388ff'];
const SMALLISH = GROWNUPS.filter((id) => sizeOf(id) <= 1 && ANIMALS[id].g !== 'sea');

// A train whistle: two soft tones together, sliding a little.
function toot() {
  const ctx = audio();
  if (!ctx) return;
  [[587, 740], [587, 740]].forEach(([a, b], k) => {
    const t = ctx.currentTime + k * 0.45;
    for (const f of [a, b]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f * 0.97, t);
      o.frequency.linearRampToValueAtTime(f, t + 0.08);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.05);
      g.gain.setValueAtTime(0.09, t + 0.3);
      g.gain.linearRampToValueAtTime(0, t + 0.4);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.45);
    }
  });
}

export default {
  id: 'train',
  title: 'רכבת החיות',
  sub: 'לגילאי שנה-שנתיים: צ׳וּ-צ׳וּ!',
  icon: 'elephant',
  color: ['#9fe3ff', '#4f9df0'],
  mount(stage) {
    const scene = el('div', 'train-scene');
    stage.append(scene);
    let alive = true;

    async function arrive() {
      const count = landscape() ? 4 : 3;
      const who = sample(SMALLISH, count);
      preload(who.map((id) => ANIMALS[id].snd));
      const train = el('div', 'train');
      const engine = el('button', 'engine', '<span class="chimney"></span><span class="cab"></span><span class="wheel w1"></span><span class="wheel w2"></span>');
      tap(engine, () => {
        toot();
        bump(engine, 'jump');
        const puff = el('span', 'puff');
        engine.append(puff);
        setTimeout(() => puff.remove(), 1200);
      });
      train.append(engine);
      let touched = 0;
      who.forEach((id, i) => {
        const car = el('button', 'car');
        car.style.setProperty('--c', CARS[i % CARS.length]);
        const pic = img(id, 'car-animal');
        car.append(pic, el('span', 'wheel w1'), el('span', 'wheel w2'));
        tap(car, () => {
          animalVoice(id, pic);
          burst(pic, ['star', 'heart'], 8);
          if (!car.classList.contains('seen')) {
            car.classList.add('seen');
            touched++;
            if (touched === who.length) leave(train);
          }
        });
        train.append(car);
      });
      scene.replaceChildren(backdrop('farm'), el('div', 'rails'), train);
      toot();
      await wait(1900);
      if (alive) say('רכבת החיות הגיעה! מי בקרון?');
    }

    async function leave(train) {
      await wait(2200);
      if (!alive) return;
      toot();
      [60, 64, 67, 72].forEach((n, i) => note(n, { at: i * 0.15, volume: 0.12 }));
      train.classList.add('leave');
      say('צ׳וּ-צ׳וּ! להתראות', 300);
      await wait(2600);
      if (alive) arrive();
    }

    arrive();
    return () => (alive = false);
  },
};
