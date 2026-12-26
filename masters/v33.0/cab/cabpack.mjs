/* v33.0 (R69) · THE TAXI'S CABIN, step 5: the game's file. cabpack.mjs <dir of cabpack.py> <dir of cab2 (base.png, nr.png)> <out .glb>
   (Then, since 26 Dec 2026: node tools/cabblind.mjs <that file> <that file>: the roof's blind brought in front of its opening's ragged lip.)
   Four pieces: the cabin and the garland (their light in two attributes, _L0 and _L1, four lamps each, a square root of each lamp's share),
   the panes (their uv in metres), and a card carrying the windows' mask. What the shader needs besides rides in the scene's extras. */
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
import { Document, NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import { quantize, reorder } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; const [,, dir, tex, out] = process.argv, man = JSON.parse(fs.readFileSync(path.join(dir, 'cab.json'), 'utf8'));
const doc = new Document(), buf = doc.createBuffer(), sc = doc.createScene('cab'); doc.createExtension(EXTTextureWebP).setRequired(true);
const T = { float32: Float32Array, uint32: Uint32Array }, rd = (q) => { const b = fs.readFileSync(path.join(dir, q.file)); return new T[q.type](b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const acc = (a, t, n) => doc.createAccessor().setArray(a).setType(t).setNormalized(!!n).setBuffer(buf), u8 = (a) => Uint8Array.from(a, (v) => Math.round(Math.max(0, Math.min(1, v)) * 255));
const im = async (f, w, h, q) => doc.createTexture(path.basename(f, '.png')).setImage(await sharp(f).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).webp({ quality: q, smartSubsample: true, alphaQuality: 90 }).toBuffer()).setMimeType('image/webp');
/* (the paint's metal rides in its alpha, laid the other way round: 1 is paint, 0.1 bare metal. A webp drops the colour of a pixel whose alpha is nothing, and
   the first pack, paint at alpha 0, lost the seats' and the screen's colours) */
const paint = async (f) => { const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); for (let i = 3; i < data.length; i += 4) data[i] = 255 - Math.round(data[i] * 0.9); return doc.createTexture('base').setImage(await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 90, smartSubsample: true, alphaQuality: 95, exact: true }).toBuffer()).setMimeType('image/webp'); };
const base = await paint(path.join(tex, 'base.png')), nr = await im(path.join(tex, 'nr.png'), 2048, 1024, 90), win = doc.createTexture('win').setImage(await sharp(path.join(dir, 'win.png')).webp({ lossless: true }).toBuffer()).setMimeType('image/webp');
const mat = doc.createMaterial('cab').setBaseColorTexture(base).setNormalTexture(nr).setMetallicFactor(0).setRoughnessFactor(0.7), mg = doc.createMaterial('glass'), mw = doc.createMaterial('win').setBaseColorTexture(win), ms = doc.createMaterial('skin');
for (const n of ['cab', 'garland', 'glass', 'skin']) { const q = man.pieces[n], p = doc.createPrimitive().setMaterial(n === 'glass' ? mg : n === 'skin' ? ms : mat).setIndices(acc(rd(q.ix), 'SCALAR')).setAttribute('POSITION', acc(rd(q.pos), 'VEC3')).setAttribute('NORMAL', acc(rd(q.nor), 'VEC3')).setAttribute('TEXCOORD_0', acc(rd(q.uv), 'VEC2'));
  if (q.l0) p.setAttribute('_L0', acc(u8(rd(q.l0)), 'VEC4', true)).setAttribute('_L1', acc(u8(rd(q.l1)), 'VEC4', true)); sc.addChild(doc.createNode(n).setMesh(doc.createMesh(n).addPrimitive(p))); }
{ const p = doc.createPrimitive().setMaterial(mw).setAttribute('POSITION', acc(new Float32Array([0, 0, 0, 0.01, 0, 0, 0, 0.01, 0]), 'VEC3')).setAttribute('TEXCOORD_0', acc(new Float32Array([0, 0, 1, 0, 0, 1]), 'VEC2')); sc.addChild(doc.createNode('win').setMesh(doc.createMesh('win').addPrimitive(p))); }
sc.setExtras({ lamps: man.lamps, scale: man.scale.map(v => +v.toFixed(5)), cube: man.cube, garland: man.garland });
await doc.transform(reorder({ encoder: MeshoptEncoder, target: 'size' }), quantize({ pattern: /^(POSITION|NORMAL|TEXCOORD_0)$/, quantizePosition: 15, quantizeNormal: 10, quantizeTexcoord: 14, quantizationVolume: 'mesh' }));
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }).write(out, doc);
console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB; sheets', [base, nr, win].map(t => (t.getImage().length / 1e6).toFixed(2)).join(' '));
