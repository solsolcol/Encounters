// compare two Meshy rigs joint by joint: local TRS at rest and the inverse bind matrices (scratch, R77)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [a, b] = process.argv.slice(2);
async function rig(p) {
  const d = await io.read(p), s = d.getRoot().listSkins()[0], J = s.listJoints(), ibm = s.getInverseBindMatrices().getArray();
  const out = {}; J.forEach((j, i) => { out[j.getName()] = { t: j.getTranslation(), r: j.getRotation(), s: j.getScale(), ibm: Array.from(ibm.slice(i * 16, i * 16 + 16)) }; });
  return out;
}
const A = await rig(a), B = await rig(b);
const na = Object.keys(A), nb = Object.keys(B);
console.log('joints', na.length, nb.length, 'only in A:', na.filter(n => !B[n]).join(',') || '-', 'only in B:', nb.filter(n => !A[n]).join(',') || '-');
let mt = 0, mr = 0, mi = 0, worst = '';
for (const n of na) { if (!B[n]) continue; const x = A[n], y = B[n];
  const dt = Math.hypot(...x.t.map((v, i) => v - y.t[i]));
  const dot = Math.abs(x.r.reduce((s, v, i) => s + v * y.r[i], 0)), dr = 2 * Math.acos(Math.min(1, dot)) * 180 / Math.PI;
  const di = Math.max(...x.ibm.map((v, i) => Math.abs(v - y.ibm[i])));
  if (dt > mt) { mt = dt; worst = n; } mr = Math.max(mr, dr); mi = Math.max(mi, di);
  if (dt > 0.002 || dr > 0.5) console.log('  ', n, 'dT', (dt * 1000).toFixed(1), 'mm', 'dR', dr.toFixed(2), 'deg');
}
console.log('max dT', (mt * 1000).toFixed(2), 'mm (' + worst + ')', 'max dR', mr.toFixed(3), 'deg', 'max dIBM', mi.toFixed(5));
