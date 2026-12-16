/* v32.0 (R77/R81, 16 Dec 2026): A TAKE OF A BODY'S NEW RIG, MOVED ONTO THE SAME BODY'S OLD RIG IN WORLD SPACE.
 *
 * Meshy keeps a rig three days. Four of episode 5 chapter 4's people (Lily, Desmond, Ravi, Mala) wear bodies built on rigs
 * Meshy no longer has, so a take for them is bought on a NEW rig of the SAME model (meshy.py MODEL_FILE). The new rig is
 * not the old one: Meshy places the joints again, a few millimetres and up to nine degrees apart (tools/probes/rigcmp.mjs),
 * and a take laid on the old bones BY NAME would turn each bone through the new rig's numbers from the old rig's rest: a
 * hand nine degrees off at the wrist. So the take is moved the way tools/retarget.mjs moves one (v5.20), in WORLD space,
 * the only frame the two rigs share:
 *
 *   Dw(t) = Ws(t) · Wsb⁻¹       the turn each bone of the new rig makes from its own rest, in the world
 *   Wt(t) = Dw(t) · Wtb         the same turn from the old rig's rest
 *   Rt(t) = Wtp(t)⁻¹ · Wt(t)    back to the old bone's local, under its parent's already-moved turn
 *
 * so the body, skinned to its old bones, turns through Meshy's take as it would on Meshy's new rig. Bones are walked
 * parents first. The old rig keeps its own bone lengths (every bone's translation its own rest) and its scale; the hips'
 * travel is the new rig's travel from ITS rest, scaled by the two rigs' measured hip heights (never assumed), laid from the
 * old rig's rest. Both rests are each file's own skeleton as it stands (its nodes' own turn and place: the pose its skin
 * was bound in, checked against its inverse bind matrices where the file has a skin, and reported).
 *
 *   node tools/rigmove.mjs <take.glb> <newrig.glb> <oldrig.glb> <out.glb> [<take name in out>]
 *     take.glb   the take on the new rig (a Meshy file, or tools/mergetakes.mjs strip's)
 *     newrig.glb the new rig (its skeleton's rest)
 *     oldrig.glb a file with the old skeleton (the old rigged file, or the game's own body: the same bones)
 *     out.glb    the old skeleton's bones and the moved take, nothing else (for tools/mergetakes.mjs merge)
 *
 * Nothing here touches a mesh, a picture or a weight. tools/probes/rigmovecheck.mjs measures the result against Meshy's
 * own: the same body skinned on the new rig with the take as it came. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import * as THREE from 'three';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [takeP, newP, oldP, outP, nameArg] = process.argv.slice(2);
if (!outP) { console.error('usage: node tools/rigmove.mjs <take.glb> <newrig.glb> <oldrig.glb> <out.glb> [name]'); process.exit(2); }
const die = (m) => { console.error('rigmove: ' + m); process.exit(1); };

const take = await io.read(takeP), newRig = await io.read(newP), old = await io.read(oldP);
const anim = take.getRoot().listAnimations()[0]; if (!anim) die('no take in ' + takeP);
const parents = (doc) => { const m = new Map(); for (const n of doc.getRoot().listNodes()) for (const c of n.listChildren()) m.set(c, n); return m; };
const jointsOf = (doc) => { const s = doc.getRoot().listSkins()[0]; return s ? s.listJoints() : doc.getRoot().listNodes().filter(n => !n.getMesh()); };
const byName = (list) => new Map(list.map(n => [n.getName(), n]));
const restLocal = (n) => new THREE.Matrix4().compose(new THREE.Vector3(...n.getTranslation()), new THREE.Quaternion(...n.getRotation()), new THREE.Vector3(...n.getScale()));
/* each node's world matrix at rest, from the scene root through its parents */
function restWorld(doc) { const P = parents(doc), W = new Map();
  const w = (n) => { if (W.has(n)) return W.get(n); const p = P.get(n), m = restLocal(n); if (p) m.premultiply(w(p)); W.set(n, m); return m; };
  for (const n of doc.getRoot().listNodes()) w(n); return { W, P }; }
