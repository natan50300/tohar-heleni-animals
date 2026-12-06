// Real animal recordings from the BBC Sound Effects archive (sound-effects.bbcrewind.co.uk, RemArc licence: personal/family use).
// Downloads each chosen recording and cuts the best few seconds (found by loudness analysis) into public/sounds/<name>.mp3.
// The cut is made on MP3 frame boundaries, so no re-encoding is needed.
// Usage: node scripts/sounds.mjs
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';

// name: [BBC id, start second, length]
const PICKS = {
  cow: ['NHU05079050', 10.3, 2.6],
  pig: ['NHU10242328', 54.95, 2.4],
  piglet: ['NHU05083167', 8.8, 2.2],
  sheep: ['07074099', 24.05, 2.4],
  lamb: ['07012169', 0, 2.4],
  goat: ['07012177', 0.65, 2.4],
  horse: ['07024178', 0.5, 2.6],
  foal: ['NHU05083087', 11.5, 2.4],
  donkey: ['07035004', 4.65, 3],
  rooster: ['NHU05011158', 1.95, 3],
  hen: ['07013013', 0.3, 2.4],
  chick: ['NHU05080199', 18.7, 2.2],
  duck: ['NHU05015241', 19.3, 2.4],
  duckling: ['NHU05097157', 11.7, 2.4],
  goose: ['NHU05016003', 4.1, 2.4],
  turkey: ['07062033', 45.4, 2.6],
  dog: ['07037489', 18.5, 2.2],
  puppy: ['07037435', 17.25, 2.2],
  cat: ['07042101', 10.25, 2.4],
  kitten: ['07011194', 37.05, 2.2],
  mouse: ['07019051', 9.75, 2],
  parrot: ['NHU05007136', 11.25, 2.4],
  budgie: ['NHU05010120', 38.4, 2.4],
  lion: ['07058123', 9.65, 3],
  tiger: ['NHU05078122', 2.85, 2.6],
  elephant: ['07062089', 11.35, 3],
  zebra: ['07062022', 2.05, 2.6],
  hippo: ['NHU05071128', 2.05, 2.6],
  monkey: ['NHU05012106', 15.5, 2.6],
  gorilla: ['NHU05102092', 1.9, 2.6],
  camel: ['NHU05013110', 10.8, 2.6],
  koala: ['NHU05102150', 0.8, 2.6],
  panda: ['NHU05083048', 79.65, 2.4],
  cheetah: ['NHU05044083', 51.45, 2.6],
  crocodile: ['NHU05098060', 41.45, 2.6],
  flamingo: ['NHU05048052', 5.35, 2.4],
  peacock: ['NHU05100048', 4.85, 2.4],
  toucan: ['NHU05027128', 56.85, 2.4],
  dolphin: ['NHU05091084', 7.45, 2.6],
  whale: ['NHU10219973', 85.4, 3.5],
  seal: ['NHU10376502', 32.9, 2.6],
  otter: ['NHU05102205', 13.65, 2.4],
  penguin: ['NHU05091097', 0.95, 2.8],
  penguinchick: ['NHU05009054', 21.6, 2.4],
  polarbear: ['NHU05088052', 7.15, 2.6],
  arcticfox: ['NHU05098054', 21.95, 2.4],
  reindeer: ['NHU05085079', 31.95, 2.6],
  snowyowl: ['NHU05005083', 24.9, 2.4],
  bear: ['NHU05018067', 1.15, 2.6],
  fox: ['NHU05102196', 0.15, 2.4],
  wolf: ['NHU05100195', 3.6, 3.2],
  deer: ['NHU05016053', 3.4, 2.4],
  squirrel: ['NHU05037023', 15.5, 2.4],
  hedgehog: ['NHU05099093', 73.6, 2.4],
  owl: ['07074115', 0.35, 3],
  beaver: ['NHU9708714', 2.95, 2],
  frog: ['NHU05081132', 22.85, 2.4],
  bee: ['NHU05103059', 2.15, 2.4],
  butterfly: ['NHU05096133', 3.65, 2],
  woodpecker: ['NHU05095023', 30.7, 2.4],
  robin: ['NHU05050235', 90.05, 2.6],
  dragonfly: ['NHU05095219', 23.45, 2],
  grasshopper: ['NHU05046020', 25.6, 2.2],
  bubbles: ['07074121', 0.3, 2.2],
  munch: ['07074159', 2.2, 2],
  crab: ['NHU05078135', 0.7, 2],
};

const RATES = { 32000: [0, 32000, 48000, 44100][0] };
void RATES;
const BITRATES_V1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const BITRATES_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const SAMPLE_RATES = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };

// Split an MP3 into frames: [{ offset, size, time }].
function frames(buf) {
  let p = 0;
  if (buf.slice(0, 3).toString() === 'ID3') {
    const size = (buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9];
    p = 10 + size;
  }
  const out = [];
  let t = 0;
  while (p + 4 <= buf.length) {
    if (buf[p] !== 0xff || (buf[p + 1] & 0xe0) !== 0xe0) {
      p++;
      continue;
    }
    const version = (buf[p + 1] >> 3) & 3; // 3 = MPEG1, 2 = MPEG2, 0 = MPEG2.5
    const layer = (buf[p + 1] >> 1) & 3; // 1 = layer III
    const br = (buf[p + 2] >> 4) & 15;
    const sr = (buf[p + 2] >> 2) & 3;
    const pad = (buf[p + 2] >> 1) & 1;
    if (layer !== 1 || version === 1 || br === 0 || br === 15 || sr === 3) {
      p++;
      continue;
    }
    const rate = SAMPLE_RATES[version][sr];
    const kbps = (version === 3 ? BITRATES_V1_L3 : BITRATES_V2_L3)[br];
    const samples = version === 3 ? 1152 : 576;
    const size = Math.floor(((samples / 8) * kbps * 1000) / rate) + pad;
    if (size < 24 || p + size > buf.length) break;
    out.push({ offset: p, size, time: t });
    t += samples / rate;
    p += size;
  }
  return out;
}

mkdirSync('raw/bbc', { recursive: true });
mkdirSync('public/sounds', { recursive: true });
const only = process.argv.slice(2);
for (const [name, [id, start, length]] of Object.entries(PICKS)) {
  if (only.length && !only.includes(name)) continue;
  const src = `raw/bbc/${id}.mp3`;
  if (!existsSync(src)) {
    const res = await fetch(`https://sound-effects-media.bbcrewind.co.uk/mp3/${id}.mp3`);
    if (!res.ok) {
      console.log('!', name, res.status);
      continue;
    }
    writeFileSync(src, Buffer.from(await res.arrayBuffer()));
  }
  const buf = readFileSync(src);
  const all = frames(buf);
  const from = Math.max(0, start - 0.05);
  const pick = all.filter((f) => f.time >= from && f.time < from + length);
  const out = Buffer.concat(pick.map((f) => buf.subarray(f.offset, f.offset + f.size)));
  writeFileSync(`public/sounds/${name}.mp3`, out);
  console.log(name, `${pick.length} frames`, `${Math.round(out.length / 1024)}KB`);
}
