/* v30.0 (E5C2 build 5, 4 Dec 2026) · A BODY'S SKIN WEIGHTS SMOOTHED IN A ZONE, where a pose folds the skin over itself.
   Darren's throat folded inside out as his head turned in his talk (endings A and D, the opening's close shots: a pale
   two-triangle patch in close-ups; measured: 50 to 67 triangles within 14 cm of his neck turned over, tools/probes/
   e5c2films.mjs FOLDS=1). His paint was clean there (MATS=unlit) and his seams held (TWINS=1); the fold is the auto-rig's
   blocky weights (the throat's skin following his shoulders and his head in steps). prepmonk's WSMOOTH diffuses every
   weight of a body and is off for these bodies (WSMOOTH=0, kept since v24.51), so this diffuses them in a ZONE only:
     node tools/wzone.mjs <in.glb> <out.glb> <ids file: triangle indices, comma separated> [PASSES=10] [GROW=0.02]
   The seeds' corners (in the file's own skin space) are gathered into clusters (a seed joins a cluster within a twentieth
   of the body's height of its middle); each cluster's ball is its seeds' reach and GROW of the body's height more. Each
   position inside a ball has its weights pulled toward its neighbours' for PASSES passes, fully in the ball's inner 70 %
   and eased off to nothing at its edge; every copy of a position (a UV seam's two sides) shares one set, so no seam can
   open; then back to the four strongest, renormalised. Nothing else in the file changes (every other attribute, the rig,
   the takes, the paint); the file is written with the extensions it was read with (meshopt, quantised).
   MOVE="A,B>T": instead of (or before) the diffusion, each named bone's share of a point in the zone goes to bone T, by the
   zone's pull, times MOVEK (1: all of it) (Darren's throat: its skin split between his two collarbones, LeftShoulder and RightShoulder, at its middle,
   folds over as his head turns; given to his neck it follows the neck. Diffusing it there instead made 690 folds of 55:
   the two collarbones turn opposite ways, and a point blended half and half between them collapses). FRONT=1: only the
   zones in front of the body (the file's +z, the way it faces). PASSES=0 for no diffusion. INNER (0.7): the share of a
   ball's radius at full pull, eased to nothing over the rest. */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import fs from 'node:fs';
