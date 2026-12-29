// Offline support: every file of the site is kept on the phone, so all the games work without internet after one visit.
// Scope is the folder this file is served from (the GitHub Pages base path).
// The build fills in the list below (path -> content hash, see vite.config.js). A new build changes this file, which is
// how phones find out about it; only files whose hash changed are downloaded again.
const FILES = {"animals/arcticfox.webp":"5885bbbf46","animals/babyelephant.webp":"dc4ae90cb8","animals/babygiraffe.webp":"9adc737113","animals/babyhippo.webp":"16eec8bf1b","animals/babymonkey.webp":"925fcb2e78","animals/bear.webp":"06883e7c37","animals/bearcub.webp":"e83c5d6b5c","animals/beaver.webp":"74c71abf5f","animals/bee.webp":"43b407e643","animals/budgie.webp":"1103484b68","animals/butterfly.webp":"a27768aada","animals/calf.webp":"5ec9fec08c","animals/camel.webp":"40da8f1cec","animals/cat.webp":"20b9507d97","animals/cheetah.webp":"310646d117","animals/chick.webp":"d00afd2975","animals/clownfish.webp":"927b8931d5","animals/cow.webp":"03c9b503e3","animals/crab.webp":"4d0eeea426","animals/crocodile.webp":"1ea3b70d56","animals/deer.webp":"651bc16ad7","animals/dog.webp":"e1bc397fdc","animals/dolphin.webp":"f4dbf9cb37","animals/donkey.webp":"c7a15ed7a7","animals/dragonfly.webp":"8fa34c52f4","animals/duck.webp":"e6c537d715","animals/duckling.webp":"4e94af264a","animals/elephant.webp":"68f582f97d","animals/fawn.webp":"cd5f832c51","animals/flamingo.webp":"87fa0ef9b0","animals/foal.webp":"fb444d3bac","animals/fox.webp":"0433b08b32","animals/foxcub.webp":"b90a810614","animals/frog.webp":"29c4d940ba","animals/giraffe.webp":"272d848dec","animals/goat.webp":"8b5fc97a42","animals/goldfish.webp":"05835e98ce","animals/goose.webp":"b82a9e414c","animals/gorilla.webp":"f21ec53a0a","animals/grasshopper.webp":"c7b01fdb4e","animals/guineapig.webp":"598ae84fcd","animals/hamster.webp":"d8b14105dc","animals/hedgehog.webp":"70d05d338f","animals/hen.webp":"42edde9a3c","animals/hippo.webp":"8f2a888989","animals/horse.webp":"c993c5a1fe","animals/jellyfish.webp":"f47817cc1a","animals/kangaroo.webp":"4a87331a42","animals/kid.webp":"1871d01381","animals/kitten.webp":"9a1b036a74","animals/koala.webp":"ef09665979","animals/ladybug.webp":"d7b55570ad","animals/lamb.webp":"a430d64263","animals/lion.webp":"5a48ffe22d","animals/lioncub.webp":"7d17cddeff","animals/monkey.webp":"a53f0658e1","animals/mouse.webp":"da8a564cab","animals/octopus.webp":"81662ef71a","animals/otter.webp":"5c58ab61fc","animals/owl.webp":"c18dbb966e","animals/panda.webp":"6281a438ae","animals/pandacub.webp":"b8a0644998","animals/parrot.webp":"9b82588410","animals/peacock.webp":"dad2e85862","animals/penguin.webp":"99b42d8684","animals/penguinchick.webp":"55e120fbd5","animals/pig.webp":"f5d2958122","animals/piglet.webp":"2e1088a0ba","animals/polarbear.webp":"f5ba288254","animals/polarcub.webp":"72ed925377","animals/puppy.webp":"96093ef6a5","animals/rabbit.webp":"eb975ddedf","animals/raccoon.webp":"30480d5d4f","animals/reindeer.webp":"c5d4c980e4","animals/rhino.webp":"23a43ab003","animals/robin.webp":"45cf98c3fb","animals/rooster.webp":"e0d0dba541","animals/seahorse.webp":"071de99631","animals/seal.webp":"95fb607a49","animals/seaturtle.webp":"d933883390","animals/sheep.webp":"ce5c6a18d5","animals/sloth.webp":"de21058815","animals/snail.webp":"2172fe3b71","animals/snowyowl.webp":"58da99e772","animals/squirrel.webp":"2ab7f00b14","animals/starfish.webp":"d5337cfc75","animals/tiger.webp":"b5c9bee1d9","animals/tortoise.webp":"9d7261d210","animals/toucan.webp":"9160893feb","animals/turkey.webp":"d5eb6ba92f","animals/walrus.webp":"e0bf9c3896","animals/whale.webp":"ffef41085f","animals/wolf.webp":"59ad1265ed","animals/woodpecker.webp":"59f4637bf1","animals/zebra.webp":"96cebdb929","animals/zebrafoal.webp":"1125788763","art/hero.webp":"60c9086403","art/night.webp":"b9964bc0f8","assets/index-B10grXsV.js":"d848d3aecc","assets/index-Cz2RTGcr.css":"67960805cf","assets/rubik-arabic-wght-normal-CGnJ-sf6.woff2":"f5052e4870","assets/rubik-cyrillic-ext-wght-normal-BjodpZir.woff2":"35e30483bb","assets/rubik-cyrillic-wght-normal-DveCct9I.woff2":"bdb2b33ab9","assets/rubik-hebrew-wght-normal-BIkpbuMU.woff2":"197b6dbe5c","assets/rubik-latin-ext-wght-normal-OacczzuJ.woff2":"09472f217a","assets/rubik-latin-wght-normal-CnQIisVs.woff2":"691cd1d9b4","bg/farm.webp":"0d201d69f4","bg/forest.webp":"49cbdfe443","bg/garden.webp":"07df0b58aa","bg/home.webp":"42d079a1a9","bg/jungle.webp":"5183825ff7","bg/night.webp":"367bcd8e94","bg/safari.webp":"17fbea689b","bg/sea.webp":"343008316e","bg/snow.webp":"5c506a3c5d","food/acorn.webp":"7620892610","food/apple.webp":"32066150d7","food/bamboo.webp":"acfb5a570f","food/banana.webp":"502536fd97","food/bone.webp":"63144b1ca9","food/carrot.webp":"35d09a3c10","food/cheese.webp":"2a557ac968","food/corn.webp":"61367697f3","food/fish.webp":"efed1276fb","food/flower.webp":"6feae2e0f3","food/hay.webp":"9fa2ea8d19","food/honey.webp":"8ad9a4a04c","food/leaves.webp":"1de0d65841","food/lettuce.webp":"163acac559","food/milk.webp":"ec823f6e67","food/peanuts.webp":"a091ff6434","food/strawberry.webp":"35ccb2d99b","food/watermelon.webp":"61bd891fc2","icon-180.png":"8d80507b77","icon-192.png":"2a2204dbec","icon-512.png":"3c4d271a06","index.html":"e3cf931ce3","manifest.webmanifest":"8e13815917","mouse/beads.webp":"883a3d397a","mouse/beanie.webp":"c9b2184610","mouse/blueballoon.webp":"65e8fcb66d","mouse/bowtie.webp":"231107ea92","mouse/cheese.webp":"098d5f67c3","mouse/chef.webp":"1d63518f74","mouse/crown.webp":"81118d6f49","mouse/cube.webp":"0578392e54","mouse/eat.webp":"46957fd2f6","mouse/flowers.webp":"173d911de5","mouse/happy.webp":"dc701f1016","mouse/hearts.webp":"369a1deb6f","mouse/party.webp":"48748d326e","mouse/redballoon.webp":"ac4d2753eb","mouse/ribbon.webp":"89d058eaa5","mouse/run.webp":"08c948a6c1","mouse/scarf.webp":"12defd5c01","mouse/sleep.webp":"71d8ab956c","mouse/straw.webp":"9469c3d226","mouse/sunglasses.webp":"f6fd37a266","mouse/surprised.webp":"17cafce0dc","mouse/wave.webp":"c3f86b2b59","props/barrel.webp":"6d7eacd367","props/bush.webp":"37ddb3c9b0","props/flowerbush.webp":"72ac689076","props/haystack.webp":"71df5460af","props/log.webp":"4f589db2ce","props/rock.webp":"a1dfe9778e","sounds/applause.mp3":"bcd431fb1c","sounds/arcticfox.mp3":"b3b3a76054","sounds/bear.mp3":"d1237a8555","sounds/beaver.mp3":"cb53f57cb5","sounds/bee.mp3":"a472a12ca6","sounds/bubbles.mp3":"7459ef144e","sounds/budgie.mp3":"3fb0ff7410","sounds/butterfly.mp3":"a2a343d368","sounds/camel.mp3":"3de048f891","sounds/cat.mp3":"44c0573a94","sounds/cheetah.mp3":"bfd8fd6d9f","sounds/chick.mp3":"be8993fd0d","sounds/cow.mp3":"9fc6beb5fc","sounds/crab.mp3":"f21ad6c3ac","sounds/crocodile.mp3":"39cfcaf423","sounds/deer.mp3":"adb519bba7","sounds/dog.mp3":"b44db766cf","sounds/dolphin.mp3":"f877c125f5","sounds/donkey.mp3":"ff1b3bb620","sounds/dragonfly.mp3":"5364222b1c","sounds/duck.mp3":"ff49df961d","sounds/duckling.mp3":"8b5259ca38","sounds/elephant.mp3":"98339120c4","sounds/flamingo.mp3":"08630c9258","sounds/foal.mp3":"9d19533677","sounds/fox.mp3":"f032425aec","sounds/frog.mp3":"527387c7ca","sounds/goat.mp3":"e917b1a1b9","sounds/goose.mp3":"a8198191ab","sounds/gorilla.mp3":"dcf9fab8bf","sounds/grasshopper.mp3":"4d0936b1ab","sounds/hedgehog.mp3":"68802377e9","sounds/hen.mp3":"221613210f","sounds/hippo.mp3":"e52fec0ee6","sounds/horse.mp3":"36b6a8b216","sounds/kitten.mp3":"035d3d1f1f","sounds/koala.mp3":"d2f05b0efa","sounds/lamb.mp3":"2e7c4d31f9","sounds/laugh-baby.mp3":"f2ba6d4c1c","sounds/laugh-child.mp3":"cfa946a593","sounds/laugh-girl.mp3":"73b42a6859","sounds/lion.mp3":"9a44a54811","sounds/monkey.mp3":"81a1433420","sounds/mouse.mp3":"c17e5537d5","sounds/munch.mp3":"8b584a1269","sounds/otter.mp3":"fae67a915e","sounds/owl.mp3":"03c731643f","sounds/panda.mp3":"a3f7462022","sounds/parrot.mp3":"b29aea03e8","sounds/peacock.mp3":"b009776db9","sounds/penguin.mp3":"f95075fc6b","sounds/penguinchick.mp3":"5585b50489","sounds/pig.mp3":"04c2d6bae2","sounds/piglet.mp3":"fbb6f0bdf3","sounds/polarbear.mp3":"23f400b573","sounds/pop.mp3":"92a0c7684c","sounds/puppy.mp3":"92c124d9d6","sounds/reindeer.mp3":"ef23c79774","sounds/robin.mp3":"d0adbe2534","sounds/rooster.mp3":"51ebd8b714","sounds/seal.mp3":"67e3d61615","sounds/sheep.mp3":"edfe458e2d","sounds/snowyowl.mp3":"d1e240d80e","sounds/squirrel.mp3":"d8490ed733","sounds/tiger.mp3":"149913211c","sounds/toucan.mp3":"c1552b28bf","sounds/turkey.mp3":"b4f8ed3e6f","sounds/whale.mp3":"128f8e4c36","sounds/wolf.mp3":"67ceee1e18","sounds/woodpecker.mp3":"21170ecb61","sounds/zebra.mp3":"8e8ac07a8e"};