const NEW = restWorld(newRig), OLD = restWorld(old);
const newJ = byName(jointsOf(newRig)), oldJ = byName(jointsOf(old));
const takeN = byName(take.getRoot().listNodes());
const names = [...oldJ.keys()].filter(n => newJ.has(n));
const lost = [...oldJ.keys()].filter(n => !newJ.has(n));
if (!names.length) die('the two rigs share no bone');
if (lost.length) console.log('rigmove: bones of the old rig the new one lacks (held at their rest): ' + lost.join(', '));
/* the rest each file's skin was bound in, against its nodes' own (a file whose nodes stand elsewhere than its bind would move
   the body from the wrong place) */
function bindCheck(doc, R, label) {
  const s = doc.getRoot().listSkins()[0]; if (!s) return;
  const J = s.listJoints(), ibm = s.getInverseBindMatrices().getArray(), mesh = doc.getRoot().listNodes().find(n => n.getSkin() === s);
  const MW = mesh ? R.W.get(mesh) : new THREE.Matrix4();
  let worst = 0, wn = '';
  J.forEach((j, i) => { const bind = new THREE.Matrix4().fromArray(ibm.slice(i * 16, i * 16 + 16)).invert().premultiply(MW);
    const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    bind.decompose(v, q1, sc); R.W.get(j).decompose(v, q2, sc); const a = q1.angleTo(q2) * 180 / Math.PI; if (a > worst) { worst = a; wn = j.getName(); } });
  console.log(`rigmove: ${label}: its nodes' rest against its skin's bind: ${worst.toFixed(3)} degrees at most (${wn || '-'})`);
}
bindCheck(newRig, NEW, 'new rig'); bindCheck(old, OLD, 'old rig');

/* the take's tracks, by bone */
const tracks = new Map();
let times = null;
for (const c of anim.listChannels()) { const n = c.getTargetNode(); if (!n) continue; const nm = n.getName();
  if (!tracks.has(nm)) tracks.set(nm, {}); const s = c.getSampler();
  tracks.get(nm)[c.getTargetPath()] = { t: s.getInput().getArray(), v: s.getOutput().getArray(), interp: s.getInterpolation() };
  const t = s.getInput().getArray(); if (!times || t.length > times.length) times = t; }
const samp = (tr, t, n) => { const T = tr.t; let i = 0; while (i < T.length - 2 && T[i + 1] <= t) i++;
  const k = Math.max(0, Math.min(1, (t - T[i]) / Math.max(1e-9, T[i + 1] - T[i]))), a = [];
  for (let j = 0; j < n; j++) a.push(tr.v[i * n + j] * (1 - k) + tr.v[(i + 1) * n + j] * k);
  if (n === 4) { if (tr.v[i * 4] * tr.v[(i + 1) * 4] + tr.v[i * 4 + 1] * tr.v[(i + 1) * 4 + 1] + tr.v[i * 4 + 2] * tr.v[(i + 1) * 4 + 2] + tr.v[i * 4 + 3] * tr.v[(i + 1) * 4 + 3] < 0) {
      const q1 = new THREE.Quaternion().fromArray(tr.v, i * 4), q2 = new THREE.Quaternion().fromArray(tr.v, (i + 1) * 4); q1.slerp(q2, k); return q1.toArray(); }
    const l = Math.hypot(...a); return a.map(x => x / l); }
  return a; };
/* the new rig posed by the take at time t: every node's world matrix (a node with no track stands at its rest) */
const NP = parents(newRig);
function posedNew(t) { const W = new Map();
  const w = (n) => { if (W.has(n)) return W.get(n); const p = NP.get(n), tr = tracks.get(n.getName()) || {};
    const T = tr.translation ? samp(tr.translation, t, 3) : n.getTranslation(), R = tr.rotation ? samp(tr.rotation, t, 4) : n.getRotation(), S = tr.scale ? samp(tr.scale, t, 3) : n.getScale();
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...T), new THREE.Quaternion(...R), new THREE.Vector3(...S)); if (p) m.premultiply(w(p)); W.set(n, m); return m; };
  for (const n of newRig.getRoot().listNodes()) w(n); return W; }
const rotOf = (m) => { const q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(); m.decompose(v, q, s); return q; };
/* the hips' travel: the new rig's hips from its rest, scaled by the hips' heights (each in its own parent's frame) */
const hipsName = names.find(n => /^(mixamorig:?)?Hips$/.test(n)) || names[0];
const newHips = newJ.get(hipsName), oldHips = oldJ.get(hipsName);
const hipK = Math.abs(oldHips.getTranslation()[1]) / Math.max(1e-6, Math.abs(newHips.getTranslation()[1]));
console.log(`rigmove: the hips' heights at rest ${oldHips.getTranslation()[1].toFixed(3)} (old) and ${newHips.getTranslation()[1].toFixed(3)} (new): travel scaled by ${hipK.toFixed(4)}`);
/* the old rig's bones in hierarchy order (parents first) */
const OP = OLD.P, order = [];
{ const seen = new Set(); const visit = (n) => { if (seen.has(n)) return; const p = OP.get(n); if (p && oldJ.get(p.getName()) === p) visit(p); seen.add(n); order.push(n); };
  for (const nm of names) visit(oldJ.get(nm)); }
