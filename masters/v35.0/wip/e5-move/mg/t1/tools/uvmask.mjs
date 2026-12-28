/* v33.0: WHERE A BODY PART LIES ON ITS PAINT SHEET (episode 5 chapter 5's night clerk: his white polo and trousers made
   the hotel's dark uniform, tools/recloth.py). Every triangle of a skinned model whose three corners are carried mostly
   by bones matching a pattern is drawn, by its texture coordinates, into a mask the size of the base colour sheet; the
   mask is grown by GROW pixels so a seam's edge texels are inside it. Several groups may be asked at once, each its own
   grey level (the first 255, the next 254, ...), a later group never overwriting an earlier one.
     node tools/uvmask.mjs <in.glb> <out.pgm> [GROW=2] '<regex>' ['<regex>' ...]
   A group is '<regex>' (all three corners carried by a matching bone), '!<regex>' (no corner carried by a matching
   bone: the face kept out of a cloth's group), either with '@<from>,<to>' after it: the triangle's middle, as the model
   stands bound, between those SHARES OF ITS HEIGHT (0 its lowest point, 1 its highest: a quantized file keeps its
   metres in its skin, so a height is asked as a share) (cloth that rides another bone than its garment's: a polo's hem
   carried by the hips, a trouser hem by the feet; split by where the hem is, the colour test doing the rest).
   Writes a binary PGM (P5), white where nothing matched being 0. Prints each group's share of the sheet and the bones it
   took, so a pattern that took nothing, or too much, is seen before anything is painted. */
import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter(a => /^[A-Z]+=/.test(a)).map(a => a.split('=')));
const [inp, out, ...pats] = args.filter(a => !/^[A-Z]+=/.test(a));
if (!inp || !out || !pats.length) { console.log("usage: node tools/uvmask.mjs <in.glb> <out.pgm> [GROW=2] '<regex>' ..."); process.exit(2); }
const GROW = +(opt.GROW || 2), SPECS = pats.map(p => { const [re, win] = p.split('@'), not = re.startsWith('!');
  return { not, re: new RegExp(not ? re.slice(1) : re, 'i'), win: win ? win.split(',').map(Number) : null, src: p }; });
const RES = SPECS.map(q => q.re);
const doc = await io.read(inp), root = doc.getRoot();
const sheets = [...new Set(root.listMaterials().map(m => m.getBaseColorTexture()).filter(Boolean))];
if (sheets.length !== 1) { console.log(`refused: ${sheets.length} base colour sheets`); process.exit(1); }
const [W, H] = sheets[0].getSize();
const mask = new Uint8Array(W * H), took = RES.map(() => new Set());
const skinOf = new Map(); for (const n of root.listNodes()) if (n.getMesh() && n.getSkin()) skinOf.set(n.getMesh(), n.getSkin());
let tris = 0, uvMin = [Infinity, Infinity], uvMax = [-Infinity, -Infinity];
for (const mesh of root.listMeshes()) {
  const skin = skinOf.get(mesh); if (!skin) continue;
  const names = skin.listJoints().map(j => j.getName().replace(/^mixamorig:?/i, ''));
  for (const prim of mesh.listPrimitives()) {
    const uv = prim.getAttribute('TEXCOORD_0'), J = prim.getAttribute('JOINTS_0'), Wt = prim.getAttribute('WEIGHTS_0'), ix = prim.getIndices(), PO = prim.getAttribute('POSITION');
    if (!uv || !J || !Wt) continue;
    const n = uv.getCount(), U = new Float32Array(n * 2), Y = new Float32Array(n), BN = new Array(n), j4 = [0, 0, 0, 0], w4 = [0, 0, 0, 0], t2 = [0, 0], p3 = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      J.getElement(i, j4); Wt.getElement(i, w4); let b = 0; for (let k = 1; k < 4; k++) if (w4[k] > w4[b]) b = k;
      BN[i] = names[j4[b]] || ''; PO.getElement(i, p3); Y[i] = p3[1];
    }
    { let lo = Infinity, hi = -Infinity; for (let i = 0; i < n; i++) { lo = Math.min(lo, Y[i]); hi = Math.max(hi, Y[i]); }
      for (let i = 0; i < n; i++) Y[i] = (Y[i] - lo) / Math.max(1e-9, hi - lo); }
    for (let i = 0; i < n; i++) {
      uv.getElement(i, t2); U[i * 2] = t2[0]; U[i * 2 + 1] = t2[1];
      uvMin = [Math.min(uvMin[0], t2[0]), Math.min(uvMin[1], t2[1])]; uvMax = [Math.max(uvMax[0], t2[0]), Math.max(uvMax[1], t2[1])];
    }
    const T = ix ? ix.getCount() / 3 : n / 3;
    for (let t = 0; t < T; t++) {
      const a = ix ? ix.getScalar(t * 3) : t * 3, b = ix ? ix.getScalar(t * 3 + 1) : t * 3 + 1, c = ix ? ix.getScalar(t * 3 + 2) : t * 3 + 2;
      let g = -1;
      for (let q = 0; q < SPECS.length && g < 0; q++) { const S0 = SPECS[q], m = [a, b, c].map(v => S0.re.test(BN[v]));
        if (S0.not ? m.some(Boolean) : !m.every(Boolean)) continue;
        if (S0.win) { const yc = (Y[a] + Y[b] + Y[c]) / 3; if (yc < S0.win[0] || yc >= S0.win[1]) continue; }
        g = q; for (const v of [a, b, c]) took[q].add(BN[v]); }
      if (g < 0) continue;
      tris++;
      const P = [a, b, c].map(v => [U[v * 2] * W, U[v * 2 + 1] * H]), level = 255 - g;
      const x0 = Math.max(0, Math.floor(Math.min(P[0][0], P[1][0], P[2][0])) - GROW), x1 = Math.min(W - 1, Math.ceil(Math.max(P[0][0], P[1][0], P[2][0])) + GROW);
      const y0 = Math.max(0, Math.floor(Math.min(P[0][1], P[1][1], P[2][1])) - GROW), y1 = Math.min(H - 1, Math.ceil(Math.max(P[0][1], P[1][1], P[2][1])) + GROW);
      const ed = (p, q, x, y) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
      const area = ed(P[0], P[1], P[2][0], P[2][1]); if (Math.abs(area) < 1e-9) continue;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5;
        let e0 = ed(P[1], P[2], px, py) / area, e1 = ed(P[2], P[0], px, py) / area, e2 = ed(P[0], P[1], px, py) / area;
        /* inside the triangle grown by GROW pixels: each edge's signed distance in pixels */
        const inside = [[e0, P[1], P[2]], [e1, P[2], P[0]], [e2, P[0], P[1]]].every(([e, p, q]) => e * Math.abs(area) / Math.hypot(q[0] - p[0], q[1] - p[1]) >= -GROW);
        if (!inside) continue;
        const k = y * W + x; if (!mask[k]) mask[k] = level;
      }
    }
  }
}
fs.writeFileSync(out, Buffer.concat([Buffer.from(`P5\n${W} ${H}\n255\n`), Buffer.from(mask)]));
console.log(`${inp}: ${W}x${H}, ${tris} triangles drawn; texture coordinates from (${uvMin.map(v => v.toFixed(3))}) to (${uvMax.map(v => v.toFixed(3))})`);
RES.forEach((re, g) => { let c = 0; for (const v of mask) if (v === 255 - g) c++;
  console.log(`  group ${g + 1} ${SPECS[g].src}: ${(100 * c / (W * H)).toFixed(1)} % of the sheet; bones ${[...took[g]].sort().join(', ') || 'NONE'}`); });
