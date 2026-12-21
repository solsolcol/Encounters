/* v33.0 · LIECLEAR: AN ARM INSIDE ITS OWN BODY, MEASURED ON THE SKIN, AND HOW FAR IT MUST SWING OUT TO CLEAR IT (R64 of
   episode 5 chapter 5, 21 Dec 2026: "Don't wait for the test, fix her arms now", of Cheryl lying on the floor after her
   fall, her right arm about 5 cm into her own side by the clip measure). The file's skinned mesh posed on the CPU exactly
   as glTF skins it (skinfold.mjs's way), at the moments TS of a take; every point of an arm (its forearm, its hand, and the
   upper arm's half nearest the elbow: next to the shoulder an arm always meets the body) read against the rest of the same
   body: the nearest point of the body within 6 cm and its posed normal; a point behind that normal is IN by that much.
   Then the arm swung out from its shoulder about the world's upright (a body lying on its back moves its arm along the
   floor, never up off it), the way that takes the elbow away from the spine, by a half degree at a time, until every point
   at every moment is at least GAP clear. Prints each moment's depth and the swing that clears it.
     node tools/probes/lieclear.mjs <file.glb> <take> [TS=t,t,...] [TAKESFROM=<file whose takes to lay on it>] [SIDES=Right,Left] [GAP=0.008] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [FILE, TAKE] = process.argv.slice(2);
const TS = (process.env.TS || '3.0,3.4,3.8,4.2,4.4').split(',').map(Number), GAP = +(process.env.GAP || 0.008);
const SIDES = (process.env.SIDES || 'Right,Left').split(',');
const doc = await io.read(FILE), root = doc.getRoot();
const scene = new THREE.Scene(), map = new Map(), group = new THREE.Group(); scene.add(group);
const skinJ = new Set(root.listSkins().flatMap(s => s.listJoints()));
const build = (n, parent) => { const o = skinJ.has(n) ? new THREE.Bone() : new THREE.Object3D(); o.name = n.getName();
  o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale());
  parent.add(o); map.set(n, o); for (const c of n.listChildren()) build(c, o); };
for (const s of root.listScenes()) for (const n of s.listChildren()) build(n, group);
const rest = new Map([...map].map(([n, o]) => [o, { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() }]));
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
    prims.push({ joints, IBM, pos, jn, wt, idx, n });
  }
}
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
const restPose = () => { for (const [o, r] of rest) { o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); } };
let takeRoot = root, byName = null;
if (process.env.TAKESFROM) { takeRoot = (await io.read(process.env.TAKESFROM)).getRoot(); byName = new Map(); for (const [n, o] of map) byName.set(n.getName(), o); }
const target = (ch) => byName ? byName.get(ch.getTargetNode().getName()) : map.get(ch.getTargetNode());
const take = takeRoot.listAnimations().find(t => t.getName() === TAKE);
if (!take) { console.error('no take', TAKE, 'in', process.env.TAKESFROM || FILE, ':', takeRoot.listAnimations().map(t => t.getName()).join(', ')); process.exit(1); }
const sample = (I, O, es, t) => { let k = 0; while (k < I.length - 2 && I[k + 1] < t) k++; const k1 = Math.min(k + 1, I.length - 1);
  const f = I[k1] > I[k] ? Math.min(1, Math.max(0, (t - I[k]) / (I[k1] - I[k]))) : 0; return [O.slice(k * es, k * es + es), O.slice(k1 * es, k1 * es + es), f]; };
const poseAt = (time) => { restPose();
  for (const ch of take.listChannels()) { const o = target(ch); if (!o) continue; const s = ch.getSampler(), path = ch.getTargetPath();
    const es = path === 'rotation' ? 4 : 3, [x, y, f] = sample(s.getInput().getArray(), s.getOutput().getArray(), es, time);
    if (path === 'rotation') o.quaternion.fromArray(x).slerp(new THREE.Quaternion().fromArray(y), f);
    else if (path === 'translation') o.position.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f);
    else if (path === 'scale') o.scale.fromArray(x).lerp(new THREE.Vector3().fromArray(y), f); }
  scene.updateMatrixWorld(true); };
const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$', 'i'); for (const o of map.values()) if (re.test(o.name)) return o; return null; };
const mainJoint = (pr, v) => { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = pr.wt[v * 4 + k]; if (w > bw) { bw = w; best = pr.jn[v * 4 + k]; } } return pr.joints[best] ? pr.joints[best].name.replace(/^mixamorig:?/, '') : ''; };
const W = new THREE.Vector3(), E = new THREE.Vector3(), H = new THREE.Vector3(), S0 = new THREE.Vector3(), S1 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
/* how deep the side's arm lies in the rest of the body at the pose now (the deepest point, and how many are in past 5 mm) */
function armDepth(pr, side, P) {
  const isArm = (nm) => new RegExp('^' + side + '(Arm|ForeArm|Hand.*)$').test(nm);
  const up = bone(side + 'Arm'), fo = bone(side + 'ForeArm'); up.getWorldPosition(S0); fo.getWorldPosition(E);
  const d1 = new THREE.Vector3().subVectors(E, S0), l2 = d1.lengthSq();
  const body = [], arm = [];
  /* (a body point lying on the arm's own surface is its sleeve, weighted to the chest by the rig: a short sleeve wraps the
     upper arm, and an arm is always "inside" its own sleeve. Such points, within SLEEVE of the arm's own bones, are left out
     of the body, so what is read is the arm against the chest's side, its belly and its hip) */
  const hd = bone(side + 'Hand'), Hd = new THREE.Vector3(); hd.getWorldPosition(Hd);
  const segD = (x, y, z, A, B) => { const ax = B.x - A.x, ay = B.y - A.y, az = B.z - A.z, l = ax * ax + ay * ay + az * az || 1;
    const u = Math.max(0, Math.min(1, ((x - A.x) * ax + (y - A.y) * ay + (z - A.z) * az) / l)); return Math.hypot(x - A.x - u * ax, y - A.y - u * ay, z - A.z - u * az); };
  const SLEEVE = +(process.env.SLEEVE || 0.065);
  for (let v = 0; v < pr.n; v++) { const nm = pr.mj[v]; if (isArm(nm)) {
      /* (the upper arm's half next to the shoulder left out: an arm meets its body there) */
      if (/Arm$/.test(nm) && !/ForeArm$/.test(nm)) { const u = (P[v * 3] - S0.x) * d1.x + (P[v * 3 + 1] - S0.y) * d1.y + (P[v * 3 + 2] - S0.z) * d1.z; if (u / l2 < 0.5) continue; }
      arm.push(v); }
    else if (!new RegExp('^' + (side === 'Right' ? 'Left' : 'Right') + '(Hand.*)$').test(nm)) {
      const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
      if (SLEEVE > 0 && Math.min(segD(x, y, z, S0, E), segD(x, y, z, E, Hd)) < SLEEVE) continue;
      body.push(v); } }
  /* the body's posed normals (area weighted, from its own triangles) */
  const nrm = new Float32Array(pr.n * 3), isB = new Uint8Array(pr.n); for (const v of body) isB[v] = 1;
  for (let t = 0; t < pr.idx.length; t += 3) { const a = pr.idx[t], b = pr.idx[t + 1], c = pr.idx[t + 2]; if (!(isB[a] && isB[b] && isB[c])) continue;
    const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], vx = P[c * 3] - P[a * 3], vy = P[c * 3 + 1] - P[a * 3 + 1], vz = P[c * 3 + 2] - P[a * 3 + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
  const C = 0.06, Hm = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
  for (const j of body) { const l = Math.hypot(nrm[j * 3], nrm[j * 3 + 1], nrm[j * 3 + 2]); if (!(l > 0)) continue; nrm[j * 3] /= l; nrm[j * 3 + 1] /= l; nrm[j * 3 + 2] /= l;
    const k = ck(Math.floor(P[j * 3] / C), Math.floor(P[j * 3 + 1] / C), Math.floor(P[j * 3 + 2] / C)); let cl = Hm.get(k); if (!cl) Hm.set(k, cl = []); cl.push(j); }
  let deep = -1, n5 = 0, n0 = 0, where = null;
  for (const v of arm) { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], cx = Math.floor(x / C), cy = Math.floor(y / C), cz = Math.floor(z / C);
    let best = -1, bd = C * C;
    for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cl = Hm.get(ck(cx + ox, cy + oy, cz + oz)); if (!cl) continue;
      for (const j of cl) { const dx = x - P[j * 3], dy = y - P[j * 3 + 1], dz = z - P[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
    if (best < 0) continue;
    const depth = -((x - P[best * 3]) * nrm[best * 3] + (y - P[best * 3 + 1]) * nrm[best * 3 + 1] + (z - P[best * 3 + 2]) * nrm[best * 3 + 2]);
    if (depth > 0) n0++; if (depth > 0.005) n5++; if (depth > deep) { deep = depth; where = pr.mj[v] + '/' + pr.mj[best]; } }
  return { deep, n0, n5, arm: arm.length, where };
}
/* the swing: the upper arm turned about the world's upright through its shoulder by `deg`, the way that takes the elbow from
   the spine (the hips to the neck) */
function swing(side, deg) {
  const up = bone(side + 'Arm'), fo = bone(side + 'ForeArm'), hips = bone('Hips'), neck = bone('Neck') || bone('Spine02') || bone('Spine2');
  up.getWorldPosition(S0); fo.getWorldPosition(E); hips.getWorldPosition(S1); neck.getWorldPosition(H);
  const sp = new THREE.Vector3().subVectors(H, S1).normalize();
  const off = (p) => { const r = new THREE.Vector3().subVectors(p, S1); r.addScaledVector(sp, -r.dot(sp)); return r.length(); };
  const q = new THREE.Quaternion().setFromAxisAngle(UP, THREE.MathUtils.degToRad(1)), e2 = E.clone().sub(S0).applyQuaternion(q).add(S0);
  const sign = off(e2) > off(E) ? 1 : -1;
  const qw = new THREE.Quaternion().setFromAxisAngle(UP, THREE.MathUtils.degToRad(deg * sign));
  const pq = new THREE.Quaternion(), bq = new THREE.Quaternion(); up.parent.getWorldQuaternion(pq); up.getWorldQuaternion(bq);
  bq.premultiply(qw); up.quaternion.copy(pq.invert().multiply(bq)); scene.updateMatrixWorld(true);
  return sign;
}
for (const pr of prims) { pr.mj = Array.from({ length: pr.n }, (_, v) => mainJoint(pr, v)); }
const pr = prims.reduce((a, b) => (b.n > a.n ? b : a));
console.log(`${FILE} (${pr.n} points) · ${TAKE} at ${TS.join(', ')} s · clear by ${GAP * 1000} mm`);
for (const side of SIDES) {
  let need = 0;
  for (const t of TS) {
    poseAt(t); const P0 = skinned(pr), d0 = armDepth(pr, side, P0);
    let th = 0, d = d0, sign = 0;
    while (d.deep > -GAP && th < 30) { th += 0.5; poseAt(t); sign = swing(side, th); d = armDepth(pr, side, skinned(pr)); }
    need = Math.max(need, th);
    console.log(`  ${side} at ${t.toFixed(2)}s: deepest ${(d0.deep * 100).toFixed(1)} cm in (${d0.n5} points past 5 mm, ${d0.n0} in, of ${d0.arm}; ${d0.where}) · clear at a swing of ${th.toFixed(1)} deg (sign ${sign}) -> ${(d.deep * 100).toFixed(1)} cm`);
  }
  console.log(`  ${side}: THE SWING THAT CLEARS EVERY MOMENT: ${need.toFixed(1)} deg`);
}
