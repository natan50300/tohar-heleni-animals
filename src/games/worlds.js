// Where do the animals live? Eight painted worlds; every animal in them answers a touch with its real voice.
import { ANIMALS, GROUPS, inGroup, sizeOf, FLIERS } from '../data.js';
import { preload, say } from '../audio.js';
import { el, img, tap, animalVoice, burst, shuffle, backdrop, landscape, rand } from '../util.js';

// Lay the animals out like a stage: a back row (small, higher), a middle row and a front row (big, low).
// Fliers go up in the sky; in the sea everybody floats.
function layout(ids, group) {
  const wide = landscape();
  const out = [];
  const flying = group === 'sea' ? [] : ids.filter((id) => FLIERS.has(id));
  const walking = ids.filter((id) => !flying.includes(id));
  flying.forEach((id, i) => out.push({ id, x: ((i + 0.7) / (flying.length + 0.4)) * 100, y: rand(10, 22), h: sizeOf(id) * (wide ? 30 : 20), anim: 'fly', top: true }));
  const rows = group === 'sea' ? [[52, 0.7], [30, 0.85], [8, 1]] : [[36, 0.62], [19, 0.8], [3, 1]];
  const perRow = Math.ceil(walking.length / rows.length);
  // Big animals at the back so the small ones in front are not hidden.
  const sorted = [...walking].sort((a, b) => sizeOf(b) - sizeOf(a));
  rows.forEach(([bottom, depth], r) => {
    const row = shuffle(sorted.slice(r * perRow, (r + 1) * perRow));
    row.forEach((id, i) => {
      const x = ((i + 0.5) / row.length) * 100 + rand(-3, 3) + (r % 2 ? 5 : -5);
      const base = wide ? 56 : 36;
      const floats = group === 'sea' && id !== 'crab' && id !== 'starfish';
      out.push({ id, x: Math.min(90, Math.max(10, x)), y: bottom + rand(-2, 2), h: sizeOf(id) * depth * base, anim: floats ? 'swim' : 'idle', z: 10 + r });
    });
  });
  return out;
}

export default {
  id: 'worlds',
  title: 'איפה גרות החיות?',
  sub: 'שמונה עולמות מלאים חיות',
  icon: 'giraffe',
  color: ['#9be27f', '#2f9e7a'],
  mount(stage) {
    let index = 0;
    const scene = el('div', 'world');
    const tabs = el('div', 'world-tabs');
    const more = el('button', 'glass-btn more', 'עוד חיות');
    stage.append(scene, tabs);

    function show(i, again = false) {
      index = (i + GROUPS.length) % GROUPS.length;
      const g = GROUPS[index];
      const all = inGroup(g.id);
      const max = landscape() ? 9 : 7;
      const who = shuffle(all).slice(0, max);
      preload(who.map((id) => ANIMALS[id].snd));
      scene.replaceChildren(backdrop(g.id, 'world-bg'));
      scene.className = `world w-${g.id}`;
      for (const p of layout(who, g.id)) {
        const b = el('button', `beast ${p.anim}`);
        Object.assign(b.style, { left: `${p.x}%`, height: `${p.h}%`, zIndex: p.z || 5, animationDelay: `${-rand(0, 4)}s` });
        if (p.top) b.style.top = `${p.y}%`;
        else b.style.bottom = `${p.y}%`;
        const pic = img(p.id);
        if (Math.random() < 0.5) pic.classList.add('flip');
        b.append(pic);
        tap(b, () => {
          animalVoice(p.id, pic);
          burst(pic, ['spark', 'star'], 6);
        });
        scene.append(b);
      }
      scene.append(el('div', 'world-name', `החיות ש${g.he}`));
      if (all.length > max) scene.append(more);
      tabs.querySelectorAll('button').forEach((t, j) => t.classList.toggle('on', j === index));
      tabs.querySelector('.on')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      if (!again) say(`החיות ש${g.he}`, 200);
    }

    GROUPS.forEach((g, j) => {
      const t = el('button', 'world-tab');
      t.style.setProperty('--c', g.color);
      t.append(img(g.icon), el('span', '', g.he));
      t.addEventListener('click', () => show(j));
      tabs.append(t);
    });
    more.addEventListener('click', () => show(index, true));
    show(0);
  },
};
