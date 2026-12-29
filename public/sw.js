// Offline support: every file of the site is kept on the phone, so all the games work without internet after one visit.
// Scope is the folder this file is served from (the GitHub Pages base path).
// The build fills in the list below (path -> content hash, see vite.config.js). A new build changes this file, which is
// how phones find out about it; only files whose hash changed are downloaded again.
const FILES = {/* filled by the build */};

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
