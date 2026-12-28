/* tools/takeblend.mjs · A TAKE MADE FROM TWO A BODY ALREADY HAS, WRITTEN INTO ITS OWN FILE (23 Dec 2026, for episode 5 chapter 5: Cheryl stood with her arms held out from her sides
   and her hands bent away from her, and Zavier's fingers were hooked as he walked).
   Meshy's library stands hold a woman's arms 15 to 20 degrees off her sides (Idle_3, and her talk), or hang them straight down through her loose shirt (Idle: 7 cm inside it). Each is
   Meshy's own on her own rig; between the two, by a share, is how she would stand: nothing is bent by a number of ours, both takes are played, one leaned toward the other.
     node tools/takeblend.mjs <in.glb> <out.glb> <recipe> [<recipe> ...]          (in and out may be the same file)
   A recipe:
     New=A~B*0.45:arms       the take A, with the bones of the group moved that share of the way toward the take B, both as they move (B played a whole number of times over A's length,
                             so a take that loops still does)
     New=A+B@0:hand          the take A, with the bones of the group as B holds them at that second, held
     New=A-:fingers          the take A without its turns of the group: those bones stay as the body was modelled
   The groups: arms (shoulder, upper arm, forearm, hand), hand (the hand alone), fingers, hands (both), upper (everything above the hips), lower (the hips, with where they are, and both legs: with `+` only), all.
     A take right above the waist and wrong below it (24 Dec 2026, Cheryl's Tremble: 1.8 s of it with both knees bent 50 degrees, tools/stance.mjs):  Shaken=Tremble+Idle@0:lower
   New may be A's own name: the take is written over (a second run of `+` or `-` changes nothing; `~` onto its own name is refused, it would lean twice).
   Everything else in the file goes through as it is, and is read back and proved so: every mesh, skin, image and other take the same, or nothing is written. */
import { NodeIO, Accessor } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'; import * as THREE from 'three'; import fs from 'node:fs';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [IN, OUT, ...RECIPES] = process.argv.slice(2), die = (m) => { console.error('takeblend: ' + m); process.exit(1); };
if (!IN || !OUT || !RECIPES.length) die('node tools/takeblend.mjs <in.glb> <out.glb> <New=A~B*0.45:arms | New=A+B@0:hand | New=A-:fingers> ...');
const PRE = '(?:mixamorig:?)?', GROUPS = { arms: new RegExp('^' + PRE + '(Left|Right)(Shoulder|Arm|ForeArm|Hand)$'), hand: new RegExp('^' + PRE + '(Left|Right)Hand$'), fingers: new RegExp('^' + PRE + '(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky|_End)'), hands: new RegExp('^' + PRE + '(Left|Right)Hand'), upper: new RegExp('^(?!' + PRE + '(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe)))'), lower: new RegExp('^' + PRE + '(Hips|(Left|Right)(UpLeg|Leg|Foot|ToeBase|Toe_End))$'), all: /./ };
const doc = await io.read(IN), root = doc.getRoot(), buffer = root.listBuffers()[0], ANIM = () => new Map(root.listAnimations().map(a => [a.getName(), a]));
const print = (d) => { const H = []; const num = (a) => { const v = a.getArray(); let h = 2166136261; const b = new Uint8Array(v.buffer, v.byteOffset, v.byteLength); for (let i = 0; i < b.length; i++) h = Math.imul(h ^ b[i], 16777619); return a.getType() + v.constructor.name + v.length + ':' + (h >>> 0); };
  for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) H.push('mesh ' + m.getName() + ' ' + p.listSemantics().sort().map(s => s + num(p.getAttribute(s))).join() + (p.getIndices() ? num(p.getIndices()) : ''));
  for (const s of d.getRoot().listSkins()) H.push('skin ' + s.listJoints().map(j => j.getName()).join() + num(s.getInverseBindMatrices()));
  for (const t of d.getRoot().listTextures()) { const b = t.getImage(); let h = 2166136261; for (let i = 0; i < b.length; i++) h = Math.imul(h ^ b[i], 16777619); H.push('image ' + t.getName() + b.length + ':' + (h >>> 0)); }
  for (const n of d.getRoot().listNodes()) H.push('node ' + n.getName() + [n.getTranslation(), n.getRotation(), n.getScale()].flat().map(v => v.toFixed(6)).join());
  for (const a of d.getRoot().listAnimations()) H.push('take ' + a.getName() + ' ' + a.listChannels().map(c => (c.getTargetNode() ? c.getTargetNode().getName() : '?') + c.getTargetPath() + num(c.getSampler().getInput()) + num(c.getSampler().getOutput())).sort().join()); return H; };