const SCOPE = self.registration.scope;
// All the sites at natan50300.github.io share one cache storage: touch only names that start with this prefix.
const PREFIX = 'animals-';
const CACHE = PREFIX + 'files';
const PAGE = 'index.html';

const keyOf = (path) => `${SCOPE}${path}?v=${FILES[path]}`;
const isMedia = (path) => /\.(webp|png|mp3)$/.test(path);

// The page, code and fonts are needed to open at all, so a version is installed only once they are all stored.
// Pictures and sounds follow in fill().
self.addEventListener('install', (e) =>
  e.waitUntil(store(Object.keys(FILES).filter((p) => !isMedia(p))).then(() => self.skipWaiting())),
);

self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  ),
);

// The page asks for this every time it opens, so a download that was cut off continues from where it stopped.
self.addEventListener('message', (e) => {
  if (e.data === 'fill') e.waitUntil(fill());
});

let filling = null;
function fill() {
  filling ||= store(Object.keys(FILES))
    .then(removeOld)
    .catch(() => {})
    .finally(() => (filling = null));
  return filling;
}

// Download whatever is missing, a few files at a time. One failure does not stop the others.
async function store(paths) {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const queue = paths.filter((p) => !have.has(keyOf(p)));
  let failed = 0;
  const worker = async () => {
    for (let path; (path = queue.shift()); ) {
      try {
        const res = await fetch(SCOPE + path, { cache: 'no-cache' });
        if (!res.ok) throw new Error(path);
        await cache.put(keyOf(path), res);
      } catch {
        failed++;
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (failed) throw new Error(`${failed} files missing`);
}

// Runs only when the new version is complete; until then the previous copies keep the games working.
async function removeOld() {
  const cache = await caches.open(CACHE);
  const keep = new Set(Object.keys(FILES).map(keyOf));
  await Promise.all((await cache.keys()).filter((r) => !keep.has(r.url)).map((r) => cache.delete(r)));
}

async function stored(path) {
  const cache = await caches.open(CACHE);
  return (await cache.match(keyOf(path))) || cache.match(SCOPE + path, { ignoreSearch: true });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(openPage(req));
    return;
  }
  const url = req.url.split(/[?#]/)[0];
  const path = url.startsWith(SCOPE) ? decodeURI(url.slice(SCOPE.length)) : '';
  // Anything not on the list (version.json, code of a newer build) goes to the network as usual.
  if (Object.hasOwn(FILES, path)) e.respondWith(stored(path).then((hit) => hit || fetch(req)));
});

// The page itself comes from the network when there is one, so a new version shows up at once.
async function openPage(req) {
  try {
    return await fetch(req.url, { cache: 'no-store' });
  } catch {
    return (await stored(PAGE)) || Response.error();
  }
}
