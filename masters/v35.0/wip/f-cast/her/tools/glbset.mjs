/* tools/face/glbset.mjs · A BODY'S FILE WITH A NEW SHEET AND/OR NEW LIGHTING NORMALS FOR ITS SKIN, everything else of it as it was (22 Dec 2026, R132: Master Zavier's far
   body given the same paint and the same softened band of the eyes as his near one: tools/face/delight.py, bandsoft.py).
   node glbset.mjs <in.glb> <out.glb> <sheet.png or -> <normals.npy or -> [<places.npy>]      (the normals in the order of the file's own points: readhead.py's, from glbplain.mjs's copy;
   the places, R162: two tables of the points' places one after the other, as they were and as they are to be, in that same copy's metres: eyefar.py)
   The skin is the piece with a sheet and the most points. Its normals are written in the form the file holds them in (whole numbers of 8 or 16 bits, or plain). */
import fs from 'node:fs'; import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const [,, src, out, sheet, nor, places] = process.argv; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(src); let best = null;
const PIECE = process.env.PIECE || '';      // (another piece's normals or places, by its mesh's own name: PIECE=mouth, tuck.py)
for (const me of doc.getRoot().listMeshes()) for (const p of me.listPrimitives()) { const m = p.getMaterial(); if (PIECE ? me.getName() === PIECE && !best : m && m.getBaseColorTexture() && (!best || p.getAttribute('POSITION').getCount() > best.getAttribute('POSITION').getCount())) best = p; }
if (!best) { console.error('glbset: no piece ' + (PIECE ? 'called ' + PIECE : 'with a sheet')); process.exit(1); }
if (nor && nor !== '-') {
  const b = fs.readFileSync(nor), hl = b.readUInt16LE(8), head = b.slice(10, 10 + hl).toString('latin1'); if (!/'descr': '<f4'/.test(head) || /True/.test(head.match(/'fortran_order': (\w+)/)[1])) { console.error('glbset: the normals must be a plain float32 array', head); process.exit(1); }
  const f = new Float32Array(b.buffer.slice(b.byteOffset + 10 + hl, b.byteOffset + b.length)), acc = best.getAttribute('NORMAL'), old = acc.getArray(), n = acc.getCount();
  if (f.length !== n * 3) { console.error('glbset: ' + f.length / 3 + ' normals for a piece of ' + n + ' points'); process.exit(1); }
  const q = acc.getNormalized() ? (old instanceof Int8Array ? 127 : old instanceof Int16Array ? 32767 : 0) : 0, nw = new old.constructor(old.length); let worst = 0;
  for (let i = 0; i < n; i++) { const o = i * (old.length / n); for (let c = 0; c < 3; c++) { const v = f[i * 3 + c]; nw[o + c] = q ? Math.max(-q, Math.min(q, Math.round(v * q))) : v; } for (let c = 3; c < old.length / n; c++) nw[o + c] = old[o + c];
    const a = [0, 1, 2].map(c => q ? old[o + c] / q : old[o + c]), l = Math.hypot(...a) || 1; worst = Math.max(worst, Math.acos(Math.max(-1, Math.min(1, (a[0] * f[i * 3] + a[1] * f[i * 3 + 1] + a[2] * f[i * 3 + 2]) / l))) * 180 / Math.PI); }
  acc.setArray(nw); console.log('normals:', n, 'points, kept as', old.constructor.name + (q ? ' (whole numbers to ' + q + ')' : ''), '; turned by', worst.toFixed(0), 'degrees at the most');
}
if (places) {
  const b = fs.readFileSync(places), hl = b.readUInt16LE(8), f = new Float32Array(b.buffer.slice(b.byteOffset + 10 + hl, b.byteOffset + b.length)), acc = best.getAttribute('POSITION'), arr = acc.getArray(), n = acc.getCount(), k = arr.length / n;
  if (f.length !== n * 6) { console.error('glbset: ' + f.length / 6 + ' places for a piece of ' + n + ' points'); process.exit(1); }
  /* the line from the copy's metres into the file's own whole numbers, axis by axis, read off the points themselves (least squares; the worst of them must lie within one step) */
  const L = [0, 1, 2].map(c => { let sx = 0, sy = 0, xx = 0, xy = 0; for (let i = 0; i < n; i++) { const x = f[i * 3 + c], y = arr[i * k + c]; sx += x; sy += y; xx += x * x; xy += x * y; } const a = (n * xy - sx * sy) / (n * xx - sx * sx); return [a, (sy - a * sx) / n]; });
  let off = 0; for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) off = Math.max(off, Math.abs(arr[i * k + c] - (f[i * 3 + c] * L[c][0] + L[c][1]))); const whole = !(arr instanceof Float32Array); if (whole ? off > 1.6 : off > 1e-4) { console.error('glbset: the file\'s points are not the copy\'s (off by ' + off + ')'); process.exit(1); }
  const nw = arr.slice(); let moved = 0, most = 0; for (let i = 0; i < n; i++) { let d = 0; for (let c = 0; c < 3; c++) { const v = f[(n + i) * 3 + c] - f[i * 3 + c]; d = Math.max(d, Math.abs(v)); if (Math.abs(v) > 1e-7) nw[i * k + c] = whole ? Math.round(arr[i * k + c] + v * L[c][0]) : arr[i * k + c] + v * L[c][0]; } if (d > 1e-7) moved++; most = Math.max(most, d); }
  acc.setArray(nw); console.log('places:', moved, 'of', n, 'points moved, by', (most * 1000).toFixed(2), 'mm of the copy at the most; the copy lay on the file within', off.toFixed(2), whole ? 'of a step' : '');
}
if (sheet && sheet !== '-') { const tex = best.getMaterial().getBaseColorTexture(), was = tex.getSize(), im = await sharp(sheet).webp({ quality: 93 }).toBuffer(), md = await sharp(sheet).metadata();
  if (was && (was[0] !== md.width || was[1] !== md.height)) { console.error('glbset: the sheet is ' + md.width + ' x ' + md.height + ', the file\'s was ' + was.join(' x ')); process.exit(1); }
  tex.setImage(im).setMimeType('image/webp'); console.log('sheet:', md.width, 'x', md.height, (im.length / 1e6).toFixed(2), 'MB'); }
await io.write(out, doc); console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB (was', (fs.statSync(src).size / 1e6).toFixed(2), ')');
