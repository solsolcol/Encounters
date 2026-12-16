/* v32.0 (R77/R81/R86, 16 Dec 2026): IS A TAKE MOVED BY tools/rigmove.mjs THE TAKE MESHY MADE? Measured on the body itself.
   The same model rigged twice by Meshy (the old rig, the one the game's body is built on; and a new one, whose take was
   bought), skinned in each rig's own weights:
     A  the new rig with Meshy's take as it came (what Meshy made: the reference),
     B  the old rig with the take moved in world space (what the game will play),
     C  the old rig with the take laid on BY NAME (what moving it saves us from),
   at FRAMES moments of the take. Each point of the body's surface is compared, A to B and A to C: the largest, the 95th
   share and the mean distance in millimetres, for the whole body and for the points each hand carries (a point is a
   hand's where that hand's bone weighs most on it).
     node tools/probes/rigmovecheck.mjs <newrig.glb> <take.glb> <oldrig.glb> <moved.glb> [FRAMES=6] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [newP, takeP, oldP, movedP] = process.argv.slice(2), FR = +(process.env.FRAMES || 6);
const NEW = await io.read(newP), TAKE = await io.read(takeP), OLD = await io.read(oldP), MOVED = await io.read(movedP);
function tracksOf(doc) { const A = doc.getRoot().listAnimations()[0], m = new Map(); let end = 0;
  for (const c of A.listChannels()) { const n = c.getTargetNode(); if (!n) continue; const s = c.getSampler();
    if (!m.has(n.getName())) m.set(n.getName(), {}); m.get(n.getName())[c.getTargetPath()] = { t: s.getInput().getArray(), v: s.getOutput().getArray() };
    const t = s.getInput().getArray(); end = Math.max(end, t[t.length - 1]); }
  return { m, end }; }
const samp = (tr, t, n) => { const T = tr.t; let i = 0; while (i < T.length - 2 && T[i + 1] <= t) i++;
  const k = Math.max(0, Math.min(1, (t - T[i]) / Math.max(1e-9, T[i + 1] - T[i])));
  if (n === 4) { const a = new THREE.Quaternion().fromArray(tr.v, i * 4), b = new THREE.Quaternion().fromArray(tr.v, (i + 1) * 4); return a.slerp(b, k).toArray(); }
  const o = []; for (let j = 0; j < n; j++) o.push(tr.v[i * n + j] * (1 - k) + tr.v[(i + 1) * n + j] * k); return o; };
/* a rigged file's mesh in its bind, its skin, and its points posed by `tracks` (by bone name) at time t */
function body(doc) {
  const root = doc.getRoot(), skin = root.listSkins()[0], node = root.listNodes().find(n => n.getSkin() === skin), prim = node.getMesh().listPrimitives()[0];
  const P = parents(doc), J = skin.listJoints(), ibm = skin.getInverseBindMatrices().getArray();
  return { doc, P, J, ibm, node, pos: prim.getAttribute('POSITION').getArray(), jo: prim.getAttribute('JOINTS_0').getArray(), wt: prim.getAttribute('WEIGHTS_0').getArray() };
}
function parents(doc) { const m = new Map(); for (const n of doc.getRoot().listNodes()) for (const c of n.listChildren()) m.set(c, n); return m; }
function pose(B, tracks, t) {
  const W = new Map();
  const w = (n) => { if (W.has(n)) return W.get(n); const tr = tracks.get(n.getName()) || {};
    const T = tr.translation ? samp(tr.translation, t, 3) : n.getTranslation(), R = tr.rotation ? samp(tr.rotation, t, 4) : n.getRotation(), S = tr.scale ? samp(tr.scale, t, 3) : n.getScale();
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...T), new THREE.Quaternion(...R), new THREE.Vector3(...S)); const p = B.P.get(n); if (p) m.premultiply(w(p)); W.set(n, m); return m; };
  const meshInv = w(B.node).clone().invert();
  const JM = B.J.map((j, k) => new THREE.Matrix4().multiplyMatrices(meshInv, w(j)).multiply(new THREE.Matrix4().fromArray(B.ibm.slice(k * 16, k * 16 + 16))));
  const out = new Float32Array(B.pos.length), v = new THREE.Vector3(), acc = new THREE.Vector3(), tmp = new THREE.Vector3();
  for (let i = 0; i < B.pos.length / 3; i++) { v.fromArray(B.pos, i * 3); acc.set(0, 0, 0);
    for (let k = 0; k < 4; k++) { const wk = B.wt[i * 4 + k]; if (!wk) continue; tmp.copy(v).applyMatrix4(JM[B.jo[i * 4 + k]]); acc.addScaledVector(tmp, wk); }
    acc.toArray(out, i * 3); }
  return out;
}
const A = body(NEW), O = body(OLD);
if (A.pos.length !== O.pos.length) { console.error('the two rigged files do not hold the same body (' + A.pos.length / 3 + ' and ' + O.pos.length / 3 + ' points)'); process.exit(1); }
let same = 0; for (let i = 0; i < A.pos.length; i++) same = Math.max(same, Math.abs(A.pos[i] - O.pos[i]));
console.log(`the same body in both: ${A.pos.length / 3} points, their bind places at most ${same.toExponential(2)} apart`);
const take = tracksOf(TAKE), moved = tracksOf(MOVED);
/* which points each hand carries: the hand bone weighing most on them (by the old rig, the body's own) */
const handIdx = (name) => { const ji = O.J.findIndex(j => j.getName() === name); const L = [];
  for (let i = 0; i < O.pos.length / 3; i++) { let best = -1, bw = 0; for (let k = 0; k < 4; k++) if (O.wt[i * 4 + k] > bw) { bw = O.wt[i * 4 + k]; best = O.jo[i * 4 + k]; } if (best === ji) L.push(i); }
  return L; };
