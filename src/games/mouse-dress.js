// Dress up the mouse: touch a thing and it flies onto him. Touch it again to take it off. Nothing to get wrong.
import { say, blip, tada, note } from '../audio.js';
import { el, tap, bump, burst, cheer, backdrop } from '../util.js';
import { flyTo } from '../fly.js';
import { NAME, mouseImg, mouseSrc, friend } from '../mouse.js';

// Where each thing sits on the "happy" pose, in % of the picture: middle (x, y), width (w), tilt (r).
// `slot`: only one thing per slot at a time.
const THINGS = [
  { id: 'straw', he: 'כובע קש', slot: 'head', x: 48, y: 6, w: 54, r: -9 },
  { id: 'party', he: 'כובע מסיבה', slot: 'head', x: 47, y: -2, w: 30, r: -9 },
  { id: 'crown', he: 'כתר', slot: 'head', x: 47, y: 5, w: 34, r: -9 },
  { id: 'beanie', he: 'כובע צמר', slot: 'head', x: 47, y: 4, w: 44, r: -9 },
  { id: 'chef', he: 'כובע טבח', slot: 'head', x: 46, y: -1, w: 40, r: -9 },
  { id: 'flowers', he: 'זר פרחים', slot: 'head', x: 48, y: 9, w: 46, r: -9 },
  { id: 'sunglasses', he: 'משקפי שמש', slot: 'eyes', x: 50.5, y: 19, w: 44, r: -11 },
  { id: 'hearts', he: 'משקפי לבבות', slot: 'eyes', x: 50.5, y: 19, w: 44, r: -11 },
  { id: 'bowtie', he: 'עניבת פרפר', slot: 'neck', x: 53, y: 40, w: 30, r: -6 },
  { id: 'ribbon', he: 'סרט ורוד', slot: 'ear', x: 76, y: 8, w: 26, r: 12 },
  { id: 'scarf', he: 'צעיף פסים', slot: 'neck', x: 54, y: 47, w: 40, r: -4 },
  { id: 'beads', he: 'שרשרת', slot: 'neck', x: 53, y: 43, w: 36, r: -4 },
  { id: 'redballoon', he: 'בלון אדום', slot: 'hand', x: 91, y: 19, w: 24, r: 8 },
  { id: 'blueballoon', he: 'בלון כחול', slot: 'hand', x: 91, y: 19, w: 24, r: 8 },
];

export default {
  id: 'mouse-dress',
  title: 'מלבישים את פיצי',
  sub: 'כובעים, משקפיים ובלונים',
  iconSrc: mouseSrc('happy'),
  color: ['#ffb6d0', '#d9559a'],
  mount(stage) {
    const room = el('div', 'dress');
    const spot = el('div', 'dress-spot');
    const doll = friend('happy', 'doll', `שלום, אני ${NAME}!`);
    spot.append(el('div', 'rug'), doll);
    const rack = el('div', 'rack');
    const clear = el('button', 'undress', '<svg viewBox="0 0 24 24"><path d="M5 9a8 8 0 1 1-1 7M4 4v6h6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    clear.setAttribute('aria-label', 'להוריד הכל');
    room.append(spot, rack);
    stage.append(backdrop('home', 'soft-bg'), room, clear);

    const worn = new Map(); // slot -> { id, node, button }
    let praised = false;
    let alive = true;

    function takeOff(slot) {
      const w = worn.get(slot);
      if (!w) return;
      w.node.remove();
      w.button.classList.remove('on');
      worn.delete(slot);
    }

    THINGS.forEach((t, i) => {
      const b = el('button', 'thing');
      b.style.setProperty('--d', `${i * 40}ms`);
      const pic = mouseImg(t.id);
      b.append(pic);
      b.setAttribute('aria-label', t.he);
      // "click", so a swipe along the rack scrolls it.
      b.addEventListener('click', async () => {
        if (worn.get(t.slot)?.id === t.id) {
          takeOff(t.slot);
          blip(67);
          return;
        }
        takeOff(t.slot);
        const node = mouseImg(t.id, 'worn');
        Object.assign(node.style, { left: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%`, rotate: `${t.r}deg` });
        node.style.visibility = 'hidden';
        doll.append(node);
        const entry = { id: t.id, node, button: b };
        worn.set(t.slot, entry);
        b.classList.add('on');
        note(72 + (i % 8), { volume: 0.14 });
        say(t.he);
        await flyTo(pic, doll, { scale: 1.2, ms: 420 });
        if (!alive || worn.get(t.slot) !== entry) return;
        node.style.visibility = '';
        bump(node, 'pop');
        burst(node, ['spark', 'star'], 6);
        if (worn.size >= 3 && !praised) {
          praised = true;
          tada();
          cheer(stage, 'איזה חתיך!');
          say(`וואו! ${NAME} נראה נהדר`, 1100);
        }
      });
      rack.append(b);
    });

    tap(clear, () => {
      [...worn.keys()].forEach(takeOff);
      praised = false;
      blip(64);
    });
    say(`מלבישים את ${NAME}!`, 300);
    return () => (alive = false);
  },
};
