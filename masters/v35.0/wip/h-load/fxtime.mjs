/* fxtime.mjs <glb> : how long the list a point takes, whole and by part, and what it makes (a print) */
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; import crypto from 'node:crypto';
const mod = process.env.MOD || '/home/user/Encounters/src/faces/skin.mjs'; const { fxList } = await import(mod);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
for (const f of process.argv.slice(2)) { const d = await io.read(f); for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const T = p.listTargets(); if (!T.length) continue; const n = p.getAttribute('POSITION').getCount(), P = [], N = [];
  if (T.length > 80) continue; for (const t of T) { const a = t.getAttribute('POSITION'), b = t.getAttribute('NORMAL'); P.push({ A: a.getArray(), st: 3, at: 0, m: a.getNormalized() ? 32767 : 0, s: 1 }); N.push(b ? { A: b.getArray(), st: 3, at: 0, m: b.getNormalized() ? 127 : 0, s: 1 } : null); }
  const R = []; let L; for (let k = 0; k < 6; k++) { const t = performance.now(); L = fxList(P, N, n); R.push((performance.now() - t).toFixed(0)); }
  console.log(f.split('/').pop(), m.getName(), 'points', n, 'shapes', T.length, P[0].A.constructor.name, N[0] && N[0].A.constructor.name, 'entries', L.tot, 'ms', R.join(' '), crypto.createHash('sha1').update(Buffer.from(L.data.buffer)).update(Buffer.from(L.off.buffer)).update(Buffer.from(L.sc.buffer)).digest('hex').slice(0, 12)); } }
