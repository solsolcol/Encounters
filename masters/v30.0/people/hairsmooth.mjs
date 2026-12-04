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
function smoothstep(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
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
} else if (process.env.MODE === 'shell') {
  /* THE SHELL (R18, 4 Dec 2026: "U think this is ok?", of the radial pull-in's back: it moved only the points that stood
     out, so where layers of strands lay at different depths the outline stepped in ledges). Now EVERY hair point is laid on
     one smooth surface: seen from the head's middle C, a field of radii over every direction (a grid of GRID degrees), each
     cell the PCT percentile of the hair's radii within CONE degrees, then the field smoothed over the sphere (a Gaussian of
     SIG degrees, cells with no hair taking nothing); each hair point moved along its own direction onto the field, keeping
     only RELIEF mm of its own in or out (the hair's texture, never a ledge); the grown rings eased in; ITER2 Taubin steps
     after. Nothing that is not hair moves */
  const CY = +(process.env.CY || 0.115), GRID = +(process.env.GRID || 2), CONE = +(process.env.CONE || 7), PCT = +(process.env.PCT || 0.55),
        SIG = +(process.env.SIG || 9), RELIEF = +(process.env.RELIEF || 2.5) / 1000, ITER2 = +(process.env.ITER2 || 3), HEADH = +(process.env.HEADH || 0.27);
  const S0 = S[0], S0i = S0.clone().invert(), w = new THREE.Vector3();
  const gw = new Float64Array(3 * G);
  for (let g = 0; g < G; g++) { w.set(gp[3 * g], gp[3 * g + 1], gp[3 * g + 2]).applyMatrix4(S0); gw[3 * g] = w.x; gw[3 * g + 1] = w.y; gw[3 * g + 2] = w.z; }
  const head = []; for (let g = 0; g < G; g++) if (gw[3 * g + 1] > top - HEADH) head.push(g);
  const med = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
  const C = [med(head.map(g => gw[3 * g])), top - CY, med(head.map(g => gw[3 * g + 2]))];
  const D2R = Math.PI / 180, NE = Math.round(180 / GRID), NA = Math.round(360 / GRID);
  const rad = new Float64Array(G), dir = new Float64Array(3 * G);
  for (const g of head) { const x = gw[3 * g] - C[0], y = gw[3 * g + 1] - C[1], z = gw[3 * g + 2] - C[2], r = Math.hypot(x, y, z) || 1e-9;
    rad[g] = r; dir[3 * g] = x / r; dir[3 * g + 1] = y / r; dir[3 * g + 2] = z / r; }
  const cellDir = (e, a) => { const th = (e + 0.5) * GRID * D2R, ph = (a + 0.5) * GRID * D2R; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; };
  const cellOf = (dx, dy, dz) => [Math.min(NE - 1, Math.floor(Math.acos(Math.max(-1, Math.min(1, dy))) / D2R / GRID)), Math.floor(((Math.atan2(dz, dx) / D2R + 360) % 360) / GRID) % NA];
  /* the hair's points binned by cell, to gather a cone quickly */
  const bins = new Map(); const hairPts = moving.filter(g => ring[g] === 0 && rad[g] > 0);
  for (const g of hairPts) { const [e, a] = cellOf(dir[3 * g], dir[3 * g + 1], dir[3 * g + 2]); const k = e * NA + a; if (!bins.has(k)) bins.set(k, []); bins.get(k).push(g); }
  const gather = (d, deg) => { const cosC = Math.cos(deg * D2R), [e0, a0] = cellOf(d[0], d[1], d[2]), sp = Math.ceil(deg / GRID) + 1, out = [];
    for (let de = -sp; de <= sp; de++) { const e = e0 + de; if (e < 0 || e >= NE) continue;
      const wide = Math.min(NA, Math.ceil(sp / Math.max(0.12, Math.sin((e + 0.5) * GRID * D2R))));
      for (let da = -wide; da <= wide; da++) { const L = bins.get(e * NA + (((a0 + da) % NA) + NA) % NA); if (!L) continue;
        for (const h of L) if (dir[3 * h] * d[0] + dir[3 * h + 1] * d[1] + dir[3 * h + 2] * d[2] >= cosC) out.push(h); } }
    return out; };
  /* the raw field: each cell's percentile, where there is hair round it */
  const raw = new Float64Array(NE * NA).fill(NaN);
  for (let e = 0; e < NE; e++) for (let a = 0; a < NA; a++) { const d = cellDir(e, a), L = gather(d, CONE); if (L.length < 6) continue;
    const rs = L.map(h => rad[h]).sort((x, y) => x - y); raw[e * NA + a] = rs[Math.min(rs.length - 1, Math.floor(rs.length * PCT))]; }
  /* smoothed over the sphere (a Gaussian of SIG degrees by the angle between cells; cells with no hair add nothing) */
  const field = new Float64Array(NE * NA).fill(NaN), sp2 = Math.ceil(2.5 * SIG / GRID), cs = Math.cos(2.5 * SIG * D2R);
  for (let e = 0; e < NE; e++) for (let a = 0; a < NA; a++) { if (Number.isNaN(raw[e * NA + a])) continue; const d = cellDir(e, a); let sw = 0, sr = 0;
    for (let de = -sp2; de <= sp2; de++) { const e2 = e + de; if (e2 < 0 || e2 >= NE) continue;
      const wide = Math.min(NA, Math.ceil(sp2 / Math.max(0.12, Math.sin((e2 + 0.5) * GRID * D2R))));
      for (let da = -wide; da <= wide; da++) { const a2 = (((a + da) % NA) + NA) % NA, r0 = raw[e2 * NA + a2]; if (Number.isNaN(r0)) continue;
        const d2 = cellDir(e2, a2), c = d[0] * d2[0] + d[1] * d2[1] + d[2] * d2[2]; if (c < cs) continue;
        const ang = Math.acos(Math.min(1, c)) / D2R, wt = Math.exp(-0.5 * (ang / SIG) ** 2); sw += wt; sr += wt * r0; } }
    field[e * NA + a] = sr / sw; }
  /* the field at a direction: its cell, or the nearest cells that have one */
  const fieldAt = (dx, dy, dz) => { const [e0, a0] = cellOf(dx, dy, dz); let best = NaN, bd = -2;
    for (let de = -2; de <= 2; de++) { const e = e0 + de; if (e < 0 || e >= NE) continue; for (let da = -3; da <= 3; da++) { const a = (((a0 + da) % NA) + NA) % NA, f = field[e * NA + a]; if (Number.isNaN(f)) continue;
      const d = cellDir(e, a), c = d[0] * dx + d[1] * dy + d[2] * dz; if (c > bd) { bd = c; best = f; } } }
    return best; };
  /* THE FRINGE KEPT (R18's second look: the fringe laid on the shell lay on the forehead as a flat black cut-out, and lifting
     it to a hairline dragged the forehead's own skin up with it): where the head faces forward (azimuth within KEEPAZ
     degrees, eased out by KEEPAZ2) and below KEEPTOP metres under the top (eased over 2.5 cm), the hair keeps Meshy's own
     strands (their skin-pink undersides painted as hair, PAINT); the shell takes the top, the sides and the back */
  const KEEPTOP = +(process.env.KEEPTOP || 0), KEEPAZ = +(process.env.KEEPAZ || 40), KEEPAZ2 = +(process.env.KEEPAZ2 || 75);
  const keepW = (g) => { if (!(KEEPTOP > 0)) return 0; const x = gw[3 * g] - C[0], z = gw[3 * g + 2] - C[2], az = Math.abs(Math.atan2(x, z)) / D2R;
    return (1 - smoothstep(KEEPAZ, KEEPAZ2, az)) * smoothstep(top - KEEPTOP + 0.025, top - KEEPTOP, gw[3 * g + 1]); };
  let moved = 0, most = 0;
  for (const g of moving) { if (!(rad[g] > 0)) continue; const d = [dir[3 * g], dir[3 * g + 1], dir[3 * g + 2]], f = fieldAt(d[0], d[1], d[2]); if (Number.isNaN(f)) continue;
    const r1 = f + Math.max(-RELIEF, Math.min(RELIEF, rad[g] - f)), k = wOf(g) * (1 - keepW(g)), r2 = rad[g] + (r1 - rad[g]) * k;
    w.set(C[0] + d[0] * r2, C[1] + d[1] * r2, C[2] + d[2] * r2).applyMatrix4(S0i);
    gp[3 * g] = w.x; gp[3 * g + 1] = w.y; gp[3 * g + 2] = w.z; moved++; most = Math.max(most, Math.abs(rad[g] - r2)); }
  /* THE HAIRLINE (R18, the shell's front: the fringe lay on the forehead as a flat sheet, its edge a hard zig-zag): where
     the head faces forward (its azimuth within FRONT degrees, eased out to the temples by FRONT2), no hair point stands
     below the hairline, HL metres under the top: each is lifted to it and laid on the shell again in its new direction, so
     the fringe ends in one smooth line along the hairline instead of a cut-out on the skin */
  const HL = +(process.env.HL || 0), FRONT = +(process.env.FRONT || 35), FRONT2 = +(process.env.FRONT2 || 70);
  let lifted = 0;
  if (HL > 0) for (const g of moving) {
    w.set(gp[3 * g], gp[3 * g + 1], gp[3 * g + 2]).applyMatrix4(S0);
    const x = w.x - C[0], z = w.z - C[2], az = Math.abs(Math.atan2(x, z)) / D2R;
    const wf = 1 - smoothstep(FRONT, FRONT2, az), yh = top - HL;
    if (!(wf > 0) || w.y >= yh) continue;
    const y2 = w.y + (yh - w.y) * wf * wOf(g), dx = x, dy = y2 - C[1], dz = z, r = Math.hypot(dx, dy, dz) || 1e-9;
    const f = fieldAt(dx / r, dy / r, dz / r), rr = Number.isNaN(f) ? r : f;
    w.set(C[0] + dx / r * rr, C[1] + dy / r * rr, C[2] + dz / r * rr).applyMatrix4(S0i);
    gp[3 * g] = w.x; gp[3 * g + 1] = w.y; gp[3 * g + 2] = w.z; lifted++; }
  if (HL > 0) console.log(`  hairline: ${lifted} points lifted to ${(HL * 1000).toFixed(0)} mm under the top in front`);
  for (let it = 0; it < ITER2; it++) { step(LAMBDA); step(MU); }
  console.log(`  shell: centre ${C.map(v => v.toFixed(3))}; ${hairPts.length} hair points over ${bins.size} cells; ${moved} laid on the shell (most ${(most * 1000).toFixed(1)} mm), relief ${(RELIEF * 1000).toFixed(1)} mm; then ${ITER2} Taubin steps`);
} else if (process.env.MODE === 'radial') {
  /* THE RADIAL PULL-IN (4 Dec 2026, mine, after the helper was stopped): Meshy's hair is thin strands and loops standing
     off the head's mass, the scalp under them never modelled. Seen from the head's middle, every direction has its own
     inner hair surface; a strand is a point much FURTHER out than the inner surface in its direction. So: the head's middle
     C (the median x and z of the head's points, TOP minus CY high); every head point binned by its direction from C (BIN
     degrees); for each hair point (and its grown rings, eased), the PCT percentile of the radii of every head point, hair or
     skin, within CONE degrees of its own direction; a point further out than that by more than MARGIN mm is brought in to it
     (never pushed out). Then ITER2 Taubin steps over the moved points to take the kinks out. The face, ears and neck are not
     hair and never move. All in the bind's world (a similarity of the mesh's own space), each move taken back through it */
  const CY = +(process.env.CY || 0.115), BIN = +(process.env.BIN || 3), CONE = +(process.env.CONE || 9), PCT = +(process.env.PCT || 0.3),
        MARGIN = +(process.env.MARGIN || 3) / 1000, ITER2 = +(process.env.ITER2 || 4), HEADH = +(process.env.HEADH || 0.27);
  const S0 = S[0], S0i = S0.clone().invert(), w = new THREE.Vector3();
  const gw = new Float64Array(3 * G);
  for (let g = 0; g < G; g++) { w.set(gp[3 * g], gp[3 * g + 1], gp[3 * g + 2]).applyMatrix4(S0); gw[3 * g] = w.x; gw[3 * g + 1] = w.y; gw[3 * g + 2] = w.z; }
  const head = []; for (let g = 0; g < G; g++) if (gw[3 * g + 1] > top - HEADH) head.push(g);
  const med = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
  const C = [med(head.map(g => gw[3 * g])), top - CY, med(head.map(g => gw[3 * g + 2]))];
  const D2R = Math.PI / 180, nb2 = Math.round(180 / BIN), na2 = Math.round(360 / BIN);
  const bins = new Map(), rad = new Float64Array(G), dir = new Float64Array(3 * G);
  for (const g of head) { const x = gw[3 * g] - C[0], y = gw[3 * g + 1] - C[1], z = gw[3 * g + 2] - C[2], r = Math.hypot(x, y, z) || 1e-9;
    rad[g] = r; dir[3 * g] = x / r; dir[3 * g + 1] = y / r; dir[3 * g + 2] = z / r;
    const el = Math.min(nb2 - 1, Math.floor((Math.acos(Math.max(-1, Math.min(1, y / r))) / D2R) / BIN)), az = Math.floor(((Math.atan2(z, x) / D2R + 360) % 360) / BIN) % na2;
    const k = el * na2 + az; if (!bins.has(k)) bins.set(k, []); bins.get(k).push(g); }
  const cosC = Math.cos(CONE * D2R), span = Math.ceil(CONE / BIN) + 1;
  let pulled = 0, pullMax = 0; const target = new Map();
  for (const g of moving) { if (!(rad[g] > 0)) continue;
    const y = dir[3 * g + 1], el0 = Math.floor((Math.acos(Math.max(-1, Math.min(1, y))) / D2R) / BIN), az0 = Math.floor(((Math.atan2(dir[3 * g + 2], dir[3 * g]) / D2R + 360) % 360) / BIN);
    const rs = [];
    for (let de = -span; de <= span; de++) { const el = el0 + de; if (el < 0 || el >= nb2) continue;
      const wide = Math.min(na2, Math.ceil(span / Math.max(0.15, Math.sin(((el + 0.5) * BIN) * D2R))));
      for (let da = -wide; da <= wide; da++) { const L = bins.get(el * na2 + (((az0 + da) % na2) + na2) % na2); if (!L) continue;
        for (const h of L) if (dir[3 * h] * dir[3 * g] + dir[3 * h + 1] * dir[3 * g + 1] + dir[3 * h + 2] * dir[3 * g + 2] >= cosC) rs.push(rad[h]); } }
    if (rs.length < 8) continue;
    rs.sort((a, b) => a - b); const q = rs[Math.floor(rs.length * PCT)];
    if (rad[g] > q + MARGIN) target.set(g, q + MARGIN); }
  for (const [g, r] of target) { const k = wOf(g), r2 = rad[g] + (r - rad[g]) * k;
    w.set(C[0] + dir[3 * g] * r2, C[1] + dir[3 * g + 1] * r2, C[2] + dir[3 * g + 2] * r2).applyMatrix4(S0i);
    const d = (rad[g] - r2); if (d > 0) { pulled++; pullMax = Math.max(pullMax, d); }
    gp[3 * g] = w.x; gp[3 * g + 1] = w.y; gp[3 * g + 2] = w.z; }
  for (let it = 0; it < ITER2; it++) { step(LAMBDA); step(MU); }
  console.log(`  radial: centre ${C.map(v => v.toFixed(3))}; ${head.length} head places; ${pulled} brought in (most ${(pullMax * 1000).toFixed(1)} mm); then ${ITER2} Taubin steps`);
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
const PAINTRING = +(process.env.PAINTRING != null ? process.env.PAINTRING : 1);
const PAINTOFF = +(process.env.PAINTOFF || 0) / 1000, SKW = +(process.env.SKW || 8);
/* the skin's own radius over the directions from the head's middle (its non-hair points within 6 degrees), for PAINTOFF */
let offSkin = () => true;
if (PAINTOFF > 0) {
  const top2 = top, Cx = [], Cz = [];
  for (let i = 0; i < n; i++) if (world[3 * i + 1] > top2 - 0.27) { Cx.push(world[3 * i]); Cz.push(world[3 * i + 2]); }
  const md = a => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
  const C2 = [md(Cx), top2 - 0.115, md(Cz)], D2 = Math.PI / 180, GR = 2, NE2 = 90, NA2 = 180;
  const cellOf2 = (dx, dy, dz) => Math.min(NE2 - 1, Math.floor(Math.acos(Math.max(-1, Math.min(1, dy))) / D2 / GR)) * NA2 + Math.floor(((Math.atan2(dz, dx) / D2 + 360) % 360) / GR) % NA2;
  const cells = new Map();
  for (let i = 0; i < n; i++) { if (ring[grp[i]] >= 0 || world[3 * i + 1] < top2 - 0.27) continue;
    const x = world[3 * i] - C2[0], y = world[3 * i + 1] - C2[1], z = world[3 * i + 2] - C2[2], r = Math.hypot(x, y, z) || 1e-9, k = cellOf2(x / r, y / r, z / r);
    if (!cells.has(k)) cells.set(k, []); cells.get(k).push(r); }
  const skinAt = (dx, dy, dz) => { const e0 = Math.min(NE2 - 1, Math.floor(Math.acos(Math.max(-1, Math.min(1, dy))) / D2 / GR)), a0 = Math.floor(((Math.atan2(dz, dx) / D2 + 360) % 360) / GR) % NA2, rs = [];
    for (let de = -SKW; de <= SKW; de++) { const e = e0 + de; if (e < 0 || e >= NE2) continue; for (let da = -SKW; da <= SKW; da++) { const L = cells.get(e * NA2 + (((a0 + da) % NA2) + NA2) % NA2); if (L) rs.push(...L); } }
    if (rs.length < 4) return NaN; rs.sort((a, b) => a - b); return rs[rs.length >> 1]; };
  offSkin = (i) => { const x = world[3 * i] - C2[0], y = world[3 * i + 1] - C2[1], z = world[3 * i + 2] - C2[2], r = Math.hypot(x, y, z) || 1e-9, sk = skinAt(x / r, y / r, z / r);
    return Number.isNaN(sk) || r > sk + PAINTOFF; };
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
    /* (R18: PAINTRING 0 paints only triangles of the hair's own places, which a sheet's two sides share: its first grown ring
       took in the forehead's skin along the hairline and painted it as a flat black shape) */
    if (!vs.every(i => ring[grp[i]] >= 0 && ring[grp[i]] <= PAINTRING && world[3 * i + 1] > top - 0.11)) continue;
    /* (PAINTOFF: a first-ring point is painted only where it stands OFF the skin, more than PAINTOFF mm out from the skin's own
       radius in its direction from the head's middle: a strand's underside, never the forehead under it) */
    if (PAINTOFF > 0 && !vs.every(i => ring[grp[i]] === 0 || offSkin(i))) continue;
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
