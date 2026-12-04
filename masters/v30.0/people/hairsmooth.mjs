// UNFINISHED (4 Dec 2026, R14: the helper that wrote this was stopped mid-work): its envelope pass flattens the loops on
// top of the hair but leaves the fringe strands, painted skin-pink underneath; its paint pass never ran. Not used by any
// build; kept so the work is not lost.
/* v30.0 · masters/v30.0/people/hairsmooth.mjs · a generated body's HAIR SMOOTHED, here, at no credits (the coordinator, after
   R12: "if the hair comes back as thick spikes, smooth it here in Blender (free) and show it before and after"). Done in
   Node on the file itself, not through Blender's import and export, so the rig, the skin, the sheets and every point's
   order pass through byte for byte; only the hair's points move.
   THE HAIR is found from the body as made: each point's colour read from its own base colour sheet at its sheet
   coordinates; a point is hair if it is dark (its brightest channel under 70) and stands on the head (within 0.20 m of the
   top; at the front, where the brows are, within 0.085 m), then the selection is grown by RINGS rings of neighbours (the
   strands' undersides, painted skin by the generator, are part of the same clumps). Points split along the sheet's seams
   move together (joined by position).
   THE SMOOTHING: Taubin's (a step in by LAMBDA, a step out by MU, ITER times), on the joined surface, the points outside the
   selection held, the grown rings eased in (their step scaled down ring by ring), so the hair's mass keeps its size and
   no edge forms where it meets the scalp. It works in the mesh's own space: the bind is a similarity (the armature's 0.01).
     node masters/v30.0/people/hairsmooth.mjs <in.glb> <out.glb> [ITER=12 LAMBDA=0.5 MU=-0.53 RINGS=2] */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import * as THREE from 'three';
import sharp from 'sharp';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const [IN, OUT] = process.argv.slice(2);
const ITER = +(process.env.ITER || 12), LAMBDA = +(process.env.LAMBDA || 0.5), MU = +(process.env.MU || -0.53), RINGS = +(process.env.RINGS || 2);
const doc = await io.read(IN), root = doc.getRoot();
const skin = root.listSkins()[0], prim = root.listMeshes()[0].listPrimitives()[0];
const P = prim.getAttribute('POSITION'), UV = prim.getAttribute('TEXCOORD_0'), J = prim.getAttribute('JOINTS_0'), W = prim.getAttribute('WEIGHTS_0');
const pos = P.getArray(); if (P.getNormalized() || !(pos instanceof Float32Array)) throw new Error('positions are quantized: run on the file before the prep');
const n = P.getCount();
const joints = skin.listJoints(), ibm = skin.getInverseBindMatrices();
const S = joints.map((j, k) => new THREE.Matrix4().multiplyMatrices(new THREE.Matrix4().fromArray(j.getWorldMatrix()), new THREE.Matrix4().fromArray(ibm.getElement(k, []))));
const world = new Float32Array(3 * n), p = [], jj = [], ww = [], v = new THREE.Vector3(), q = new THREE.Vector3();
for (let i = 0; i < n; i++) { P.getElement(i, p); J.getElement(i, jj); W.getElement(i, ww); v.set(0, 0, 0); const sw = ww[0] + ww[1] + ww[2] + ww[3] || 1;
  for (let k = 0; k < 4; k++) if (ww[k]) { q.set(p[0], p[1], p[2]).applyMatrix4(S[jj[k]]); v.addScaledVector(q, ww[k] / sw); } world.set([v.x, v.y, v.z], 3 * i); }