const [IN, OUT, IDS] = process.argv.slice(2);
if (!IN || !OUT || !IDS) { console.error('usage: node tools/wzone.mjs <in.glb> <out.glb> <ids file>'); process.exit(2); }
const PASSES = +(process.env.PASSES ?? 10), GROW = +(process.env.GROW || 0.02), INNER = +(process.env.INNER || 0.7), MOVEK = +(process.env.MOVEK || 1);
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(IN);
const seeds = fs.readFileSync(IDS, 'utf8').split(/[,\s]+/).filter(Boolean).map(Number);
let done = 0;
const MOVE = process.env.MOVE ? (() => { const [f, t] = process.env.MOVE.split('>'); return { from: f.split(','), to: t }; })() : null, FRONT = process.env.FRONT === '1';
for (const node of doc.getRoot().listNodes()) { const mesh = node.getMesh(), skin = node.getSkin(); if (!mesh || !skin) continue;
  const jnames = skin.listJoints().map(j => j.getName()), jix = (nm) => { const i = jnames.indexOf(nm); if (i < 0) throw new Error('wzone: no joint named ' + nm + ' (' + jnames.join(', ') + ')'); return i; };
  for (const prim of mesh.listPrimitives()) {
  const pos = prim.getAttribute('POSITION'), J = prim.getAttribute('JOINTS_0'), Wt = prim.getAttribute('WEIGHTS_0'), idx = prim.getIndices();
  if (!pos || !J || !Wt || !idx) continue;
  const n = pos.getCount(), I = idx.getArray(), v = [0, 0, 0], jj = [0, 0, 0, 0], ww = [0, 0, 0, 0];
  const P = new Float64Array(n * 3); let y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i < n; i++) { pos.getElement(i, v); P[3 * i] = v[0]; P[3 * i + 1] = v[1]; P[3 * i + 2] = v[2]; y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); }
  /* (the body's height along whichever axis is longest: a file's up need not be y) */
  let ext = [0, 0, 0]; { const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], P[3 * i + k]); mx[k] = Math.max(mx[k], P[3 * i + k]); } ext = mx.map((x, k) => x - mn[k]); }
  const H = Math.max(...ext);
  /* the seeds' corners, clustered */
  const clusters = [];
  for (const t of seeds) { if (3 * t + 2 >= I.length) continue;
    for (let k = 0; k < 3; k++) { const i = I[3 * t + k], p = [P[3 * i], P[3 * i + 1], P[3 * i + 2]];
      let c = clusters.find(c => Math.hypot(p[0] - c.m[0], p[1] - c.m[1], p[2] - c.m[2]) < H / 20);
      if (!c) clusters.push(c = { pts: [], m: p.slice() });
      c.pts.push(p); c.m = [0, 1, 2].map(q => c.pts.reduce((s, x) => s + x[q], 0) / c.pts.length); } }
  for (const c of clusters) c.r = Math.max(...c.pts.map(p => Math.hypot(p[0] - c.m[0], p[1] - c.m[1], p[2] - c.m[2]))) + GROW * H;
  if (FRONT) for (let k = clusters.length - 1; k >= 0; k--) if (clusters[k].m[2] < 0) clusters.splice(k, 1);
  console.log(`  ${mesh.getName() || 'mesh'}: ${n} vertices, height ${H.toFixed(4)} (file units); ${seeds.length} seed triangles in ${clusters.length} zone(s):`,
    clusters.map(c => `[${c.m.map(x => x.toFixed(4)).join(', ')}] r ${c.r.toFixed(4)} (${(c.r / H * 1.72 * 100).toFixed(1)} cm on a 1.72 m body)`).join('; '));
  /* every copy of a position one node; the mesh's edges between nodes */
  const gid = new Int32Array(n), gmap = new Map(); let G = 0;
  for (let i = 0; i < n; i++) { const k = `${Math.round(P[3 * i] / H * 2e5)},${Math.round(P[3 * i + 1] / H * 2e5)},${Math.round(P[3 * i + 2] / H * 2e5)}`;
    let g = gmap.get(k); if (g === undefined) { g = G++; gmap.set(k, g); } gid[i] = g; }
  /* each node's pull: 1 in a ball's inner 70 %, eased to 0 at its edge */
  const pull = new Float32Array(G), gp = new Int32Array(G).fill(-1);
  for (let i = 0; i < n; i++) gp[gid[i]] = i;
  let inZone = 0;
  for (let g = 0; g < G; g++) { const i = gp[g]; let w = 0;
    for (const c of clusters) { const d = Math.hypot(P[3 * i] - c.m[0], P[3 * i + 1] - c.m[1], P[3 * i + 2] - c.m[2]) / c.r;
      const u = d <= INNER ? 1 : d >= 1 ? 0 : 1 - (d - INNER) / (1 - INNER); w = Math.max(w, u * u * (3 - 2 * u)); }
    pull[g] = w; if (w > 0) inZone++; }
  let NJ = 0; for (let i = 0; i < n; i++) { J.getElement(i, jj); for (const j of jj) NJ = Math.max(NJ, j + 1); }
  let A = new Float32Array(G * NJ); const cnt = new Float32Array(G);
  for (let i = 0; i < n; i++) { const g = gid[i]; J.getElement(i, jj); Wt.getElement(i, ww); cnt[g]++; for (let k = 0; k < 4; k++) A[g * NJ + jj[k]] += ww[k]; }
  for (let g = 0; g < G; g++) for (let j = 0; j < NJ; j++) A[g * NJ + j] /= cnt[g];
  if (MOVE) { const T = jix(MOVE.to), F = MOVE.from.map(jix); NJ = Math.max(NJ, T + 1, ...F.map(f => f + 1));
    /* (A was sized to the joints the file uses; widen it if the target is one no point used yet) */
    if (A.length < G * NJ) { const A2 = new Float32Array(G * NJ), NJ0 = A.length / G; for (let g = 0; g < G; g++) for (let j = 0; j < NJ0; j++) A2[g * NJ + j] = A[g * NJ0 + j]; A = A2; }
    let given = 0; for (let g = 0; g < G; g++) { const w = pull[g]; if (!w) continue; for (const f of F) { const sh = A[g * NJ + f] * w * MOVEK; if (sh > 0) { A[g * NJ + f] -= sh; A[g * NJ + T] += sh; given += sh; } } }
    console.log(`  moved: ${MOVE.from.join(' and ')} -> ${MOVE.to}: ${given.toFixed(1)} of share in the zone(s)`); }
  const deg = new Uint32Array(G + 1), pairs = [];
  for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) { const a = gid[I[t + k]], b = gid[I[t + (k + 1) % 3]]; if (a !== b && (pull[a] > 0 || pull[b] > 0)) { pairs.push(a, b); deg[a + 1]++; deg[b + 1]++; } }
  for (let g = 0; g < G; g++) deg[g + 1] += deg[g];
  const adj = new Uint32Array(deg[G]), fill = deg.slice(0, G);
  for (let e = 0; e < pairs.length; e += 2) { const a = pairs[e], b = pairs[e + 1]; adj[fill[a]++] = b; adj[fill[b]++] = a; }
  let B = A.slice();
  for (let it = 0; it < PASSES; it++) {
    for (let g = 0; g < G; g++) { const o = g * NJ, w = pull[g], s0 = deg[g], s1 = deg[g + 1], m = s1 - s0;
      if (!w || !m) { for (let j = 0; j < NJ; j++) B[o + j] = A[o + j]; continue; }
      for (let j = 0; j < NJ; j++) { let acc = 0; for (let e = s0; e < s1; e++) acc += A[adj[e] * NJ + j]; B[o + j] = (1 - 0.5 * w) * A[o + j] + 0.5 * w * acc / m; } }
    const T = A; A = B; B = T;
  }
  let moved = 0, touched = 0;
  for (let i = 0; i < n; i++) { const g = gid[i]; if (!pull[g]) continue; touched++;
    const o = g * NJ, best = []; for (let j = 0; j < NJ; j++) if (A[o + j] > 1e-4) best.push([A[o + j], j]);
    best.sort((a, b) => b[0] - a[0]); const top = best.slice(0, 4); const sum = top.reduce((a, b) => a + b[0], 0) || 1; while (top.length < 4) top.push([0, 0]);
    J.getElement(i, jj); Wt.getElement(i, ww);
    const nw = top.map(t => t[0] / sum), nj = top.map(t => t[1]);
    if (Math.abs(nw[0] - ww[0]) > 0.1 || nj[0] !== jj[0]) moved++;
    J.setElement(i, nj); Wt.setElement(i, nw); }
  console.log(`  weights: ${inZone} positions in the zone(s) (${touched} vertices), ${PASSES} passes; ${moved} vertices' main weight moved; the rest of the ${n} untouched`);
  done++;
  }
}
if (!done) { console.error('wzone: no skinned, indexed mesh with weights in ' + IN); process.exit(1); }
await io.write(OUT, doc);
console.log(`wzone: ${IN} -> ${OUT} (${fs.statSync(OUT).size} bytes; it was ${fs.statSync(IN).size})`);
