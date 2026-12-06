/* v30.0 (R53): a model's box in its own frame, and a body's joints posed by one of its own takes (plain Node, no browser): where a
   car's seats are, where a seated body's hips and feet fall, before either is placed.   node tools/probes/fitmeasure.mjs */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { Vector3, Matrix4 } from 'three';
import { makePoser } from '../gltfpose.mjs';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const A = new URL('../../assets/', import.meta.url).pathname;
async function box(key) {
  const doc = await io.read(A + key + '.glb'), root = doc.getRoot(), poser = makePoser(root); poser.pose(null, 0);
  const mn = new Vector3(1e9, 1e9, 1e9), mx = new Vector3(-1e9, -1e9, -1e9), v = new Vector3();
  for (const n of root.listNodes()) { const m = n.getMesh(); if (!m) continue; const W = poser.world[poser.NI.get(n)];
    for (const p of m.listPrimitives()) { const a = p.getAttribute('POSITION'); const el = []; for (let i = 0; i < a.getCount(); i++) { a.getElement(i, el); v.set(el[0], el[1], el[2]).applyMatrix4(W); mn.min(v); mx.max(v); } } }
  console.log(key, 'min', mn.toArray().map(x => +x.toFixed(3)), 'max', mx.toArray().map(x => +x.toFixed(3)));
}
async function sit(key, take, t = 0) {
  const doc = await io.read(A + key + '.glb'), root = doc.getRoot(), poser = makePoser(root);
  const an = root.listAnimations().find(a => a.getName() === take); poser.pose(an || null, t);
  const pos = (re) => { const n = root.listNodes().find(n => re.test(n.getName())); if (!n) return null; const e = poser.world[poser.NI.get(n)].elements; return [e[12], e[13], e[14]].map(x => +x.toFixed(3)); };
  console.log(key, take, 'hips', pos(/Hips$/), 'head', pos(/Head$/), 'Lfoot', pos(/LeftFoot$/), 'Rfoot', pos(/RightFoot$/), 'Lknee', pos(/LeftLeg$/), 'Lhand', pos(/LeftHand$/));
}
/* (keys named on the command line: only their boxes, `node tools/probes/fitmeasure.mjs w52busstop`; none: the R53 set) */
if (process.argv.length > 2) { for (const k of process.argv.slice(2)) await box(k); }
else {
for (const k of ['e4sedanfar', 'e4suvfar', 'e4truckfar', 'e4moto', 'w3scooter', 'w52bin']) await box(k);
await sit('e4whitem', 'Chair_Sit_Idle_M'); await sit('e4white', 'Chair_Sit_Idle_M');
await sit('e4red', 'Chair_Sit_Idle_M'); await sit('botak', 'Chair_Sit_Idle_M'); await sit('p4amma', 'Sitting_Answering_Questions'); await sit('p4amma', 'wsit');
await sit('staffman', 'Idle_9');
}
