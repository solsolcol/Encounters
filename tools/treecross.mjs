// v32.0 · A TREE MADE FROM ONE SIDE VIEW IS A FAN: CROSSED WITH ITS OWN CROWN, IT IS A TREE FROM EVERY SIDE.
// (e5c4's old fig, 14 Dec 2026.) A generator given one photograph of a tree from the side hands back that view pressed
// almost flat: right from its front, a fan a few metres deep from beside it (the fig: 19.5 m wide, 5.8 m deep). The
// model is not made a second time (v28.0: a generated model is made once); it is MENDED HERE at no cost, from its own
// surfaces:
//   A  the model whole, as it came;
//   B  the same model's CROWN again (every triangle whose middle stands above --above of the height, and outside the
//      box of the one long limb), turned --turn degrees about the TRUNK'S OWN AXIS and sized --size of itself, so its
//      wide face lies across the first's. Its cut is inside A's trunk and crown, where nothing sees it.
// The trunk's axis is the middle of the model's points in a slab of its bole (--bole=a,b, shares of the height, above
// the root flare), not counting what hangs far to the limb's side (--bolex: the thin roots that hang from the limb).
// A and B are one mesh with the model's own material and sheets (one drawing). Points and sheets are untouched: A is
// byte for byte the model's own, B a moved copy. Run on the generator's file (float attributes) BEFORE the prep.
// ITS HANGING ROOTS (--roots, --roottint; the fig's two, 14 Dec 2026): a generator draws an aerial root as a hose as thick
// as an arm, the colour of a young shoot, down to chest height over the footway. Seen from 18 m they are the thin lines
// they should be; walked under, two pale hoses, one through his face. So, on the model's own surfaces: each root's points
// are drawn in toward the root's own middle line at their height (k of their distance; eased back to the whole from
// ytop down, so it still grows out of the limb), the root is cut off at ycut (as the parks board trims what hangs over a
// path), and its texels on the colour sheet are multiplied by --roottint (bark, not shoot).
//   --roots=x0,x1,zc,zr,ytop,ycut,k[,split...]   the roots hang between x0 and x1 (model's units, to the limb's side of
//                 the trunk's axis), within zr of zc from it, below the share ytop of the height; cut under the share
//                 ycut; each further number is an x between two roots (a root is told by where it hangs, never by which
//                 points its triangles share: a generated sheet's seams split a tube into strips)
//   --roottint=r,g,b   their colour multiplied by this (the report prints their mean and the limb's bark's beside it)
//   node tools/treecross.mjs <tree.glb> <out.glb> [--above=0.40] [--limb=x0,y1[+x0,y1]] [--turn=97] [--size=0.94] [--bole=0.08,0.2] [--bolex=0.05] [--roots=...] [--roottint=r,g,b] [--report]
//   --limb=x0,y1[+x0,y1...]  B leaves out every triangle whose middle is further than x0 (model's own units) to the
//                 limb's side of the trunk's axis AND under the share y1 of the height: the one long limb; a second box
//                 further out and higher takes what grows up from its end (the fig: a clump left floating by one box)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp';

