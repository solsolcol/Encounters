// v32.0 · A HEAD TAKEN OFF A RIGGED BODY, BY ITS SKIN (e5c4's headless soldier: Chad, 14 Dec 2026, R24 and R31 of
// docs/V32.0-E5C4-PLAN.md: "headless soldier"; "I thought i said headless soldier"). A generator and a rigging service need
// a whole body to find a skeleton in, so he is MADE with a head and the head is taken off HERE, after rigging:
//   node tools/behead.mjs <rigged.glb> <out.glb> [--f=0.35] [--sink=0.012] [--uv=u,v] [--report]
// Run on a body as the rig gave it (one mesh, one primitive, float attributes), BEFORE tools/prepmonk.mjs.
//
// WHAT IT DOES (v21.16's law: a body is cut by what each point is skinned to, never by height alone):
//   1. The cut is a plane across the neck: through the point a share --f of the way from the `neck` joint to the `Head`
//      joint (bind pose), square to that line. Only points riding the head's side of the skeleton (neck, Head, head_end,
//      headfront: their share of the point's weights 0.3 or more) are ever touched, so a collar, a shoulder or a hand
//      that happened to stand above the plane stays exactly as it was.
//   2. A triangle wholly above the plane goes. A triangle the plane crosses keeps its points below; its points above
//      are laid onto the plane (each along the neck's own line), so the stump ends in one clean ring. Seam copies of a
//      point move as one (they share a position).
//   3. The ring is closed by a cap: its points copied (same place, same weights, so the cap never parts from the neck)
//      and one new point at their middle, sunk --sink metres into the neck, a triangle from each open edge to it, wound
//      to face up. EVERY CAP POINT TAKES ONE TEXEL (tools/hemcut.mjs's lesson: a cap spanning its edge points' own
//      texture places smears the atlas across it): by default the darkest-median texel of the head that was taken off
//      (his hair: near black), so the stump reads as a dark hole; --uv=u,v names another.
// Every point that stays below the plane keeps its position, its weights and every attribute byte for byte. Unused
// points are left to the prep's prune. Writes what it did; --report writes nothing and only measures.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { Matrix4 } from 'three';
import sharp from 'sharp';

