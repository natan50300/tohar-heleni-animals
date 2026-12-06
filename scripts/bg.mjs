// Turn a painted background from ChatGPT (raw/bg/<name>.png) into public/bg/<name>.webp.
// Usage: node scripts/bg.mjs safari jungle ...
import sharp from 'sharp';
for (const name of process.argv.slice(2)) {
  await sharp(`raw/bg/${name}.png`).resize(1600).webp({ quality: 80 }).toFile(`public/bg/${name}.webp`);
  await sharp(`raw/bg/${name}.png`).resize(800).jpeg().toFile(`${process.env.TEMP}/bg.jpg`);
  console.log(name);
}
