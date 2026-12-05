# החיות של טוהר והלני

אתר משחקי חיות לשתי אחיות: טוהר (בת שנה) והלני (בת שנתיים). עובד מהטלפון (לאורך ולרוחב), גם בלי אינטרנט.

- האתר: https://natan50300.github.io/tohar-heleni-animals/
- ה-repo: `natan50300/tohar-heleni-animals` (ציבורי, GitHub Pages מהענף `gh-pages`).
- פרויקט אח: הספרים, ב-`../ספרים טוהר והלני` (באתר יש כרטיס שמקשר אליהם).
- לפני משימה לקרוא את `MEMORY.md` (מקומי, לא ב-git) ולעדכן בסוף.

## איך מדברים עם המשתמש

- לא טכני. עברית פשוטה וקצרה, עושים הכל לבד, ובסוף כל תשובה הקישור לאתר.

## כללים

- תמונות אמיתיות של הבנות לא נכנסות לפרויקט ולא ל-git. ב-ChatGPT מעלים רק את דפי הדמות המאוירים (`../ספרים טוהר והלני/art/characters/`). לא לוחצים Share.
- האתר מחוץ לגוגל: `noindex` ב-index.html ו-`robots.txt`.
- אין פרסומות, אין קישורים החוצה (חוץ מאתר הספרים).

## מבנה

- `src/main.js` – דף הבית, ניתוב לפי `#/<game>`, כפתורי מנגינה ♪ ודיבור 🗣️, בדיקת גרסה חדשה.
- `src/data.js` – כל החיות: שם בעברית, `snd` (קובץ צליל), `rate` (גובה), `says` (הקול בכתב), `home` (חווה/בית/ג׳ונגל/ים/שלג/יער), `f: 1` לנקבה (דקדוק). גם אוכל, אמהות ומספרים.
- `src/audio.js` – ניגון צלילים (`CLIP` = התחלה ואורך, `GAIN` = עוצמה), תווים מסונתזים, דיבור עברי (`speechSynthesis` he-IL), מנגינות רקע (יום ולילה), ינשוף מסונתז (`hoot`).
- `src/util.js` – עזרים: `img`, `tap` (pointerdown), `animalVoice`, `burst`, `confetti`. `src/fly.js` – הטסת תמונה ליעד.
- `src/games/*.js` – 12 משחקים. כל אחד: `{id, title, sub, icon, color, mount(stage) → cleanup}`. נרשמים ב-`GAMES` ב-main.js.
- `public/img/*.webp` – דמויות Fluent Emoji 3D של מיקרוסופט (MIT), 256px. המקור ב-`raw/fluent/`.
- `public/sounds/*.mp3` – Mixkit (חינם), וגם הצלילים מפרויקט הספרים (Suno, Wikimedia).
- `public/art/` – איורי ChatGPT של הבנות (דף הבית ומסך לילה טוב).

## הוספת חיה / משחק

- חיה: להוריד `https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/<Name>/3D/<name>_3d.png` ל-`raw/fluent/`, להמיר ל-webp (sharp, quality 88), ולהוסיף שורה ב-`data.js`.
- צליל Mixkit: `https://assets.mixkit.co/active_storage/sfx/ID/ID-preview.mp3`. אני לא שומע: למדוד RMS בחלונית הדפדפן (התחלה, אורך, עוצמה) ולכוון `CLIP`/`GAIN`. הקלטות "סביבה" ארוכות (למשל ינשוף ביער) לא מתאימות.
- משחק: קובץ ב-`src/games/`, להוסיף ל-`GAMES`, ו-CSS ב-`style.css`.

## בדיקה ופרסום

- תצוגה מקומית: `npx vite` (בחלונית הדפדפן: config בשם `animals` ב-launch.json, פורט 5190), כתובת `/tohar-heleni-animals/`. לבדוק ב-844x390 (טלפון לרוחב) וב-375x812 (לאורך).
- פרסום: commit + push ל-main, ואז `npm run deploy` (בונה ודוחף `dist` ל-`gh-pages`).
