// The mouse's maze: drag (or tap) the mouse along the garden path to the cheese.
// The side paths end at a sleepy animal, so a wrong turn is friendly.
import { say, blip, tada, oops, note } from '../audio.js';
import { el, img, bump, burst, wait, cheer, progress, backdrop } from '../util.js';
import { NAME, mouseImg, mouseSrc, squeak } from '../mouse.js';

// Points in a 0..100 square, start -> cheese, drawn for a wide screen (turned on its side on a tall one).
const LEVELS = [
  { path: [[12, 55], [50, 55], [88, 55]], side: [] },
  { path: [[12, 76], [40, 76], [40, 30], [88, 30]], side: [] },
  { path: [[12, 30], [36, 30], [36, 76], [64, 76], [64, 30], [88, 30]], side: [{ from: [36, 30], to: [62, 30], who: 'hedgehog' }] },
  { path: [[12, 76], [30, 76], [30, 28], [58, 28], [58, 66], [88, 66]], side: [{ from: [30, 76], to: [62, 90], who: 'frog', via: [30, 90] }, { from: [58, 28], to: [86, 24], who: 'tortoise' }] },
];
const SVG = 'http://www.w3.org/2000/svg';

export default {
  id: 'mouse-maze',
  title: 'המבוך של פיצי',
  sub: 'עוזרים לפיצי להגיע לגבינה',
  iconSrc: mouseSrc('run'),
  color: ['#b6ec7a', '#3f9d5a'],
  mount(stage) {
    let alive = true;
    let level = 0;
    let cleanupRound = null;
    const prog = progress(LEVELS.length);
    const field = el('div', 'maze');
    stage.append(backdrop('garden', 'maze-bg'), field, prog.node);

    function build() {
      cleanupRound?.();
      field.replaceChildren();
      const { path, side } = LEVELS[level % LEVELS.length];
      const W = field.clientWidth;
      const H = field.clientHeight;
      if (!W || !H) return;
      const tall = H > W;
      const P = ([x, y]) => (tall ? [(y / 100) * W, (x / 100) * H] : [(x / 100) * W, (y / 100) * H]);
      const wide = Math.max(34, Math.min(84, Math.min(W, H) * 0.16));
      const size = Math.max(64, Math.min(150, Math.min(W, H) * 0.26));

      const svg = document.createElementNS(SVG, 'svg');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const d = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${P(p).join(' ')}`).join(' ');
      const line = (dd, cls, width) => {
        const e = document.createElementNS(SVG, 'path');
        e.setAttribute('d', dd);
        e.setAttribute('class', cls);
        e.setAttribute('stroke-width', width);
        svg.append(e);
        return e;
      };
      const all = [d(path), ...side.map((s) => d([s.from, ...(s.via ? [s.via] : []), s.to]))];
      all.forEach((dd) => line(dd, 'hedge', wide + 16));
      all.forEach((dd) => line(dd, 'sand', wide));
      const route = line(d(path), 'guide', 6);
      field.append(svg);

      side.forEach((s) => {
        const a = img(s.who, 'maze-thing');
        const [x, y] = P(s.to);
        Object.assign(a.style, { left: `${x}px`, top: `${y}px`, width: `${wide * 1.2}px` });
        field.append(a);
      });

      const goal = el('div', 'maze-goal');
      goal.append(mouseImg('cheese'));
      const [gx, gy] = P(path[path.length - 1]);
      Object.assign(goal.style, { left: `${gx}px`, top: `${gy}px`, width: `${size * 0.75}px` });
      field.append(goal);

      // Where the corners fall along the route (so a tap walks one stretch).
      const pts = path.map(P);
      const corners = [0];
      for (let i = 1; i < pts.length; i++) corners.push(corners[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = route.getTotalLength();

      const mouse = el('div', 'maze-mouse');
      const pic = mouseImg('run');
      mouse.append(pic);
      mouse.style.width = `${size}px`;
      field.append(mouse);

      let at = 0;
      let won = false;
      let walking = false;
      let lastOops = 0;
      const place = () => {
        const p = route.getPointAtLength(at);
        mouse.style.transform = `translate(${p.x}px, ${p.y}px)`;
      };
      const face = (from, to) => {
        const a = route.getPointAtLength(from);
        const b = route.getPointAtLength(to);
        if (Math.abs(b.x - a.x) > 1) pic.classList.toggle('flip', b.x < a.x);
      };
      const moveTo = (n) => {
        if (won || n <= at) return;
        face(at, n);
        if (Math.floor(n / 45) > Math.floor(at / 45)) note(72 + Math.floor((n / total) * 12), { volume: 0.07, length: 0.25 });
        at = n;
        place();
        if (at >= total - size * 0.3) win();
      };

      async function win() {
        won = true;
        at = total;
        place();
        pic.src = mouseSrc('eat');
        pic.classList.remove('flip');
        goal.classList.add('gone');
        squeak();
        tada();
        burst(mouse, ['star', 'spark', 'heart'], 16);
        prog.set((level % LEVELS.length) + 1);
        say(`${NAME} הגיע לגבינה! יאמי!`, 300);
        await wait(1200);
        if (!alive) return;
        cheer(stage, 'איזה יופי!');
        await wait(2600);
        if (!alive) return;
        level++;
        if (level % LEVELS.length === 0) prog.set(0);
        build();
      }

      const spot = (e) => {
        const r = field.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      // The furthest point a little ahead of the mouse that the finger is on.
      const follow = ({ x, y }) => {
        let best = null;
        let near = wide * 1.1;
        for (let n = at; n <= Math.min(total, at + size * 1.2); n += 4) {
          const p = route.getPointAtLength(n);
          const dist = Math.hypot(p.x - x, p.y - y);
          if (dist < near) [near, best] = [dist, n];
        }
        if (best !== null) moveTo(Math.min(total, best));
        return best !== null;
      };
      const onSide = ({ x, y }) =>
        side.some((s) => {
          const [ex, ey] = P(s.to);
          return Math.hypot(ex - x, ey - y) < wide * 1.2;
        });

      // A tap walks the mouse to the next corner, all by itself.
      async function step() {
        if (walking || won) return;
        walking = true;
        squeak();
        const target = corners.find((c) => c > at + 6) ?? total;
        while (alive && !won && at < target && mouse.isConnected) {
          moveTo(Math.min(target, at + Math.max(5, total / 140)));
          await new Promise(requestAnimationFrame);
        }
        walking = false;
      }

      let drag = null;
      field.onpointerdown = (e) => {
        e.preventDefault();
        if (won) return;
        drag = { x: e.clientX, y: e.clientY, last: spot(e), moved: false };
        field.setPointerCapture?.(e.pointerId);
      };
      field.onpointermove = (e) => {
        if (!drag || won) return;
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 10) drag.moved = true;
        if (!drag.moved) return;
        // A quick swipe arrives in big jumps, so walk the line between the two touches.
        const from = drag.last;
        const to = spot(e);
        drag.last = to;
        const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 12));
        let on = false;
        for (let i = 1; i <= steps && !won; i++) on = follow({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps });
        if (!on && onSide(to) && Date.now() - lastOops > 2500) wrong();
      };
      field.onpointerup = (e) => {
        if (!drag) return;
        const tapped = !drag.moved;
        drag = null;
        if (!tapped || won) return;
        if (onSide(spot(e))) wrong();
        else step();
      };
      field.onpointercancel = () => (drag = null);
      function wrong() {
        lastOops = Date.now();
        bump(mouse, 'shake-mouse');
        oops();
      }

      place();
      blip(76);
    }

    let timer = null;
    const resize = () => {
      clearTimeout(timer);
      timer = setTimeout(build, 200);
    };
    addEventListener('resize', resize);
    requestAnimationFrame(() => {
      build();
      say(`עוזרים ל${NAME} להגיע לגבינה!`, 300);
    });
    return () => {
      alive = false;
      clearTimeout(timer);
      removeEventListener('resize', resize);
    };
  },
};
