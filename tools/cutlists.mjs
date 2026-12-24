/* cutlists.mjs (v33.0, R157 of episode 5 chapter 5: "do not cause sudden stutter, pauses or performance drops") · LIGHTER LEVELS OF MODELS THE GAME ALREADY SHIPS, AS INDEX LISTS AND NOTHING ELSE.
   The street's cars are 30,000 triangles each at any distance, a palm in the lobby 49,000 seen from a hundred metres off; and the soft focus draws two whole bodies, 294,000 triangles
   each, a second time only to read how far off they are. Each level here is a cut of a model over ITS OWN vertices (so its file, its pictures and its full level stay byte for byte as they
   are, and one small file holds every list), and carries how far it strays from the whole model: its shape and its picture together (a picture slid over the surface counts as metres slid).
   The chapter lays the lists behind the model's own index and draws, by one draw range, the lightest level whose straying is under a stated part of a pixel from where the lens stands
   (b_world.js CUT55): no switch can be seen by its measure, no new buffer layout or state is made, nothing is uploaded on screen. A list is used only on the very mesh it was cut from
   (its vertices, its index count and the index's own sum are checked), so a model remade later simply draws whole until this is run again.
     node tools/cutlists.mjs e5c5                       a chapter's own: its spec is <its masters folder>/props/cuts.json, its file assets/w<its number>cuts.glb
     node tools/cutlists.mjs <spec.json> <out.glb>      spec: [{ "key": "e4sedanfar", "file": "assets/e4sedanfar.glb", "shares": [0.5, 0.25, 0.12, 0.06], "min": 2000, "tall": <metres, a skinned body's>, "gloss": <how many times stricter the picture is> }]
   (GLOSS, found by the first proof, tools/probes/e5c5same.mjs: a car's paint mirrors the street, and a cut that strayed under a third of a pixel still turned its surface by a degree or two, enough to
   move the lights in its rear window. So a shining thing asks for its lighter level only that many times farther off; the soft focus's depth has no shine and takes it at once.) */
import fs from 'node:fs'; import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptSimplifier as MS, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
await Promise.all([MS.ready, MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const { home, isKey, tag } = await import('./chapters.mjs'), A = process.argv.slice(2), [SPEC, OUT] = isKey(A[0]) ? [home(A[0]).dir + '/props/cuts.json', A[1] || 'assets/w' + tag(A[0]) + 'cuts.glb'] : A; if (!SPEC || !OUT || !fs.existsSync(SPEC)) { console.log('no such spec: ' + SPEC); process.exit(2); }
const spec = JSON.parse(fs.readFileSync(SPEC, 'utf8')), D = new Document(), buf = D.createBuffer(), scene = D.createScene('cuts'); let total = 0;
for (const S of spec) { const d = await io.read(S.file), rep = [];
  let big = 0, tallIn = 1; if (S.tall) for (const n of d.getRoot().listNodes()) { const m = n.getMesh(); if (!m) continue; for (const q of m.listPrimitives()) { const a = q.getAttribute('POSITION'), c = q.getIndices(); if (!c || c.getCount() <= big) continue; big = c.getCount(); let lo = 1e9, hi = -1e9; const v = [0, 0, 0]; for (let i = 0; i < a.getCount(); i++) { a.getElement(i, v); for (const t of [v[1]]) { if (t < lo) lo = t; if (t > hi) hi = t; } } tallIn = hi - lo; } }
  for (const node of d.getRoot().listNodes()) { const me = node.getMesh(); if (!me) continue; const prims = me.listPrimitives(); if (prims.length !== 1) { rep.push(node.getName() + ': ' + prims.length + ' parts, left'); continue; }
    const p = prims[0], ia = p.getIndices(), pos = p.getAttribute('POSITION'); if (!ia || p.getMode() !== 4) continue; const I = new Uint32Array(ia.getArray()), T0 = I.length / 3; if (T0 < (S.min || 2000)) continue; if (S.only && !S.only.includes(node.getName())) continue;
    const N = pos.getCount(), P = new Float32Array(N * 3), v = [0, 0, 0], uv = p.getAttribute('TEXCOORD_0'), nor = p.getAttribute('NORMAL'), U = new Float32Array(N * 2), w = [0, 0], n3 = [0, 0, 0], A = new Float32Array(N * 5); let y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < N; i++) { pos.getElement(i, v); P.set(v, 3 * i); if (v[1] < y0) y0 = v[1]; if (v[1] > y1) y1 = v[1]; if (uv) { uv.getElement(i, w); U.set(w, 2 * i); } }
    let a3 = 0, a2 = 0, sum = 0; for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [I[k], I[k + 1], I[k + 2]], e = [0, 1, 2].map(j => P[3 * b + j] - P[3 * a + j]), f = [0, 1, 2].map(j => P[3 * c + j] - P[3 * a + j]); sum = (sum + a + b * 3 + c * 7) >>> 0;
      a3 += Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2; a2 += Math.abs((U[2 * b] - U[2 * a]) * (U[2 * c + 1] - U[2 * a + 1]) - (U[2 * c] - U[2 * a]) * (U[2 * b + 1] - U[2 * a + 1])) / 2; }
    /* (a list for the depth alone, `shape`: only the shape counts, no picture and no light on it) */
    const span = MS.getScale(P, 3), mpu = a2 > 1e-9 ? Math.sqrt(a3 / a2) : 0, WU = S.shape ? 0 : mpu / span, WN = S.shape ? 0 : 0.02; for (let i = 0; i < N; i++) { A[5 * i] = U[2 * i]; A[5 * i + 1] = U[2 * i + 1]; if (nor) { nor.getElement(i, n3); A.set(n3, 5 * i + 2); } }
    const toM = S.tall ? S.tall / tallIn : 0; let prev = T0; const line = [];
    for (const sh of S.shares) { const [idx, err] = MS.simplifyWithAttributes(I, P, 3, A, 5, [WU, WU, WN, WN, WN], null, Math.floor(T0 * sh) * 3, 1.0, ['Permissive', 'Prune']); const n = idx.length / 3; if (n > prev * 0.85 || n < 40) continue; prev = n; total += n;
      { const [remap] = MeshoptEncoder.reorderMesh(idx, true, true), back = new Map(); for (let i = 0; i < remap.length; i++) if (remap[i] !== 0xffffffff) back.set(remap[i], i); for (let i = 0; i < idx.length; i++) idx[i] = back.get(idx[i]); }
      const e = err * span, q = D.createPrimitive().setIndices(D.createAccessor().setType('SCALAR').setArray(N > 65535 ? new Uint32Array(idx) : new Uint16Array(idx)).setBuffer(buf));
      scene.addChild(D.createNode('c' + total).setMesh(D.createMesh('c' + total).addPrimitive(q)).setExtras(Object.assign({ k: S.key, m: node.getName(), e: +e.toPrecision(4), v: N, c: I.length, s: sum, d: S.shape ? 1 : 0, g: S.gloss || 1 }, toM ? { w: +toM.toPrecision(5) } : {})));
      line.push(`${n} strays ${toM ? (e * toM * 1000).toFixed(2) + ' mm' : (e * Math.max(...node.getWorldScale()) * 1000).toFixed(1) + ' mm'}`); }
    rep.push(`${node.getName()} ${T0}: ${line.join(', ')}`); }
  console.log(S.key + (S.shape ? ' (depth)' : '') + ' · ' + rep.join(' · ')); }
D.createExtension(EXTMeshoptCompression).setRequired(true); fs.writeFileSync(OUT, await io.writeBinary(D)); console.log(`${OUT}: ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB, ${total} triangles in lists`);
