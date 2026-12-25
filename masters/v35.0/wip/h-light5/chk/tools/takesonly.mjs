/* tools/takesonly.mjs · A BODY'S TAKES WITHOUT ITS BODY (v33.0, 23 Dec 2026, R157 and R159: the street's crowd). Where a chapter draws a person's lighter body and only reads the takes of the near
   one, the near file (a megabyte of body and paint, decoded and thrown away) is downloaded for nothing: this keeps the bones' nodes and the named takes, nothing else.
     node tools/takesonly.mjs <in.glb> <out.glb> <Take,Take,...>     FPS=15 (the keys a second kept; the player turns between them), CORE=1 (only the body's own bones: fingers and ends keep their rest,
   which a take carried across rigs by bone NAME needs, a generator's numbered finger bones not being the same fingers in two bodies) */
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { prune, resample, quantize, reorder } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'; import fs from 'node:fs';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const [,, IN, OUT, LIST] = process.argv, FPS = +(process.env.FPS || 15), CORE = process.env.CORE !== '0', want = LIST.split(',');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const core = /^(mixamorig:?)?(Hips|Spine\d*|neck|Neck|Head|(Left|Right)(Shoulder|Arm|ForeArm|Hand|UpLeg|Leg|Foot|ToeBase))$/;
const d = await io.read(IN), r = d.getRoot(), have = r.listAnimations().map(a => a.getName());
for (const w of want) if (!have.includes(w)) { console.error('no take ' + w + ' in ' + IN + ' (it has ' + have.join(', ') + ')'); process.exit(1); }
for (const a of r.listAnimations()) if (!want.includes(a.getName())) { for (const c of a.listChannels()) c.dispose(); for (const q of a.listSamplers()) q.dispose(); a.dispose(); }
for (const n of r.listNodes()) { n.setMesh(null); n.setSkin(null); } for (const x of [...r.listMeshes(), ...r.listSkins(), ...r.listMaterials(), ...r.listTextures()]) x.dispose();
const slerp = (a, b, u) => { let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = 1; if (c < 0) { c = -c; s = -1; } let k0 = 1 - u, k1 = u; if (c < 0.9995) { const t = Math.acos(c), n = Math.sin(t); k0 = Math.sin((1 - u) * t) / n; k1 = Math.sin(u * t) / n; }
  const q = a.map((v, i) => v * k0 + s * b[i] * k1), l = Math.hypot(...q); return q.map(v => v / l); };
let keys0 = 0, keys1 = 0;
for (const a of r.listAnimations()) { let len = 0; for (const s of a.listSamplers()) { const t = s.getInput().getArray(); len = Math.max(len, t[t.length - 1]); }
  for (const c of a.listChannels()) { const n = c.getTargetNode()?.getName() || '', p = c.getTargetPath(), s = c.getSampler();
    if (p === 'scale' || (p === 'translation' && !/Hips$/.test(n)) || (CORE && !core.test(n))) { c.dispose(); s.dispose(); continue; }
    const T = s.getInput().getArray(), V = s.getOutput(), w = V.getElementSize(), N = Math.max(2, Math.round(len * FPS) + 1), nt = new Float32Array(N), nv = new Float32Array(N * w); keys0 += T.length; keys1 += N; let k = 0; const A = [], B = [];
    for (let i = 0; i < N; i++) { const t = len * i / (N - 1); nt[i] = t; while (k < T.length - 2 && T[k + 1] < t) k++; const u = Math.max(0, Math.min(1, (t - T[k]) / Math.max(1e-6, T[k + 1] - T[k]))); V.getElement(k, A); V.getElement(Math.min(k + 1, T.length - 1), B);
      const q = p === 'rotation' ? slerp(A.slice(0, 4), B.slice(0, 4), u) : A.slice(0, w).map((v, j) => v + (B[j] - v) * u); nv.set(q, i * w); }
    s.setInput(d.createAccessor().setType('SCALAR').setArray(nt).setBuffer(r.listBuffers()[0])); s.setOutput(d.createAccessor().setType(p === 'rotation' ? 'VEC4' : 'VEC3').setArray(nv).setBuffer(r.listBuffers()[0])); s.setInterpolation('LINEAR'); } }
await d.transform(resample({ tolerance: 2e-4 }), prune({ keepLeaves: true }), quantize({ pattern: /^$/ }), reorder({ encoder: MeshoptEncoder }));
for (const a of r.listAnimations()) for (const s of a.listSamplers()) { const V = s.getOutput(); if (V.getType() === 'VEC4' && V.getArray() instanceof Float32Array) { const f = V.getArray(), q = new Int16Array(f.length); for (let i = 0; i < f.length; i++) q[i] = Math.round(Math.max(-1, Math.min(1, f[i])) * 32767); V.setArray(q).setNormalized(true); } }
d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
await io.write(OUT, d); console.log(OUT.split('/').pop(), (fs.statSync(OUT).size / 1024).toFixed(0) + ' kB', r.listAnimations().map(a => a.getName() + ' ' + a.listChannels().length + 'ch').join(', '), 'keys', keys0, '->', keys1);
