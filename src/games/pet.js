// Gentle petting (for the youngest): stroke a soft baby animal with a finger; hearts float up and it answers happily.
import { ANIMALS } from '../data.js';
import { play, say, preload } from '../audio.js';
import { el, img, bump, burst, wait, backdrop, animalVoice, rand } from '../util.js';

const CUDDLY = ['puppy', 'kitten', 'rabbit', 'lamb', 'chick', 'pandacub', 'piglet', 'duckling', 'foal', 'bearcub', 'calf', 'koala', 'hamster', 'guineapig', 'polarcub', 'fawn'];
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21.4l-1.5-1.3C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.5 11.6z"/></svg>';

export default {
  id: 'pet',
  title: 'ליטופים',
  sub: 'מלטפים חיה רכה',
  icon: 'kitten',
  color: ['#ffe0c2', '#ffa36b'],
  mount(stage) {
    const scene = el('div', 'pet-scene');
    const meter = el('div', 'pet-meter');
    const fill = el('div', 'pet-fill');
    meter.append(fill);
    stage.append(scene);
    let index = Math.floor(Math.random() * CUDDLY.length);
    let turn = 0;
    preload(CUDDLY.map((id) => ANIMALS[id].snd));

    // Buttons to move to the next (or previous) animal any time.
    const next = el('button', 'pet-nav next', '<span>חיה הבאה</span><b>‹</b>');
    const prev = el('button', 'pet-nav prev', '<b>›</b>');
    prev.setAttribute('aria-label', 'חיה קודמת');
    next.addEventListener('click', () => show(1));
    prev.addEventListener('click', () => show(-1));

    function show(step = 0) {
      index = (index + step + CUDDLY.length) % CUDDLY.length;
      const id = CUDDLY[index];
      const a = ANIMALS[id];
      const mine = ++turn;
      const pic = img(id, 'pet-animal');
      scene.replaceChildren(backdrop(a.g === 'home' ? 'home' : a.g), pic, meter, prev, next, el('div', 'peek-hint', 'מלטפים עם האצבע'));
      if (step) say(a.he, 300);
      fill.style.width = '0%';
      bump(pic, 'arrive');
      let love = 0;
      let lastX = null;
      let lastY = null;
      let lastHeart = 0;
      let happy = false;

      const stroke = async (e) => {
        if (happy) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) return;
        scene.querySelector('.peek-hint')?.remove();
        if (lastX !== null) love += Math.hypot(e.clientX - lastX, e.clientY - lastY);
        lastX = e.clientX;
        lastY = e.clientY;
        const goal = Math.min(innerWidth, innerHeight) * 4;
        fill.style.width = `${Math.min(100, (love / goal) * 100)}%`;
        const now = performance.now();
        if (now - lastHeart > 140) {
          lastHeart = now;
          const h = el('div', 'pet-heart', HEART);
          const r = scene.getBoundingClientRect();
          Object.assign(h.style, { left: `${e.clientX - r.left}px`, top: `${e.clientY - r.top}px`, color: ['#ff6f91', '#ff9ec0', '#ffb347'][Math.floor(rand(0, 3))] });
          scene.append(h);
          setTimeout(() => h.remove(), 1200);
        }
        if (love > goal) {
          happy = true;
          burst(pic, ['heart', 'heart', 'star'], 18);
          await animalVoice(id, pic, { text: '♥' });
          say(`${a.he} ${a.f ? 'שמחה' : 'שמח'}!`, 300);
          await wait(2600);
          if (stage.isConnected && mine === turn) show(1);
        }
      };
      pic.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        lastX = e.clientX;
        lastY = e.clientY;
        bump(pic, 'squish');
        play(a.snd, { rate: (a.rate || 1) * 1.05, volume: 0.35, solo: true });
      });
      pic.addEventListener('pointermove', stroke);
      pic.addEventListener('pointerup', () => (lastX = null));
      pic.addEventListener('pointerleave', () => (lastX = null));
    }
    say('בואו נלטף את החיה', 300);
    show();
  },
};
