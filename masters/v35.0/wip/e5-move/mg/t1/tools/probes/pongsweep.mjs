/* v29.1 (R124): POPG'S WALK TO THE SHUTTER, SWEPT. Build 4 moved where he stands once cleared (PSTAND, x 1.5, z 0.12), so
   his walk in the warning (b_build3.js warning(): PSTAND -> (1.4, 1.6) -> (0.9, 2.5)) now starts from there; on a slow box
   the walk is over in three drawn frames, so it is not sampled as it plays but SWEPT: once he is walking, his drawn skin
   (every 2nd point, posed in the walk's take) is taken into his own frame and carried along the path every 5 cm, turned
   to the way he travels (the engine's rule: a rig at 0 faces +z), and, as the worst case, at eight turns; against every
   other shown mesh of the shop near the path, laid as solid surface points 1 cm apart into a 2 cm grid (a big flat board
   has only its corners for vertices, so vertices alone cannot see a body through its middle). Each step: his points IN an
   occupied cell (a clip), and within one cell of one (touching, 2 to 4 cm); the meshes hit, named. The old path from
   build 3's spot (1.2, -0.18) is swept beside it, the same way, for comparison.
     ENC_DIST=<snap> CHROMIUM_PATH=... [SWAPJS=e4c2=<file>] sh tools/bslot.sh node tools/probes/pongsweep.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x,c'));
await p.waitForFunction(() => { const P = window.__enc.stage.cast.pong; return P && P.ready && !!P.walk; }, null, { timeout: 900000, polling: 100 });
/* PATHS: the paths swept, as JSON { name: [[x, z], ...] } (default: today's and build 3's) */
const PATHS = process.env.PATHS ? JSON.parse(process.env.PATHS) : { now: [[1.5, 0.12], [1.4, 1.6], [0.9, 2.5]], before: [[1.2, -0.18], [1.4, 1.6], [0.9, 2.5]] };
const r = await p.evaluate((PATHS) => {
  const E = window.__enc, S = E.stage, P = S.cast.pong, W = S.film.worldS; W.updateWorldMatrix(true, true); P.group.updateWorldMatrix(true, true);
  const V = E.camera.position.constructor, M4 = E.camera.matrixWorld.constructor, Q = E.camera.quaternion.constructor, v = new V();
  /* his skin in his own frame */
  const inv = P.group.matrixWorld.clone().invert(), body = [];
  P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 2) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld).applyMatrix4(inv); if (v.y > 0.03 / Math.max(1e-6, P.group.scale.y)) body.push(v.clone()); } });
  /* the shop's solids near both paths, as surface points 1 cm apart, into a 2 cm grid */
  const BX = [0.2, 2.6], BZ = [-0.9, 3.2], C = 0.02, grid = new Map(), names = [];
  const key = (x, y, z) => ((Math.floor((x + 5) / C) * 1024) + Math.floor((y + 1) / C)) * 1024 + Math.floor((z + 5) / C);
  const own = new Set(); P.group.traverse(o => own.add(o)); if (S.cast.lersi) S.cast.lersi.group.traverse(o => own.add(o));
  const shown = (o) => { let q = o; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
  const A = new V(), B = new V(), Cc = new V(), Pt = new V();
  W.traverse(o => { if (!o.isMesh || own.has(o) || !shown(o)) return; const g = o.geometry, pos = g.attributes.position; if (!pos) return;
    const ms = []; if (o.isInstancedMesh) { for (let k = 0; k < o.count; k++) { const m = new M4(); o.getMatrixAt(k, m); ms.push(new M4().multiplyMatrices(o.matrixWorld, m)); } } else ms.push(o.matrixWorld);
    const idx = g.index, nT = (idx ? idx.count : pos.count) / 3, ni = names.length; let used = false;
    for (const mw of ms) for (let t = 0; t < nT; t++) {
      const ia = idx ? idx.getX(3 * t) : 3 * t, ib = idx ? idx.getX(3 * t + 1) : 3 * t + 1, ic = idx ? idx.getX(3 * t + 2) : 3 * t + 2;
      if (o.isSkinnedMesh) { o.getVertexPosition(ia, A); o.getVertexPosition(ib, B); o.getVertexPosition(ic, Cc); } else { A.fromBufferAttribute(pos, ia); B.fromBufferAttribute(pos, ib); Cc.fromBufferAttribute(pos, ic); }
      A.applyMatrix4(mw); B.applyMatrix4(mw); Cc.applyMatrix4(mw);
      if (Math.max(A.x, B.x, Cc.x) < BX[0] || Math.min(A.x, B.x, Cc.x) > BX[1] || Math.max(A.z, B.z, Cc.z) < BZ[0] || Math.min(A.z, B.z, Cc.z) > BZ[1]) continue;
      if (Math.max(A.y, B.y, Cc.y) < 0.02) continue;                                  // the floor
      if (Math.min(A.y, B.y, Cc.y) > 2.1) continue;                                   // over his head
      const n = Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(Cc), Cc.distanceTo(A)) / 0.01));
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const a = i / n, bb = j / n, c = 1 - a - bb;
        Pt.set(A.x * a + B.x * bb + Cc.x * c, A.y * a + B.y * bb + Cc.y * c, A.z * a + B.z * bb + Cc.z * c);
        if (Pt.x < BX[0] || Pt.x > BX[1] || Pt.z < BZ[0] || Pt.z > BZ[1] || Pt.y < 0.02) continue;
        grid.set(key(Pt.x, Pt.y, Pt.z), ni); used = true; } }
    if (used) { let nm = o.name || ''; for (let q = o.parent; !nm && q; q = q.parent) nm = q.name || ''; const bb = new V(); o.getWorldPosition(bb);
      names.push((nm || '(unnamed)') + '@' + [bb.x, bb.y, bb.z].map(x => x.toFixed(2)).join(',')); } });
  const gy = P.group.position.y, gs = P.group.scale.clone();
  const sweep = (path) => { const rows = []; let worst = { clip: 0, near: 0 };
    for (let s = 0; s < path.length - 1; s++) { const [x0, z0] = path[s], [x1, z1] = path[s + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 0.05)), hd = Math.atan2(x1 - x0, z1 - z0);
      for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n;
        const one = (h) => { const m = new M4().multiplyMatrices(W.matrixWorld, new M4().compose(new V(x, gy, z), new Q().setFromAxisAngle(new V(0, 1, 0), h), gs));
          let clip = 0, near = 0; const hit = new Map();
          for (const q of body) { v.copy(q).applyMatrix4(m); const kk = key(v.x, v.y, v.z);
            if (grid.has(kk)) { clip++; const nm = names[grid.get(kk)]; hit.set(nm, (hit.get(nm) || 0) + 1); continue; }
            let nr = false; for (let dx = -1; dx <= 1 && !nr; dx++) for (let dy = -1; dy <= 1 && !nr; dy++) for (let dz = -1; dz <= 1 && !nr; dz++) if (grid.has(key(v.x + dx * C, v.y + dy * C, v.z + dz * C))) nr = true;
            if (nr) near++; }
          return { clip, near, hit: [...hit.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3) }; };
        const t = one(hd); let w8 = { clip: 0, near: 0, hit: [] }, h8 = 0; for (let h = 0; h < 8; h++) { const u = one(h * Math.PI / 4); if (u.clip + u.near > w8.clip + w8.near) { w8 = u; h8 = h * 45; } }
        rows.push({ at: [+x.toFixed(2), +z.toFixed(2)], travel: { clip: t.clip, near: t.near, hit: t.hit }, worst8: { turn: h8, clip: w8.clip, near: w8.near, hit: w8.hit } });
        worst.clip = Math.max(worst.clip, t.clip); worst.near = Math.max(worst.near, t.near); } }
    return { worst, rows: rows.filter(q => q.travel.clip || q.travel.near || q.worst8.clip) }; };
  return { bodyPts: body.length, cells: grid.size, meshes: names.length, groupAt: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)),
           paths: Object.fromEntries(Object.entries(PATHS).map(([k, pth]) => [k, sweep(pth)])) };
}, PATHS);
console.log('body points', r.bodyPts, 'solid cells', r.cells, 'meshes', r.meshes, 'he is at', JSON.stringify(r.groupAt));
for (const [k, v] of Object.entries(r.paths)) { console.log('== path', k, JSON.stringify(PATHS[k]), 'worst along the way (travelling):', JSON.stringify(v.worst));
  for (const q of v.rows) console.log('  ', JSON.stringify(q)); }
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
