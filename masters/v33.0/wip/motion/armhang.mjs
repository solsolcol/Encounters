/* armhang.mjs · HOW A BODY'S ARMS HANG IN A STANDING TAKE, read on its own posed skin in plain Node.
     node armhang.mjs <body.glb> <takes.glb[,takes2.glb]> <Take,Take|U+L@t,...> [N=8]
   For each take (or a mix, upper of U on the legs of L held at t seconds): the upper arm's angle off the hanging line (out to the side, and fore and aft), the elbow's bend, the
   hand's turn at the wrist, the nearest the hand comes to the body's own skin (cm; under 0: inside), how much of the arm is inside it, and the hips' width between the hands. */
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; import * as THREE from 'three';
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [BODY, TF, LIST, NA] = process.argv.slice(2), N = +(NA || 8), doc = await io.read(BODY), root = doc.getRoot();
const map = new Map(), byName = new Map(), scene = new THREE.Scene();
const build = (n, parent) => { const o = new THREE.Object3D(); o.name = n.getName(); o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale()); parent.add(o); map.set(n, o); byName.set(n.getName(), o); for (const c of n.listChildren()) build(c, o); };
for (const s of root.listScenes()) for (const n of s.listChildren()) build(n, scene);
const rest = [...map.values()].map(o => [o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]);
/* the skin: every skinned mesh of the file, bound to its joints */
const PARTS = []; for (const n of root.listNodes()) { const m = n.getMesh(), sk = n.getSkin(); if (!m || !sk) continue; const J = sk.listJoints(), I = sk.getInverseBindMatrices(), ibm = J.map((_, i) => new THREE.Matrix4().fromArray(I.getElement(i, [])));
  for (const p of m.listPrimitives()) { const P = p.getAttribute('POSITION'), W = p.getAttribute('WEIGHTS_0'), K = p.getAttribute('JOINTS_0'), X = p.getIndices(), nV = P.getCount(), pos = new Float32Array(nV * 3), w = new Float32Array(nV * 4), k = new Uint16Array(nV * 4), e = [];
    for (let i = 0; i < nV; i++) { P.getElement(i, e); pos.set(e.slice(0, 3), i * 3); W.getElement(i, e); w.set(e.slice(0, 4), i * 4); K.getElement(i, e); k.set(e.slice(0, 4), i * 4); }
    PARTS.push({ pos, w, k, nV, idx: X ? Uint32Array.from(X.getArray()) : null, names: J.map(j => j.getName()), joints: J.map(j => map.get(j)), ibm }); } }
const TAKES = new Map(); for (const f of TF.split(',')) { const d = f === BODY ? doc : await io.read(f); for (const a of d.getRoot().listAnimations()) { const ch = a.listChannels().map(c => ({ n: c.getTargetNode() && c.getTargetNode().getName(), p: c.getTargetPath(), I: c.getSampler().getInput(), O: c.getSampler().getOutput() })).filter(c => c.n && byName.has(c.n));
    for (const c of ch) { c.t = Array.from({ length: c.I.getCount() }, (_, i) => c.I.getScalar(i)); c.v = Array.from({ length: c.O.getCount() }, (_, i) => c.O.getElement(i, [])); } TAKES.set(a.getName(), { ch, d: Math.max(...ch.map(c => c.t[c.t.length - 1])) }); } }
const LOWER = /^(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*))$/, qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), va = new THREE.Vector3(), vb = new THREE.Vector3();
const lay = (T, t, f = () => true) => { for (const c of T.ch) { if (!f(c.n)) continue; const o = byName.get(c.n); let i = 0; while (i < c.t.length - 2 && c.t[i + 1] < t) i++; const j = Math.min(i + 1, c.t.length - 1), u = c.t[j] > c.t[i] ? Math.min(1, Math.max(0, (t - c.t[i]) / (c.t[j] - c.t[i]))) : 0;
    if (c.p === 'rotation') o.quaternion.copy(qa.fromArray(c.v[i])).slerp(qb.fromArray(c.v[j]), u).normalize(); else if (c.p === 'translation') o.position.copy(va.fromArray(c.v[i])).lerp(vb.fromArray(c.v[j]), u); else if (c.p === 'scale') o.scale.copy(va.fromArray(c.v[i])).lerp(vb.fromArray(c.v[j]), u); } };
