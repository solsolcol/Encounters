/* v31.0 (R7) · tools/probes/takebones.mjs · A TAKE'S HEAD, HIPS, HANDS AND KNEES, from the file, no browser: forward kinematics of
   <body.glb>'s take over its length, in the file's own frame (the person facing +z, the floor at 0, metres), so a close shot is
   set where a seated or standing head really is, and a take's travel is read before it is cast.
     node tools/probes/takebones.mjs <body.glb> <take> [N=8] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [file, take, nArg] = process.argv.slice(2); const N = +(nArg || 8);
const doc = await io.read(file), root = doc.getRoot(), nodes = root.listNodes(), idx = new Map(nodes.map((n, i) => [n, i]));
const parent = new Array(nodes.length).fill(-1); nodes.forEach((n, i) => n.listChildren().forEach(c => { parent[idx.get(c)] = i; }));
const order = [], seen = new Set(); const visit = (i) => { if (seen.has(i)) return; if (parent[i] >= 0) visit(parent[i]); seen.add(i); order.push(i); }; nodes.forEach((_, i) => visit(i));
const sampleCh = (ch, t) => { const inp = ch.getSampler().getInput().getArray(), out = ch.getSampler().getOutput().getArray(), k = ch.getTargetPath() === 'rotation' ? 4 : 3;
  let i = 0; while (i < inp.length - 1 && inp[i + 1] <= t) i++;
  if (i >= inp.length - 1 || t <= inp[0]) { const j = t <= inp[0] ? 0 : inp.length - 1; return Array.from(out.slice(j * k, j * k + k)); }
  const u = (t - inp[i]) / Math.max(1e-6, inp[i + 1] - inp[i]);
  if (k === 4) { const a = new THREE.Quaternion().fromArray(out, i * 4), b = new THREE.Quaternion().fromArray(out, (i + 1) * 4); return a.slerp(b, u).toArray(); }
  return [0, 1, 2].map(c => out[i * 3 + c] * (1 - u) + out[(i + 1) * 3 + c] * u); };
const anim = root.listAnimations().find(a => a.getName() === take);
let dur = 0; for (const ch of anim.listChannels()) { const a = ch.getSampler().getInput().getArray(); dur = Math.max(dur, a[a.length - 1]); }
const nm = (s) => nodes.findIndex(n => n.getName() === s);
const want = ['Head', 'Hips', 'LeftHand', 'RightHand', 'LeftLeg', 'RightLeg'].map(s => [s, nm(s)]);
for (let k = 0; k <= N; k++) { const t = dur * k / N;
  const L = nodes.map(n => ({ t: n.getTranslation().slice(), r: n.getRotation().slice(), s: n.getScale().slice() }));
  for (const ch of anim.listChannels()) { const i = idx.get(ch.getTargetNode()); if (i == null) continue; const p = ch.getTargetPath();
    if (p === 'rotation') L[i].r = sampleCh(ch, t); else if (p === 'translation') L[i].t = sampleCh(ch, t); else if (p === 'scale') L[i].s = sampleCh(ch, t); }
  const W = new Array(nodes.length);
  for (const i of order) { const m = new THREE.Matrix4().compose(new THREE.Vector3(...L[i].t), new THREE.Quaternion(...L[i].r), new THREE.Vector3(...L[i].s)); W[i] = parent[i] >= 0 ? new THREE.Matrix4().multiplyMatrices(W[parent[i]], m) : m; }
  console.log(t.toFixed(2).padStart(6), want.map(([s, i]) => { const v = new THREE.Vector3().setFromMatrixPosition(W[i]); return s + ' ' + [v.x, v.y, v.z].map(x => x.toFixed(3)).join(','); }).join('  '));
}
