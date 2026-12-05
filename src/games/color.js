// Colouring: choose a colour, touch a part of the picture, and it fills. Nothing can go wrong.
import { note, tada, play, say } from '../audio.js';
import { el, tap, bump, burst, confetti } from '../util.js';

const INK = '#3a2e4a';
const C = 'class="r" fill="#fff"';
const D = `fill="${INK}"`;

// Simple drawings; every shape with class "r" can be coloured.
const PICTURES = [
  {
    he: 'דג',
    svg: `<path ${C} d="M300 150 L380 80 Q365 150 380 220 Z"/><path ${C} d="M150 85 Q200 15 255 88 Z"/><path ${C} d="M150 210 Q170 265 210 222 Z"/><ellipse ${C} cx="190" cy="150" rx="125" ry="80"/><path ${C} d="M205 72 Q172 150 205 228 Q242 150 205 72 Z"/><circle fill="#fff" cx="112" cy="130" r="18"/><circle ${D} cx="108" cy="132" r="9"/><path fill="none" d="M78 175 Q95 188 112 178"/><circle ${C} cx="52" cy="62" r="14"/><circle ${C} cx="34" cy="100" r="9"/><circle ${C} cx="64" cy="28" r="8"/>`,
  },
  {
    he: 'פרפר',
    svg: `<ellipse ${C} cx="135" cy="105" rx="78" ry="62" transform="rotate(-20 135 105)"/><ellipse ${C} cx="265" cy="105" rx="78" ry="62" transform="rotate(20 265 105)"/><ellipse ${C} cx="148" cy="205" rx="56" ry="45" transform="rotate(25 148 205)"/><ellipse ${C} cx="252" cy="205" rx="56" ry="45" transform="rotate(-25 252 205)"/><circle ${C} cx="128" cy="100" r="22"/><circle ${C} cx="272" cy="100" r="22"/><circle ${C} cx="146" cy="208" r="15"/><circle ${C} cx="254" cy="208" r="15"/><ellipse ${C} cx="200" cy="168" rx="17" ry="72"/><path fill="none" d="M192 70 Q175 34 158 30 M208 70 Q225 34 242 30"/><circle ${C} cx="156" cy="29" r="8"/><circle ${C} cx="244" cy="29" r="8"/><circle ${C} cx="200" cy="88" r="24"/><circle ${D} cx="192" cy="85" r="4"/><circle ${D} cx="208" cy="85" r="4"/><path fill="none" d="M192 96 Q200 102 208 96"/>`,
  },
  {
    he: 'חתול',
    svg: `<polygon ${C} points="100,125 118,28 190,85"/><polygon ${C} points="300,125 282,28 210,85"/><ellipse ${C} cx="200" cy="165" rx="122" ry="100"/><polygon ${C} points="122,98 127,58 162,86"/><polygon ${C} points="278,98 273,58 238,86"/><path ${C} d="M200 262 L163 243 L163 284 Z"/><path ${C} d="M200 262 L237 243 L237 284 Z"/><circle ${C} cx="200" cy="262" r="10"/><ellipse ${C} cx="138" cy="200" rx="22" ry="14"/><ellipse ${C} cx="262" cy="200" rx="22" ry="14"/><ellipse ${D} cx="155" cy="150" rx="11" ry="16"/><ellipse ${D} cx="245" cy="150" rx="11" ry="16"/><circle fill="#fff" stroke="none" cx="158" cy="144" r="4"/><circle fill="#fff" stroke="none" cx="248" cy="144" r="4"/><path ${C} d="M187 178 L213 178 L200 193 Z"/><path fill="none" d="M200 193 Q200 210 184 214 M200 193 Q200 210 216 214 M108 183 L58 173 M108 196 L56 201 M292 183 L342 173 M292 196 L344 201"/>`,
  },
  {
    he: 'צב',
    svg: `<ellipse ${C} cx="128" cy="222" rx="24" ry="18"/><ellipse ${C} cx="272" cy="222" rx="24" ry="18"/><path ${C} d="M86 196 L52 206 L86 208 Z"/><circle ${C} cx="342" cy="165" r="34"/><path ${C} d="M88 192 Q200 30 312 192 Z"/><path ${C} d="M78 192 L322 192 Q324 212 300 214 L100 214 Q76 212 78 192 Z"/><polygon ${C} points="200,82 232,102 232,140 200,160 168,140 168,102"/><circle ${C} cx="128" cy="166" r="18"/><circle ${C} cx="272" cy="166" r="18"/><circle ${D} cx="352" cy="156" r="6"/><path fill="none" d="M336 180 Q350 190 366 178"/>`,
  },
  {
    he: 'פרת משה רבנו',
    svg: `<path ${C} d="M30 252 Q200 120 372 232 Q220 302 30 252 Z"/><path fill="none" d="M60 250 Q200 200 340 236"/><path fill="none" d="M180 50 Q170 20 150 16 M220 50 Q230 20 250 16"/><circle ${C} cx="148" cy="16" r="9"/><circle ${C} cx="252" cy="16" r="9"/><circle ${C} cx="200" cy="82" r="46"/><circle ${C} cx="200" cy="168" r="96"/><path fill="none" d="M200 74 L200 263"/><circle ${C} cx="158" cy="135" r="17"/><circle ${C} cx="242" cy="135" r="17"/><circle ${C} cx="140" cy="198" r="15"/><circle ${C} cx="260" cy="198" r="15"/><circle ${C} cx="176" cy="240" r="11"/><circle ${C} cx="224" cy="240" r="11"/><circle fill="#fff" cx="184" cy="68" r="10"/><circle fill="#fff" cx="216" cy="68" r="10"/><circle ${D} cx="184" cy="70" r="5"/><circle ${D} cx="216" cy="70" r="5"/>`,
  },
  {
    he: 'לוויתן',
    svg: `<path ${C} d="M0 252 Q50 232 100 252 T200 252 T300 252 T400 252 V300 H0 Z"/><path fill="none" d="M165 90 L165 62"/><circle ${C} cx="140" cy="54" r="11"/><circle ${C} cx="165" cy="38" r="13"/><circle ${C} cx="190" cy="54" r="11"/><path ${C} d="M60 170 Q70 90 190 90 Q290 90 310 160 Q330 150 345 118 Q362 150 350 166 Q375 166 386 140 Q392 186 340 190 Q300 232 180 232 Q70 232 60 170 Z"/><path ${C} d="M72 188 Q140 228 236 224 Q150 212 72 188 Z"/><path ${C} d="M180 200 Q200 250 238 214 Z"/><circle ${D} cx="110" cy="150" r="7"/><path fill="none" d="M74 176 Q95 192 122 182"/>`,
  },
  {
    he: 'בית ושמש',
    svg: `<circle ${C} cx="335" cy="60" r="38"/><path fill="none" d="M335 8 L335 0 M380 60 L395 60 M366 28 L376 18 M366 92 L376 102 M290 60 L280 60"/><path ${C} d="M0 262 Q200 222 400 262 V300 H0 Z"/><rect ${C} x="90" y="140" width="180" height="120"/><polygon ${C} points="70,145 180,55 290,145"/><rect ${C} x="160" y="190" width="44" height="70"/><rect ${C} x="105" y="165" width="40" height="38"/><rect ${C} x="218" y="165" width="40" height="38"/><rect ${C} x="225" y="72" width="26" height="45"/><ellipse ${C} cx="50" cy="60" rx="38" ry="20"/><ellipse ${C} cx="78" cy="48" rx="26" ry="18"/>`,
  },
];

