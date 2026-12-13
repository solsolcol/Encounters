import sharp from 'sharp'; import fs from 'fs';
const [src, out] = process.argv.slice(2);
const buf = await sharp(src).removeAlpha().webp({ quality: 92 }).toBuffer();
fs.writeFileSync(out, buf); console.log(out, buf.length);