const LH = handIdx('LeftHand'), RH = handIdx('RightHand');
/* the armature's scale: points are in the mesh's own units (centimetres under an Armature of 0.01, or metres) */
const unit = (() => { let s = 1; for (let n = O.node; n; n = O.P.get(n)) s *= n.getScale()[0]; return s; })();
const mm = (d) => d * unit * 1000;
const stats = (a, b, idx) => { const d = []; const it = idx || [...Array(a.length / 3).keys()];
  for (const i of it) d.push(Math.hypot(a[i * 3] - b[i * 3], a[i * 3 + 1] - b[i * 3 + 1], a[i * 3 + 2] - b[i * 3 + 2]));
  d.sort((x, y) => x - y); const mean = d.reduce((s, x) => s + x, 0) / d.length; return { max: mm(d[d.length - 1]), p95: mm(d[Math.floor(d.length * 0.95)]), mean: mm(mean) }; };
const f = (s) => `max ${s.max.toFixed(1)} · 95% ${s.p95.toFixed(1)} · mean ${s.mean.toFixed(1)} mm`;
let worst = { body: 0, hands: 0, byNameBody: 0, byNameHands: 0 };
for (let q = 0; q < FR; q++) { const t = take.end * (q + 0.5) / FR;
  const a = pose(A, take.m, t), b = pose(O, moved.m, t), c = pose(O, take.m, t);
  const sb = stats(a, b), sbh = stats(a, b, LH.concat(RH)), sc = stats(a, c), sch = stats(a, c, LH.concat(RH));
  worst.body = Math.max(worst.body, sb.p95); worst.hands = Math.max(worst.hands, sbh.p95); worst.byNameBody = Math.max(worst.byNameBody, sc.p95); worst.byNameHands = Math.max(worst.byNameHands, sch.p95);
  console.log(`t ${t.toFixed(2)} s · moved: body ${f(sb)} | hands ${f(sbh)}  ·  by name: body ${f(sc)} | hands ${f(sch)}`); }
console.log(`WORST 95%: moved body ${worst.body.toFixed(1)} mm, hands ${worst.hands.toFixed(1)} mm · by name body ${worst.byNameBody.toFixed(1)} mm, hands ${worst.byNameHands.toFixed(1)} mm`);