const N = times.length, outR = new Map(), outT = new Map();
for (const n of order) { outR.set(n.getName(), new Float32Array(N * 4)); }
const hipsT = new Float32Array(N * 3);
for (let f = 0; f < N; f++) {
  const t = times[f], WS = posedNew(t), WT = new Map();
  for (const n of order) {
    const nm = n.getName(), sj = newJ.get(nm);
    const Ws = rotOf(WS.get(sj)), Wsb = rotOf(NEW.W.get(sj)), Wtb = rotOf(OLD.W.get(n));
    const Wt = Ws.clone().multiply(Wsb.clone().invert()).multiply(Wtb);
    const p = OP.get(n), Wtp = p ? (WT.has(p.getName()) ? WT.get(p.getName()) : rotOf(OLD.W.get(p))) : new THREE.Quaternion();
    const Rt = Wtp.clone().invert().multiply(Wt).normalize();
    WT.set(nm, Wt);
    const a = outR.get(nm); a[f * 4] = Rt.x; a[f * 4 + 1] = Rt.y; a[f * 4 + 2] = Rt.z; a[f * 4 + 3] = Rt.w;
    /* (each frame's quaternion on the same side as the last, so the track never turns the long way between two keys) */
    if (f > 0 && a[f * 4] * a[f * 4 - 4] + a[f * 4 + 1] * a[f * 4 - 3] + a[f * 4 + 2] * a[f * 4 - 2] + a[f * 4 + 3] * a[f * 4 - 1] < 0) for (let k = 0; k < 4; k++) a[f * 4 + k] = -a[f * 4 + k];
  }
  const tr = tracks.get(hipsName) || {}, Ts = tr.translation ? samp(tr.translation, t, 3) : newHips.getTranslation(), Ts0 = newHips.getTranslation(), Tt0 = oldHips.getTranslation();
  for (let k = 0; k < 3; k++) hipsT[f * 3 + k] = Tt0[k] + (Ts[k] - Ts0[k]) * hipK;
}
/* the out file: the old skeleton's nodes alone, and the moved take on them */
for (const m of old.getRoot().listMeshes()) m.dispose();
for (const s of old.getRoot().listSkins()) s.dispose();
for (const a of old.getRoot().listAnimations()) a.dispose();
const buf = old.getRoot().listBuffers()[0] || old.createBuffer();
const A = old.createAnimation(nameArg || anim.getName());
const acc = (arr, type) => old.createAccessor().setType(type).setArray(arr).setBuffer(buf);
const tAcc = acc(new Float32Array(times), 'SCALAR');
for (const n of order) {
  const nm = n.getName(), ch = (path, arr, type) => { const s = old.createAnimationSampler().setInput(tAcc).setOutput(acc(arr, type)).setInterpolation('LINEAR'); A.addSampler(s); A.addChannel(old.createAnimationChannel().setTargetNode(n).setTargetPath(path).setSampler(s)); };
  ch('rotation', outR.get(nm), 'VEC4');
  if (n === oldHips) ch('translation', hipsT, 'VEC3');
  else { const T = new Float32Array(N * 3), r = n.getTranslation(); for (let f = 0; f < N; f++) { T[f * 3] = r[0]; T[f * 3 + 1] = r[1]; T[f * 3 + 2] = r[2]; } ch('translation', T, 'VEC3'); }
  { const S = new Float32Array(N * 3), r = n.getScale(); for (let f = 0; f < N; f++) { S[f * 3] = r[0]; S[f * 3 + 1] = r[1]; S[f * 3 + 2] = r[2]; } ch('scale', S, 'VEC3'); }
}
await old.transform(prune({ keepLeaves: true }));
await io.write(outP, old);
console.log(`rigmove: wrote ${outP}: "${A.getName()}" on ${order.length} bones, ${N} keys over ${times[N - 1].toFixed(3)} s`);
