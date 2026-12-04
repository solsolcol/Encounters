/* v30.0 · masters/v30.0/people/bodyfk.mjs · A BODY'S TAKES MEASURED ON ITS OWN SKIN, from the file, no browser (helper CAST,
   4 Dec 2026). jointscan, feetscan and headturn read a chapter's cast in the page; Darren is not cast in e5c2 yet (WORDS
   is building its skeleton), so this reads what they read straight from his rig and his takes, to be read again in the page
   when PLAY and FILMS cast him (the coordinator's CP9.3). Each take of <body.glb> (a rigged body with its takes merged) is
   posed at N moments (forward kinematics from the file's rest pose and its channels; linear-blend skinning of every point
   by its four joints and the skin's inverse bind matrices), in metres, the body's floor at y 0 as the bind stands it:
     HEAD     the face's turn against the chest (yaw + to his left, pitch + up), the face's direction taken from the bind
              (his front, +z) and carried by the head bone; the chest's by the top spine bone (headturn's reading)
     HIPS     travel and top speed; the head's too (a take measured as a motion)
     ELBOW    the fold (0 straight); past 145 is past a real elbow
     KNEE     the fold, and BACKWARD (the shin bent forward of the thigh's line toward his front)
     WRIST    the hand's turn against the forearm since the bind (total degrees); the bind is his A pose, wrists straight
     FOREARM  the hand bone's twist about the forearm since the bind (a palm wrung round)
     PALM     the palm's facing against straight down (the bind's palm normal: the smallest spread of the hand's points,
              signed to face the floor), and its gap to the thigh's top under it (+ above, - sunk in), for a seated rest
     FEET     the lowest point of the skin that rides each foot (half its weight or more on the foot or toe bone)
   No finger is measured: his rig has no finger bones (R45/R46); his fingers are as the model made them, in every take.
     node masters/v30.0/people/bodyfk.mjs <body.glb> [N=24] [take-substring] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [file, nArg, only] = process.argv.slice(2);
const N = +(nArg || 24);
const doc = await io.read(file), root = doc.getRoot();
const nodes = root.listNodes(), idx = new Map(nodes.map((n, i) => [n, i]));
const parent = new Array(nodes.length).fill(-1);
nodes.forEach((n, i) => n.listChildren().forEach(c => { parent[idx.get(c)] = i; }));
const order = []; const seen = new Set();
const visit = (i) => { if (seen.has(i)) return; if (parent[i] >= 0) visit(parent[i]); seen.add(i); order.push(i); };
nodes.forEach((_, i) => visit(i));
const byName = n => nodes.findIndex(x => x.getName() === n);
const skin = root.listSkins()[0], joints = skin.listJoints().map(j => idx.get(j));
const ibm = skin.getInverseBindMatrices().getArray();
const prim = root.listMeshes()[0].listPrimitives()[0];
const POS = prim.getAttribute('POSITION').getArray(), J = prim.getAttribute('JOINTS_0').getArray(), Wt = prim.getAttribute('WEIGHTS_0').getArray();
const NV = POS.length / 3;
const jn = joints.map(i => nodes[i].getName());
const ji = n => jn.indexOf(n);
const B = {}; for (const n of ['Hips', 'Spine', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase', 'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase']) B[n] = byName(n);
// each point's main joint and its share on a set of joints
const share = (v, set) => { let s = 0; for (let k = 0; k < 4; k++) if (set.has(J[4 * v + k])) s += Wt[4 * v + k]; return s; };
const setOf = (...names) => new Set(names.map(ji));
const groups = {
  footL: [...Array(NV).keys()].filter(v => share(v, setOf('LeftFoot', 'LeftToeBase')) >= 0.5),
  footR: [...Array(NV).keys()].filter(v => share(v, setOf('RightFoot', 'RightToeBase')) >= 0.5),
  handL: [...Array(NV).keys()].filter(v => share(v, setOf('LeftHand')) >= 0.5),
  handR: [...Array(NV).keys()].filter(v => share(v, setOf('RightHand')) >= 0.5),
  thighL: [...Array(NV).keys()].filter(v => share(v, setOf('LeftUpLeg')) >= 0.5),
  thighR: [...Array(NV).keys()].filter(v => share(v, setOf('RightUpLeg')) >= 0.5),
};
const sampleCh = (ch, t) => { const inp = ch.getSampler().getInput().getArray(), out = ch.getSampler().getOutput().getArray(), k = ch.getTargetPath() === 'rotation' ? 4 : 3;
  let i = 0; while (i < inp.length - 1 && inp[i + 1] <= t) i++;
  if (i >= inp.length - 1 || t <= inp[0]) { const j = t <= inp[0] ? 0 : inp.length - 1; return Array.from(out.slice(j * k, j * k + k)); }
  const u = (t - inp[i]) / Math.max(1e-6, inp[i + 1] - inp[i]);
  if (k === 4) { const a = new THREE.Quaternion().fromArray(out, i * 4), b = new THREE.Quaternion().fromArray(out, (i + 1) * 4); return a.slerp(b, u).toArray(); }
  return [0, 1, 2].map(c => out[i * 3 + c] * (1 - u) + out[(i + 1) * 3 + c] * u); };
const pose = (anim, t) => {
  const L = nodes.map(n => ({ t: n.getTranslation().slice(), r: n.getRotation().slice(), s: n.getScale().slice() }));
  if (anim) for (const ch of anim.listChannels()) { const i = idx.get(ch.getTargetNode()); if (i == null) continue; const p = ch.getTargetPath();
    if (p === 'rotation') L[i].r = sampleCh(ch, t); else if (p === 'translation') L[i].t = sampleCh(ch, t); else if (p === 'scale') L[i].s = sampleCh(ch, t); }
  const W = new Array(nodes.length);
  for (const i of order) { const m = new THREE.Matrix4().compose(new THREE.Vector3(...L[i].t), new THREE.Quaternion(...L[i].r), new THREE.Vector3(...L[i].s));
    W[i] = parent[i] >= 0 ? new THREE.Matrix4().multiplyMatrices(W[parent[i]], m) : m; }
  return W;
};
const skinMats = W => joints.map((ni, k) => new THREE.Matrix4().multiplyMatrices(W[ni], new THREE.Matrix4().fromArray(ibm, 16 * k)));
const pointAt = (S, v, out) => { out.set(0, 0, 0); const p = new THREE.Vector3(POS[3 * v], POS[3 * v + 1], POS[3 * v + 2]), q = new THREE.Vector3();
  for (let k = 0; k < 4; k++) { const w = Wt[4 * v + k]; if (!w) continue; q.copy(p).applyMatrix4(S[J[4 * v + k]]); out.addScaledVector(q, w); } return out; };
const posOf = (W, i) => new THREE.Vector3().setFromMatrixPosition(W[i]);
const rotOf = (W, i) => { const q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); W[i].decompose(p, q, s); return q; };
const deg = r => +(r * 180 / Math.PI).toFixed(1);
// the bind (the rest pose of the file's nodes, no take)
const W0 = pose(null, 0), S0 = skinMats(W0);
const tmp = new THREE.Vector3();
const palmN0 = {};
for (const side of ['L', 'R']) {        // the palm's normal at the bind: the hand's points' smallest spread, signed to the floor
  const vs = groups['hand' + side].map(v => pointAt(S0, v, new THREE.Vector3()));
  const c = vs.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / vs.length);
  const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const v of vs) { const d = [v.x - c.x, v.y - c.y, v.z - c.z]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) C[a][b] += d[a] * d[b]; }
  // power iteration on (tr*I - C) for the smallest axis
  const tr = C[0][0] + C[1][1] + C[2][2]; let x = new THREE.Vector3(0.3, -1, 0.2);
  for (let it = 0; it < 200; it++) { const y = new THREE.Vector3(tr * x.x - (C[0][0] * x.x + C[0][1] * x.y + C[0][2] * x.z), tr * x.y - (C[1][0] * x.x + C[1][1] * x.y + C[1][2] * x.z), tr * x.z - (C[2][0] * x.x + C[2][1] * x.y + C[2][2] * x.z)); x = y.normalize(); }
  if (x.y > 0) x.negate();
  palmN0[side] = x;
}
const q0 = {}; for (const n in B) q0[n] = rotOf(W0, B[n]);
const bindFloor = Math.min(...groups.footL.concat(groups.footR).map(v => pointAt(S0, v, tmp).y));
console.log(`== ${file}: ${NV} points, ${jn.length} joints, bind floor ${bindFloor.toFixed(3)} m; palm normals at the bind L ${palmN0.L.toArray().map(x => x.toFixed(2))} R ${palmN0.R.toArray().map(x => x.toFixed(2))}`);
const foldAt = (W, a, b, c) => { const A = posOf(W, B[a]), Bp = posOf(W, B[b]), C = posOf(W, B[c]); return 180 - A.sub(Bp).angleTo(C.sub(Bp)) * 180 / Math.PI; };
for (const anim of root.listAnimations()) {
  if (only && !anim.getName().includes(only)) continue;
  if (/clip0/.test(anim.getName())) continue;
  let dur = 0; for (const ch of anim.listChannels()) { const a = ch.getSampler().getInput().getArray(); dur = Math.max(dur, a[a.length - 1]); }
  console.log(`## ${anim.getName()} ${dur.toFixed(2)} s`);
  const st = { yaw: [1e9, -1e9], pitch: [1e9, -1e9], elbow: 0, kneeBack: 0, wrist: [0, 0], twist: [0, 0], palmDown: [180, 180, 0, 0], gap: [1e9, 1e9, -1e9, -1e9], feet: [1e9, -1e9], head: 0, hips: 0, vh: 0, vp: 0 };
  let pH = null, pP = null, pt = 0;
  for (let k = 0; k <= N; k++) {
    const t = dur * k / N, W = pose(anim, t), S = skinMats(W);
    // the face against the chest
    const face = new THREE.Vector3(0, 0, 1).applyQuaternion(rotOf(W, B.Head).multiply(q0.Head.clone().invert()));
    const qc = rotOf(W, B.Spine).multiply(q0.Spine.clone().invert());
    const f = face.clone().applyQuaternion(qc.clone().invert());
    const yaw = deg(Math.atan2(f.x, f.z)), pitch = deg(Math.asin(Math.max(-1, Math.min(1, f.y))));
    const wp = deg(Math.asin(Math.max(-1, Math.min(1, face.y)))); st.wp = [Math.min(st.wp?.[0] ?? 1e9, wp), Math.max(st.wp?.[1] ?? -1e9, wp)];
    st.yaw = [Math.min(st.yaw[0], yaw), Math.max(st.yaw[1], yaw)]; st.pitch = [Math.min(st.pitch[0], pitch), Math.max(st.pitch[1], pitch)];
    const h = posOf(W, B.Head), hp = posOf(W, B.Hips);
    if (pH) { st.head += h.distanceTo(pH); st.hips += hp.distanceTo(pP); st.vh = Math.max(st.vh, h.distanceTo(pH) / (t - pt)); st.vp = Math.max(st.vp, hp.distanceTo(pP) / (t - pt)); }
    pH = h; pP = hp; pt = t;
    const el = [foldAt(W, 'LeftArm', 'LeftForeArm', 'LeftHand'), foldAt(W, 'RightArm', 'RightForeArm', 'RightHand')];
    st.elbow = Math.max(st.elbow, ...el);
    // knee backward: the shin's direction against the thigh's, in the plane of his front (the hips' +z carried by the hips)
    const front = new THREE.Vector3(0, 0, 1).applyQuaternion(rotOf(W, B.Hips).multiply(q0.Hips.clone().invert()));
    for (const s of ['Left', 'Right']) { const hip = posOf(W, B[s + 'UpLeg']), kn = posOf(W, B[s + 'Leg']), an = posOf(W, B[s + 'Foot']);
      const th = kn.clone().sub(hip).normalize(), sh = an.clone().sub(kn).normalize();
      const bendFwd = sh.clone().sub(th).dot(front);            // a real knee bends the shin BACK (negative)
      if (bendFwd > 0.05) st.kneeBack = Math.max(st.kneeBack, deg(th.angleTo(sh))); }
    ['L', 'R'].forEach((side, si) => { const s = side === 'L' ? 'Left' : 'Right';
      const qf = rotOf(W, B[s + 'ForeArm']).multiply(q0[s + 'ForeArm'].clone().invert()), qh = rotOf(W, B[s + 'Hand']).multiply(q0[s + 'Hand'].clone().invert());
      const rel = qf.clone().invert().multiply(qh); const ang = 2 * Math.acos(Math.min(1, Math.abs(rel.w)));
      st.wrist[si] = Math.max(st.wrist[si], deg(ang));
      // twist of the forearm along its own line since the bind: the forearm's delta about its bone axis
      const ax = posOf(W0, B[s + 'Hand']).sub(posOf(W0, B[s + 'ForeArm'])).normalize();
      const qa = rotOf(W, B[s + 'ForeArm']).multiply(q0[s + 'ForeArm'].clone().invert()), qu = rotOf(W, B[s + 'Arm']).multiply(q0[s + 'Arm'].clone().invert());
      const rf = qu.clone().invert().multiply(qa); const axL = ax.clone(); const tw = 2 * Math.atan2(new THREE.Vector3(rf.x, rf.y, rf.z).dot(axL), rf.w);
      st.twist[si] = Math.max(st.twist[si], Math.abs(deg(tw)) > 180 ? 360 - Math.abs(deg(tw)) : Math.abs(deg(tw)));
      const pn = palmN0[side].clone().applyQuaternion(qh); const down = deg(pn.angleTo(new THREE.Vector3(0, -1, 0)));
      st.palmDown[si] = Math.min(st.palmDown[si], down); st.palmDown[si + 2] = Math.max(st.palmDown[si + 2], down);
      // the palm over the thigh: the hand's lowest points against the thigh's top under them (2 cm cells)
      const hv = groups['hand' + side].map(v => pointAt(S, v, new THREE.Vector3()));
      const tv = groups['thigh' + side].map(v => pointAt(S, v, new THREE.Vector3()));
      const top = new Map(); for (const p of tv) { const key = Math.round(p.x / 0.02) + ',' + Math.round(p.z / 0.02); top.set(key, Math.max(top.get(key) ?? -1e9, p.y)); }
      let g = 1e9; for (const p of hv) { const tt = top.get(Math.round(p.x / 0.02) + ',' + Math.round(p.z / 0.02)); if (tt != null) g = Math.min(g, p.y - tt); }
      if (g < 1e8) { st.gap[si] = Math.min(st.gap[si], g); st.gap[si + 2] = Math.max(st.gap[si + 2], g); }
    });
    const fl = Math.min(...groups.footL.concat(groups.footR).map(v => pointAt(S, v, tmp).y));
    st.feet = [Math.min(st.feet[0], fl), Math.max(st.feet[1], fl)];
    if (k % Math.max(1, Math.round(N / 6)) === 0) console.log(`  ${t.toFixed(2).padStart(5)}s face yaw ${yaw} pitch ${pitch} (world ${wp}); elbows ${el.map(x => x.toFixed(0))}; head y ${h.y.toFixed(2)} hips y ${hp.y.toFixed(2)}; lowest sole ${fl.toFixed(3)}`);
  }
  const g = x => x > 1e8 || x < -1e8 ? 'not over a thigh' : (x * 100).toFixed(1) + ' cm';
  console.log(`  FACE vs chest: yaw ${st.yaw[0]} .. ${st.yaw[1]}, pitch ${st.pitch[0]} .. ${st.pitch[1]} (in the world: pitch ${st.wp[0]} .. ${st.wp[1]}) | head travel ${st.head.toFixed(2)} m (top ${st.vh.toFixed(2)} m/s), hips ${st.hips.toFixed(2)} m (top ${st.vp.toFixed(2)} m/s)`);
  console.log(`  ELBOW fold max ${st.elbow.toFixed(0)} | KNEE backward ${st.kneeBack ? st.kneeBack + ' deg' : 'none'} | WRIST turn max L ${st.wrist[0]} R ${st.wrist[1]} | FOREARM twist max L ${st.twist[0]} R ${st.twist[1]}`);
  console.log(`  PALM from straight down L ${st.palmDown[0]}..${st.palmDown[2]} R ${st.palmDown[1]}..${st.palmDown[3]} | palm over thigh L ${g(st.gap[0])}..${g(st.gap[2])} R ${g(st.gap[1])}..${g(st.gap[3])} | lowest sole ${st.feet[0].toFixed(3)}..${st.feet[1].toFixed(3)} m`);
}
