// The animal piano: eight rainbow keys. Play notes, or choose an animal and it sings every note with its real voice.
import { ANIMALS } from '../data.js';
import { note, play, preload } from '../audio.js';
import { el, img, tap, bump, burst, wait } from '../util.js';

const SCALE = [72, 74, 76, 77, 79, 81, 83, 84];
const COLORS = ['#ff5f7e', '#ff9a4d', '#ffd24d', '#7ed957', '#3ec7b4', '#4da6ff', '#8a7dff', '#d77dff'];
const ON_KEYS = ['mouse', 'chick', 'cat', 'duck', 'dog', 'sheep', 'cow', 'elephant'];
const SINGERS = ['note', 'dog', 'cat', 'cow', 'duck', 'sheep', 'chick', 'rooster', 'frog'];
const NOTE_ICON = '<svg viewBox="0 0 24 24"><path d="M9 17.5a3 3 0 1 1-2-2.8V5.6L19 3v11.5a3 3 0 1 1-2-2.8V7.4L9 9.2z"/></svg>';
const PLAY_ICON = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>';
// Twinkle, twinkle (scale steps; -1 is a rest).
const SONG = [0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0, -1, 4, 4, 3, 3, 2, 2, 1, -1, 4, 4, 3, 3, 2, 2, 1, -1, 0, 0, 4, 4, 5, 5, 4, -1, 3, 3, 2, 2, 1, 1, 0];

export default {
  id: 'piano',
  title: 'פסנתר החיות',
  sub: 'מנגנים עם קולות החיות',
  icon: 'duck',
  color: ['#ff9ec0', '#ff9b5c'],
  mount(stage) {
    let singer = 'note';
    let alive = true;
    preload(SINGERS.filter((s) => s !== 'note').map((s) => ANIMALS[s].snd));

    const pickRow = el('div', 'singers');
    const keys = el('div', 'keys');
    stage.append(pickRow, keys);

    SINGERS.forEach((s) => {
      const b = el('button', 'singer', s === 'note' ? NOTE_ICON : '');
      if (s !== 'note') b.append(img(s));
      b.addEventListener('click', () => {
        singer = s;
        pickRow.querySelectorAll('.singer').forEach((x) => x.classList.toggle('on', x === b));
        bump(b, 'jump');
        if (s !== 'note') play(ANIMALS[s].snd, { solo: true, volume: 0.8 });
      });
      if (s === 'note') b.classList.add('on');
      pickRow.append(b);
    });
    const songBtn = el('button', 'singer song', PLAY_ICON);
    songBtn.title = 'שיר';
    songBtn.addEventListener('click', playSong);
    pickRow.append(songBtn);

    const keyEls = SCALE.map((n, i) => {
      const k = el('button', 'key');
      k.style.setProperty('--c', COLORS[i]);
      const pic = img(ON_KEYS[i], 'key-pic');
      k.append(pic);
      tap(k, (e) => {
        sound(i);
        light(i);
        burst({ x: e.clientX, y: e.clientY }, ['spark', 'star'], 5);
      });
      keys.append(k);
      return { k, pic };
    });

    function sound(i) {
      if (singer === 'note') note(SCALE[i], { volume: 0.25, length: 1.4 });
      else play(ANIMALS[singer].snd, { rate: 2 ** ((SCALE[i] - 76) / 12), solo: true, volume: 0.9 });
    }

    function light(i) {
      const { k, pic } = keyEls[i];
      k.classList.remove('lit');
      void k.offsetWidth;
      k.classList.add('lit');
      bump(pic, 'jump');
    }

    let playing = false;
    async function playSong() {
      if (playing) return;
      playing = true;
      songBtn.classList.add('on');
      for (const step of SONG) {
        if (!alive) return;
        if (step >= 0) {
          sound(step);
          light(step);
        }
        await wait(singer === 'note' ? 420 : 520);
      }
      playing = false;
      songBtn.classList.remove('on');
    }

    return () => (alive = false);
  },
};