const before = print(doc), touched = new Set(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion();
const times = (c) => { const I = c.getSampler().getInput(); return Array.from({ length: I.getCount() }, (_, i) => I.getScalar(i)); }, lengthOf = (a) => Math.max(...a.listChannels().map(c => { const t = times(c); return t[t.length - 1]; }));
const rotOf = (a) => new Map(a.listChannels().filter(c => c.getTargetPath() === 'rotation' && c.getTargetNode()).map(c => [c.getTargetNode().getName(), c]));
const at = (c, t, q) => { const T = c._T || (c._T = times(c)), O = c.getSampler().getOutput(); let i = 0; while (i < T.length - 2 && T[i + 1] <= t) i++; const j = Math.min(i + 1, T.length - 1), u = T[j] > T[i] ? Math.min(1, Math.max(0, (t - T[i]) / (T[j] - T[i]))) : 0; return q.fromArray(O.getElement(i, [])).normalize().slerp(qc.fromArray(O.getElement(j, [])).normalize(), u); };
/* the numbers written as the file writes its own (a quantised file's rotations are 16 bits each, normalised) */
const write = (vals, like) => { const A = like.getArray(), int = A instanceof Int16Array, out = int ? new Int16Array(vals.length) : new Float32Array(vals.length); for (let i = 0; i < vals.length; i++) out[i] = int ? Math.round(vals[i] * 32767) : vals[i]; return doc.createAccessor().setType('VEC4').setArray(out).setNormalized(int).setBuffer(buffer); };
for (const R of RECIPES) {
  const m = R.match(/^([^=]+)=(.+?)(?:~(.+?)\*([\d.]+)|\+(.+?)@([\d.]+)|(-)):(\w+)$/); if (!m) die('not a recipe: ' + R);
  const [, NEW, AN, B1, W, B2, T0, OFF, G] = m, A = ANIM().get(AN), B = OFF ? A : ANIM().get(B1 || B2), g = GROUPS[G]; if (!A || !B) die(R + ': no take ' + (!A ? AN : B1 || B2) + ' in ' + IN + ' (it has ' + [...ANIM().keys()].join(', ') + ')'); if (!g) die('no such group: ' + G); if (B1 && NEW === AN) die(R + ': ' + AN + ' would lean again at every run; give it a name of its own');
  const dA = lengthOf(A), dB = lengthOf(B), n = Math.max(1, Math.round(dA / dB)), RB = rotOf(B), RA = rotOf(A), old = ANIM().get(NEW), N = doc.createAnimation(NEW); let moved = 0, most = 0, bones = new Set();
  for (const c of A.listChannels()) { const node = c.getTargetNode(), nm = node ? node.getName() : '', s0 = c.getSampler(); let input = s0.getInput(), output = s0.getOutput();
    if (OFF && g.test(nm)) { bones.add(nm); moved++; continue; }
    /* (the lower half brings the hips' own place with it, held: legs that stand under hips let down for bent knees would go through the floor) */
    if (B2 && G === 'lower' && c.getTargetPath() === 'translation' && /Hips$/.test(nm)) { const cb = B.listChannels().find(q => q.getTargetPath() === 'translation' && q.getTargetNode() && q.getTargetNode().getName() === nm); if (!cb) die(R + ': ' + B2 + ' does not say where ' + nm + ' is');
      const S = cb.getSampler(), I = S.getInput(), O = S.getOutput(); let i = 0; while (i < I.getCount() - 1 && I.getScalar(i + 1) <= +T0) i++; const h = O.getElement(i, []), like = s0.getOutput(); bones.add(nm); moved++;
      if (!(like.getArray() instanceof Float32Array) || !(O.getArray() instanceof Float32Array)) die(R + ': the hips\' place is not written in plain numbers here');
      output = doc.createAccessor().setType('VEC3').setArray(new Float32Array([...h, ...h])).setBuffer(buffer); input = doc.createAccessor().setType('SCALAR').setArray(new Float32Array([0, dA])).setBuffer(buffer);
      const s = doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation(s0.getInterpolation()); N.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath('translation').setSampler(s)); continue; }
    if (!OFF && c.getTargetPath() === 'rotation' && g.test(nm) && RB.has(nm)) { bones.add(nm); const T = times(c), v = [];
      if (B1) { for (const t of T) { at(RA.get(nm), t, qa); at(RB.get(nm), (t / dA * n * dB) % dB, qb); most = Math.max(most, qa.angleTo(qb) * +W * 57.3); qa.slerp(qb, +W).normalize(); const L = v.length; if (L && v[L - 4] * qa.x + v[L - 3] * qa.y + v[L - 2] * qa.z + v[L - 1] * qa.w < 0) qa.set(-qa.x, -qa.y, -qa.z, -qa.w); v.push(qa.x, qa.y, qa.z, qa.w); } output = write(v, s0.getOutput()); }
      else { at(RB.get(nm), +T0, qb); for (const t of T) most = Math.max(most, at(RA.get(nm), t, qa).angleTo(qb) * 57.3); for (let k = 0; k < 2; k++) v.push(qb.x, qb.y, qb.z, qb.w); output = write(v, s0.getOutput()); input = doc.createAccessor().setType('SCALAR').setArray(new Float32Array([0, dA])).setBuffer(buffer); }
      moved++; }
    const s = doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation(s0.getInterpolation()); N.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath(c.getTargetPath()).setSampler(s)); }
  /* (a bone B moves and A does not: a finger, say, that A leaves at rest) */
  if (B2) for (const [nm, c] of RB) if (g.test(nm) && !RA.has(nm)) { at(c, +T0, qb); const s = doc.createAnimationSampler().setInput(doc.createAccessor().setType('SCALAR').setArray(new Float32Array([0, dA])).setBuffer(buffer)).setOutput(write([qb.x, qb.y, qb.z, qb.w, qb.x, qb.y, qb.z, qb.w], c.getSampler().getOutput())).setInterpolation('LINEAR'); N.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(c.getTargetNode()).setTargetPath('rotation').setSampler(s)); moved++; bones.add(nm); }
  if (old) { for (const c of old.listChannels()) c.dispose(); for (const s of old.listSamplers()) s.dispose(); old.dispose(); } touched.add(NEW);
  console.log(`${NEW}: ${AN} (${dA.toFixed(2)} s) ${B1 ? 'leaned ' + W + ' of the way to ' + B1 + ' (played ' + n + ' times over it)' : OFF ? 'without its own turns' : 'with ' + B2 + ' at ' + T0 + ' s'} in ${bones.size} bones (${G})${OFF ? '' : '; the furthest any of them moved: ' + most.toFixed(1) + ' degrees'}`);
}
/* what nothing uses now goes; nothing else is touched */
for (const a of root.listAccessors()) if (a.listParents().every(p => p.propertyType === 'Root' || p === buffer || p.propertyType === 'Buffer')) a.dispose();
const bytes = await io.writeBinary(doc), back = print(await io.readBinary(bytes)), keep = (H) => H.filter(l => !(l.startsWith('take ') && [...touched].some(t => l.startsWith('take ' + t + ' ')))).sort().join('\n');
if (keep(before) !== keep(back)) { const a = new Set(keep(back).split('\n')); die('NOTHING WRITTEN: something else in the file would change: ' + keep(before).split('\n').filter(l => !a.has(l)).slice(0, 3).map(l => l.slice(0, 90)).join(' | ')); }
fs.writeFileSync(OUT + '.tmp', bytes); fs.renameSync(OUT + '.tmp', OUT); console.log(`${OUT}: ${(bytes.length / 1024).toFixed(0)} KB (${(fs.statSync(IN).size / 1024).toFixed(0)} before, if another file); everything else in it as it was`);
