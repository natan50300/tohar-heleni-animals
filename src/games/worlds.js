// Where do the animals live? Five little worlds; every animal in them answers a touch.
import { ANIMALS } from '../data.js';
import { preload, play } from '../audio.js';
import { el, img, tap, animalVoice, burst, bump } from '../util.js';

// [picture, x%, y%, size (vmin), animation]. Animals are the ids in ANIMALS; the rest is scenery.
const WORLDS = [
  {
    id: 'farm',
    he: 'החווה',
    scenery: [['sun', 8, 4, 16, 'spin'], ['cloud', 30, 6, 16, 'drift'], ['cloud', 70, 12, 12, 'drift2'], ['house', 72, 30, 26], ['deciduous_tree', 4, 30, 24], ['evergreen_tree', 90, 34, 18], ['sunflower', 46, 44, 9], ['tulip', 58, 70, 7], ['blossom', 14, 78, 7]],
    animals: [['cow', 18, 52, 22], ['pig', 44, 62, 17], ['horse', 60, 40, 21], ['ewe', 78, 60, 16], ['rooster', 34, 40, 13], ['chicken', 88, 74, 12], ['baby_chick', 82, 82, 7, 'hop'], ['duck', 6, 72, 13], ['goat', 64, 74, 15], ['rabbit', 30, 78, 11, 'hop']],
  },
  {
    id: 'jungle',
    he: 'הג׳ונגל',
    scenery: [['sun', 86, 4, 14, 'spin'], ['deciduous_tree', 2, 18, 30], ['deciduous_tree', 78, 20, 28], ['evergreen_tree', 40, 16, 20], ['herb', 20, 80, 10], ['herb', 70, 84, 10], ['rock', 50, 74, 10]],
    animals: [['lion', 14, 54, 22], ['elephant', 62, 46, 26], ['giraffe', 40, 26, 26], ['zebra', 32, 62, 18], ['monkey', 84, 14, 13, 'swing'], ['parrot', 12, 12, 11, 'fly'], ['tiger', 82, 64, 18], ['hippopotamus', 52, 78, 16], ['flamingo', 4, 74, 14], ['sloth', 22, 18, 11, 'swing']],
  },
  {
    id: 'sea',
    he: 'הים',
    scenery: [['bubbles', 12, 30, 8, 'rise'], ['bubbles', 66, 50, 7, 'rise2'], ['bubbles', 40, 60, 6, 'rise'], ['herb', 4, 78, 14], ['herb', 30, 82, 12], ['herb', 88, 80, 14], ['rock', 70, 82, 14], ['rock', 18, 86, 10]],
    animals: [['spouting_whale', 54, 8, 26, 'swim'], ['dolphin', 14, 16, 18, 'swim2'], ['tropical_fish', 74, 42, 12, 'swim'], ['fish', 30, 44, 11, 'swim2'], ['octopus', 46, 58, 16], ['crab', 60, 82, 11, 'side'], ['turtle', 82, 62, 15, 'swim2'], ['shrimp', 10, 60, 9], ['seal', 88, 18, 14]],
  },
  {
    id: 'snow',
    he: 'השלג',
    scenery: [['snowflake', 10, 8, 6, 'fall'], ['snowflake', 40, 2, 5, 'fall2'], ['snowflake', 70, 10, 6, 'fall'], ['snowflake', 90, 4, 4, 'fall2'], ['evergreen_tree', 4, 26, 24], ['evergreen_tree', 84, 28, 22], ['rock', 52, 54, 12]],
    animals: [['polar_bear', 22, 46, 26], ['penguin', 58, 56, 16, 'waddle'], ['penguin', 70, 62, 12, 'waddle'], ['seal', 38, 74, 18], ['owl', 88, 28, 10], ['fox', 76, 76, 14]],
  },
  {
    id: 'forest',
    he: 'היער',
    scenery: [['sun', 4, 4, 14, 'spin'], ['deciduous_tree', 2, 20, 30], ['evergreen_tree', 30, 14, 24], ['deciduous_tree', 76, 16, 30], ['mushroom', 56, 76, 9], ['mushroom', 62, 80, 6], ['tulip', 88, 84, 7], ['wood', 40, 76, 12]],
    animals: [['bear', 14, 54, 24], ['fox', 60, 50, 16], ['owl', 84, 22, 11], ['hedgehog', 46, 82, 11], ['chipmunk', 34, 52, 11, 'hop'], ['frog', 76, 76, 12, 'hop'], ['snail', 26, 84, 10, 'side'], ['butterfly', 52, 14, 9, 'fly'], ['honeybee', 70, 10, 8, 'fly2'], ['lady_beetle', 92, 66, 7], ['bird', 16, 10, 9, 'fly2']],
  },
];

export default {
  id: 'worlds',
  title: 'איפה גרות החיות?',
  sub: 'חווה, ג׳ונגל, ים, שלג ויער',
  icon: 'house',
  color: ['#8fe07a', '#3fbf9f'],
  mount(stage) {
    let index = 0;
    const scene = el('div', 'world');
    const nav = el('div', 'world-nav');
    const prev = el('button', 'round', '›');
    const next = el('button', 'round', '‹');
    const dots = el('div', 'dots');
    nav.append(prev, dots, next);
    stage.append(scene, nav);

    // Bigger animals on a wide (landscape) phone screen.
    const k = () => (innerWidth > innerHeight ? 1.25 : 1);

    function show(i) {
      index = (i + WORLDS.length) % WORLDS.length;
      const w = WORLDS[index];
      scene.className = `world w-${w.id}`;
      scene.replaceChildren();
      preload(w.animals.map(([id]) => ANIMALS[id].snd));
      for (const [id, x, y, size, anim] of w.scenery) {
        const s = img(id, `prop ${anim || ''}`);
        Object.assign(s.style, { left: `${x}%`, top: `${y}%`, width: `${size}vmin`, marginLeft: `-${size / 2}vmin` });
        tap(s, () => {
          bump(s, 'wiggle');
          play('pop', { rate: 1.2, volume: 0.6 });
        });
        scene.append(s);
      }
      for (const [id, x, y, s, anim] of w.animals) {
        const size = s * k();
        const wrap = el('div', `beast ${anim || 'idle'}`);
        Object.assign(wrap.style, { left: `${x}%`, top: `${y}%`, width: `${size}vmin`, marginLeft: `-${size / 2}vmin`, animationDelay: `${-Math.random() * 3}s` });
        const pic = img(id);
        wrap.append(pic);
        tap(wrap, () => {
          animalVoice(id, pic);
          burst(pic, ['sparkles', 'star'], 6);
        });
        scene.append(wrap);
      }
      scene.append(el('div', 'world-name', w.he));
      dots.replaceChildren(...WORLDS.map((_, j) => el('span', j === index ? 'on' : '')));
    }

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    show(0);
  },
};
