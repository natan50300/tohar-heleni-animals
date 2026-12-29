# החיות של טוהר והלני

אתר משחקי חיות לשתי אחיות: טוהר (בת שנה) והלני (בת שנתיים). עובד מהטלפון (לאורך ולרוחב). בלי אינטרנט עובד רק חלקית: `public/sw.js` שומר בטלפון רק את מה שכבר נטען בו, ולא מוריד הכל מראש.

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

- `src/main.js` – דף הבית (גיבור, סרט חיות, ורשימה אחת של 22 משחקים לפי הסדר: `MOUSE` = 4 משחקי העכבר, `LITTLE` = 5 לגיל שנה-שנתיים, `BIGGER` = 13; בסוף כרטיס לאתר הספרים), ניתוב `#/<game>`, כפתורי מנגינה ודיבור (אייקוני SVG), בדיקת גרסה.
- `src/data.js` – 96 חיות: `he`, `snd` (קובץ צליל), `rate`, `says`, `g` (קבוצה: farm/home/safari/jungle/sea/snow/forest/garden), `f: 1` לנקבה. גם `GROUPS`, `BABIES` (אמא→תינוק אמיתי), `GROWNUPS`, `FOOD`, `SIZES`/`sizeOf` (גודל יחסי), `FLIERS`, מספרים.
- `src/audio.js` – ניגון (`PEAK` = עוצמה נמדדת לכל הקלטה, מיישר עוצמות), תווים, `oops()` = צליל "לא נורא" עדין + מילה טובה בטעות, דיבור עברי, מנגינות.
- `src/util.js` – `img` (animals/), `foodImg`, `propImg`, `backdrop(רקע)`, `tap`, `animalVoice`, `burst` (כוכבים/לבבות SVG), `cheer`, `progress`.
- `src/fly.js` – `flyTo`: תמונה שעפה ממקום למקום (אוכל לפה, תינוק לאמא, אביזר לעכבר).
- `src/games/*.js` – 22 משחקים ב-21 קבצים (ב-`memory.js` יש שניים). כל אחד `{id,title,sub,icon,color,mount(stage)→cleanup}`. `icon` = id של חיה; במשחקי העכבר יש במקומו `iconSrc` = כתובת תמונה.
- `public/animals/` – ציורי חיות ריאליסטיים מ-ChatGPT (דפים של 6 חיות על רקע שקוף) חתוכים ב-`scripts/slice.mjs`. המקור ב-`raw/sheets/`.
- העכבר שלנו (דמות מקורית, לא מיקי ולא דומה לדיסני; השם שלו "נוני", מוגדר ב-`src/mouse.js`): `public/mouse/` = 6 תנוחות + 16 אביזרים וחפצים (מקור: `raw/sheets/mouse-poses.png`, `mouse-things.png`; `OUT=public/mouse`). 4 משחקים: `mouse-dress` (מלבישים את נוני), `mouse-maze` (המבוך של נוני), `mouse-count` (סופרים עם נוני, עד 5), `mouse-memory` (הזיכרון של נוני, בתוך `memory.js`).
- `public/food/`, `public/props/` – אוכל ומחבואים (אותה שיטה, `OUT=public/food node scripts/slice.mjs ...`).
- `public/bg/` – 9 רקעים מצוירים מ-ChatGPT (farm safari jungle sea snow forest garden home night). `node scripts/bg.mjs <name>` ממיר מ-`raw/bg/<name>.png`.
- `public/sounds/` – הקלטות אמיתיות מארכיון BBC Sound Effects (רישיון RemArc, שימוש אישי). `scripts/sounds.mjs` = רשימת id + התחלה + אורך, חותך MP3 בלי קידוד מחדש. הצחוקים, מחיאות הכפיים ו-`pop` לא ברשימה הזאת.
- `public/art/` – איורי ChatGPT של הבנות (דף הבית ולילה טוב).

## הוספת חיה / משחק

- חיה: ב-ChatGPT לבקש דף "6 חיות בגריד 2x3, רקע שקוף" באותו סגנון (premium realistic 3D, NOT cartoon), להוריד ל-`raw/sheets/`, `node scripts/slice.mjs raw/sheets/X.png id1..id6`, לבדוק ב-`node scripts/sheet-preview.mjs ids` (תמונה ב-%TEMP%/cut.jpg), ולהוסיף ל-`data.js` (+ `SIZES`).
- צליל: לחפש ב-API של BBC (`POST https://sound-effects-api.bbcrewind.co.uk/api/sfx/search`), למצוא חלון טוב (RMS), להוסיף ל-`PICKS` ב-sounds.mjs ולמדוד peak ל-`PEAK`.
- משחק: קובץ ב-`src/games/`, להוסיף ל-`MOUSE`, `LITTLE` או `BIGGER` ב-main.js, CSS ב-`style.css`.
- שימו לב: הדף מימין לשמאל. כל דבר שנחתך לפי מיקום (הפאזל, המבוך) צריך `direction: ltr`.

## בדיקה ופרסום

- תצוגה מקומית (לבדוק גם במחשב 1366x768): `npx vite` (בחלונית הדפדפן: config בשם `animals` ב-launch.json, פורט 5190), כתובת `/tohar-heleni-animals/`. לבדוק ב-844x390 (טלפון לרוחב) וב-375x812 (לאורך).
- פרסום: commit + push ל-main, ואז `npm run deploy` (בונה ודוחף `dist` ל-`gh-pages`).
- אופליין: `public/sw.js` שומר בטלפון את כל קבצי האתר (כ-12MB) כבר בביקור הראשון. רשימת הקבצים נכנסת אליו לבד בזמן הבנייה (`vite.config.js`), עם טביעת תוכן לכל קובץ. לכן כשמחליפים תמונה או צליל באותו שם אין מה לעדכן ביד: הטלפון מוריד רק מה שהשתנה.
- כל האתרים ב-natan50300.github.io חולקים אחסון אחד בדפדפן. ב-`sw.js` מוחקים רק מטמונים שמתחילים ב-`animals-`.
