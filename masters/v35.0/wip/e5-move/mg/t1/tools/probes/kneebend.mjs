/* v33.0 · HOW A FILE'S MOVES STAND: the knees' bend (degrees, 0 straight), the feet's distance apart (the file's own units) and how far the head is off the hips, over each take. Zavier's rest came
   from the nine Prai's fight with both knees bent: under a chest-up lens nobody sees it, in a full-length shot he looked half crouched (22 Dec 2026).
     node tools/probes/kneebend.mjs <file.glb> [N=12] [take,take,...] */
import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [FILE, NARG, ONLY] = process.argv.slice(2);
const N = +(NARG || 12);
const doc = await io.read(FILE), root = doc.getRoot();
const scene = new THREE.Scene(), map = new Map();
const build = (n, parent) => { const skinJ = new Set(root.listSkins().flatMap(s => s.listJoints()));
  const o = skinJ.has(n) ? new THREE.Bone() : new THREE.Object3D(); o.name = n.getName();
  o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale());
  parent.add(o); map.set(n, o); for (const c of n.listChildren()) build(c, o); };
const group = new THREE.Group(); scene.add(group);
for (const s of root.listScenes()) for (const n of s.listChildren()) build(n, group);
const meshNode = root.listNodes().find(n => n.getMesh() && n.getSkin()), skin = meshNode.getSkin();
const bones = skin.listJoints().map(j => map.get(j)), ibm = skin.getInverseBindMatrices().getArray();
const fake = new THREE.Object3D(); fake.isSkinnedMesh = true; fake.name = 'body';
fake.skeleton = { bones, boneInverses: bones.map((_, i) => new THREE.Matrix4().fromArray(ibm, i * 16)) };
map.get(meshNode).add(fake);
const rest = new Map([...map].map(([n, o]) => [o, { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() }]));
globalThis.window = globalThis;
window.__enc = { scene, stage: { dbg: { cast: { body: { group, cur: '' } } } } };
const takes = root.listAnimations().filter(t => !ONLY || ONLY.split(',').includes(t.getName()));
const sample = (I, O, es, t, cubic) => { let k = 0; while (k < I.length - 2 && I[k + 1] < t) k++; const k1 = Math.min(k + 1, I.length - 1);
  const f = I[k1] > I[k] ? Math.min(1, Math.max(0, (t - I[k]) / (I[k1] - I[k]))) : 0; return [O.slice(k * es, k * es + es), O.slice(k1 * es, k1 * es + es), f]; };
const B = (re) => bones.find(x => re.test(x.name)), P = (o) => o.getWorldPosition(new THREE.Vector3());
const J = { L: [B(/LeftUpLeg$/), B(/LeftLeg$/), B(/LeftFoot$/)], R: [B(/RightUpLeg$/), B(/RightLeg$/), B(/RightFoot$/)] }, hips = B(/Hips$/), head = B(/Head$/);
/* MIX=<upper>,<lower>: the upper body of one take on the hips and legs of another held at one of its moments (mkPerson's `mix`), read at every half second of the lower one */
const poseAt = (t, time, only) => { for (const ch of t.listChannels()) { const o = map.get(ch.getTargetNode()); if (!o || (only && !only(o.name))) continue; const s = ch.getSampler(), path = ch.getTargetPath(), es = path === 'rotation' ? 4 : 3, [x, y, f] = sample(s.getInput().getArray(), s.getOutput().getArray(), es, time);
  if (path === 'rotation') o.quaternion.fromArray(x).slerp(new THREE.Quaternion().fromArray(y), f); else if (path === 'translation') o.position.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f); } };
