// Contact sheet of cut animals on a green background, to check them by eye.
import sharp from 'sharp';
const names = process.argv.slice(2);
const comp = [];
for (let i = 0; i < names.length; i++)
  comp.push({ input: await sharp(`${process.env.DIR || "public/animals"}/${names[i]}.webp`).resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), left: (i % 6) * 210 + 5, top: Math.floor(i / 6) * 210 + 5 });
await sharp({ create: { width: 1270, height: Math.ceil(names.length / 6) * 210, channels: 4, background: '#3a8f5a' } }).composite(comp).jpeg().toFile(process.env.TEMP + '/cut.jpg');
