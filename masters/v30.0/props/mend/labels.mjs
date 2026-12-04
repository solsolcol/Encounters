/* v30.0 (E5C2 THINGS) · the faces of a model made as a SET (the espresso machine and its grinder; the three plants), one
   label a face for masters/v30.0/props/mend/piece.mjs: the mesh split into connected parts (points welded at 0.05 mm), the
   K biggest parts are the K things' seeds, ordered left to right (by x), and every smaller part (a leaf, a bean, a knob)
   joins the seed whose box, grown by 2 % of the model's width, holds its middle, else the nearest seed by x.
   Writes LABELS (one u8 a face, index order: 0 the leftmost thing) and prints each thing's faces and box.
     node labels.mjs IN.glb LABELS K */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'fs';
const [, , IN, OUT, KS] = process.argv; const K = Number(KS);
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const d = await io.read(IN); await d.transform(dequantize());
const p = d.getRoot().listMeshes()[0].listPrimitives()[0];
const P = p.getAttribute('POSITION').getArray(), I = p.getIndices().getArray(), F = I.length / 3;
const key = i => [0, 1, 2].map(k => Math.round(P[3 * i + k] / 5e-5)).join(',');
const weld = new Map(), id = new Int32Array(P.length / 3);
for (let i = 0; i < id.length; i++) { const k = key(i); if (!weld.has(k)) weld.set(k, weld.size); id[i] = weld.get(k); }
const par = Int32Array.from({ length: weld.size }, (_, i) => i);
const find = a => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
for (let f = 0; f < F; f++) { const a = find(id[I[3 * f]]); for (const v of [I[3 * f + 1], I[3 * f + 2]]) { const b = find(id[v]); if (a !== b) par[b] = a; } }
const comps = new Map();
for (let f = 0; f < F; f++) { const r = find(id[I[3 * f]]); if (!comps.has(r)) comps.set(r, { faces: [], lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9] });
  const c = comps.get(r); c.faces.push(f); for (let k = 0; k < 3; k++) { const v = I[3 * f + k]; for (let j = 0; j < 3; j++) { c.lo[j] = Math.min(c.lo[j], P[3 * v + j]); c.hi[j] = Math.max(c.hi[j], P[3 * v + j]); } } }
const L = [...comps.values()].sort((a, b) => b.faces.length - a.faces.length);
let W = 0; { let lo = 1e9, hi = -1e9; for (const c of L) { lo = Math.min(lo, c.lo[0]); hi = Math.max(hi, c.hi[0]); } W = hi - lo; }
const seeds = L.slice(0, K).sort((a, b) => (a.lo[0] + a.hi[0]) - (b.lo[0] + b.hi[0]));
const g = W * 0.02, lab = new Uint8Array(F);
seeds.forEach((s, i) => { s.label = i; s.box = { lo: [...s.lo], hi: [...s.hi] }; });
for (const c of L) {
  let s = seeds.find(x => x === c);
  if (!s) { const m = [0, 1, 2].map(j => (c.lo[j] + c.hi[j]) / 2);
    s = seeds.find(x => [0, 1, 2].every(j => m[j] >= x.lo[j] - g && m[j] <= x.hi[j] + g)) ||
        seeds.reduce((b, x) => Math.abs((x.lo[0] + x.hi[0]) / 2 - m[0]) < Math.abs((b.lo[0] + b.hi[0]) / 2 - m[0]) ? x : b);
    for (let j = 0; j < 3; j++) { s.box.lo[j] = Math.min(s.box.lo[j], c.lo[j]); s.box.hi[j] = Math.max(s.box.hi[j], c.hi[j]); } }
  for (const f of c.faces) lab[f] = s.label;
}
fs.writeFileSync(OUT, lab);
console.log(`labels: ${comps.size} connected parts, ${K} things`);
seeds.forEach((s, i) => console.log(`  thing ${i}: ${lab.filter(x => x === i).length} faces, x ${s.box.lo[0].toFixed(3)}..${s.box.hi[0].toFixed(3)} y ${s.box.lo[1].toFixed(3)}..${s.box.hi[1].toFixed(3)} z ${s.box.lo[2].toFixed(3)}..${s.box.hi[2].toFixed(3)}`));
