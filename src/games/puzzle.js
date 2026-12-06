// Puzzle: an animal in its world, cut into pieces. Drag each piece to its place (it snaps in when close).
// Starts with 4 big pieces, then 6, then 9.
import { ANIMALS, GROWNUPS } from '../data.js';
import { say, tada, blip, oops, preload } from '../audio.js';
import { el, img, bump, burst, pick, shuffle, wait, cheer, backdrop, animalVoice, landscape } from '../util.js';

const LEVELS = [[2, 2], [3, 2], [3, 3]];
const PLACE = { home: 'home', farm: 'farm', safari: 'safari', jungle: 'jungle', sea: 'sea', snow: 'snow', forest: 'forest', garden: 'garden' };

export default {
  id: 'puzzle',
  title: 'פאזל',
  sub: 'מרכיבים תמונה של חיה',
  icon: 'tiger',
  color: ['#ffc07a', '#e0604a'],
  mount(stage) {
    const wrap = el('div', 'puzzle');
    const board = el('div', 'pboard');
    const tray = el('div', 'ptray');
    wrap.append(board, tray);
    stage.append(wrap);
    let level = 0;
    let last = null;

    // The full picture: the animal standing in its painted world.
    function picture(id) {
      const p = el('div', 'ppic');
      p.append(backdrop(PLACE[ANIMALS[id].g] || 'garden'), img(id, 'ppic-animal'));
      return p;
    }

    function deal() {
      let id = pick(GROWNUPS);
      while (id === last) id = pick(GROWNUPS);
      last = id;
      preload([ANIMALS[id].snd]);
      const [cols, rows] = LEVELS[Math.min(level, LEVELS.length - 1)];
      board.replaceChildren();
      tray.replaceChildren();
      board.style.setProperty('--cols', cols);
      board.style.setProperty('--rows', rows);
      const ghost = picture(id);
      ghost.classList.add('ghost');
      board.append(ghost);
      const slots = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const s = el('div', 'pslot');
        s.style.gridColumn = c + 1;
        s.style.gridRow = r + 1;
        board.append(s);
        slots.push({ s, c, r });
      }
      let placed = 0;
      const B = board.getBoundingClientRect();
      const w = B.width / cols;
      const h = B.height / rows;

      shuffle(slots).forEach(({ s, c, r }, i) => {
        const piece = el('div', 'piece');
        piece.style.setProperty('--d', `${i * 70}ms`);
        const view = el('div', 'piece-view');
        const full = picture(id);
        Object.assign(full.style, { width: `${B.width}px`, height: `${B.height}px`, transform: `translate(${-c * w}px, ${-r * h}px)` });
        view.append(full);
        Object.assign(view.style, { width: `${w}px`, height: `${h}px` });
        piece.append(view);
        tray.append(piece);
        // The piece in the tray is shown smaller; it grows to full size while dragged.
        const small = Math.min(1, (tray.clientWidth / (landscape() ? 2 : 3) - 12) / w, (tray.clientHeight / (landscape() ? 3 : 1.15) - 12) / h);
        piece.style.setProperty('--k', small.toFixed(3));
        piece.style.width = `${w * small}px`;
        piece.style.height = `${h * small}px`;

        // Put a piece into its place on the board (with a little celebration).
        async function place() {
          piece.classList.add('done');
          view.removeAttribute('style');
          Object.assign(view.style, { width: `${w}px`, height: `${h}px` });
          s.append(view);
          s.classList.add('filled');
          tada();
          burst(s, ['spark', 'star'], 6);
          placed++;
          if (placed === slots.length) {
            board.classList.add('complete');
            await wait(500);
            const a = board.querySelector('.ghost .ppic-animal');
            await animalVoice(id, a || board);
            await wait(900);
            if (!stage.isConnected) return;
            cheer(stage, 'איזה יופי!');
            say(`הרכבתן ${ANIMALS[id].he}!`, 600);
            level++;
            await wait(2900);
            if (stage.isConnected) {
              board.classList.remove('complete');
              deal();
            }
          }
        }

        // Drag: the piece follows the finger exactly (it is lifted out to the top of the page while dragged).
        // A simple tap also works: the piece flies to its place by itself (easy for small children).
        piece.addEventListener('pointerdown', (e) => {
          if (piece.classList.contains('done') || piece.classList.contains('dragging')) return;
          e.preventDefault();
          blip(76);
          const startX = e.clientX;
          const startY = e.clientY;
          let moved = false;
          const ghost = view;
          piece.classList.add('dragging');
          document.body.append(ghost);
          ghost.classList.add('drag-ghost');
          const move = (ev) => {
            if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 12) moved = true;
            Object.assign(ghost.style, { left: `${ev.clientX - w / 2}px`, top: `${ev.clientY - h / 2}px` });
          };
          move(e);
          const up = async (ev) => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
            window.removeEventListener('pointercancel', up);
            piece.classList.remove('dragging');
            ghost.classList.remove('drag-ghost');
            const t = s.getBoundingClientRect();
            const near = Math.hypot(ev.clientX - (t.left + t.width / 2), ev.clientY - (t.top + t.height / 2)) < Math.max(w, h) * 0.8;
            if (!moved || near) {
              if (!moved) {
                // Fly from the tray to the slot.
                const from = piece.getBoundingClientRect();
                ghost.classList.add('drag-ghost');
                Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px` });
                const anim = ghost.animate([{ transform: `scale(${piece.style.getPropertyValue('--k') || 1})`, transformOrigin: '0 0' }, { transform: `translate(${t.left - from.left}px, ${t.top - from.top}px) scale(1)`, transformOrigin: '0 0' }], { duration: 500, easing: 'ease-in-out' });
                await anim.finished.catch(() => {});
                ghost.classList.remove('drag-ghost');
              }
              place();
            } else {
              ghost.removeAttribute('style');
              Object.assign(ghost.style, { width: `${w}px`, height: `${h}px` });
              piece.append(ghost);
              bump(piece, 'shake');
              oops(null);
            }
          };
          window.addEventListener('pointermove', move);
          window.addEventListener('pointerup', up);
          window.addEventListener('pointercancel', up);
        });
      });
    }
    // Wait one frame so the board has its size.
    requestAnimationFrame(() => {
      deal();
      say('גוררים כל חתיכה למקום שלה', 300);
    });
  },
};