if (process.env.MIX) { const [un, ln] = process.env.MIX.split(','), U = root.listAnimations().find(t => t.getName() === un), L = root.listAnimations().find(t => t.getName() === ln), LOW = (n) => /^(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*))$/.test(n);
  const durOf = (t) => Math.max(...t.listChannels().map(ch => { const I = ch.getSampler().getInput().getArray(); return I[I.length - 1]; })), dU = durOf(U), dL = durOf(L);
  for (let at = 0; at < dL; at += 0.5) { const kn = [0, 0], q = []; let fy = 0, side = 0, fwd = 0, n = 0;
    for (let k = 0; k < N; k++) { for (const [o, r] of rest) { o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); } poseAt(U, dU * (k + 0.5) / N, (n) => !LOW(n)); poseAt(L, at, LOW); scene.updateMatrixWorld(true);
      ['L', 'R'].forEach((s, i) => { const [a, b, c] = J[s].map(P), u = b.clone().sub(a).normalize(), v = c.clone().sub(b).normalize(); kn[i] = Math.acos(Math.max(-1, Math.min(1, u.dot(v)))) * 57.3; });
      const f1 = P(J.L[2]), f2 = P(J.R[2]), h = P(hips), hd = P(head), m = f1.clone().add(f2).multiplyScalar(0.5); fy = f1.y - f2.y; side += hd.x - m.x; fwd += hd.z - m.z; q.push(Math.atan2(Math.hypot(hd.x - h.x, hd.z - h.z), hd.y - h.y) * 57.3); n++; }
    console.log(`${un} on ${ln} at ${at.toFixed(1)}  knees L ${kn[0].toFixed(0)} R ${kn[1].toFixed(0)}  one ankle over the other ${(fy * 100).toFixed(1)} cm  head from between the feet: side ${(side / n * 100).toFixed(1)}, forward ${(fwd / n * 100).toFixed(1)} cm  head off the hips ${(q.reduce((x, y) => x + y, 0) / n).toFixed(1)} (${Math.min(...q).toFixed(0)}-${Math.max(...q).toFixed(0)})`); }
  process.exit(0); }
for (const t of takes) {
  let dur = 0; for (const ch of t.listChannels()) { const I = ch.getSampler().getInput().getArray(); dur = Math.max(dur, I[I.length - 1]); }
  const kn = { L: [], R: [] }, st = [], lean = [];
  for (let k = 0; k < N; k++) {
    const time = dur * (k + 0.5) / N;
    for (const [o, r] of rest) { o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); }
    for (const ch of t.listChannels()) { const o = map.get(ch.getTargetNode()); if (!o) continue; const s = ch.getSampler(), path = ch.getTargetPath();
      const es = path === 'rotation' ? 4 : 3, [x, y, f] = sample(s.getInput().getArray(), s.getOutput().getArray(), es, time);
      if (path === 'rotation') o.quaternion.fromArray(x).slerp(new THREE.Quaternion().fromArray(y), f);
      else if (path === 'translation') o.position.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f);
      else if (path === 'scale') o.scale.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f); }
    scene.updateMatrixWorld(true);
    for (const s of ['L', 'R']) { const [a, b, c] = J[s].map(P), u = b.clone().sub(a).normalize(), v = c.clone().sub(b).normalize(); kn[s].push(Math.acos(Math.max(-1, Math.min(1, u.dot(v)))) * 57.3); }
    const f1 = P(J.L[2]), f2 = P(J.R[2]); st.push(Math.hypot(f1.x - f2.x, f1.z - f2.z)); const h = P(hips), q = P(head); lean.push(Math.atan2(Math.hypot(q.x - h.x, q.z - h.z), q.y - h.y) * 57.3);
  }
  const mm = (a) => a.reduce((x, y) => x + y, 0) / a.length, f0 = (a) => `${mm(a).toFixed(0)} (${Math.min(...a).toFixed(0)}-${Math.max(...a).toFixed(0)})`;
  console.log(`${t.getName().padEnd(30)} ${dur.toFixed(2).padStart(6)} s  knees bent L ${f0(kn.L)}  R ${f0(kn.R)}  feet apart ${mm(st).toFixed(2)}  head off the hips ${f0(lean)}`);
}
