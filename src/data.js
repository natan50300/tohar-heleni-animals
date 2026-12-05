// Every animal on the site: Hebrew name, picture (public/img/<img>.webp), voice (public/sounds/<snd>.mp3) and where it lives.
// rate: play the voice faster/higher (or slower/lower). says: the sound written in Hebrew, shown in a speech bubble.

export const ANIMALS = {
  cow: { he: 'פרה', f: 1, snd: 'cow', says: 'מוּ!', home: 'farm' },
  pig: { he: 'חזיר', snd: 'pig', says: 'אוֹינְק!', home: 'farm' },
  ewe: { he: 'כבשה', f: 1, snd: 'sheep', rate: 1.1, says: 'מֶה!', home: 'farm' },
  goat: { he: 'עז', f: 1, snd: 'goat', says: 'מֶה-אֶה!', home: 'farm' },
  horse: { he: 'סוס', snd: 'horse', rate: 1.15, says: 'הִי-הִי!', home: 'farm' },
  rooster: { he: 'תרנגול', snd: 'rooster', rate: 1.1, says: 'קוּקוּרִיקוּ!', home: 'farm' },
  chicken: { he: 'תרנגולת', f: 1, snd: 'hen', rate: 1.1, says: 'קוּד-קוּד!', home: 'farm' },
  baby_chick: { he: 'אפרוח', snd: 'whistlebird', rate: 1.3, says: 'פִּיוּ-פִּיוּ!', home: 'farm' },
  duck: { he: 'ברווז', snd: 'duck', says: 'גָּה-גָּה!', home: 'farm' },
  rabbit: { he: 'ארנב', snd: 'boing', rate: 1.2, says: 'הוֹפּ!', home: 'farm' },

  dog: { he: 'כלב', snd: 'dog', says: 'הַב-הַב!', home: 'house' },
  cat: { he: 'חתול', snd: 'cat', rate: 1.1, says: 'מְיָאוּ!', home: 'house' },
  mouse: { he: 'עכבר', snd: 'mouse', says: 'צִיץ-צִיץ!', home: 'house' },
  parrot: { he: 'תוכי', snd: 'parrot', says: 'קְרָא!', home: 'house' },
  turtle: { he: 'צב', snd: 'pop', rate: 0.8, says: 'לְאַט לְאַט', home: 'house' },

  lion: { he: 'אריה', snd: 'lion', says: 'רוֹאָר!', home: 'jungle' },
  tiger: { he: 'נמר', snd: 'lion', rate: 1.15, says: 'גְּרְרְר!', home: 'jungle' },
  monkey: { he: 'קוף', snd: 'monkey', says: 'אוּ-אוּ-אָה-אָה!', home: 'jungle' },
  elephant: { he: 'פיל', snd: 'elephant', says: 'טְרוּ-טְרוּ!', home: 'jungle' },
  giraffe: { he: "ג'ירפה", f: 1, snd: 'magic', says: 'צוואר ארוך!', home: 'jungle' },
  zebra: { he: 'זברה', f: 1, snd: 'zebra', says: 'פסים!', home: 'jungle' },
  hippopotamus: { he: 'היפופוטם', snd: 'boing', rate: 0.7, says: 'הַם!', home: 'jungle' },
  camel: { he: 'גמל', snd: 'donkey', rate: 0.9, home: 'jungle' },
  kangaroo: { he: 'קנגורו', snd: 'boing', rate: 1.05, says: 'קְפִּיץ!', home: 'jungle' },
  sloth: { he: 'עצלן', snd: 'snore', says: 'זזז...', home: 'jungle' },
  koala: { he: 'קואלה', snd: 'kiss', home: 'jungle' },
  peacock: { he: 'טווס', snd: 'peacock', home: 'jungle' },
  flamingo: { he: 'פלמינגו', snd: 'gull', rate: 1.1, home: 'jungle' },

  tropical_fish: { he: 'דג', snd: 'pops', says: 'בְּלוּבּ!', home: 'sea' },
  fish: { he: 'דג כחול', snd: 'pops', rate: 1.2, says: 'בְּלוּבּ-בְּלוּבּ!', home: 'sea' },
  dolphin: { he: 'דולפין', snd: 'whistlebird', rate: 1.6, says: 'אִי-אִי!', home: 'sea' },
  spouting_whale: { he: 'לוויתן', snd: 'seasplash', says: 'פְּשְׁשְׁ!', home: 'sea' },
  octopus: { he: 'תמנון', snd: 'pops', rate: 0.85, home: 'sea' },
  crab: { he: 'סרטן', snd: 'pop', rate: 1.3, says: 'קְלִיק-קְלִיק!', home: 'sea' },
  shrimp: { he: 'שרימפס', snd: 'pop', rate: 1.6, home: 'sea' },
  otter: { he: 'לוטרה', f: 1, snd: 'splash', home: 'sea' },
  swan: { he: 'ברבור', snd: 'gull', rate: 0.9, home: 'sea' },

  penguin: { he: 'פינגווין', snd: 'penguin', home: 'snow' },
  polar_bear: { he: 'דוב קוטב', snd: 'lion', rate: 0.8, says: 'גְּרְר!', home: 'snow' },
  seal: { he: 'כלב ים', snd: 'rubberduck', rate: 0.8, says: 'אוֹר-אוֹר!', home: 'snow' },

  bear: { he: 'דוב', snd: 'lion', rate: 0.75, says: 'גְּרְר!', home: 'forest' },
  fox: { he: 'שועל', snd: 'wolf', rate: 1.2, home: 'forest' },
  owl: { he: 'ינשוף', snd: 'hoot', says: 'הוּ-הוּ!', home: 'forest' },
  hedgehog: { he: 'קיפוד', snd: 'pop', rate: 1.4, home: 'forest' },
  chipmunk: { he: 'סנאי', snd: 'mouse', rate: 0.9, home: 'forest' },
  frog: { he: 'צפרדע', f: 1, snd: 'frog', rate: 1.1, says: 'קְוַוה-קְוַוה!', home: 'forest' },
  snail: { he: 'חילזון', snd: 'magic', rate: 0.8, home: 'forest' },
  butterfly: { he: 'פרפר', snd: 'sparkle', home: 'forest' },
  honeybee: { he: 'דבורה', f: 1, snd: 'bee', says: 'בְּזְזְז!', home: 'forest' },
  lady_beetle: { he: 'פרת משה רבנו', f: 1, snd: 'sparkle', rate: 1.2, home: 'forest' },
  cricket: { he: 'צרצר', snd: 'cricket', says: 'צְרְצְר!', home: 'forest' },
  bird: { he: 'ציפור', snd: 'bird', says: 'צִיף-צִיף!', home: 'forest' },
  unicorn: { he: 'חד קרן', snd: 'magic', says: '✨', home: 'forest' },
};

