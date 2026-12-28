/* v30.0 (E5C2, 4 Dec 2026) · A MODEL'S LOOSE SCRAPS DROPPED: the connected pieces of a model smaller than a share of its
   largest are taken out of its triangles (the monstera cut from the plants' picture kept a single leaf floating off to
   its right, 136 triangles of 18,312, a piece of the cut that belonged to nothing: masters/v30.0/props/RECORD.md).
     node tools/droploose.mjs <in.glb> <out.glb> [SHARE=0.02]
   A piece is what its triangles join (every vertex welded by place first, so a UV seam does not split a piece). A piece
   with fewer triangles than SHARE of the largest piece's is dropped; every other triangle, vertex, sheet and extension is
   kept as it was (the file written with the extensions it was read with: meshopt, quantised). Prints what it dropped. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import fs from 'node:fs';
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('usage: node tools/droploose.mjs <in.glb> <out.glb>'); process.exit(2); }
const SHARE = +(process.env.SHARE || 0.02);
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(IN);
let dropped = 0;
for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
  const pos = prim.getAttribute('POSITION'), idx = prim.getIndices(); if (!pos || !idx) continue;
  const n = pos.getCount(), I = idx.getArray(), v = [0, 0, 0], ids = new Int32Array(n), weld = new Map();
  for (let i = 0; i < n; i++) { pos.getElement(i, v); const k = v.map(x => Math.round(x * 1e5)).join(','); if (!weld.has(k)) weld.set(k, weld.size); ids[i] = weld.get(k); }
  const par = new Int32Array(weld.size); for (let i = 0; i < par.length; i++) par[i] = i;
  const f = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let t = 0; t < I.length; t += 3) { const a = f(ids[I[t]]), b = f(ids[I[t + 1]]), c = f(ids[I[t + 2]]); par[a] = b; par[f(b)] = f(c); }
  const cnt = new Map(); for (let t = 0; t < I.length; t += 3) { const r = f(ids[I[t]]); cnt.set(r, (cnt.get(r) || 0) + 1); }
  const big = Math.max(...cnt.values()), keepR = new Set([...cnt].filter(([, c]) => c >= SHARE * big).map(([r]) => r));
  const out = []; let gone = 0;
  for (let t = 0; t < I.length; t += 3) { if (keepR.has(f(ids[I[t]]))) out.push(I[t], I[t + 1], I[t + 2]); else gone++; }
  if (gone) { const A = new (I.constructor)(out); idx.setArray(A); dropped += gone;
    console.log(`  ${mesh.getName() || 'mesh'}: ${cnt.size} pieces, the largest ${big} triangles; ${cnt.size - keepR.size} piece(s) under ${(SHARE * 100).toFixed(1)} % of it dropped, ${gone} triangles: ${[...cnt].filter(([r]) => !keepR.has(r)).map(([, c]) => c).join(', ')}`); }
  else console.log(`  ${mesh.getName() || 'mesh'}: ${cnt.size} pieces, nothing under ${(SHARE * 100).toFixed(1)} % of the largest`);
}
await io.write(OUT, doc);
console.log(`droploose: ${IN} -> ${OUT}: ${dropped} triangles dropped (${fs.statSync(OUT).size} bytes; it was ${fs.statSync(IN).size})`);
