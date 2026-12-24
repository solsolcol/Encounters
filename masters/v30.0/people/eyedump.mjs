/* v30.0 · masters/v30.0/people/eyedump.mjs · a prepped body's surface at its bind, for eyes.py: every point skinned at the
   rest pose (metres, the floor at 0, his front +z), its sheet coordinates, the triangles, and the base colour sheet's own
   bytes.   node masters/v30.0/people/eyedump.mjs <body.glb> <outdir> */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
import fs from 'node:fs';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [file, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const doc = await io.read(file), root = doc.getRoot();
const skin = root.listSkins()[0], prim = (root.listMeshes().find(m => m.getName() === 'face') || root.listMeshes()[0]).listPrimitives()[0];      // (since 24 Dec 2026 a full body's head is a piece of its own)
const P = prim.getAttribute('POSITION'), UV = prim.getAttribute('TEXCOORD_0'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
const joints = skin.listJoints(), ibm = skin.getInverseBindMatrices();
const S = joints.map((j, k) => new THREE.Matrix4().multiplyMatrices(new THREE.Matrix4().fromArray(j.getWorldMatrix()), new THREE.Matrix4().fromArray(ibm.getElement(k, []))));
const n = P.getCount(), pos = new Float32Array(3 * n), uv = new Float32Array(2 * n);
const p = [], u = [], jj = [], ww = [], v = new THREE.Vector3(), q = new THREE.Vector3();
for (let i = 0; i < n; i++) {
  P.getElement(i, p); UV.getElement(i, u); J.getElement(i, jj); W.getElement(i, ww);
  v.set(0, 0, 0); const sw = ww[0] + ww[1] + ww[2] + ww[3];
  for (let k = 0; k < 4; k++) if (ww[k]) { q.set(p[0], p[1], p[2]).applyMatrix4(S[jj[k]]); v.addScaledVector(q, ww[k] / sw); }
  pos.set([v.x, v.y, v.z], 3 * i); uv.set([u[0], u[1]], 2 * i);
}
const idx = Uint32Array.from(prim.getIndices().getArray());
fs.writeFileSync(out + '/pos.f32', Buffer.from(pos.buffer)); fs.writeFileSync(out + '/uv.f32', Buffer.from(uv.buffer)); fs.writeFileSync(out + '/idx.u32', Buffer.from(idx.buffer));
const tex = prim.getMaterial().getBaseColorTexture();
const ext = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' }[tex.getMimeType()];
fs.writeFileSync(out + '/base.' + ext, Buffer.from(tex.getImage()));
/* (how tall the whole body stands: eyes.py looks for the eyes from the crown down, and a head's own piece ends at its hairline) */
let top = 0; for (const m of root.listMeshes()) for (const r of m.listPrimitives()) { const A = r.getAttribute('POSITION'), B = r.getAttribute('JOINTS_0'), C = r.getAttribute('WEIGHTS_0'); if (!B) continue; for (let i = 0; i < A.getCount(); i += 3) { A.getElement(i, p); B.getElement(i, jj); C.getElement(i, ww); v.set(0, 0, 0); for (let k = 0; k < 4; k++) if (ww[k]) { q.set(p[0], p[1], p[2]).applyMatrix4(S[jj[k]]); v.addScaledVector(q, ww[k]); } top = Math.max(top, v.y); } }
fs.writeFileSync(out + '/top.txt', String(top));
let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], pos[3 * i + c]); hi[c] = Math.max(hi[c], pos[3 * i + c]); }
console.log(JSON.stringify({ points: n, triangles: idx.length / 3, sheet: tex.getMimeType(), size: tex.getSize(), lo, hi }));