export const GROUPS = [
  { id: 'farm', he: 'בחווה', icon: 'house', color: '#ffcf6b' },
  { id: 'house', he: 'בבית', icon: 'dog', color: '#ff9fb2' },
  { id: 'jungle', he: 'בג׳ונגל', icon: 'lion', color: '#9be07a' },
  { id: 'sea', he: 'בים', icon: 'water_wave', color: '#7cc8ff' },
  { id: 'snow', he: 'בשלג', icon: 'snowflake', color: '#bfe3ff' },
  { id: 'forest', he: 'ביער', icon: 'deciduous_tree', color: '#c9a2ff' },
];

export const inGroup = (g) => Object.keys(ANIMALS).filter((id) => ANIMALS[id].home === g);

// Who eats what (for the feeding game).
export const FOOD = {
  rabbit: { food: 'carrot', he: 'גזר' },
  monkey: { food: 'banana', he: 'בננה' },
  dog: { food: 'bone', he: 'עצם' },
  mouse: { food: 'cheese_wedge', he: 'גבינה' },
  cow: { food: 'herb', he: 'עשב' },
  bear: { food: 'honey_pot', he: 'דבש' },
  cat: { food: 'fish', he: 'דג' },
  elephant: { food: 'peanuts', he: 'בוטנים' },
  horse: { food: 'red_apple', he: 'תפוח' },
  chicken: { food: 'ear_of_corn', he: 'תירס' },
  parrot: { food: 'strawberry', he: 'תות' },
  goat: { food: 'leafy_green', he: 'חסה' },
  honeybee: { food: 'blossom', he: 'פרח' },
  penguin: { food: 'shrimp', he: 'שרימפס' },
  hippopotamus: { food: 'watermelon', he: 'אבטיח' },
};

// Mothers with their little ones (the little one is the same picture, small) — the chicken has a real chick.
export const MOMS = ['cow', 'pig', 'ewe', 'horse', 'duck', 'dog', 'cat', 'elephant', 'lion', 'monkey', 'penguin', 'rabbit', 'giraffe', 'zebra', 'bear', 'chicken', 'kangaroo', 'turtle'];
export const BABY_IMG = { chicken: 'baby_chick' };

// Count in the feminine form, the way little children count.
export const NUMBERS = ['אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש'];

// Hebrew grammar: pick the masculine or feminine word for an animal.
export const g = (id, m, f) => (ANIMALS[id]?.f ? f : m);