const args = process.argv.slice(2).filter(a => !a.startsWith('--')), [IN, OUT] = args;
const opt = (k, d) => { const a = process.argv.find(x => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const F = +opt('f', 0.35), SINK = +opt('sink', 0.012), UVOPT = opt('uv', ''), REPORT = process.argv.includes('--report');
if (!IN || (!OUT && !REPORT)) { console.error('usage: node tools/behead.mjs <rigged.glb> <out.glb> [--f=0.35] [--sink=0.012] [--uv=u,v] [--report]'); process.exit(1); }
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(IN), root = doc.getRoot();
const meshes = root.listMeshes(); if (meshes.length !== 1 || meshes[0].listPrimitives().length !== 1) throw new Error('behead expects one mesh with one primitive');
const prim = meshes[0].listPrimitives()[0], skin = root.listSkins()[0]; if (!skin) throw new Error('behead: no skin (rig the body first)');
const joints = skin.listJoints(), names = joints.map(j => j.getName());
const ibm = skin.getInverseBindMatrices().getArray();
const JP = k => { const m = new Matrix4().fromArray(ibm, k * 16).invert().elements; return [m[12], m[13], m[14]]; };
const jn = names.findIndex(x => /^neck$/i.test(x)), jh = names.findIndex(x => /^head$/i.test(x));
if (jn < 0 || jh < 0) throw new Error('behead: the rig has no neck and Head joints: ' + names.join(' '));
const headSide = names.map(x => /^(neck|head|head_end|headfront)$/i.test(x));
for (const s of prim.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0', 'TANGENT', 'JOINTS_0', 'WEIGHTS_0'].includes(s)) throw new Error('behead: an attribute it does not know how to extend: ' + s);
const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), UV = prim.getAttribute('TEXCOORD_0'), TG = prim.getAttribute('TANGENT');
const J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0'), I = prim.getIndices().getArray(), n = P.getCount();
if (!(P.getArray() instanceof Float32Array)) throw new Error('behead: positions are not floats (run it before the prep quantizes)');

/* the plane */
const pn = JP(jn), ph = JP(jh), ax = [ph[0] - pn[0], ph[1] - pn[1], ph[2] - pn[2]], al = Math.hypot(...ax); ax[0] /= al; ax[1] /= al; ax[2] /= al;
const C = [pn[0] + ax[0] * al * F, pn[1] + ax[1] * al * F, pn[2] + ax[2] * al * F];
const v = [0, 0, 0], jj = [0, 0, 0, 0], ww = [0, 0, 0, 0];
const hs = new Float32Array(n), up = new Float32Array(n);          // each point's share on the head's side; its height over the plane
for (let i = 0; i < n; i++) {
  P.getElement(i, v); J.getElement(i, jj); W.getElement(i, ww);
  let s = 0, t = 0; for (let k = 0; k < 4; k++) { t += ww[k]; if (headSide[jj[k]]) s += ww[k]; }
  hs[i] = t > 0 ? s / t : 0; up[i] = (v[0] - C[0]) * ax[0] + (v[1] - C[1]) * ax[1] + (v[2] - C[2]) * ax[2];
}
const above = i => up[i] > 0 && hs[i] >= 0.3;
let gone = 0, crossed = 0; const keep = [], snap = new Set();
for (let t = 0; t < I.length; t += 3) {
  const a = above(I[t]), b = above(I[t + 1]), c = above(I[t + 2]);
  if (a && b && c) { gone++; continue; }
  if (a || b || c) { crossed++; if (a) snap.add(I[t]); if (b) snap.add(I[t + 1]); if (c) snap.add(I[t + 2]); }
  keep.push(I[t], I[t + 1], I[t + 2]);
}
if (!gone) throw new Error('behead: nothing above the plane rides the head (is the plane inside the body?)');

/* the darkest-median texel of the head taken off (before anything moves) */
const tex = prim.getMaterial() && prim.getMaterial().getBaseColorTexture(); if (!tex) throw new Error('behead: no colour texture to choose the cap\'s colour from');
const { data: px, info } = await sharp(Buffer.from(tex.getImage())).raw().toBuffer({ resolveWithObject: true });
const wrap = (x, m) => ((x % m) + m) % m;
const texel = i => { const uv = [0, 0]; UV.getElement(i, uv); const o = (wrap(Math.floor(uv[1] * info.height), info.height) * info.width + wrap(Math.floor(uv[0] * info.width), info.width)) * info.channels; return [px[o], px[o + 1], px[o + 2]]; };
let capUV;
if (UVOPT) capUV = UVOPT.split(',').map(Number);
else {
  const head = []; for (let i = 0; i < n; i++) if (above(i) && up[i] > al * 0.5) head.push(i);
  const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const cols = head.map(i => [i, texel(i)]).sort((a, b) => lum(a[1]) - lum(b[1]));
  const dark = cols.slice(0, Math.max(8, cols.length >> 3));                    // the darkest eighth: his hair
  const pick = dark[dark.length >> 1]; capUV = [0, 0]; UV.getElement(pick[0], capUV);
  console.log(`cap colour: the darkest eighth's median texel of the head, rgb ${pick[1].join(',')} at uv ${capUV.map(x => x.toFixed(4)).join(',')}`);
}

/* the crossing triangles' upper points laid onto the plane (seam copies share a position, so they land together) */
for (const i of snap) { P.getElement(i, v); P.setElement(i, [v[0] - ax[0] * up[i], v[1] - ax[1] * up[i], v[2] - ax[2] * up[i]]); }

/* the open ring: edges of kept triangles used once, both ends laid on the plane; welded by position */
const gid = new Int32Array(n).fill(-1), gmap = new Map(); let G = 0; const grep = [];
const gof = i => { if (gid[i] >= 0) return gid[i]; P.getElement(i, v); const k = `${Math.round(v[0] * 1e5)},${Math.round(v[1] * 1e5)},${Math.round(v[2] * 1e5)}`; let g = gmap.get(k); if (g === undefined) { g = G++; gmap.set(k, g); grep.push(i); } gid[i] = g; return g; };
const ecount = new Map(), eow = new Map();
for (let t = 0; t < keep.length; t += 3) for (let k = 0; k < 3; k++) {
  const a = keep[t + k], b = keep[t + (k + 1) % 3], ga = gof(a), gb = gof(b); if (ga === gb) continue;
  const key = ga < gb ? ga + ',' + gb : gb + ',' + ga; ecount.set(key, (ecount.get(key) || 0) + 1); eow.set(key, [a, b]);   // the edge as its triangle walks it
}
const snapG = new Set([...snap].map(i => gid[i]).filter(g => g >= 0));
const ring = []; for (const [key, c] of ecount) { if (c !== 1) continue; const [a, b] = eow.get(key); if (snapG.has(gid[a]) && snapG.has(gid[b])) ring.push([a, b]); }
if (ring.length < 3) throw new Error('behead: no open ring found on the plane (' + ring.length + ' edges)');
/* its pieces (a neck is one ring; a collar that crossed the plane would be another: reported) */
const adj = new Map(); for (const [a, b] of ring) { const ga = gid[a], gb = gid[b]; (adj.get(ga) || adj.set(ga, []).get(ga)).push(gb); (adj.get(gb) || adj.set(gb, []).get(gb)).push(ga); }
const comp = new Map(); let NC = 0; for (const g of adj.keys()) { if (comp.has(g)) continue; const st = [g]; comp.set(g, NC); while (st.length) { const x = st.pop(); for (const y of adj.get(x)) if (!comp.has(y)) { comp.set(y, NC); st.push(y); } } NC++; }
const pieces = Array.from({ length: NC }, () => []); for (const e of ring) pieces[comp.get(gid[e[0]])].push(e);
console.log(`plane ${F} of the way from neck (${pn.map(x => x.toFixed(3))}) to Head (${ph.map(x => x.toFixed(3))}), at height ${C[1].toFixed(3)} m: ${gone} triangles taken off, ${crossed} crossing ones laid to the plane, ring of ${ring.length} edges in ${NC} piece(s): ${pieces.map(p => p.length).join(', ')}`);
if (REPORT) process.exit(0);

/* the cap(s): new points appended to every attribute */
const grow = (acc, extra) => { const a = acc.getArray(), es = acc.getElementSize(), b = new a.constructor(a.length + extra * es); b.set(a); acc.setArray(b); };
let add = 0; for (const p of pieces) if (p.length >= 3) add += new Set(p.flat().map(i => gid[i])).size + 1;
const n0 = n; for (const acc of [P, N, UV, J, W].concat(TG ? [TG] : [])) grow(acc, add);
let q = n0; const capTris = [];
for (const p of pieces) {
  if (p.length < 3) continue;
  const gs = [...new Set(p.flat().map(i => gid[i]))], idx = new Map(); const mid = [0, 0, 0], wsum = new Map();
  for (const g of gs) {
    const i = grep[g]; P.getElement(i, v); J.getElement(i, jj); W.getElement(i, ww);
    P.setElement(q, v); N.setElement(q, ax); UV.setElement(q, capUV); J.setElement(q, jj); W.setElement(q, ww); if (TG) TG.setElement(q, [1, 0, 0, 1]);
    mid[0] += v[0]; mid[1] += v[1]; mid[2] += v[2]; for (let k = 0; k < 4; k++) if (ww[k] > 0) wsum.set(jj[k], (wsum.get(jj[k]) || 0) + ww[k]);
    idx.set(g, q++);
  }
  mid[0] /= gs.length; mid[1] /= gs.length; mid[2] /= gs.length;
  const top = [...wsum].sort((a, b) => b[1] - a[1]).slice(0, 4), tw = top.reduce((s, x) => s + x[1], 0);
  const cj = [0, 0, 0, 0], cw = [0, 0, 0, 0]; top.forEach((x, k) => { cj[k] = x[0]; cw[k] = x[1] / tw; });
  P.setElement(q, [mid[0] - ax[0] * SINK, mid[1] - ax[1] * SINK, mid[2] - ax[2] * SINK]); N.setElement(q, ax); UV.setElement(q, capUV); J.setElement(q, cj); W.setElement(q, cw); if (TG) TG.setElement(q, [1, 0, 0, 1]);
  const c = q++;
  for (const [a, b] of p) {                                         // the body's triangle walks its open edge a -> b; the cap walks it b -> a, and must face up the neck
    const A = idx.get(gid[a]), B = idx.get(gid[b]), pa = [0, 0, 0], pb = [0, 0, 0], pc = [0, 0, 0]; P.getElement(A, pa); P.getElement(B, pb); P.getElement(c, pc);
    const e1 = [pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]], e2 = [pc[0] - pb[0], pc[1] - pb[1], pc[2] - pb[2]];
    const nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
    if (nx * ax[0] + ny * ax[1] + nz * ax[2] >= 0) capTris.push(B, A, c); else capTris.push(A, B, c);
  }
}
const out = new Uint32Array(keep.length + capTris.length); out.set(keep); out.set(capTris, keep.length);
prim.getIndices().setArray(out);
await io.write(OUT, doc);
console.log(`wrote ${OUT}: ${out.length / 3} triangles (${keep.length / 3} of the body, ${capTris.length / 3} of the cap), ${q - n0} cap points`);
