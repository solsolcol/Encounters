/* farbody.cjs (v32.0) · A LIGHT BODY OF A MODEL FOR THE FAR DISTANCE, made from the model itself.

   A generated tree (Meshy's, Hunyuan's) is one fused surface whose paint is cut into thousands of small islands: every
   edge is a seam, so a simplifier that respects the sheet cannot take a triangle out of it (tried on episode 4's rain
   tree, 14 Dec 2026: 34,787 triangles asked down to a fifth came back as 31,898; LEARNINGS v8.0 says the same of a flat
   export). Its far body cannot keep the sheet. So this tool gives the far body its paint ANOTHER way:
     1. the model's own places are welded (one point a place) and its node's transform is baked in, so the far body
        stands exactly where and as large as the model does;
     2. each point takes the colour of the sheet under the triangles round it (four samples a triangle, weighted by the
        triangle's size, in linear light), kept as a vertex colour;
     3. the welded surface is simplified by meshoptimizer to the triangle count asked (no sheet in the way now);
     4. the file is written with one plain matte material, no picture and NO NORMALS: three's loader then shades each
        triangle by its own face. (Smooth normals were tried first, 14 Dec 2026: a leaf is a thin lobe, and a point
        shared by its top and its underside got a normal pointing sideways, so a crown seen from below, as a road's
        trees are, took the sky's light on its underside and stood a quarter brighter and bluer than its model in the
        same view. `--smooth` still writes them, for a far body that is not foliage.)
   What it is for: a body drawn only where it is small on screen (past about 45 m on episode 5 chapter 4's road, at
   night): the same shape and the same colours a metre apart, none of the sheet's detail. NEVER a near body (v14.14,
   v26.5: a thing seen close keeps every triangle and every map). The model's own file is read, never written.

     node tools/farbody.cjs <in.glb> <out.glb> <triangles> [error 0.05] [--smooth]
   Prints what it read, what it wrote and how far the two bounds differ; exits 1 if the far body's bounds left the
   model's by more than 3 % of its height or it came back with over 1.5 times the triangles asked. */
const fs = require('fs'), path = require('path');
const DEPS = process.env.ENC_DEPS || '/home/user/deps/node_modules';
const { Document, NodeIO } = require(DEPS + '/@gltf-transform/core');
const { ALL_EXTENSIONS } = require(DEPS + '/@gltf-transform/extensions');
const { MeshoptDecoder, MeshoptSimplifier } = require(DEPS + '/meshoptimizer');
const sharp = require(DEPS + '/sharp');

