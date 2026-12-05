// Who says what? A board of animals by where they live; every touch plays the voice and says the name.
import { ANIMALS, GROUPS, inGroup } from '../data.js';
import { preload } from '../audio.js';
import { el, img, tap, animalVoice } from '../util.js';

export default {
  id: 'board',
  title: 'מי עושה מה?',
  sub: 'נוגעים בחיה ושומעים אותה',
  icon: 'cow',
  color: ['#ffd36e', '#ff9f6e'],
  mount(stage) {
    stage.classList.add('board');
    const tabs = el('div', 'tabs');
    const grid = el('div', 'grid');
    stage.append(tabs, grid);

    function show(g) {
      tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.g === g.id));
      stage.style.setProperty('--tint', g.color);
      grid.replaceChildren();
      const ids = inGroup(g.id);
      preload(ids.map((id) => ANIMALS[id].snd));
      ids.forEach((id, i) => {
        const card = el('button', 'card');
        card.style.animationDelay = `${i * 40}ms`;
        const pic = img(id, 'pic');
        card.append(pic, el('span', 'name', ANIMALS[id].he));
        // click, not pointerdown: the board scrolls, and a scroll should not play a voice.
        card.addEventListener('click', () => animalVoice(id, pic));
        grid.append(card);
      });
      grid.scrollTop = 0;
    }

    GROUPS.forEach((g) => {
      const b = el('button', 'tab');
      b.dataset.g = g.id;
      b.append(img(g.icon), el('span', '', g.he));
      b.addEventListener('click', () => show(g));
      tabs.append(b);
    });
    show(GROUPS[0]);
  },
};
