/* v33.0 · SKINFOLD: THE SKIN ITSELF, MEASURED IN EVERY POSE OF A TAKE (R59 and R60 of episode 5 chapter 5, 21 Dec 2026:
   "what the hell are these things on her arms, are you fucking blind", with my own picture of Cheryl lying on her back,
   her arms out, a lump of skin hanging under each upper arm by the armpit; and a second picture, no words). jointscan and
   filejoints read BONES, armclip reads a limb INSIDE a body: none of them reads skin that is folded over or stretched by
   its own weights, which is what an auto-rigged body does at the armpit when its arm goes up past its bind. This does.

   The file's skinned mesh is posed on the CPU exactly as glTF skins it (each vertex: the sum of its joints' world matrix
   times their inverse bind matrix, by weight), at N moments of each take (or at the moments TS gives), and every triangle
   is compared with itself in the bind pose:
     FOLD    the triangle has turned over against the way its own skin turned (its normal, carried by the rotation of the
             joint that holds most of it, points the other way): skin folded back on itself, a flap or a crease;
     STRETCH an edge longer than STRETCH (1.8) times its bind length, or SQUASH shorter than SQUASH (0.45) times it.
   Each finding is grouped by the bone that holds most of the triangle, with where it is in the take's own space and the
   share of that bone's triangles it touches. A region a real body never folds (a shoulder, an armpit, an elbow's outside)
   folding is a fault; a crease at the inside of a bent elbow or knee is a real body's too, and is read as such.
     node tools/probes/skinfold.mjs <file.glb> [N=24] [take,take,...] [TS=t,t,...] [TAKESFROM=<file whose takes to lay on it>]
   Prints, per take, the moments with folds or stretches and the bones they are on. Read only. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [FILE, NARG, ONLY] = process.argv.slice(2);
const N = +(NARG || 24), STRETCH = +(process.env.STRETCH || 1.8), SQUASH = +(process.env.SQUASH || 0.45), MINEDGE = +(process.env.MINEDGE || 0.015);
const TS = process.env.TS ? process.env.TS.split(',').map(Number) : null;
const doc = await io.read(FILE), root = doc.getRoot();
const scene = new THREE.Scene(), map = new Map(), group = new THREE.Group(); scene.add(group);
const skinJ = new Set(root.listSkins().flatMap(s => s.listJoints()));
const build = (n, parent) => { const o = skinJ.has(n) ? new THREE.Bone() : new THREE.Object3D(); o.name = n.getName();
  o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale());
  parent.add(o); map.set(n, o); for (const c of n.listChildren()) build(c, o); };
for (const s of root.listScenes()) for (const n of s.listChildren()) build(n, group);
const rest = new Map([...map].map(([n, o]) => [o, { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() }]));
/* every skinned primitive: its vertices (the accessor's own values, normalised where it is), joints, weights, triangles */
const prims = [];
for (const node of root.listNodes()) {
  const mesh = node.getMesh(), skin = node.getSkin(); if (!mesh || !skin) continue;
  const joints = skin.listJoints().map(j => map.get(j)), ibm = skin.getInverseBindMatrices();
  const IBM = joints.map((_, i) => new THREE.Matrix4().fromArray(ibm.getElement(i, new Array(16))));
  for (const pr of mesh.listPrimitives()) {
    const P = pr.getAttribute('POSITION'), J = pr.getAttribute('JOINTS_0'), W = pr.getAttribute('WEIGHTS_0'), I = pr.getIndices();
    if (!P || !J || !W) continue;
    const n = P.getCount(), pos = new Float32Array(n * 3), jn = new Uint16Array(n * 4), wt = new Float32Array(n * 4), e = [0, 0, 0, 0];
    for (let v = 0; v < n; v++) { P.getElement(v, e); pos.set([e[0], e[1], e[2]], v * 3);
      J.getElement(v, e); jn.set([e[0], e[1], e[2], e[3]], v * 4); W.getElement(v, e);
      const sw = (e[0] + e[1] + e[2] + e[3]) || 1; wt.set([e[0] / sw, e[1] / sw, e[2] / sw, e[3] / sw], v * 4); }
    const idx = I ? Array.from(I.getArray()) : Array.from({ length: n }, (_, k) => k);
    prims.push({ name: (mesh.getName() || node.getName() || 'mesh'), joints, IBM, pos, jn, wt, idx, n });
  }
}
if (!prims.length) { console.error('skinfold: no skinned primitive in', FILE); process.exit(1); }
const M = new THREE.Matrix4(), V = new THREE.Vector3();
/* the posed vertices of a primitive: glTF skinning, sum of w * jointWorld * IBM */
function skinned(pr) {
  scene.updateMatrixWorld(true);
  const SM = pr.joints.map((j, i) => new THREE.Matrix4().multiplyMatrices(j.matrixWorld, pr.IBM[i]).elements);
  const out = new Float32Array(pr.n * 3);
  for (let v = 0; v < pr.n; v++) {
    const x = pr.pos[v * 3], y = pr.pos[v * 3 + 1], z = pr.pos[v * 3 + 2]; let ox = 0, oy = 0, oz = 0;
    for (let k = 0; k < 4; k++) { const w = pr.wt[v * 4 + k]; if (!w) continue; const m = SM[pr.jn[v * 4 + k]];
      ox += w * (m[0] * x + m[4] * y + m[8] * z + m[12]); oy += w * (m[1] * x + m[5] * y + m[9] * z + m[13]); oz += w * (m[2] * x + m[6] * y + m[10] * z + m[14]); }
    out[v * 3] = ox; out[v * 3 + 1] = oy; out[v * 3 + 2] = oz; }
  return out;
}
/* each joint's rotation from bind to now (its world rotation times the inverse bind's), to carry a bind normal */
function jointRots(pr) {
  return pr.joints.map((j, i) => { const m = new THREE.Matrix4().multiplyMatrices(j.matrixWorld, pr.IBM[i]); const q = new THREE.Quaternion(); m.decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; });
}
const restPose = () => { for (const [o, r] of rest) { o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); } };
restPose();
const bind = prims.map(pr => skinned(pr));
const tri = (P, a, b, c) => { const A = new THREE.Vector3(P[a * 3], P[a * 3 + 1], P[a * 3 + 2]), B = new THREE.Vector3(P[b * 3], P[b * 3 + 1], P[b * 3 + 2]), C = new THREE.Vector3(P[c * 3], P[c * 3 + 1], P[c * 3 + 2]); return [A, B, C]; };
/* the bone holding most of a triangle (summed over its three corners), and how many triangles each bone holds */
const owner = prims.map(pr => { const own = new Int32Array(pr.idx.length / 3); const per = new Map();
  for (let t = 0; t < own.length; t++) { const acc = new Map();
    for (let k = 0; k < 3; k++) { const v = pr.idx[t * 3 + k]; for (let q = 0; q < 4; q++) { const w = pr.wt[v * 4 + q]; if (w) acc.set(pr.jn[v * 4 + q], (acc.get(pr.jn[v * 4 + q]) || 0) + w); } }
    let best = -1, bw = -1; for (const [j, w] of acc) if (w > bw) { bw = w; best = j; } own[t] = best; per.set(best, (per.get(best) || 0) + 1); }
  return { own, per }; });