let top = -1e9; for (let i = 0; i < n; i++) top = Math.max(top, world[3 * i + 1]);
const tex = prim.getMaterial().getBaseColorTexture();
const { data, info } = await sharp(Buffer.from(tex.getImage())).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const uv = []; const dark = new Uint8Array(n);
for (let i = 0; i < n; i++) { UV.getElement(i, uv); const x = Math.min(info.width - 1, Math.max(0, Math.floor(uv[0] * info.width))), y = Math.min(info.height - 1, Math.max(0, Math.floor(uv[1] * info.height)));
  const o = 3 * (y * info.width + x); const mx = Math.max(data[o], data[o + 1], data[o + 2]);
  const wy = world[3 * i + 1], wz = world[3 * i + 2];
  const onHead = wy > top - 0.20 && (wz < 0.06 || wy > top - 0.085);
  dark[i] = mx < 70 && onHead ? 1 : 0; }
// join by position
const key = i => `${Math.round(pos[3 * i] * 1e4)},${Math.round(pos[3 * i + 1] * 1e4)},${Math.round(pos[3 * i + 2] * 1e4)}`;
const grp = new Int32Array(n), map = new Map(); let G = 0;
for (let i = 0; i < n; i++) { const k = key(i); let g = map.get(k); if (g == null) { g = G++; map.set(k, g); } grp[i] = g; }
const gp = new Float64Array(3 * G), gc = new Int32Array(G);
for (let i = 0; i < n; i++) { const g = grp[i]; gp[3 * g] += pos[3 * i]; gp[3 * g + 1] += pos[3 * i + 1]; gp[3 * g + 2] += pos[3 * i + 2]; gc[g]++; }
for (let g = 0; g < G; g++) for (let c = 0; c < 3; c++) gp[3 * g + c] /= gc[g];
const idx = prim.getIndices().getArray(); const nb = Array.from({ length: G }, () => new Set());
for (let t = 0; t < idx.length; t += 3) { const a = grp[idx[t]], b = grp[idx[t + 1]], c = grp[idx[t + 2]]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
for (let g = 0; g < G; g++) nb[g].delete(g);
const ring = new Int8Array(G).fill(-1);   // 0 = hair, 1..RINGS = grown, -1 = held
for (let i = 0; i < n; i++) if (dark[i]) ring[grp[i]] = 0;
for (let r = 1; r <= RINGS; r++) { const add = []; for (let g = 0; g < G; g++) if (ring[g] === r - 1) for (const h of nb[g]) if (ring[h] < 0) add.push(h); for (const h of add) if (ring[h] < 0) ring[h] = r; }
const wOf = g => ring[g] < 0 ? 0 : ring[g] === 0 ? 1 : 1 - ring[g] / (RINGS + 1);
const moving = [...Array(G).keys()].filter(g => ring[g] >= 0);
const step = (f) => { const nx = new Float64Array(3 * moving.length);
  moving.forEach((g, m) => { let sx = 0, sy = 0, sz = 0, c = 0; for (const h of nb[g]) { sx += gp[3 * h]; sy += gp[3 * h + 1]; sz += gp[3 * h + 2]; c++; }
    if (!c) { nx.set([gp[3 * g], gp[3 * g + 1], gp[3 * g + 2]], 3 * m); return; } const k = f * wOf(g);
    nx[3 * m] = gp[3 * g] + k * (sx / c - gp[3 * g]); nx[3 * m + 1] = gp[3 * g + 1] + k * (sy / c - gp[3 * g + 1]); nx[3 * m + 2] = gp[3 * g + 2] + k * (sz / c - gp[3 * g + 2]); });
  moving.forEach((g, m) => { gp[3 * g] = nx[3 * m]; gp[3 * g + 1] = nx[3 * m + 1]; gp[3 * g + 2] = nx[3 * m + 2]; }); };
const before = Float64Array.from(gp);
const unitM = Math.hypot(...S[0].elements.slice(0, 3));   // mesh units to metres
if (process.env.MODE === 'envelope') {
  /* THE ENVELOPE (the first, Taubin's, moved the hair half a millimetre and left every strand standing: a thin strand is not
     a bump a low-pass takes off): the hair's own broad shape found by a strong plain smoothing (ITER steps of LAMBDA, the
     strands collapse into the mass and the mass shrinks), lifted back out along its own normals by the median of how far
     the hair's points stood out from it (the mass keeps its size), and every hair point laid on that shape within CLAMP mm
     of where it was (the strands and loops that stood further out come in onto the mass; the hair's small relief stays) */
  for (let it = 0; it < ITER; it++) step(LAMBDA);
  const fn = new Float64Array(3 * G);
  for (let t = 0; t < idx.length; t += 3) { const a = grp[idx[t]], b = grp[idx[t + 1]], c = grp[idx[t + 2]];
    const ux = gp[3 * b] - gp[3 * a], uy = gp[3 * b + 1] - gp[3 * a + 1], uz = gp[3 * b + 2] - gp[3 * a + 2], vx = gp[3 * c] - gp[3 * a], vy = gp[3 * c + 1] - gp[3 * a + 1], vz = gp[3 * c + 2] - gp[3 * a + 2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx; for (const g of [a, b, c]) { fn[3 * g] += cx; fn[3 * g + 1] += cy; fn[3 * g + 2] += cz; } }
  const off = new Float64Array(G), list = [];
  for (const g of moving) { const l = Math.hypot(fn[3 * g], fn[3 * g + 1], fn[3 * g + 2]) || 1; for (let c = 0; c < 3; c++) fn[3 * g + c] /= l;
    off[g] = (before[3 * g] - gp[3 * g]) * fn[3 * g] + (before[3 * g + 1] - gp[3 * g + 1]) * fn[3 * g + 1] + (before[3 * g + 2] - gp[3 * g + 2]) * fn[3 * g + 2];
    if (ring[g] === 0) list.push(off[g]); }
  list.sort((a, b) => a - b); const lift = list[Math.floor(list.length / 2)], cl = +(process.env.CLAMP || 2) / 1000 / unitM;
  for (const g of moving) { const w = wOf(g), o = lift + Math.max(-cl, Math.min(cl, off[g] - lift));
    for (let c = 0; c < 3; c++) gp[3 * g + c] = before[3 * g + c] * (1 - w) + (gp[3 * g + c] + fn[3 * g + c] * o) * w; }
  console.log(`  envelope: lifted ${(lift * unitM * 1000).toFixed(1)} mm, each point within ${(cl * unitM * 1000).toFixed(1)} mm of it`);
} else for (let it = 0; it < ITER; it++) { step(LAMBDA); step(MU); }
let movedMax = 0, movedSum = 0; for (const g of moving) { const d = Math.hypot(gp[3 * g] - before[3 * g], gp[3 * g + 1] - before[3 * g + 1], gp[3 * g + 2] - before[3 * g + 2]); movedMax = Math.max(movedMax, d); movedSum += d; }
const np = Float32Array.from(pos);
for (let i = 0; i < n; i++) if (ring[grp[i]] >= 0) { const g = grp[i]; np[3 * i] = gp[3 * g]; np[3 * i + 1] = gp[3 * g + 1]; np[3 * i + 2] = gp[3 * g + 2]; }
P.setArray(np);
const N = prim.getAttribute('NORMAL');
if (N) { // the normals of the moved points again, area-weighted over the joined surface
  const fn = new Float64Array(3 * G);
  for (let t = 0; t < idx.length; t += 3) { const a = grp[idx[t]], b = grp[idx[t + 1]], c = grp[idx[t + 2]];
    const ux = gp[3 * b] - gp[3 * a], uy = gp[3 * b + 1] - gp[3 * a + 1], uz = gp[3 * b + 2] - gp[3 * a + 2], vx = gp[3 * c] - gp[3 * a], vy = gp[3 * c + 1] - gp[3 * a + 1], vz = gp[3 * c + 2] - gp[3 * a + 2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx; for (const g of [a, b, c]) { fn[3 * g] += cx; fn[3 * g + 1] += cy; fn[3 * g + 2] += cz; } }
  const na = Float32Array.from(N.getArray());
  for (let i = 0; i < n; i++) if (ring[grp[i]] >= 0) { const g = grp[i], l = Math.hypot(fn[3 * g], fn[3 * g + 1], fn[3 * g + 2]) || 1; na[3 * i] = fn[3 * g] / l; na[3 * i + 1] = fn[3 * g + 1] / l; na[3 * i + 2] = fn[3 * g + 2] / l; }
  N.setArray(na);
}
if (process.env.PAINT) {
  /* THE STRANDS' UNDERSIDES PAINTED AS HAIR: the generator painted skin on the hidden faces of the fringe's clumps (pink
     strips at the hairline from the front and three-quarter). Every triangle whose three places are hair or its first ring
     and stand above the hairline (within 0.11 m of the top) has the light texels under it (the brightest channel 70 or
     more) painted the hair's own median colour; nothing else on the sheet changes (counted). The sheet is written lossless. */
  const hairCols = []; for (let i = 0; i < n; i++) if (dark[i]) { UV.getElement(i, uv); const x = Math.min(info.width - 1, Math.floor(uv[0] * info.width)), y = Math.min(info.height - 1, Math.floor(uv[1] * info.height)); const o = 3 * (y * info.width + x); hairCols.push([data[o], data[o + 1], data[o + 2]]); }
  const med = [0, 1, 2].map(c => { const a = hairCols.map(h => h[c]).sort((x, y) => x - y); return a[a.length >> 1]; });
  const px = Buffer.from(data); let painted = 0;
  const U = prim.getAttribute('TEXCOORD_0');
  for (let t = 0; t < idx.length; t += 3) {
    const vs = [idx[t], idx[t + 1], idx[t + 2]];
    if (!vs.every(i => ring[grp[i]] >= 0 && ring[grp[i]] <= 1 && world[3 * i + 1] > top - 0.11)) continue;
    const T = vs.map(i => { U.getElement(i, uv); return [uv[0] * info.width, uv[1] * info.height]; });
    const x0 = Math.max(0, Math.floor(Math.min(...T.map(a => a[0])))), x1 = Math.min(info.width - 1, Math.ceil(Math.max(...T.map(a => a[0]))));
    const y0 = Math.max(0, Math.floor(Math.min(...T.map(a => a[1])))), y1 = Math.min(info.height - 1, Math.ceil(Math.max(...T.map(a => a[1]))));
    const d = (T[1][1] - T[2][1]) * (T[0][0] - T[2][0]) + (T[2][0] - T[1][0]) * (T[0][1] - T[2][1]); if (Math.abs(d) < 1e-9) continue;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const gx = x + 0.5, gy = y + 0.5;
      const l0 = ((T[1][1] - T[2][1]) * (gx - T[2][0]) + (T[2][0] - T[1][0]) * (gy - T[2][1])) / d, l1 = ((T[2][1] - T[0][1]) * (gx - T[2][0]) + (T[0][0] - T[2][0]) * (gy - T[2][1])) / d;
      if (l0 < -0.02 || l1 < -0.02 || 1 - l0 - l1 < -0.02) continue;
      const o = 3 * (y * info.width + x); if (Math.max(px[o], px[o + 1], px[o + 2]) < 70) continue;
      px[o] = med[0]; px[o + 1] = med[1]; px[o + 2] = med[2]; painted++;
    }
  }
  tex.setImage(new Uint8Array(await sharp(px, { raw: { width: info.width, height: info.height, channels: 3 } }).png({ compressionLevel: 6 }).toBuffer())).setMimeType('image/png');
  console.log(`  paint: ${painted} light texels under the hair's clumps painted the hair's colour ${med}`);
}
await io.write(OUT, doc);
const unit = unitM;
console.log(`hairsmooth: ${n} points, ${G} places; hair ${[...ring].filter(r => r === 0).length} places, grown ${moving.length - [...ring].filter(r => r === 0).length}; ` +
  `moved mean ${(movedSum / moving.length * unit * 1000).toFixed(1)} mm, most ${(movedMax * unit * 1000).toFixed(1)} mm; the head's top at ${top.toFixed(3)} m`);
