// Every animal on the site. Pictures: public/animals/<id>.webp (drawn in ChatGPT, realistic style, cut out).
// Voices: public/sounds/<snd>.mp3 (real recordings, BBC Sound Effects archive). rate > 1 = higher and faster (babies).
// he: Hebrew name. f: feminine (for grammar). says: the sound in Hebrew letters. g: group (where it lives).

const A = (he, snd, g, extra = {}) => ({ he, snd, g, ...extra });

export const ANIMALS = {
  // Farm
  cow: A('פרה', 'cow', 'farm', { f: 1, says: 'מוּ!' }),
  calf: A('עגל', 'cow', 'farm', { rate: 1.25, says: 'מוּ!' }),
  pig: A('חזיר', 'pig', 'farm', { says: 'אוֹינְק!' }),
  piglet: A('חזרזיר', 'piglet', 'farm', { says: 'אוֹינְק!' }),
  sheep: A('כבשה', 'sheep', 'farm', { f: 1, says: 'מֶה!' }),
  lamb: A('טלה', 'lamb', 'farm', { says: 'מֶה!' }),
  goat: A('עז', 'goat', 'farm', { f: 1, says: 'מֶה!' }),
  kid: A('גדי', 'goat', 'farm', { rate: 1.2, says: 'מֶה!' }),
  horse: A('סוס', 'horse', 'farm', { says: 'הִי-הִי!' }),
  foal: A('סייח', 'foal', 'farm', { says: 'הִי-הִי!' }),
  donkey: A('חמור', 'donkey', 'farm', { says: 'אִי-אָה!' }),
  rabbit: A('ארנב', 'munch', 'farm', { rate: 1.15, says: 'קְרַנְץ׳!' }),
  rooster: A('תרנגול', 'rooster', 'farm', { says: 'קוּקוּרִיקוּ!' }),
  hen: A('תרנגולת', 'hen', 'farm', { f: 1, says: 'קוּד-קוּד!' }),
  chick: A('אפרוח', 'chick', 'farm', { says: 'פִּיוּ-פִּיוּ!' }),
  duck: A('ברווז', 'duck', 'farm', { says: 'גָּה-גָּה!' }),
  duckling: A('ברווזון', 'duckling', 'farm', { says: 'פִּיוּ!' }),
  goose: A('אווז', 'goose', 'farm', { says: 'הוֹנְק!' }),
  turkey: A('תרנגול הודו', 'turkey', 'farm', { says: 'גְּלוּ-גְּלוּ!' }),

  // At home
  dog: A('כלב', 'dog', 'home', { says: 'הַב-הַב!' }),
  puppy: A('גור כלבים', 'puppy', 'home', { says: 'הַב!' }),
  cat: A('חתול', 'cat', 'home', { says: 'מְיָאוּ!' }),
  kitten: A('חתלתול', 'kitten', 'home', { says: 'מִיּוּ!' }),
  hamster: A('אוגר', 'mouse', 'home', { rate: 1.1, says: 'צִיץ!' }),
  guineapig: A('שרקן', 'mouse', 'home', { rate: 0.85, says: 'וִויק!' }),
  mouse: A('עכבר', 'mouse', 'home', { says: 'צִיץ-צִיץ!' }),
  parrot: A('תוכי', 'parrot', 'home', { says: 'קְרָא!' }),
  budgie: A('תוכון', 'budgie', 'home', { says: 'צִיף!' }),
  goldfish: A('דג זהב', 'bubbles', 'home', { rate: 1.1, says: 'בְּלוּבּ!' }),
  tortoise: A('צב', 'munch', 'home', { rate: 0.85, says: 'לְאַט...' }),

  // Safari
  lion: A('אריה', 'lion', 'safari', { says: 'רוֹאָר!' }),
  lioncub: A('גור אריות', 'lion', 'safari', { rate: 1.45, says: 'גְּרְר!' }),
  tiger: A('נמר', 'tiger', 'safari', { says: 'גְּרְרְר!' }),
  elephant: A('פיל', 'elephant', 'safari', { says: 'טְרוּ-טְרוּ!' }),
  babyelephant: A('פילון', 'elephant', 'safari', { rate: 1.3, says: 'טְרוּ!' }),
  giraffe: A("ג'ירפה", 'munch', 'safari', { f: 1, rate: 0.9 }),
  babygiraffe: A("ג'ירפה קטנה", 'munch', 'safari', { f: 1, rate: 1.1 }),
  zebra: A('זברה', 'zebra', 'safari', { f: 1 }),
  zebrafoal: A('זברה קטנה', 'zebra', 'safari', { f: 1, rate: 1.25 }),
  hippo: A('היפופוטם', 'hippo', 'safari'),
  babyhippo: A('היפופוטם קטן', 'hippo', 'safari', { rate: 1.35 }),
  rhino: A('קרנף', 'hippo', 'safari', { rate: 0.85 }),
  cheetah: A('ברדלס', 'cheetah', 'safari', { says: 'גְּרְר...' }),
  camel: A('גמל', 'camel', 'safari'),
  crocodile: A('תנין', 'crocodile', 'safari', { says: 'סְסְס!' }),

  // Jungle and faraway places
  monkey: A('קוף', 'monkey', 'jungle', { says: 'אוּ-אוּ-אָה-אָה!' }),
  babymonkey: A('קופיף', 'monkey', 'jungle', { rate: 1.3, says: 'אִי-אִי!' }),
  gorilla: A('גורילה', 'gorilla', 'jungle', { f: 1, says: 'בּוּם-בּוּם!' }),
  sloth: A('עצלן', 'munch', 'jungle', { rate: 0.75, says: 'זזז...' }),
  toucan: A('טוקן', 'toucan', 'jungle'),
  peacock: A('טווס', 'peacock', 'jungle'),
  flamingo: A('פלמינגו', 'flamingo', 'jungle'),
  kangaroo: A('קנגורו', 'munch', 'jungle', { rate: 1.1, says: 'הוֹפּ!' }),
  koala: A('קואלה', 'koala', 'jungle'),
  panda: A('פנדה', 'panda', 'jungle', { f: 1 }),
  pandacub: A('פנדה קטנה', 'panda', 'jungle', { f: 1, rate: 1.3 }),

  // Sea
  dolphin: A('דולפין', 'dolphin', 'sea', { says: 'אִי-אִי!' }),
  whale: A('לוויתן', 'whale', 'sea', { says: 'אוּוּוּ...' }),
  octopus: A('תמנון', 'bubbles', 'sea', { rate: 0.8 }),
  crab: A('סרטן', 'crab', 'sea', { says: 'קְלִיק-קְלִיק!' }),
  seal: A('כלב ים', 'seal', 'sea', { says: 'אוֹר-אוֹר!' }),
  seaturtle: A('צב ים', 'bubbles', 'sea', { rate: 0.85 }),
  clownfish: A('דג ליצן', 'bubbles', 'sea', { rate: 1.15, says: 'בְּלוּבּ!' }),
  seahorse: A('סוסון ים', 'bubbles', 'sea', { rate: 1.3 }),
  starfish: A('כוכב ים', 'bubbles', 'sea', { rate: 1.2 }),
  jellyfish: A('מדוזה', 'bubbles', 'sea', { f: 1, rate: 0.9 }),
  otter: A('לוטרה', 'otter', 'sea', { f: 1 }),

  // Snow
  penguin: A('פינגווין', 'penguin', 'snow'),
  penguinchick: A('פינגווין קטן', 'penguinchick', 'snow'),
  polarbear: A('דוב קוטב', 'polarbear', 'snow', { says: 'גְּרְר!' }),
  polarcub: A('דובון קוטב', 'polarbear', 'snow', { rate: 1.35, says: 'גְּרְר!' }),
  walrus: A('ניבתן', 'seal', 'snow', { rate: 0.7 }),
  arcticfox: A('שועל שלג', 'arcticfox', 'snow'),
  reindeer: A('אייל הצפון', 'reindeer', 'snow'),
  snowyowl: A('ינשוף שלג', 'snowyowl', 'snow'),

  // Forest
  bear: A('דוב', 'bear', 'forest', { says: 'גְּרְר!' }),
  bearcub: A('דובון', 'bear', 'forest', { rate: 1.35, says: 'גְּרְר!' }),
  fox: A('שועל', 'fox', 'forest'),
  foxcub: A('גור שועלים', 'fox', 'forest', { rate: 1.25 }),
  wolf: A('זאב', 'wolf', 'forest', { says: 'אָאוּוּ!' }),
  deer: A('צבי', 'deer', 'forest'),
  fawn: A('עופר', 'deer', 'forest', { rate: 1.25 }),
  squirrel: A('סנאי', 'squirrel', 'forest'),
  hedgehog: A('קיפוד', 'hedgehog', 'forest', { says: 'סְנִיף-סְנִיף' }),
  owl: A('ינשוף', 'owl', 'forest', { says: 'הוּ-הוּ!' }),
  raccoon: A('דביבון', 'squirrel', 'forest', { rate: 0.85 }),
  beaver: A('בונה', 'beaver', 'forest', { says: 'שְׁפְּלַאשׁ!' }),
  woodpecker: A('נקר', 'woodpecker', 'forest', { says: 'טוּק-טוּק-טוּק!' }),
  robin: A('אדום החזה', 'robin', 'forest', { says: 'צִיף-צִיף!' }),

  // Garden (little creatures)
  frog: A('צפרדע', 'frog', 'garden', { f: 1, says: 'קְוַוה!' }),
  snail: A('חילזון', 'munch', 'garden', { rate: 1.3 }),
  butterfly: A('פרפר', 'butterfly', 'garden'),
  bee: A('דבורה', 'bee', 'garden', { f: 1, says: 'בְּזְזְז!' }),
  ladybug: A('פרת משה רבנו', 'butterfly', 'garden', { f: 1, rate: 1.2 }),
  dragonfly: A('שפירית', 'dragonfly', 'garden', { f: 1 }),
  grasshopper: A('חגב', 'grasshopper', 'garden', { says: 'צְרְצְר!' }),
};

