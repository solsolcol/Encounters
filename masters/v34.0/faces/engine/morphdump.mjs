// morphdump.mjs: a face file's shapes as plain numbers on disk (read only), for the measures in morphstats.py
import { createRequire } from 'module'; import fs from 'fs'; const R = createRequire('/home/user/Encounters/package.json');
const { NodeIO } = R('@gltf-transform/core'); const { ALL_EXTENSIONS } = R('@gltf-transform/extensions');
const { MeshoptDecoder } = await import('/home/user/Encounters/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js'); await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const out = process.argv[2];
for (const f of process.argv.slice(3)) { const doc = await io.read(f), nm = f.split('/').pop().replace('.glb', ''), man = [];
  for (const node of doc.getRoot().listNodes()) { const m = node.getMesh(); if (!m) continue; const M = node.getWorldMatrix();
    m.listPrimitives().forEach((p, pi) => { const T = p.listTargets(); if (!T.length) return; const A = p.getAttribute('POSITION'), n = A.getCount(), id = `${nm}-${m.getName()}-${pi}`;
      const get = (a) => { if (!a) return null; const o = new Float32Array(n * 3), e = []; for (let i = 0; i < n; i++) { a.getElement(i, e); o[i * 3] = e[0]; o[i * 3 + 1] = e[1]; o[i * 3 + 2] = e[2]; } return o; };
      const w = (k, a) => a && fs.writeFileSync(`${out}/${id}.${k}.f32`, Buffer.from(a.buffer)); w('pos', get(A)); w('nor', get(p.getAttribute('NORMAL')));
      const uv = p.getAttribute('TEXCOORD_1'); if (uv) { const o = new Float32Array(n * 2), e = []; for (let i = 0; i < n; i++) { uv.getElement(i, e); o[i * 2] = e[0]; o[i * 2 + 1] = e[1]; } w('uv1', o); }
      T.forEach((t, k) => { w('t' + k, get(t.getAttribute('POSITION'))); w('n' + k, get(t.getAttribute('NORMAL'))); });
      const ix = p.getIndices(); fs.writeFileSync(`${out}/${id}.ix.u32`, Buffer.from(new Uint32Array(ix.getArray()).buffer));
      man.push({ id, n, tris: ix.getCount() / 3, targets: T.length, names: (m.getExtras() || {}).targetNames, world: Array.from(M) }); }); }
  fs.writeFileSync(`${out}/${nm}.json`, JSON.stringify(man, null, 1)); console.log(nm, man.map(q => `${q.id} n=${q.n} t=${q.targets}`).join(' | ')); }
