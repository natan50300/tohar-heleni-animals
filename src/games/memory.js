// Memory: turn over two cards; the same animal twice is a pair. Starts small (6 cards) and grows.
import { ANIMALS, GROWNUPS } from '../data.js';
import { say, blip, tada, oops, preload } from '../audio.js';
import { el, src as animalSrc, tap, bump, burst, sample, shuffle, wait, cheer, landscape, animalVoice, shape } from '../util.js';
import { NAME, POSES, mouseSrc, squeak } from '../mouse.js';

const LEVELS = [3, 4, 6];

// The same game with any deck. `pick(pairs)` returns cards: { key, src, sound?, voice(pic) }.
function memoryGame({ back: backHtml, pick, win, intro, ...game }) {
  return {
  ...game,
  mount(stage) {
    const board = el('div', 'memory');
    stage.append(board);
    let level = 0;

    function deal() {
      const pairs = LEVELS[Math.min(level, LEVELS.length - 1)];
      const who = pick(pairs);
      preload(who.map((w) => w.sound).filter(Boolean));
      const cards = shuffle([...who, ...who]);
      const n = cards.length;
      const cols = landscape() ? (n <= 8 ? n / 2 : 6) : n <= 6 ? 2 : n <= 8 ? 2 : 3;
      board.style.setProperty('--cols', cols);
      // Card size: as big as fits both across and down (cards are 1 : 1.2).
      const rows = Math.ceil(n / cols);
      const W = board.clientWidth - (cols - 1) * 10;
      const H = board.clientHeight - (rows - 1) * 10;
      board.style.setProperty('--cw', `${Math.floor(Math.min(W / cols, H / rows / 1.2, 200))}px`);
      board.replaceChildren();
      let open = [];
      let matched = 0;
      let lock = false;
      cards.forEach((card, i) => {
        const c = el('button', 'mcard');
        c.style.setProperty('--d', `${i * 45}ms`);
        const inner = el('div', 'mcard-inner');
        const back = el('div', 'mcard-back', backHtml);
        const face = el('div', 'mcard-face');
        const pic = new Image();
        pic.src = card.src;
        pic.alt = '';
        pic.draggable = false;
        face.append(pic);
        inner.append(back, face);
        c.append(inner);
        tap(c, async () => {
          if (lock || c.classList.contains('open')) return;
          c.classList.add('open');
          blip(72 + open.length * 4);
          open.push({ c, card, pic });
          if (open.length < 2) return;
          lock = true;
          const [a, b] = open;
          open = [];
          if (a.card.key === b.card.key) {
            await wait(350);
            a.c.classList.add('match');
            b.c.classList.add('match');
            tada();
            burst(b.pic, ['star', 'spark', 'heart'], 10);
            await card.voice(b.pic);
            matched++;
            lock = false;
            if (matched === pairs) {
              await wait(1200);
              if (!stage.isConnected) return;
              cheer(stage, win);
              say('כל הכבוד! מצאתן את כל הזוגות');
              level++;
              await wait(2800);
              if (stage.isConnected) deal();
            }
          } else {
            await wait(800);
            oops(null);
            await wait(400);
            a.c.classList.remove('open');
            b.c.classList.remove('open');
            lock = false;
          }
        });
        board.append(c);
      });
    }
    say(intro, 300);
    deal();
  },
  };
}

const animalCard = (id) => ({ key: id, src: animalSrc(id), sound: ANIMALS[id].snd, voice: (pic) => animalVoice(id, pic) });

const POSE_SAYS = { happy: 'שמח', wave: 'אומר שלום', eat: 'אוכל גבינה', run: 'רץ', sleep: 'ישן', surprised: 'מופתע' };
const mouseCard = (pose) => ({
  key: `pitzi-${pose}`,
  src: mouseSrc(pose),
  voice: async (pic) => {
    squeak();
    bump(pic, 'jump');
    say(`${NAME} ${POSE_SAYS[pose]}`);
    await wait(900);
  },
});

export const mouseMemory = memoryGame({
  id: 'mouse-memory',
  title: 'הזיכרון של פיצי',
  sub: 'זוגות של פיצי והחברים',
  iconSrc: mouseSrc('surprised'),
  color: ['#c9b2ff', '#7a5bd0'],
  back: `<img src="${mouseSrc('cheese')}" alt="">`,
  win: 'פיצי גאה בכן!',
  intro: 'מוצאים שני קלפים זהים',
  pick: (pairs) => {
    const mine = Math.ceil(pairs / 2);
    return [...sample(POSES, mine).map(mouseCard), ...sample(GROWNUPS, pairs - mine).map(animalCard)];
  },
});

export default memoryGame({
  id: 'memory',
  title: 'משחק זיכרון',
  sub: 'הופכים קלפים ומוצאים זוגות',
  icon: 'penguin',
  color: ['#7fe0d0', '#2a8fb8'],
  back: shape('star'),
  win: 'זיכרון של פיל!',
  intro: 'הופכים שני קלפים ומחפשים שתי חיות זהות',
  pick: (pairs) => sample(GROWNUPS, pairs).map(animalCard),
});
