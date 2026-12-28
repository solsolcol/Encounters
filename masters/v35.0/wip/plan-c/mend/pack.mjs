// pack.mjs   the soldier's field pack inside his one mesh: how it lies, how many triangles, and which islands of the mesh are its own
import { NodeIO } from '/home/user/node_modules/@gltf-transform/core/dist/index.js';
import { ALL_EXTENSIONS } from '/home/user/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptDecoder } from '/home/user/node_modules/meshoptimizer/index.js';
await MeshoptDecoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const d = await io.read('/home/user/Encounters/assets/fbosling.glb'), p = d.getRoot().listMeshes()[0].listPrimitives()[0], P = p.getAttribute('POSITION').getArray(), I = p.getIndices().getArray(), n = P.length / 3;
const k = 1.74 / 65534; console.log('vertices', n, 'triangles', I.length / 3, 'attributes', p.listSemantics().join(' '));
// profile: for each 5 cm of height, how far the body reaches in z both ways and in x
for (let h = 34; h >= 0; h--) { let zl = 9e9, zh = -9e9, xl = 9e9, xh = -9e9, c = 0; for (let i = 0; i < n; i++) { const y = P[i * 3 + 1] * k + 0.87; if (y < h * 0.05 || y >= h * 0.05 + 0.05) continue; if (Math.abs(P[i * 3] * k) > 0.24) continue; c++; zl = Math.min(zl, P[i * 3 + 2] * k); zh = Math.max(zh, P[i * 3 + 2] * k); xl = Math.min(xl, P[i * 3] * k); xh = Math.max(xh, P[i * 3] * k); } console.log((h * 0.05).toFixed(2), 'z', zl.toFixed(2), zh.toFixed(2), 'x', xl.toFixed(2), xh.toFixed(2), c); }
// welded islands
const key = new Map(), rep = new Int32Array(n); for (let i = 0; i < n; i++) { const s = P[i * 3] + ',' + P[i * 3 + 1] + ',' + P[i * 3 + 2]; if (!key.has(s)) key.set(s, i); rep[i] = key.get(s); } const par = Int32Array.from({ length: n }, (_, i) => i), f = a => { while (par[a] !== a) a = par[a] = par[par[a]]; return a; };
for (let t = 0; t < I.length; t += 3) { const a = f(rep[I[t]]), b = f(rep[I[t + 1]]), c = f(rep[I[t + 2]]); par[a] = b; par[f(b)] = f(c); }
const isl = new Map(); for (let t = 0; t < I.length; t += 3) { const r = f(rep[I[t]]); if (!isl.has(r)) isl.set(r, { t: 0, lo: [9e9, 9e9, 9e9], hi: [-9e9, -9e9, -9e9] }); const o = isl.get(r); o.t++; for (let q = 0; q < 3; q++) for (let c = 0; c < 3; c++) { const v = P[I[t + q] * 3 + c] * k + (c === 1 ? 0.87 : 0); o.lo[c] = Math.min(o.lo[c], v); o.hi[c] = Math.max(o.hi[c], v); } }
console.log('islands', isl.size); for (const [, o] of [...isl].sort((a, b) => b[1].t - a[1].t).slice(0, 12)) console.log(o.t, o.lo.map((v, i) => v.toFixed(2) + '..' + o.hi[i].toFixed(2)).join('  '));
