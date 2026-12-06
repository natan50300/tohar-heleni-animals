// Cut a ChatGPT sheet (transparent PNG, animals in a grid) into one picture per animal.
// Usage: node scripts/slice.mjs raw/sheets/sheet-01.png cow calf pig piglet sheep lamb
// Names are given in reading order: top row left to right, then the next row.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const [file, ...names] = process.argv.slice(2);
const OUT = process.env.OUT || 'public/animals';
mkdirSync(OUT, { recursive: true });
mkdirSync('raw/cut', { recursive: true });

const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Clean the faint haze the generator leaves in the background.
// The background is not fully clear (alpha up to ~210); the animals are solid. Remap alpha so only the animals stay.
const LO = 215;
const HI = 248;
for (let i = 3; i < data.length; i += 4) data[i] = data[i] <= LO ? 0 : data[i] >= HI ? 255 : Math.round(((data[i] - LO) / (HI - LO)) * 255);

// Connected regions on a coarse grid (4px cells) of solid pixels.
const S = 4;
const gw = Math.ceil(W / S);
const gh = Math.ceil(H / S);
const solid = new Uint8Array(gw * gh);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 200) solid[Math.floor(y / S) * gw + Math.floor(x / S)] = 1;

const label = new Int32Array(gw * gh).fill(-1);
const boxes = [];
for (let i = 0; i < solid.length; i++) {
  if (!solid[i] || label[i] >= 0) continue;
  const box = { x0: 1e9, y0: 1e9, x1: -1, y1: -1, n: 0 };
  const stack = [i];
  label[i] = boxes.length;
  while (stack.length) {
    const j = stack.pop();
    const x = j % gw;
    const y = (j / gw) | 0;
    box.n++;
    box.x0 = Math.min(box.x0, x);
    box.y0 = Math.min(box.y0, y);
    box.x1 = Math.max(box.x1, x);
    box.y1 = Math.max(box.y1, y);
    // 8-neighbours, with a 2-cell reach so thin legs and whiskers stay attached.
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
        const k = ny * gw + nx;
        if (solid[k] && label[k] < 0) {
          label[k] = boxes.length;
          stack.push(k);
        }
      }
  }
  boxes.push(box);
}

// Keep the big regions (the animals); merge small bits (a tail, an antenna) into the nearest big one.
const total = gw * gh;
const big = boxes.filter((b) => b.n > total * 0.004);
boxes.forEach((b, i) => (b.labels = [i]));
for (const b of boxes) {
  if (big.includes(b) || b.n < 6) continue;
  const cx = (b.x0 + b.x1) / 2;
  const cy = (b.y0 + b.y1) / 2;
  let best = null;
  let bd = 1e9;
  for (const g of big) {
    const dx = Math.max(g.x0 - cx, 0, cx - g.x1);
    const dy = Math.max(g.y0 - cy, 0, cy - g.y1);
    const d = Math.hypot(dx, dy);
    if (d < bd) [bd, best] = [d, g];
  }
  if (best && bd < 12) best.labels.push(boxes.indexOf(b)), Object.assign(best, { x0: Math.min(best.x0, b.x0), y0: Math.min(best.y0, b.y0), x1: Math.max(best.x1, b.x1), y1: Math.max(best.y1, b.y1) });
}

// Reading order: group into rows by vertical centre, then left to right.
big.sort((a, b) => (a.y0 + a.y1) / 2 - (b.y0 + b.y1) / 2);
const rows = [];
for (const b of big) {
  const cy = (b.y0 + b.y1) / 2;
  const row = rows.find((r) => Math.abs(r.cy - cy) < gh * 0.2);
  if (row) row.items.push(b);
  else rows.push({ cy, items: [b] });
}
const ordered = rows.flatMap((r) => r.items.sort((a, b) => a.x0 - b.x0));
if (ordered.length !== names.length) console.warn(`! found ${ordered.length} animals, expected ${names.length}`);

for (let i = 0; i < Math.min(ordered.length, names.length); i++) {
  const b = ordered[i];
  // Keep only this animal's own pixels (its regions, grown by 2 cells for soft edges).
  const mine = new Set(b.labels);
  const keep = new Uint8Array(gw * gh);
  for (let k = 0; k < keep.length; k++) {
    if (!mine.has(label[k])) continue;
    const x = k % gw;
    const y = (k / gw) | 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx; const ny = y + dy; if (nx >= 0 && ny >= 0 && nx < gw && ny < gh) keep[ny * gw + nx] = 1; }
  }
  const own = Buffer.from(data);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!keep[((y / S) | 0) * gw + ((x / S) | 0)]) own[(y * W + x) * 4 + 3] = 0;
  const clean = await sharp(own, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
  const pad = 6;
  const left = Math.max(0, b.x0 * S - pad);
  const top = Math.max(0, b.y0 * S - pad);
  const w = Math.min(W - left, (b.x1 + 1) * S - left + pad);
  const h = Math.min(H - top, (b.y1 + 1) * S - top + pad);
  const part = await sharp(clean).extract({ left, top, width: w, height: h }).png().toBuffer();
  const buf = await sharp(part).trim({ threshold: 1 }).png().toBuffer();
  await sharp(buf).toFile(`raw/cut/${names[i]}.png`);
  await sharp(buf).resize({ width: 480, height: 480, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 90 }).toFile(`${OUT}/${names[i]}.webp`);
  console.log(names[i], `${w}x${h}`);
}