export const GROUPS = [
  { id: 'farm', he: 'בחווה', icon: 'cow', color: '#f6c453' },
  { id: 'home', he: 'בבית', icon: 'puppy', color: '#ff9eb5' },
  { id: 'safari', he: 'בספארי', icon: 'lion', color: '#f2a35e' },
  { id: 'jungle', he: 'בג׳ונגל', icon: 'monkey', color: '#7cc96b' },
  { id: 'sea', he: 'בים', icon: 'dolphin', color: '#5fb4f0' },
  { id: 'snow', he: 'בשלג', icon: 'penguin', color: '#a9d6f5' },
  { id: 'forest', he: 'ביער', icon: 'fox', color: '#8fb36a' },
  { id: 'garden', he: 'בגינה', icon: 'butterfly', color: '#d79bf0' },
];

export const inGroup = (g) => Object.keys(ANIMALS).filter((id) => ANIMALS[id].g === g);

// Mothers and their real babies.
export const BABIES = {
  cow: 'calf', pig: 'piglet', sheep: 'lamb', goat: 'kid', horse: 'foal', hen: 'chick', duck: 'duckling', dog: 'puppy', cat: 'kitten',
  lion: 'lioncub', elephant: 'babyelephant', giraffe: 'babygiraffe', zebra: 'zebrafoal', monkey: 'babymonkey', panda: 'pandacub',
  hippo: 'babyhippo', fox: 'foxcub', penguin: 'penguinchick', polarbear: 'polarcub', bear: 'bearcub', deer: 'fawn',
};
const BABY_SET = new Set(Object.values(BABIES));
// Grown-ups only, for games that show "an animal".
export const GROWNUPS = Object.keys(ANIMALS).filter((id) => !BABY_SET.has(id));

