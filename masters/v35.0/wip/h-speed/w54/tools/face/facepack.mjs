/* tools/face/facepack.mjs · A BODY'S FILE WITH A FACE THAT MOVES (facerig.py's three pieces: the face with its shapes, the rest,
   the mouth and lashes), on the body's own bones: <plain body .glb (glbplain.mjs)> <dir of facepack.py> <skin sheet .png> <out .glb> [<the lids' paint .png> <the lids' numbers .png>]
   (R128 to R135: THE LIDS ARE PAINT, tools/face/lidatlas.py. The face is a material of its own, `face` (the skin's, copied: the game's shader for it reads the lids' sheets), and
   carries where each of its points lies in them (TEXCOORD_1). The open eye's lashes are a fourth piece, `lid`: its colour map is the lids' paint sheet, and the lids' numbers ride
   in its occlusion slot at strength 0 (a slot three reads as plain numbers, never as colour); the paint sheet's rows are in its extras, `lid`. Both kept as png: no loss)
   All three on one grid (quantizationVolume scene), so no crack opens where the face meets the rest. */
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { prune, quantize, reorder } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const [,, body, dir, sheet, out, lidSheet, lidData] = process.argv, man = JSON.parse(fs.readFileSync(path.join(dir, 'face.json'), 'utf8'));
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(body), root = doc.getRoot(), buf = root.listBuffers()[0];
const node = root.listNodes().find(n => n.getMesh() && n.getSkin()), skin = node.getSkin(), old = node.getMesh(), mat = old.listPrimitives()[0].getMaterial(), joints = skin.listJoints().map(j => j.getName());
if (joints.join() !== man.names.join()) { console.error('the bones are not in the order the face was made in\n', joints.join(), '\n', man.names.join()); process.exit(1); }
const T = { float32: Float32Array, uint32: Uint32Array, uint16: Uint16Array }, rd = (q) => { const b = fs.readFileSync(path.join(dir, q.file)); return new T[q.type](b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const acc = (name, arr, type) => doc.createAccessor(name).setArray(arr).setType(type).setBuffer(buf);
const mm = doc.createMaterial('mouth').setBaseColorFactor([1, 1, 1, 1]).setRoughnessFactor(0.34).setMetallicFactor(0);
const NAMES = { b: old.getName() || 'body', f: 'face', m: 'mouth', l: 'lid' }, made = {}, PIECES = man.pieces.l ? ['b', 'f', 'm', 'l'] : ['b', 'f', 'm'];
let lidMat = null, faceMat = mat;
if (man.pieces.l) { if (!lidSheet || !lidData) { console.error('the rig has lids: their paint and their numbers are the fifth and sixth arguments'); process.exit(1); }
  faceMat = mat.clone().setName('face');
  lidMat = mat.clone().setName('lid').setAlphaMode('BLEND').setBaseColorTexture(doc.createTexture('lid').setImage(fs.readFileSync(lidSheet)).setMimeType('image/png'))
    .setOcclusionTexture(doc.createTexture('lidnum').setImage(fs.readFileSync(lidData)).setMimeType('image/png')).setOcclusionStrength(0).setExtras({ lid: man.lid }); }      // (BLEND: the lashes are soft paint, the sheet's alpha)
for (const p of PIECES) {
  const q = man.pieces[p], prim = doc.createPrimitive().setMaterial(p === 'm' ? mm : p === 'l' ? lidMat : p === 'f' ? faceMat : mat).setIndices(acc(p + 'ix', rd(q.ix), 'SCALAR')).setAttribute('POSITION', acc(p + 'pos', rd(q.pos), 'VEC3')).setAttribute('NORMAL', acc(p + 'nor', rd(q.nor), 'VEC3'))
    .setAttribute('JOINTS_0', acc(p + 'jo', rd(q.jo), 'VEC4')).setAttribute('WEIGHTS_0', acc(p + 'we', rd(q.we), 'VEC4'));
  if (q.uv) prim.setAttribute('TEXCOORD_0', acc(p + 'uv', rd(q.uv), 'VEC2')); if (q.uv1) prim.setAttribute('TEXCOORD_1', acc(p + 'uv1', rd(q.uv1), 'VEC2')); if (q.col) prim.setAttribute('COLOR_0', acc(p + 'col', rd(q.col), 'VEC3'));
  const mesh = doc.createMesh(NAMES[p]).addPrimitive(prim);
  /* (the blink shape carries its own normals where the rig gives them, `mn`: the eye's hollow brought forward into a closed lid is lit as that lid. Every shape must then carry
     normals, since a loader that finds them on one reads them on all: the others' are nothing, one array shared) */
  if (q.m) { const all = rd(q.m), n = q.verts * 3, mn = q.mn ? rd(q.mn) : null, zero = mn ? acc(p + 'n0', new Float32Array(n), 'VEC3') : null;
    man.morphs.forEach((nm, k) => { const tg = doc.createPrimitiveTarget(nm).setAttribute('POSITION', acc(p + nm, all.slice(k * n, (k + 1) * n), 'VEC3')); if (mn) tg.setAttribute('NORMAL', nm === 'blink' ? acc(p + 'nblink', mn, 'VEC3') : zero); prim.addTarget(tg); });
    mesh.setExtras({ targetNames: man.morphs }).setWeights(man.morphs.map(() => 0)); }
  if (p === 'b') node.setMesh(mesh); else { const nn = doc.createNode(NAMES[p]).setMesh(mesh).setSkin(skin), par = node.getParentNode ? node.getParentNode() : null; nn.setTranslation(node.getTranslation()).setRotation(node.getRotation()).setScale(node.getScale()); if (par) par.addChild(nn); else root.listScenes()[0].addChild(nn); }
  made[p] = q.verts;
}
old.dispose(); const tex = mat.getBaseColorTexture(); let im = tex.getImage(); if (!process.env.KEEPSHEET) { im = await sharp(sheet).webp({ quality: 93 }).toBuffer(); tex.setImage(im).setMimeType('image/webp').setURI(''); }      // (KEEPSHEET: a face kept as delivered keeps its sheet's own bytes)
await doc.transform(prune({ keepAttributes: true }), reorder({ encoder: MeshoptEncoder, target: 'size' }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8, quantizeWeight: 8, quantizationVolume: 'scene' }));
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await io.write(out, doc); console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB', JSON.stringify(made), 'sheet', (im.length / 1e6).toFixed(2), 'MB');
