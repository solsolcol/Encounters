import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const d = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).read(process.argv[2]), K = 1688 / (2 * Math.tan(25 * Math.PI / 180)), by = {};
for (const n of d.getRoot().listNodes()) { const u = n.getExtras(), m = n.getMesh(); if (!m || !u.k) continue; const t = m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0); (by[u.k] = by[u.k] || []).push([t, u.e, u.g || 1, u.d ? 1 : 0, u.w || 0, u.c / 3]); }
console.log(JSON.stringify(by));
