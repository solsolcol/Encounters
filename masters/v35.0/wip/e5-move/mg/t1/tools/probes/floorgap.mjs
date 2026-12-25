/* v29.0 · A FLOOR UNDER EVERY STEP, MEASURED (Chad, 1 Dec 2026, R84 of docs/V29.0-E5C1-PLAN.md: "Yes fix the doorways", of
   two strips in his flat's doorways with no floor under them, the night's navy showing through). A room's floor stops at
   its walls, and a doorway cut through a wall leaves the wall's own thickness with nothing under it unless a floor is laid
   there too; a still picture taken across the doorway never looks down into it. So it is measured: over a box of the
   world (BOX), every STEP metres, a ray is cast straight down from TOP; a point where nothing is met within DEPTH below
   the floor's level (Y) is a GAP. Every surface is read from both sides for the scan (a wall's underside counts as floor:
   what stands on it hides it), then given back. Gaps are joined into strips (cells touching) and each strip printed with
   its box and size; a strip outside every walkable room is still printed (read it against the rooms).
     ENC_DIST=<snap> CHROMIUM_PATH=... CH=e5c1 PHASE=room BOX="x0,x1,z0,z1" [Y=0] [TOP=0.4] [DEPTH=0.4] [STEP=0.02] [FACING=1]
       [OUT=dir] sh tools/bslot.sh node tools/probes/floorgap.mjs
   e5c1, his flat (R84): PHASE=night BOX="290.4,308.4,-4.4,4.2" (HX 300: his rooms, corridor and balcony with a margin).
   CHECK=1 (the proof, on a throwaway page state, before the scan itself): a hole is cut by hiding the floor under the eye;
   the scan must then find over 100 more uncovered cells there than once it is shown again (cells, not strips: a real gap
   beside the eye is in both); then the scan runs as without it.
   The proof needs the eye over open floor: her room's start (180 cells, none once shown); at night he lies in bed and the
   bed covers the cells round his eye (0 and 0: no proof there, not a fault in the scan).
   Her place (the origin), her floor's level: PHASE=room BOX="-5.8,3.0,-3.2,3.2" DEPTH=0.1. The eye for the proof is the
   lens's place in the world (the camera hangs in the look's rig: its own position is near the origin). */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH } from '../../testlib.mjs';
import { VIEWS, boot, reachPhase, toPlayReady } from './lensclip.mjs';

const CH = process.env.CH || 'e5c1', PHASE = process.env.PHASE || 'night';
const BOX = (process.env.BOX || '290.4,308.4,-4.4,4.2').split(',').map(Number);
const Y = +(process.env.Y || 0), TOP = +(process.env.TOP || 0.4), DEPTH = +(process.env.DEPTH || 0.4), STEP = +(process.env.STEP || 0.02);
const OUT = process.env.OUT || '/tmp/floorgap', CHECK = process.env.CHECK === '1', FACING = process.env.FACING === '1';
fs.mkdirSync(OUT, { recursive: true });