const sample = (I, O, es, t) => { let k = 0; while (k < I.length - 2 && I[k + 1] < t) k++; const k1 = Math.min(k + 1, I.length - 1);
  const f = I[k1] > I[k] ? Math.min(1, Math.max(0, (t - I[k]) / (I[k1] - I[k]))) : 0; return [O.slice(k * es, k * es + es), O.slice(k1 * es, k1 * es + es), f]; };
/* TAKESFROM=<file.glb>: the takes read from ANOTHER file and laid on this file's bones BY NAME, as the game lays a person's
   full body on her own rig's bones (the engine's addLevel): her full body (p55cherylh) carries no takes of its own */
let takeRoot = root, byName = null;
if (process.env.TAKESFROM) { takeRoot = (await io.read(process.env.TAKESFROM)).getRoot();
  byName = new Map(); for (const [n, o] of map) byName.set(n.getName(), o); }
const target = (ch) => byName ? byName.get(ch.getTargetNode().getName()) : map.get(ch.getTargetNode());
const takes = takeRoot.listAnimations().filter(t => !ONLY || ONLY.split(',').includes(t.getName()));
let worst = 0;
for (const t of takes) {
  let dur = 0; for (const ch of t.listChannels()) { const I = ch.getSampler().getInput().getArray(); dur = Math.max(dur, I[I.length - 1]); }
  const times = TS ? TS.map(x => Math.min(dur, x)) : Array.from({ length: N }, (_, k) => dur * (k + 0.5) / N);
  const rows = [];
  for (const time of times) {
    restPose();
    for (const ch of t.listChannels()) { const o = target(ch); if (!o) continue; const s = ch.getSampler(), path = ch.getTargetPath();
      const es = path === 'rotation' ? 4 : 3, [x, y, f] = sample(s.getInput().getArray(), s.getOutput().getArray(), es, time);
      if (path === 'rotation') o.quaternion.fromArray(x).slerp(new THREE.Quaternion().fromArray(y), f);
      else if (path === 'translation') o.position.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f);
      else if (path === 'scale') o.scale.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f); }
    const found = new Map();
    prims.forEach((pr, pi) => {
      const now = skinned(pr), Q = jointRots(pr), B0 = bind[pi], O = owner[pi];
      for (let ti = 0; ti < pr.idx.length / 3; ti++) {
        const a = pr.idx[ti * 3], b = pr.idx[ti * 3 + 1], c = pr.idx[ti * 3 + 2];
        const [A0, B1, C0] = tri(B0, a, b, c), [A, B2, C] = tri(now, a, b, c);
        const n0 = new THREE.Vector3().subVectors(B1, A0).cross(new THREE.Vector3().subVectors(C0, A0)), area0 = n0.length();
        if (area0 < 1e-10) continue;
        const n1 = new THREE.Vector3().subVectors(B2, A).cross(new THREE.Vector3().subVectors(C, A)), area1 = n1.length();
        const j = O.own[ti], carried = n0.clone().normalize().applyQuaternion(Q[j]);
        const fold = area1 > 1e-12 && carried.dot(n1.clone().normalize()) < -0.2;
        const L = [[A0, B1, A, B2], [B1, C0, B2, C], [C0, A0, C, A]].map(([p, q, p1, q1]) => [p1.distanceTo(q1), p.distanceTo(q)]);
        const r = L.map(([l1, l0]) => l1 / Math.max(1e-9, l0));
        /* (a stretch counts only where the stretched edge is long enough to be seen, MINEDGE 1.5 cm: a body's tiny creases
           at a joint stretch many times over and draw nothing) */
        const st = L.some(([l1, l0]) => l1 > MINEDGE && l1 / Math.max(1e-9, l0) > STRETCH), sq = Math.min(...r) < SQUASH;
        if (!fold && !st && !sq) continue;
        const key = pr.joints[j] ? pr.joints[j].name : 'joint' + j;
        const g = found.get(key) || { fold: 0, stretch: 0, squash: 0, max: 0, min: 9, at: new THREE.Vector3(), n: 0, of: O.per.get(j) || 1, area: 0, farea: 0 };
        if (fold) g.fold++; if (st) g.stretch++; if (sq) g.squash++;
        /* (the SEEN size of what is wrong: the posed area of the folded and the stretched triangles, in square centimetres) */
        if (fold) g.farea += area1 / 2 * 1e4; if (st) g.area += area1 / 2 * 1e4;
        g.max = Math.max(g.max, ...r); g.min = Math.min(g.min, ...r); g.at.add(A).add(B2).add(C); g.n += 3; found.set(key, g);
      }
    });
    if (found.size) rows.push({ time, found });
  }
  const bad = rows.filter(r => [...r.found.values()].some(g => g.fold + g.stretch + g.squash >= 3));
  console.log(`${t.getName()} (${dur.toFixed(2)} s, ${times.length} moments): ${bad.length ? bad.length + ' moments with folded or stretched skin' : 'the skin holds at every moment'}`);
  for (const r of bad.slice(0, 40)) {
    const parts = [...r.found].filter(([, g]) => g.fold + g.stretch + g.squash >= 3).sort((x, y) => (y[1].fold + y[1].stretch) - (x[1].fold + x[1].stretch))
      .map(([k, g]) => { const c = g.at.clone().divideScalar(g.n); return `${k.replace(/^mixamorig:?/, '')}: ${g.fold} folded (${g.farea.toFixed(1)} cm2), ${g.stretch} stretched (${g.area.toFixed(1)} cm2, to ${g.max.toFixed(2)}), ${g.squash} squashed (to ${g.min.toFixed(2)}) of ${g.of} at [${c.x.toFixed(2)},${c.y.toFixed(2)},${c.z.toFixed(2)}]`; });
    console.log(`    ${r.time.toFixed(2)}s  ` + parts.join('  |  '));
    worst = Math.max(worst, ...[...r.found.values()].map(g => g.fold));
  }
}
console.log(worst ? `most folded triangles on one bone at one moment: ${worst}` : 'no fold');