(async () => {
  const SMOOTH = process.argv.includes('--smooth');
  const [src, out, wantS, errS] = process.argv.slice(2).filter(a => !/^--/.test(a));
  if (!src || !out || !wantS) { console.error('usage: node tools/farbody.cjs <in.glb> <out.glb> <triangles> [error]'); process.exit(2); }
  const want = +wantS, maxErr = errS ? +errS : 0.05;
  await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const doc = await io.read(src), root = doc.getRoot();

  /* ---- every triangle of the model, in the world's own places, with the colour of its sheet */
  const P = [], key = new Map();                                   // welded points
  const tri = [];                                                  // [a, b, c] welded
  const acc = [];                                                  // per welded point: r, g, b, weight (linear light)
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const sheets = new Map();
  const sheetOf = async (tex) => { if (!tex) return null; if (sheets.has(tex)) return sheets.get(tex);
    const { data, info } = await sharp(Buffer.from(tex.getImage())).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const S = { d: data, w: info.width, h: info.height, c: info.channels }; sheets.set(tex, S); return S; };
  const sample = (S, u, v) => { u -= Math.floor(u); v -= Math.floor(v); const x = Math.min(S.w - 1, Math.floor(u * S.w)), y = Math.min(S.h - 1, Math.floor(v * S.h)), i = (y * S.w + x) * S.c;
    return [lin(S.d[i]), lin(S.d[i + 1]), lin(S.d[i + 2])]; };
  let trisIn = 0, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const node of root.listNodes()) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix();
    for (const prim of mesh.listPrimitives()) { if (prim.getMode() !== 4) continue;
      const pos = prim.getAttribute('POSITION'), uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices(), mat = prim.getMaterial();
      const S = mat ? await sheetOf(mat.getBaseColorTexture()) : null, bc = mat ? mat.getBaseColorFactor() : [1, 1, 1, 1];
      const n = pos.getCount(), w = new Int32Array(n), v = [0, 0, 0], t2 = [0, 0], UV = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { pos.getElement(i, v);
        const x = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], y = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], z = m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14];
        for (let k = 0; k < 3; k++) { const q = [x, y, z][k]; mn[k] = Math.min(mn[k], q); mx[k] = Math.max(mx[k], q); }
        const kk = Math.round(x * 2e4) + ',' + Math.round(y * 2e4) + ',' + Math.round(z * 2e4); let j = key.get(kk);
        if (j == null) { j = P.length / 3; key.set(kk, j); P.push(x, y, z); acc.push(0, 0, 0, 0); } w[i] = j;
        if (uv) { uv.getElement(i, t2); UV[i * 2] = t2[0]; UV[i * 2 + 1] = t2[1]; } }
      const T = (idx ? idx.getCount() : n) / 3; trisIn += T;
      for (let t = 0; t < T; t++) { const i0 = idx ? idx.getScalar(t * 3) : t * 3, i1 = idx ? idx.getScalar(t * 3 + 1) : t * 3 + 1, i2 = idx ? idx.getScalar(t * 3 + 2) : t * 3 + 2;
        const a = w[i0], b = w[i1], c = w[i2]; if (a === b || b === c || a === c) continue; tri.push(a, b, c);
        const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], vx = P[c * 3] - P[a * 3], vy = P[c * 3 + 1] - P[a * 3 + 1], vz = P[c * 3 + 2] - P[a * 3 + 2];
        const area = 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) + 1e-12;
        let col = [bc[0], bc[1], bc[2]];
        if (S) { col = [0, 0, 0]; const U = [[UV[i0 * 2], UV[i0 * 2 + 1]], [UV[i1 * 2], UV[i1 * 2 + 1]], [UV[i2 * 2], UV[i2 * 2 + 1]]];
          const cu = (U[0][0] + U[1][0] + U[2][0]) / 3, cv = (U[0][1] + U[1][1] + U[2][1]) / 3;
          for (const [su, sv] of [[cu, cv], ...U.map(([a2, b2]) => [cu + (a2 - cu) * 0.55, cv + (b2 - cv) * 0.55])]) { const q = sample(S, su, sv); col[0] += q[0] * bc[0] / 4; col[1] += q[1] * bc[1] / 4; col[2] += q[2] * bc[2] / 4; } }
        for (const j of [a, b, c]) { acc[j * 4] += col[0] * area; acc[j * 4 + 1] += col[1] * area; acc[j * 4 + 2] += col[2] * area; acc[j * 4 + 3] += area; } } } }
  if (!tri.length) { console.error('farbody: no triangles read from', src); process.exit(1); }
  const H = mx[1] - mn[1];

  /* ---- simplified: meshoptimizer on the welded surface, to the count asked */
  const pos32 = new Float32Array(P), ind = new Uint32Array(tri);
  let [res, err] = MeshoptSimplifier.simplify(ind, pos32, 3, Math.max(3, Math.round(want) * 3), maxErr, []);
  if (res.length / 3 > want * 1.5) { const r2 = MeshoptSimplifier.simplify(ind, pos32, 3, Math.max(3, Math.round(want) * 3), Math.min(1, maxErr * 4), []); if (r2[0].length < res.length) { res = r2[0]; err = r2[1]; } }

  /* ---- only the points still used; their colours; smooth normals again */
  const map = new Int32Array(P.length / 3).fill(-1); let nv = 0; for (const i of res) if (map[i] < 0) map[i] = nv++;
  const oP = new Float32Array(nv * 3), oC = new Float32Array(nv * 3), oN = new Float32Array(nv * 3), oI = new Uint32Array(res.length);
  for (let i = 0; i < map.length; i++) { const j = map[i]; if (j < 0) continue; oP[j * 3] = P[i * 3]; oP[j * 3 + 1] = P[i * 3 + 1]; oP[j * 3 + 2] = P[i * 3 + 2]; }
  /* THE COLOURS: every point of the model, kept or not, gives its colour (by the surface it stood for) to the NEAREST
     point that stays. A simplifier takes the thin things first, which on a tree are its leaves: the first far bodies
     took only the kept points' own colours and came out with a third less green than their models, measured in the
     game on the same view (14 Dec 2026). The model's whole surface is in the far body's colours this way */
  { const cell = Math.max(1e-6, Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) / 24), grid = new Map();
    const ck = (x, y, z) => Math.floor((x - mn[0]) / cell) + ',' + Math.floor((y - mn[1]) / cell) + ',' + Math.floor((z - mn[2]) / cell);
    for (let j = 0; j < nv; j++) { const k = ck(oP[j * 3], oP[j * 3 + 1], oP[j * 3 + 2]); let L = grid.get(k); if (!L) grid.set(k, L = []); L.push(j); }
    const sum = new Float64Array(nv * 4);
    for (let i = 0; i < map.length; i++) { const wgt = acc[i * 4 + 3]; if (!(wgt > 0)) continue; const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
      let best = map[i], bd = best >= 0 ? 0 : Infinity;
      if (best < 0) { const cx = Math.floor((x - mn[0]) / cell), cy = Math.floor((y - mn[1]) / cell), cz = Math.floor((z - mn[2]) / cell);
        for (let r = 1; r <= 24 && !(bd < (r - 1) * cell * (r - 1) * cell); r++)
          for (let ax = cx - r; ax <= cx + r; ax++) for (let ay = cy - r; ay <= cy + r; ay++) for (let az = cz - r; az <= cz + r; az++) {
            if (Math.max(Math.abs(ax - cx), Math.abs(ay - cy), Math.abs(az - cz)) !== r && r > 1) continue;      // (the shell only, past the first cube)
            const L = grid.get(ax + ',' + ay + ',' + az); if (!L) continue;
            for (const j of L) { const dd = (oP[j * 3] - x) ** 2 + (oP[j * 3 + 1] - y) ** 2 + (oP[j * 3 + 2] - z) ** 2; if (dd < bd) { bd = dd; best = j; } } } }
      if (best < 0) continue;
      sum[best * 4] += acc[i * 4]; sum[best * 4 + 1] += acc[i * 4 + 1]; sum[best * 4 + 2] += acc[i * 4 + 2]; sum[best * 4 + 3] += wgt; }
    for (let j = 0; j < nv; j++) { const wgt = sum[j * 4 + 3] || 1; oC[j * 3] = sum[j * 4] / wgt; oC[j * 3 + 1] = sum[j * 4 + 1] / wgt; oC[j * 3 + 2] = sum[j * 4 + 2] / wgt; } }
  for (let k = 0; k < res.length; k++) oI[k] = map[res[k]];
  const omn = [1e9, 1e9, 1e9], omx = [-1e9, -1e9, -1e9];
  for (let t = 0; t < oI.length; t += 3) { const a = oI[t], b = oI[t + 1], c = oI[t + 2];
    const ux = oP[b * 3] - oP[a * 3], uy = oP[b * 3 + 1] - oP[a * 3 + 1], uz = oP[b * 3 + 2] - oP[a * 3 + 2], vx = oP[c * 3] - oP[a * 3], vy = oP[c * 3 + 1] - oP[a * 3 + 1], vz = oP[c * 3 + 2] - oP[a * 3 + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;                      // (its length is twice the area: the weight)
    for (const j of [a, b, c]) { oN[j * 3] += nx; oN[j * 3 + 1] += ny; oN[j * 3 + 2] += nz; } }
  for (let j = 0; j < nv; j++) { const l = Math.hypot(oN[j * 3], oN[j * 3 + 1], oN[j * 3 + 2]) || 1; oN[j * 3] /= l; oN[j * 3 + 1] /= l; oN[j * 3 + 2] /= l;
    for (let k = 0; k < 3; k++) { omn[k] = Math.min(omn[k], oP[j * 3 + k]); omx[k] = Math.max(omx[k], oP[j * 3 + k]); } }

  /* ---- written: one mesh, one matte material, its colours on its points */
  const d2 = new Document(), buf = d2.createBuffer();
  const mat = d2.createMaterial('FarBody').setBaseColorFactor([1, 1, 1, 1]).setMetallicFactor(0).setRoughnessFactor(1);
  const prim = d2.createPrimitive().setMaterial(mat)
    .setIndices(d2.createAccessor().setType('SCALAR').setArray(nv > 65535 ? oI : new Uint16Array(oI)).setBuffer(buf))
    .setAttribute('POSITION', d2.createAccessor().setType('VEC3').setArray(oP).setBuffer(buf))
    .setAttribute('COLOR_0', d2.createAccessor().setType('VEC3').setArray(oC).setBuffer(buf));
  if (SMOOTH) prim.setAttribute('NORMAL', d2.createAccessor().setType('VEC3').setArray(oN).setBuffer(buf));
  const name = path.basename(out).replace(/\.glb$/i, '');
  d2.createScene(name).addChild(d2.createNode(name).setMesh(d2.createMesh(name).addPrimitive(prim)));
  await new NodeIO().write(out, d2);

  const drift = Math.max(...[0, 1, 2].map(k => Math.max(Math.abs(omn[k] - mn[k]), Math.abs(omx[k] - mx[k])))) / H;
  /* the two mean colours BY SURFACE (each triangle by its size): the model's from its sheet, the far body's from its points */
  const mean0 = [0, 0, 0]; { let w0 = 0; for (let i = 0; i < acc.length / 4; i++) { w0 += acc[i * 4 + 3]; for (let k = 0; k < 3; k++) mean0[k] += acc[i * 4 + k]; } for (let k = 0; k < 3; k++) mean0[k] /= (w0 || 1); }
  let mean = [0, 0, 0]; { let w1 = 0; for (let t = 0; t < oI.length; t += 3) { const a = oI[t], b = oI[t + 1], c = oI[t + 2];
      const ux = oP[b * 3] - oP[a * 3], uy = oP[b * 3 + 1] - oP[a * 3 + 1], uz = oP[b * 3 + 2] - oP[a * 3 + 2], vx = oP[c * 3] - oP[a * 3], vy = oP[c * 3 + 1] - oP[a * 3 + 1], vz = oP[c * 3 + 2] - oP[a * 3 + 2];
      const ar = 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx); w1 += ar;
      for (let k = 0; k < 3; k++) mean[k] += ar * (oC[a * 3 + k] + oC[b * 3 + k] + oC[c * 3 + k]) / 3; } for (let k = 0; k < 3; k++) mean[k] /= (w1 || 1); }
  console.log(path.basename(src), '->', path.basename(out) + ':', trisIn, 'triangles read,', P.length / 3, 'places;', oI.length / 3, 'triangles and', nv, 'points written (asked', want + ', error', (+err).toFixed(4) + ');',
    'bounds', mn.map(q => q.toFixed(2)).join(','), '..', mx.map(q => q.toFixed(2)).join(','), '->', omn.map(q => q.toFixed(2)).join(','), '..', omx.map(q => q.toFixed(2)).join(','),
    '(off by', (drift * 100).toFixed(1) + ' % of its height); mean colour by surface (linear): the model', mean0.map(q => q.toFixed(3)).join(','), 'the far body', mean.map(q => q.toFixed(3)).join(','), ';', fs.statSync(out).size, 'bytes');
  if (drift > 0.03 || oI.length / 3 > want * 1.5) { console.error('farbody: REFUSED (bounds off by ' + (drift * 100).toFixed(1) + ' %, ' + oI.length / 3 + ' triangles for ' + want + ' asked)'); process.exit(1); }
})().catch(e => { console.error('farbody: ERR', e.stack || e.message); process.exit(1); });