const PALETTE = ['#ff5f7e', '#ff9a4d', '#ffd24d', '#7ed957', '#2fbf71', '#4da6ff', '#3a57d8', '#a77dff', '#ff8fd0', '#9b6a43', '#9aa3ad', '#2d2d3a', '#ffffff'];

export default {
  id: 'color',
  title: 'צובעים',
  sub: 'בוחרים צבע ונוגעים בציור',
  icon: 'artist_palette',
  color: ['#c79bff', '#ff8fd0'],
  mount(stage) {
    stage.classList.add('color-game');
    let index = 0;
    let current = PALETTE[0];
    const canvas = el('div', 'canvas');
    const side = el('div', 'palette');
    const nav = el('div', 'color-nav');
    const prev = el('button', 'round', '›');
    const next = el('button', 'round', '‹');
    const name = el('span', 'pic-name');
    nav.append(prev, name, next);
    stage.append(canvas, side, nav);

    PALETTE.forEach((c, i) => {
      const s = el('button', `swatch${i === 0 ? ' on' : ''}${c === '#ffffff' ? ' eraser' : ''}`);
      s.style.setProperty('--c', c);
      tap(s, () => {
        current = c;
        side.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('on', x === s));
        bump(s, 'jump');
        note(60 + i * 2, { volume: 0.12, length: 0.4 });
      });
      side.append(s);
    });

    function show(i) {
      index = (i + PICTURES.length) % PICTURES.length;
      const p = PICTURES[index];
      name.textContent = p.he;
      canvas.innerHTML = `<svg viewBox="-6 -6 412 312" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${p.svg}</svg>`;
      let celebrated = false;
      canvas.querySelectorAll('.r').forEach((shape, n) => {
        tap(shape, (e) => {
          shape.setAttribute('fill', current);
          note(72 + (n % 8) * 2, { volume: 0.12, length: 0.5 });
          burst({ x: e.clientX, y: e.clientY }, ['sparkles'], 4);
          const all = [...canvas.querySelectorAll('.r')];
          if (!celebrated && all.every((s) => s.getAttribute('fill') !== '#ffffff' && s.getAttribute('fill') !== '#fff')) {
            celebrated = true;
            setTimeout(() => {
              tada();
              confetti();
              play('applause', { volume: 0.6 });
              say(`איזה ${p.he} יפה!`);
            }, 300);
          }
        });
      });
    }

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    show(0);
  },
};