// Who eats what (food pictures: public/food/<food>.webp).
export const FOOD = {
  rabbit: { food: 'carrot', he: 'גזר' },
  monkey: { food: 'banana', he: 'בננה' },
  dog: { food: 'bone', he: 'עצם' },
  mouse: { food: 'cheese', he: 'גבינה' },
  cow: { food: 'hay', he: 'חציר' },
  bear: { food: 'honey', he: 'דבש' },
  cat: { food: 'fish', he: 'דג' },
  elephant: { food: 'peanuts', he: 'בוטנים' },
  horse: { food: 'apple', he: 'תפוח' },
  hen: { food: 'corn', he: 'תירס' },
  parrot: { food: 'strawberry', he: 'תות' },
  goat: { food: 'lettuce', he: 'חסה' },
  bee: { food: 'flower', he: 'פרח' },
  penguin: { food: 'fish', he: 'דג' },
  hippo: { food: 'watermelon', he: 'אבטיח' },
  panda: { food: 'bamboo', he: 'במבוק' },
  squirrel: { food: 'acorn', he: 'בלוטים' },
  giraffe: { food: 'leaves', he: 'עלים' },
  kitten: { food: 'milk', he: 'חלב' },
  koala: { food: 'leaves', he: 'עלים' },
  tortoise: { food: 'strawberry', he: 'תות' },
  pig: { food: 'corn', he: 'תירס' },
};

// Hebrew grammar: the masculine or feminine word for an animal.
export const g = (id, m, f) => (ANIMALS[id]?.f ? f : m);

// Counting: feminine (the way little children count) and masculine.
export const NUMBERS = ['אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש'];
export const NUMBERS_M = ['אחד', 'שניים', 'שלושה', 'ארבעה', 'חמישה', 'שישה'];

// How big each animal looks next to the others (1 = a big animal like a cow). Gently squeezed so small ones stay tappable.
const SIZES = {
  1.15: 'giraffe elephant whale',
  1: 'cow horse rhino hippo camel gorilla bear polarbear reindeer walrus kangaroo lion tiger zebra donkey',
  0.8: 'pig sheep goat dog deer wolf cheetah crocodile panda flamingo seal peacock dolphin babyelephant babygiraffe octopus',
  0.62: 'cat rabbit hen rooster duck goose turkey fox koala monkey sloth otter beaver raccoon owl arcticfox snowyowl calf foal lamb kid zebrafoal babyhippo penguin polarcub bearcub fawn gorilla seaturtle jellyfish parrot toucan lioncub tortoise',
  0.45: 'chick duckling mouse hamster guineapig budgie goldfish frog snail bee butterfly ladybug dragonfly grasshopper robin woodpecker squirrel hedgehog crab starfish clownfish seahorse kitten puppy piglet penguinchick pandacub foxcub babymonkey',
};
export const SIZE = {};
for (const [s, ids] of Object.entries(SIZES)) for (const id of ids.split(' ')) SIZE[id] ??= Number(s);
export const sizeOf = (id) => SIZE[id] || 0.7;

// Animals that fly (they go up in the sky in the scenes) and animals that swim.
export const FLIERS = new Set('parrot budgie toucan butterfly bee dragonfly robin woodpecker owl snowyowl'.split(' '));