const W3 = (n) => { const o = byName.get(n); return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); }, deg = 57.29578, ang = (a, b) => a.angleTo(b) * deg;
const D0 = new THREE.Vector3(0, -1, 0);
function read(pose) {
  for (const [o, p, q, s] of rest) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); } pose(); scene.updateMatrixWorld(true);
  /* the body's own frame: up, and its side from the two shoulders */
  const L = W3('LeftArm'), R = W3('RightArm'), side = L.clone().sub(R).setY(0).normalize(), fwd = new THREE.Vector3().crossVectors(side, new THREE.Vector3(0, 1, 0)).normalize();       // (side points to her left)
  const S = {}; for (const s of ['Left', 'Right']) { const sg = s === 'Left' ? 1 : -1, a = W3(s + 'Arm'), e = W3(s + 'ForeArm'), h = W3(s + 'Hand'), u = e.clone().sub(a).normalize(), f = h.clone().sub(e).normalize();
    S[s] = { out: Math.atan2(u.dot(side) * sg, -u.y) * deg, fore: Math.atan2(u.dot(fwd), -u.y) * deg, fout: Math.atan2(f.dot(side) * sg, -f.y) * deg, elbow: ang(u, f), hx: h.clone().sub(L.clone().add(R).multiplyScalar(0.5)).dot(side) * sg * 100 }; }
  /* the posed skin, arms apart from the rest */
  const m = new THREE.Matrix4(), v = new THREE.Vector3(), o = new THREE.Vector3(); let body = [], nrm = [], arm = { Left: [], Right: [] };
  for (const P of PARTS) { const Mx = P.joints.map((j, i) => new THREE.Matrix4().multiplyMatrices(j.matrixWorld, P.ibm[i])), out = new Float32Array(P.nV * 3), dom = new Array(P.nV);
    for (let i = 0; i < P.nV; i++) { o.set(0, 0, 0); let bw = -1, bk = 0; for (let j = 0; j < 4; j++) { const w = P.w[i * 4 + j]; if (!w) continue; v.set(P.pos[i * 3], P.pos[i * 3 + 1], P.pos[i * 3 + 2]).applyMatrix4(Mx[P.k[i * 4 + j]]); o.addScaledVector(v, w); if (w > bw) { bw = w; bk = P.k[i * 4 + j]; } } out.set([o.x, o.y, o.z], i * 3); dom[i] = P.names[bk]; }
    const nn = new Float32Array(P.nV * 3), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); if (P.idx) for (let q = 0; q < P.idx.length; q += 3) { const [x, y, z] = [P.idx[q], P.idx[q + 1], P.idx[q + 2]]; A.fromArray(out, x * 3); B.fromArray(out, y * 3).sub(A); C.fromArray(out, z * 3).sub(A); B.cross(C); for (const t of [x, y, z]) { nn[t * 3] += B.x; nn[t * 3 + 1] += B.y; nn[t * 3 + 2] += B.z; } }
    for (let i = 0; i < P.nV; i++) { const d = dom[i], s = /^Left/.test(d) ? 'Left' : 'Right'; if (/ForeArm|Hand/.test(d)) arm[s].push(out[i * 3], out[i * 3 + 1], out[i * 3 + 2], /Hand/.test(d) ? 1 : 0); else if (!/^(Left|Right)(Arm|Shoulder)$/.test(d)) { body.push(out[i * 3], out[i * 3 + 1], out[i * 3 + 2]); const l = Math.hypot(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]) || 1; nrm.push(nn[i * 3] / l, nn[i * 3 + 1] / l, nn[i * 3 + 2] / l); } } }
  /* nearest body point of every arm point, by a grid of 4 cm */
  const G = new Map(), C = 0.04, key = (x, y, z) => Math.floor(x / C) + ',' + Math.floor(y / C) + ',' + Math.floor(z / C); for (let i = 0; i < body.length; i += 3) { const k = key(body[i], body[i + 1], body[i + 2]); (G.get(k) || G.set(k, []).get(k)).push(i); }
  for (const s of ['Left', 'Right']) { const Q = arm[s]; let near = 99, inside = 0, deep = 0, hn = 99, n = 0; for (let i = 0; i < Q.length; i += 4) { n++; const cx = Math.floor(Q[i] / C), cy = Math.floor(Q[i + 1] / C), cz = Math.floor(Q[i + 2] / C); let bd = 1e9, bi = -1;
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) { const g = G.get((cx + a) + ',' + (cy + b) + ',' + (cz + c)); if (!g) continue; for (const q of g) { const d = (body[q] - Q[i]) ** 2 + (body[q + 1] - Q[i + 1]) ** 2 + (body[q + 2] - Q[i + 2]) ** 2; if (d < bd) { bd = d; bi = q; } } }
      if (bi < 0) continue; const d = Math.sqrt(bd), sd = ((Q[i] - body[bi]) * nrm[bi] + (Q[i + 1] - body[bi + 1]) * nrm[bi + 1] + (Q[i + 2] - body[bi + 2]) * nrm[bi + 2]) < 0 ? -d : d; if (sd < -0.004) { inside++; deep = Math.min(deep, sd); } near = Math.min(near, sd); if (Q[i + 3]) hn = Math.min(hn, sd); }
    Object.assign(S[s], { near: near * 100, hand: hn * 100, inside: 100 * inside / n, deep: deep * 100 }); }
  const head = W3('Head'), hips = W3('Hips'), nk = byName.get('neck') ? W3('neck') : head; S.lean = Math.atan2(nk.clone().sub(hips).dot(fwd), nk.y - hips.y) * deg; S.headFwd = head.clone().sub(hips).dot(fwd) * 100;
  for (const s of ['Left', 'Right']) { const a = W3(s + 'UpLeg'), k = W3(s + 'Leg'), f = W3(s + 'Foot'); S[s].knee = ang(k.clone().sub(a), f.clone().sub(k)); }
  return S;
}
const f1 = (x) => (x == null ? '-' : x.toFixed(1)).padStart(6);
console.log('take                          t    | L: out  fore  fout elbow  hand  arm in% deep | R: out  fore  fout elbow  hand  arm in% deep | hand-to-hand  lean head  knees');
for (const spec of LIST.split(',')) { const mx = spec.match(/^(.+)\+(.+)@([\d.]+)$/), U = TAKES.get(mx ? mx[1] : spec), Lw = mx ? TAKES.get(mx[2]) : null; if (!U || (mx && !Lw)) { console.log(spec, 'NOT THERE; has', [...TAKES.keys()].join(' ')); continue; }
  const A = []; for (let k = 0; k < N; k++) { const t = U.d * (k + 0.5) / N, S = read(() => { if (Lw) { lay(U, t, n => !LOWER.test(n)); lay(Lw, +mx[3], n => LOWER.test(n)); } else lay(U, t); }); A.push(S);
    if (process.env.ALL || k === 0) { const l = S.Left, r = S.Right; console.log(spec.padEnd(28), t.toFixed(2).padStart(5), '|', f1(l.out), f1(l.fore), f1(l.fout), f1(l.elbow), f1(l.hand), f1(l.inside), f1(l.deep), '|', f1(r.out), f1(r.fore), f1(r.fout), f1(r.elbow), f1(r.hand), f1(r.inside), f1(r.deep), '|', f1(l.hx + r.hx), '  ', f1(S.lean), f1(S.headFwd), f1(l.knee), f1(r.knee)); } }
  const rg = (g) => { const v = A.map(g); return Math.min(...v).toFixed(0) + '..' + Math.max(...v).toFixed(0); };
  console.log('   over the take:', 'out L', rg(s => s.Left.out), 'R', rg(s => s.Right.out), '| fore L', rg(s => s.Left.fore), 'R', rg(s => s.Right.fore), '| elbow L', rg(s => s.Left.elbow), 'R', rg(s => s.Right.elbow), '| hand gap L', rg(s => s.Left.hand), 'R', rg(s => s.Right.hand), '| inside% L', rg(s => s.Left.inside), 'R', rg(s => s.Right.inside), '| deep L', rg(s => s.Left.deep), 'R', rg(s => s.Right.deep), '| hands apart', rg(s => s.Left.hx + s.Right.hx), 'cm | knees', rg(s => s.Left.knee), rg(s => s.Right.knee)); }