const SCAN = ({ BOX, Y, TOP, DEPTH, STEP, FACING }) => {
  /* every triangle of every visible, still mesh near the box (people's skinned bodies are not floors), in world space,
     laid flat: a ray straight down at a cell's centre meets a triangle when the centre is inside its outline from above
     and the triangle's height there is within the band. A wall's underside is such a triangle (what stands on it hides
     it); a wall's face is seen edge-on from above and covers nothing */
  const E = window.__enc, scene = E.scene, [x0, x1, z0, z1] = BOX;
  const nx = Math.round((x1 - x0) / STEP), nz = Math.round((z1 - z0) / STEP), cover = new Uint8Array(nx * nz);
  scene.updateMatrixWorld(true);
  const mul = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  const mm = (a, b) => { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  let meshes = 0, tris = 0; const LAY = { both: false, flip: false };
  const lay = (A, B, C) => {
    const minx = Math.min(A[0], B[0], C[0]), maxx = Math.max(A[0], B[0], C[0]), minz = Math.min(A[2], B[2], C[2]), maxz = Math.max(A[2], B[2], C[2]);
    if (maxx < x0 || minx > x1 || maxz < z0 || minz > z1) return;
    if (Math.max(A[1], B[1], C[1]) < Y - DEPTH || Math.min(A[1], B[1], C[1]) > Y + TOP) return;
    const d = (B[0] - A[0]) * (C[2] - A[2]) - (C[0] - A[0]) * (B[2] - A[2]); if (Math.abs(d) < 1e-9) return;
    /* FACING=1, as seen from above: a triangle facing up (its outline wound counter-clockwise seen from above: d < 0 in
       x-z), or one drawn from both sides, anywhere in the band; one facing down only at the floor's own level (the
       underside of a thing standing on the floor hides the floor under it): the ceiling of a room below, facing down,
       hides nothing, but a closed solid sunk below the floor (a pillar standing 15 cm down) then reads as a hole, and a
       strip touching it joins the world outside. Without it (the default) every triangle in the band covers: keep DEPTH
       above any room below (her floor: DEPTH=0.1, the five-foot way's ceiling 30 cm under it) */
    const up = (d < 0) !== LAY.flip, both = LAY.both;   // (a mirrored placement turns its faces: three draws it so)
    if (FACING && !up && !both && Math.min(A[1], B[1], C[1]) < Y - 0.02) return;
    tris++;
    const i0 = Math.max(0, Math.floor((minx - x0) / STEP - 0.5)), i1 = Math.min(nx - 1, Math.ceil((maxx - x0) / STEP - 0.5));
    const k0 = Math.max(0, Math.floor((minz - z0) / STEP - 0.5)), k1 = Math.min(nz - 1, Math.ceil((maxz - z0) / STEP - 0.5));
    for (let i = i0; i <= i1; i++) { const px = x0 + (i + 0.5) * STEP;
      for (let k = k0; k <= k1; k++) { const q = i * nz + k; if (cover[q]) continue; const pz = z0 + (k + 0.5) * STEP;
        const u = ((px - A[0]) * (C[2] - A[2]) - (C[0] - A[0]) * (pz - A[2])) / d, v = ((B[0] - A[0]) * (pz - A[2]) - (px - A[0]) * (B[2] - A[2])) / d;
        if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
        const y = A[1] + u * (B[1] - A[1]) + v * (C[1] - A[1]); if (y < Y - DEPTH || y > Y + TOP) continue;
        cover[q] = 1; } }
  };
  scene.traverse(o => {
    if (!o.isMesh || o.isSkinnedMesh || !o.visible || !o.geometry) return;
    for (let p = o.parent; p; p = p.parent) if (!p.visible) return;
    const g = o.geometry, pos = g.attributes && g.attributes.position; if (!pos) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (!g.boundingSphere) g.computeBoundingSphere();
    const ms = [];
    if (o.isInstancedMesh) { const a = o.instanceMatrix.array; for (let n = 0; n < o.count; n++) ms.push(mm(o.matrixWorld.elements, Array.from(a.subarray(n * 16, n * 16 + 16)))); }
    else ms.push(o.matrixWorld.elements);
    const idx = g.index, nT = (idx ? idx.count : pos.count) / 3;
    const groups = g.groups && g.groups.length ? g.groups : [{ start: 0, count: idx ? idx.count : pos.count, materialIndex: 0 }];
    let any = false;
    for (const m of ms) {
      const c = mul(m, g.boundingSphere.center.x, g.boundingSphere.center.y, g.boundingSphere.center.z), r = g.boundingSphere.radius * Math.cbrt(Math.abs(m[0] * (m[5] * m[10] - m[6] * m[9]) - m[4] * (m[1] * m[10] - m[2] * m[9]) + m[8] * (m[1] * m[6] - m[2] * m[5]))) + 0.01;
      if (c[0] + r < x0 || c[0] - r > x1 || c[2] + r < z0 || c[2] - r > z1 || c[1] - r > Y + TOP || c[1] + r < Y - DEPTH) continue;
      any = true; LAY.flip = (m[0] * (m[5] * m[10] - m[6] * m[9]) - m[4] * (m[1] * m[10] - m[2] * m[9]) + m[8] * (m[1] * m[6] - m[2] * m[5])) < 0;
      for (const gr of groups) { const mat = mats[gr.materialIndex] || mats[0]; if (!mat || mat.visible === false) continue; LAY.both = mat.side === 2;
        for (let t = gr.start / 3; t < (gr.start + gr.count) / 3 && t < nT; t++) {
          const a = idx ? idx.getX(t * 3) : t * 3, b = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, cc = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
          lay(mul(m, pos.getX(a), pos.getY(a), pos.getZ(a)), mul(m, pos.getX(b), pos.getY(b), pos.getZ(b)), mul(m, pos.getX(cc), pos.getY(cc), pos.getZ(cc))); } }
    }
    if (any) meshes++;
  });
  /* join touching uncovered cells into strips */
  const seen = new Uint8Array(nx * nz), strips = []; let gaps = 0;
  for (let s = 0; s < nx * nz; s++) {
    if (cover[s] || seen[s]) continue;
    const st = [s]; seen[s] = 1; let n = 0, ix0 = 1e9, ix1 = -1, iz0 = 1e9, iz1 = -1;
    while (st.length) { const c = st.pop(), i = Math.floor(c / nz), k = c % nz; n++;
      ix0 = Math.min(ix0, i); ix1 = Math.max(ix1, i); iz0 = Math.min(iz0, k); iz1 = Math.max(iz1, k);
      for (const [di, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = k + dk; if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const q = a * nz + b; if (!cover[q] && !seen[q]) { seen[q] = 1; st.push(q); } } }
    gaps += n;
    strips.push({ cells: n, area: +(n * STEP * STEP).toFixed(4), x: [+(x0 + ix0 * STEP).toFixed(3), +(x0 + (ix1 + 1) * STEP).toFixed(3)], z: [+(z0 + iz0 * STEP).toFixed(3), +(z0 + (iz1 + 1) * STEP).toFixed(3)], edge: ix0 === 0 || iz0 === 0 || ix1 === nx - 1 || iz1 === nz - 1 });
  }
  strips.sort((a, b) => b.area - a.area);
  return { meshes, tris, cells: nx * nz, gaps, strips };
};

(async () => {
  const b = await chromium.launch(LAUNCH), p = await b.newPage(VIEWS.desktop), errs = [], log = (...a) => console.log(...a);
  await boot(p, CH, log, errs); await toPlayReady(p); await reachPhase(p, PHASE);
  const args = { BOX, Y, TOP, DEPTH, STEP, FACING };
  let ok = true;
  if (CHECK) {
    /* the proof: hide the floor straight under the eye (the mesh a ray from the eye meets first, going down), scan a small
       box round the eye: it must find a strip; show it again: none */
    const cut = await p.evaluate(() => { const E = window.__enc, c = E.camera.getWorldPosition(new E.camera.position.constructor()), y = E.groundAt ? E.groundAt(c.x, c.z) || 0 : 0;
      /* the floor under the eye: the largest still mesh whose box holds the eye's spot and the floor's height */
      let best = null, bestA = 0; E.scene.updateMatrixWorld(true);
      E.scene.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || !o.visible || !o.geometry) return; const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox();
        const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
        if (c.x < bb.min.x || c.x > bb.max.x || c.z < bb.min.z || c.z > bb.max.z || y < bb.min.y - 0.01 || y > bb.max.y + 0.01 || bb.max.y - bb.min.y > 0.05) return;
        const A = (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z); if (A > bestA) { bestA = A; best = o; } });
      if (!best) return null; window.__fgCut = best; best.visible = false; return { name: best.name || best.type, x: c.x, z: c.z, y }; });
    if (!cut) { console.log('CHECK: no floor under the eye'); process.exit(2); }
    const a2 = { ...args, BOX: [cut.x - 0.3, cut.x + 0.3, cut.z - 0.3, cut.z + 0.3], Y: cut.y };
    const r1 = await p.evaluate(SCAN, a2);
    await p.evaluate(() => { window.__fgCut.visible = true; });
    const r2 = await p.evaluate(SCAN, a2);
    /* by uncovered cells, not strips: a real gap beside the eye is in both scans (R84's first run: the bathroom door's) */
    const pass = r1.gaps > r2.gaps + 100;
    console.log('CHECK', JSON.stringify({ cut: cut.name, hiddenGaps: r1.gaps, shownGaps: r2.gaps, pass }));
    ok = pass;
  }
  {
    const r = await p.evaluate(SCAN, args);
    fs.writeFileSync(OUT + '/floorgap-' + CH + '-' + PHASE + '.json', JSON.stringify(r, null, 1));
    console.log('meshes', r.meshes, 'triangles', r.tris, 'cells', r.cells, 'gap cells', r.gaps, 'strips', r.strips && r.strips.length);
    for (const s of (r.strips || []).slice(0, 40)) console.log(JSON.stringify(s));
  }
  if (errs.length) console.log('ERRORS', errs.slice(0, 8));
  await b.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
