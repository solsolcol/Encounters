// the real 52-channel face capture inside three.js's example, as numbers: times and weights
import { createRequire } from 'module'; import fs from 'fs'; const R = createRequire('/home/user/Encounters/package.json');
const { NodeIO } = R('@gltf-transform/core'); const { ALL_EXTENSIONS } = R('@gltf-transform/extensions');
const { MeshoptDecoder } = await import('/home/user/Encounters/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js'); await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }); const doc = await io.read(process.argv[2]);
const a = doc.getRoot().listAnimations()[0], s = a.listSamplers()[0], t = Array.from(s.getInput().getArray()), O = s.getOutput(), n = O.getCount(), v = new Float32Array(n); for (let i = 0; i < n; i++) v[i] = O.getScalar(i);
const names = doc.getRoot().listMeshes().map(m => (m.getExtras() || {}).targetNames).find(q => q && q.length === 52); console.log('keys', t.length, 'from', t[0], 'to', t[t.length - 1], 's; step', (t[t.length - 1] - t[0]) / (t.length - 1), 'channels', n / t.length);
fs.writeFileSync(process.argv[3], JSON.stringify({ t, names, v: Array.from(v, x => +x.toFixed(4)) }));
const C = 52, st = names.map((nm, c) => { let lo = 9, hi = -9, sp = 0; for (let k = 0; k < t.length; k++) { const x = v[k * C + c]; lo = Math.min(lo, x); hi = Math.max(hi, x); if (k) sp = Math.max(sp, Math.abs(x - v[(k - 1) * C + c]) / (t[k] - t[k - 1])); } return [nm, lo, hi, sp]; });
console.log(st.map(q => `${q[0]} ${q[1].toFixed(2)}..${q[2].toFixed(2)} fastest ${q[3].toFixed(1)}/s`).join('\n'));
