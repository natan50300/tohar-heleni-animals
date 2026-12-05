// Mother and baby: a mother calls for her little one. Which baby is hers?
import { ANIMALS, MOMS, BABY_IMG } from '../data.js';
import { play, say, tada, oops, preload } from '../audio.js';
import { el, img, tap, bump, burst, pick, sample, shuffle, wait, animalVoice, confetti } from '../util.js';
import { flyTo } from '../fly.js';

export default {
  id: 'babies',
  title: 'אמא ותינוק',
  sub: 'מחזירים כל גור לאמא שלו',
  icon: 'hatching_chick',
  color: ['#ffc6e0', '#ff8fa3'],
  mount(stage) {
    stage.classList.add('babies-game');
    preload(MOMS.map((id) => ANIMALS[id].snd));
    let last = null;
    let wins = 0;
    let alive = true;

    function round() {
      if (!alive) return;
      stage.replaceChildren();
      let mom = pick(MOMS);
      while (mom === last) mom = pick(MOMS);
      last = mom;
      const home = el('div', 'mom');
      const momPic = img(mom, 'mom-pic');
      home.append(momPic, el('div', 'mom-call', 'איפה התינוק שלי?'));
      const kids = el('div', 'kids');
      const choices = shuffle([mom, ...sample(MOMS.filter((m) => m !== mom), wins >= 4 ? 2 : 1)]);
      stage.append(home, kids);
      tap(momPic, () => animalVoice(mom, momPic, { name: false }));
      say(`אמא ${ANIMALS[mom].he} מחפשת את התינוק שלה`, 300);
      let done = false;

      choices.forEach((c) => {
        const b = el('button', 'kid');
        const k = img(BABY_IMG[c] || c);
        b.append(k);
        tap(b, async () => {
          if (done) return;
          if (c !== mom) {
            bump(b, 'shake');
            oops();
            say('זה לא התינוק שלה');
            return;
          }
          done = true;
          await flyTo(k, momPic, { scale: 0.55 });
          b.style.visibility = 'hidden';
          const baby = img(BABY_IMG[c] || c, 'with-mom');
          home.append(baby);
          home.querySelector('.mom-call').textContent = 'מצאתי! 💕';
          burst(momPic, ['red_heart', 'sparkles'], 12);
          tada();
          animalVoice(mom, momPic, { name: false });
          say('יופי! התינוק חזר לאמא!', 1000);
          if (++wins % 5 === 0) confetti();
          await wait(3200);
          round();
        });
        kids.append(b);
      });
    }

    round();
    return () => (alive = false);
  },
};