const args = process.argv.slice(2).filter(a => !a.startsWith('--')), [IN, OUT] = args;
const opt = (k, d) => { const a = process.argv.find(x => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const ABOVE = +opt('above', 0.40), TURN = +opt('turn', 97) * Math.PI / 180, SIZE = +opt('size', 0.94), REPORT = process.argv.includes('--report');
const ROOTS = opt('roots', '') ? opt('roots', '').split(',').map(Number) : null, ROOTTINT = opt('roottint', '') ? opt('roottint', '').split(',').map(Number) : null;
const [BA, BB] = opt('bole', '0.08,0.2').split(',').map(Number), BOLEX = +opt('bolex', 0.05), LIMB = opt('limb', '') ? opt('limb', '').split('+').map(b => b.split(',').map(Number)) : null;
if (!IN || (!OUT && !REPORT)) { console.error('usage: node tools/treecross.mjs <tree.glb> <out.glb> [--above=0.40] [--limb=x0,y1[+x0,y1]] [--turn=97] [--size=0.94] [--report]'); process.exit(1); }
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(IN), root = doc.getRoot();
const meshes = root.listMeshes(); if (meshes.length !== 1 || meshes[0].listPrimitives().length !== 1) throw new Error('treecross expects one mesh with one primitive');
const prim = meshes[0].listPrimitives()[0];
for (const s of prim.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0', 'TANGENT'].includes(s)) throw new Error('treecross: an attribute it does not know how to copy: ' + s);
const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), UV = prim.getAttribute('TEXCOORD_0'), TG = prim.getAttribute('TANGENT');
if (!(P.getArray() instanceof Float32Array)) throw new Error('treecross: positions are not floats (run it before the prep quantizes)');
const pa = P.getArray(), I = prim.getIndices().getArray(), n = P.getCount();
/* (the model's node may carry a transform: the numbers below are the points' own; a node that turns or sizes them is refused) */
for (const node of root.listNodes()) if (node.getMesh()) { const m = node.getWorldMatrix(), id = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  if (m.some((x, i) => Math.abs(x - id[i]) > 1e-6)) throw new Error('treecross: the mesh\'s node is not at rest (bake it first)'); }
let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const x = pa[i * 3 + k]; if (x < lo[k]) lo[k] = x; if (x > hi[k]) hi[k] = x; }
const H = hi[1] - lo[1];
/* the trunk's axis: the middle of the bole's points; the limb's side is the side the model reaches furthest from it at
   the limb's height */
const xs = [], zs = [];
for (let i = 0; i < n; i++) { const y = (pa[i * 3 + 1] - lo[1]) / H; if (y >= BA && y < BB) { xs.push(pa[i * 3]); zs.push(pa[i * 3 + 2]); } }
const med = (a) => { const s = Float64Array.from(a).sort(); return s[s.length >> 1]; };
let ax = med(xs), az = med(zs);
{ const keepx = [], keepz = []; for (let k = 0; k < xs.length; k++) if (Math.abs(xs[k] - ax) < 0.25 * (hi[0] - lo[0])) { keepx.push(xs[k]); keepz.push(zs[k]); }   // (without what hangs far off: the limb's roots)
  if (keepx.length > 20) { ax = med(keepx); az = med(keepz); } }
const side = (hi[0] - ax) > (ax - lo[0]) ? 1 : -1;                     // which way along x the long limb reaches
console.log(`treecross: ${n} points, ${I.length / 3} triangles; x ${lo[0].toFixed(3)} .. ${hi[0].toFixed(3)}, height ${H.toFixed(3)}, depth ${(hi[2] - lo[2]).toFixed(3)}; the trunk's axis x ${ax.toFixed(3)} z ${az.toFixed(3)}; the limb reaches ${side > 0 ? '+x' : '-x'}`);
/* ---- THE HANGING ROOTS (before B is taken: B leaves the limb's box out, and the roots with it) */
let rootTris = [];
if (ROOTS) { const [x0, x1, zc, zr, ytop, ycut, k] = ROOTS, isRoot = new Uint8Array(n);
  const rel = (i) => [(pa[i * 3] - ax) * side, (pa[i * 3 + 1] - lo[1]) / H, pa[i * 3 + 2] - az];
  for (let i = 0; i < n; i++) { const [x, y, z] = rel(i); if (x >= x0 && x <= x1 && Math.abs(z - zc) <= zr && y < ytop) isRoot[i] = 1; }
  /* each root by itself: by where it hangs (the splits) */
  const splits = ROOTS.slice(7).sort((a, b) => a - b), groups = new Map();
  for (let i = 0; i < n; i++) if (isRoot[i]) { const x = (pa[i * 3] - ax) * side; let g = 0; while (g < splits.length && x > splits[g]) g++; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(i); }
  let moved = 0, nroots = 0; const NB = 60;
  for (const pts of groups.values()) { if (pts.length < 12) continue; nroots++;
    /* its middle line: the mean of its points in slabs of the height, read between slabs */
    const sx = new Float64Array(NB), sz = new Float64Array(NB), sn = new Float64Array(NB);
    for (const i of pts) { const y = (pa[i * 3 + 1] - lo[1]) / H, b = Math.min(NB - 1, Math.max(0, Math.floor(y / ytop * NB))); sx[b] += pa[i * 3]; sz[b] += pa[i * 3 + 2]; sn[b]++; }
    const cx = [], cz = []; for (let b = 0; b < NB; b++) { cx.push(sn[b] ? sx[b] / sn[b] : NaN); cz.push(sn[b] ? sz[b] / sn[b] : NaN); }
    const fill = (c) => { let last = NaN; for (let b = 0; b < NB; b++) { if (!isNaN(c[b])) last = c[b]; else c[b] = last; } last = NaN; for (let b = NB - 1; b >= 0; b--) { if (!isNaN(c[b])) last = c[b]; else c[b] = last; } };
    fill(cx); fill(cz);
    const at = (c, y) => { const f = Math.min(NB - 1.001, Math.max(0, y / ytop * NB - 0.5)), b = Math.floor(f), u = f - b; return c[b] * (1 - u) + c[Math.min(NB - 1, b + 1)] * u; };
    for (const i of pts) { const y = (pa[i * 3 + 1] - lo[1]) / H, e = Math.min(1, Math.max(0, (ytop - y) / (ytop * 0.07))), kk = 1 - (1 - k) * e * e * (3 - 2 * e);
      const mx = at(cx, y), mz = at(cz, y); pa[i * 3] = mx + (pa[i * 3] - mx) * kk; pa[i * 3 + 2] = mz + (pa[i * 3 + 2] - mz) * kk; moved++; } }
  /* cut off under ycut, and the roots' triangles listed for the sheet */
  const keepI = []; let cut = 0;
  for (let t = 0; t < I.length; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2], r = isRoot[a] && isRoot[b] && isRoot[c];
    if (r && Math.max(pa[a * 3 + 1], pa[b * 3 + 1], pa[c * 3 + 1]) < lo[1] + H * ycut) { cut++; continue; }
    if (r) rootTris.push(a, b, c); keepI.push(a, b, c); }
  if (cut) { const ni = new Uint32Array(keepI); prim.getIndices().setArray(ni); }
  console.log(`  ROOTS: ${nroots} hanging roots, ${moved} points drawn in to ${k} of their distance from each root's middle line; ${cut} triangles cut off under ${ycut} of the height; ${rootTris.length / 3} triangles of root left`);
  P.setArray(pa);
}
const I0 = prim.getIndices().getArray();
/* their colour on the sheet (the report: their mean, and the limb's bark's above them, so the tint is chosen by number) */
if (ROOTS && rootTris.length && UV) { const tex = prim.getMaterial().getBaseColorTexture(), img = sharp(Buffer.from(tex.getImage())), meta = await img.metadata(), W = meta.width, Hh = meta.height;
  const raw = await img.ensureAlpha().raw().toBuffer(), uv = UV.getArray(), seen = new Uint8Array(W * Hh);
  const [x0, x1, zc, zr, ytop] = ROOTS;
  const paint = (tris, fn) => { for (let t = 0; t < tris.length; t += 3) { const q = [0, 1, 2].map(j => [uv[tris[t + j] * 2] * W, uv[tris[t + j] * 2 + 1] * Hh]);
      const u0 = Math.max(0, Math.floor(Math.min(q[0][0], q[1][0], q[2][0]) - 3)), u1 = Math.min(W - 1, Math.ceil(Math.max(q[0][0], q[1][0], q[2][0]) + 3)), v0 = Math.max(0, Math.floor(Math.min(q[0][1], q[1][1], q[2][1]) - 3)), v1 = Math.min(Hh - 1, Math.ceil(Math.max(q[0][1], q[1][1], q[2][1]) + 3));
      const seg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1e-9, u = Math.min(1, Math.max(0, ((px - a[0]) * dx + (py - a[1]) * dy) / l)), ex = a[0] + dx * u - px, ey = a[1] + dy * u - py; return Math.sqrt(ex * ex + ey * ey); };
      const sgn = (px, py, a, b) => (px - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (py - b[1]);
      for (let v = v0; v <= v1; v++) for (let u = u0; u <= u1; u++) { const px = u + 0.5, py = v + 0.5, d1 = sgn(px, py, q[0], q[1]), d2 = sgn(px, py, q[1], q[2]), d3 = sgn(px, py, q[2], q[0]);
        const inside = !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
        if (!inside && Math.min(seg(px, py, q[0], q[1]), seg(px, py, q[1], q[2]), seg(px, py, q[2], q[0])) > 2.5) continue;
        const o = v * W + u; if (seen[o]) continue; seen[o] = 1; fn(o * 4); } } };
  /* the limb's bark above them: the triangles of the limb over the roots, their texels not green */
  const bark = []; for (let t = 0; t < I0.length; t += 3) { const a = I0[t], b = I0[t + 1], c = I0[t + 2], xr = ((pa[a * 3] + pa[b * 3] + pa[c * 3]) / 3 - ax) * side, yr = ((pa[a * 3 + 1] + pa[b * 3 + 1] + pa[c * 3 + 1]) / 3 - lo[1]) / H;
    if (xr > x0 - 0.1 && xr < x1 + 0.1 && yr > ytop + 0.02 && yr < ytop + 0.07) bark.push(a, b, c); }
  const mean = (tris, keep) => { const m = [0, 0, 0]; let c = 0; seen.fill(0); paint(tris, (o) => { const r = raw[o], g = raw[o + 1], b = raw[o + 2]; if (keep && g > r * 1.08) return; m[0] += r; m[1] += g; m[2] += b; c++; }); return [m.map(x => +(x / Math.max(1, c)).toFixed(1)), c]; };
  const [mr, cr] = mean(rootTris, false), [mb, cb] = mean(bark, true);
  console.log(`  the roots' colour on the sheet (${W} px): ${mr.join(', ')} over ${cr} texels; the limb's bark above them: ${mb.join(', ')} over ${cb}`);
  if (ROOTTINT && !REPORT) { seen.fill(0); paint(rootTris, (o) => { for (let j = 0; j < 3; j++) raw[o + j] = Math.min(255, Math.round(raw[o + j] * ROOTTINT[j])); });
    tex.setImage(new Uint8Array(await sharp(raw, { raw: { width: W, height: Hh, channels: 4 } }).png({ compressionLevel: 3 }).toBuffer())).setMimeType('image/png');
    console.log(`  the roots' texels multiplied by ${ROOTTINT.join(', ')}: now about ${mr.map((x, j) => Math.round(x * ROOTTINT[j])).join(', ')}`); } }
