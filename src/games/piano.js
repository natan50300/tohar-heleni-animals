// The animal piano: eight rainbow keys. Play notes, or let an animal sing every note.
import { ANIMALS } from '../data.js';
import { note, play, preload } from '../audio.js';
import { el, img, tap, bump, burst, wait } from '../util.js';

const SCALE = [72, 74, 76, 77, 79, 81, 83, 84];
const COLORS = ['#ff5f7e', '#ff9a4d', '#ffd24d', '#7ed957', '#3ec7b4', '#4da6ff', '#8a7dff', '#d77dff'];
const ON_KEYS = ['mouse', 'cat', 'dog', 'duck', 'frog', 'pig', 'cow', 'elephant'];
const SINGERS = ['note', 'cow', 'dog', 'cat', 'duck', 'ewe', 'frog'];
// Twinkle, twinkle (scale steps).
const SONG = [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0, -1, 4, 4, 3, 3, 2, 2, 1, -1, 4, 4, 3, 3, 2, 2, 1, -1, 0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0];

export default {
  id: 'piano',
  title: 'פסנתר החיות',
  sub: 'מנגנים עם החיות',
  icon: 'musical_notes',
  color: ['#ff8fb1', '#ffb86b'],
  mount(stage) {
    stage.classList.add('piano-game');
    let singer = 'note';
    let alive = true;
    preload(SINGERS.filter((s) => s !== 'note').map((s) => ANIMALS[s].snd));

    const pick = el('div', 'singers');
    const keys = el('div', 'keys');
    stage.append(pick, keys);

    SINGERS.forEach((s) => {
      const b = el('button', 'singer');
      b.append(img(s === 'note' ? 'musical_notes' : s));
      b.addEventListener('click', () => {
        singer = s;
        pick.querySelectorAll('.singer').forEach((x) => x.classList.toggle('on', x === b));
        bump(b, 'jump');
      });
      if (s === 'note') b.classList.add('on');
      pick.append(b);
    });
    const songBtn = el('button', 'singer song', '▶');
    songBtn.title = 'שיר';
    songBtn.addEventListener('click', playSong);
    pick.append(songBtn);

    const keyEls = SCALE.map((n, i) => {
      const k = el('button', 'key');
      k.style.setProperty('--c', COLORS[i]);
      const pic = img(ON_KEYS[i], 'key-pic');
      k.append(pic);
      tap(k, (e) => {
        sound(i);
        light(i);
        burst({ x: e.clientX, y: e.clientY }, ['musical_notes', 'sparkles'], 5);
      });
      keys.append(k);
      return { k, pic };
    });

    function sound(i) {
      if (singer === 'note') note(SCALE[i], { volume: 0.25, length: 1.4 });
      else {
        const a = ANIMALS[singer];
        play(a.snd, { rate: (a.rate || 1) * 0.8 * 2 ** ((SCALE[i] - 72) / 12), solo: true });
      }
    }

    function light(i) {
      const { k, pic } = keyEls[i];
      bump(k, 'pressed');
      bump(pic, 'jump');
    }

    let songOn = false;
    async function playSong() {
      if (songOn) return;
      songOn = true;
      songBtn.classList.add('on');
      for (const step of SONG) {
        if (!alive) return;
        if (step >= 0) {
          sound(step);
          light(step);
        }
        await wait(430);
      }
      songOn = false;
      songBtn.classList.remove('on');
    }

    return () => (alive = false);
  },
};
