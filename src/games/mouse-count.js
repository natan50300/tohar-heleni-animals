// Counting with the mouse: 1-5 cheeses or balloons; touch each one and count out loud together.
import { NUMBERS, NUMBERS_M } from '../data.js';
import { note, say, tada } from '../audio.js';
import { el, tap, bump, burst, wait, confetti, cheer, progress, backdrop } from '../util.js';
import { flyTo } from '../fly.js';
import { NAME, mouseImg, mouseSrc, friend, squeak } from '../mouse.js';

const ROUNDS = 5;
const KINDS = [
  { pics: ['cheese'], one: 'גבינה אחת', many: 'גבינות', two: 'שתי', f: true, bg: 'farm' },
  { pics: ['redballoon', 'blueballoon'], one: 'בלון אחד', many: 'בלונים', two: 'שני', f: false, bg: 'garden' },
];

export default {
  id: 'mouse-count',
  title: 'סופרים עם פיצי',
  sub: 'גבינות ובלונים, עד חמש',
  iconSrc: mouseSrc('eat'),
  color: ['#ffd76b', '#ee8a2f'],
  mount(stage) {
    let alive = true;
    let turn = 0;
    let order = [];
    const scene = el('div', 'mcount');
    const prog = progress(ROUNDS);
    stage.append(scene, prog.node);

    function round() {
      if (!alive) return;
      const kind = KINDS[turn % KINDS.length];
      if (!order.length) order = [1, 2, 3, 4, 5].sort(() => Math.random() - 0.5);
      const total = turn < 2 ? turn + 2 : order.pop();
      const nums = kind.f ? NUMBERS : NUMBERS_M;
      const num = el('div', 'count-num', '?');
      const row = el('div', `mc-row ${kind.f ? 'cheeses' : 'balloons'}`);
      const host = friend('wave', 'mc-host', 'בואו נספור!');
      const pic = host.firstChild;
      scene.replaceChildren(backdrop(kind.bg, 'count-bg'), num, row, host);
      say(`בואו נספור ${kind.many} עם ${NAME}!`, 200);
      let counted = 0;
      for (let i = 0; i < total; i++) {
        const b = el('button', 'mc-item');
        b.style.setProperty('--d', `${i * 100}ms`);
        const thing = mouseImg(kind.pics[i % kind.pics.length]);
        const tag = el('span', 'tag');
        b.append(thing, tag);
        tap(b, async () => {
          if (b.classList.contains('done')) {
            bump(thing, 'jump');
            return;
          }
          b.classList.add('done');
          counted++;
          tag.textContent = counted;
          num.textContent = counted;
          bump(num, 'pop');
          bump(thing, 'jump');
          note(67 + counted * 2, { volume: 0.2 });
          say(nums[counted - 1]);
          if (counted < total) return;
          await wait(1100);
          if (!alive) return;
          tada();
          squeak();
          const word = total === 1 ? kind.one : total === 2 ? `${kind.two} ${kind.many}` : `${nums[total - 1]} ${kind.many}`;
          scene.append(el('div', 'count-say', `${word}!`));
          say(`${word}!`);
          burst(num, ['star', 'spark', 'heart'], 14);
          if (total >= 4) confetti();
          pic.src = mouseSrc(kind.f ? 'eat' : 'surprised');
          await wait(900);
          if (!alive) return;
          const items = [...row.children];
          for (const item of items) {
            if (kind.f) {
              flyTo(item.firstChild, pic, { scale: 0.3, ms: 700 });
              item.style.visibility = 'hidden';
            } else item.classList.add('away');
            await wait(160);
          }
          await wait(1900);
          if (!alive) return;
          turn++;
          prog.set(((turn - 1) % ROUNDS) + 1);
          if (turn % ROUNDS === 0) {
            cheer(stage, 'אלופות בספירה!');
            say('כל הכבוד! אתן יודעות לספור');
            await wait(2800);
            prog.set(0);
          }
          round();
        });
        row.append(b);
      }
    }

    round();
    return () => (alive = false);
  },
};