/* B's triangles */
const keep = [];
for (let t = 0; t < I0.length; t += 3) { const a = I0[t], b = I0[t + 1], c = I0[t + 2];
  const cx = (pa[a * 3] + pa[b * 3] + pa[c * 3]) / 3, cy = ((pa[a * 3 + 1] + pa[b * 3 + 1] + pa[c * 3 + 1]) / 3 - lo[1]) / H;
  if (cy < ABOVE) continue;
  if (LIMB && LIMB.some(([x0, y1]) => (cx - ax) * side > x0 && cy < y1)) continue;
  keep.push(a, b, c); }
const used = new Map(); for (const i of keep) if (!used.has(i)) used.set(i, used.size);
console.log(`  B: ${keep.length / 3} triangles of the crown (above ${ABOVE} of the height${LIMB ? `, without the limb's box${LIMB.length > 1 ? 'es' : ''} (${LIMB.map(([x0, y1]) => `beyond ${x0} under ${y1}`).join('; ')})` : ''}), ${used.size} points, turned ${(TURN * 180 / Math.PI).toFixed(0)} degrees about the trunk, at ${SIZE} of its size`);
if (REPORT) process.exit(0);
const m = used.size, cs = Math.cos(TURN), sn = Math.sin(TURN);
const grow = (acc, size, fn) => { const src = acc.getArray(), out = new src.constructor((n + m) * size); out.set(src);
  for (const [i, j] of used) { const e = []; for (let k = 0; k < size; k++) e.push(src[i * size + k]); const r = fn ? fn(e) : e; for (let k = 0; k < size; k++) out[(n + j) * size + k] = r[k]; }
  acc.setArray(out); };
/* a point turned about the trunk's axis and sized from the axis at the cut's own height (so B's crown sits in A's) */
const y0 = lo[1] + H * ABOVE;
grow(P, 3, ([x, y, z]) => { const dx = (x - ax) * SIZE, dz = (z - az) * SIZE; return [ax + dx * cs + dz * sn, y0 + (y - y0) * SIZE, az - dx * sn + dz * cs]; });
if (N) grow(N, 3, ([x, y, z]) => [x * cs + z * sn, y, -x * sn + z * cs]);
if (TG) grow(TG, 4, ([x, y, z, w]) => [x * cs + z * sn, y, -x * sn + z * cs, w]);
if (UV) grow(UV, 2, null);
const idx = new Uint32Array(I0.length + keep.length); idx.set(I0); for (let k = 0; k < keep.length; k++) idx[I0.length + k] = n + used.get(keep[k]);
prim.getIndices().setArray(idx);
await io.write(OUT, doc);
console.log(`  wrote ${OUT}: ${n + m} points, ${idx.length / 3} triangles (A ${I0.length / 3} + B ${keep.length / 3})`);
