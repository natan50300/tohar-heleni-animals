// Bubbles float up with animals inside. Pop them!
import { ANIMALS } from '../data.js';
import { play } from '../audio.js';
import { el, img, tap, burst, pick, rand, animalVoice } from '../util.js';

const INSIDE = ['cat', 'dog', 'duck', 'frog', 'pig', 'cow', 'monkey', 'penguin', 'rabbit', 'baby_chick', 'tropical_fish', 'octopus', 'lion', 'elephant', 'bear', 'owl', 'butterfly', 'honeybee', 'unicorn', 'turtle', 'koala', 'mouse'];

export default {
  id: 'bubbles',
  title: 'בועות',
  sub: 'מפוצצים בועות עם חיות',
  icon: 'bubbles',
  color: ['#7fd8ff', '#8f9bff'],
  mount(stage) {
    stage.classList.add('bubble-sea');
    let count = 0;
    const timer = setInterval(spawn, 900);
    spawn();
    spawn();

    function spawn() {
      if (count >= 9 || document.hidden) return;
      count++;
      const size = rand(16, 26);
      const b = el('button', 'bubble');
      const who = pick(INSIDE);
      b.append(img(who));
      b.style.width = b.style.height = `${size}vmin`;
      b.style.left = `${rand(2, 98 - size * (Math.min(innerWidth, innerHeight) / innerWidth))}%`;
      b.style.animationDuration = `${rand(7, 11)}s, ${rand(2, 3.5)}s`;
      const done = () => {
        if (b.isConnected) {
          b.remove();
          count--;
        }
      };
      b.addEventListener('animationend', (e) => e.animationName === 'rise-up' && done());
      tap(b, (e) => {
        if (b.classList.contains('popped')) return;
        b.classList.add('popped');
        play('pop', { rate: rand(0.9, 1.3) });
        burst({ x: e.clientX, y: e.clientY }, ['sparkles', 'bubbles'], 8);
        // The animal drops out of its bubble and says hello.
        const r = b.getBoundingClientRect();
        const pic = img(who, 'freed');
        Object.assign(pic.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px` });
        document.body.append(pic);
        animalVoice(who, pic, { name: Math.random() < 0.5 });
        setTimeout(() => pic.remove(), 1600);
        done();
      });
      stage.append(b);
    }

    return () => {
      clearInterval(timer);
      document.querySelectorAll('.freed').forEach((n) => n.remove());
    };
  },
};
