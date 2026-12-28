/* v29.1 (R115): WHAT STANDS NEAR PONG where he sits on the floor and where he stands up, in episode 4 chapter 2 (Chad, 3 Dec
   2026: "Do all of it", of moving Pong a hand's width further from Lersi Chin). The chapter booted on a phone, the
   examined bookmark applied (he sits on the floor), then the cleared one (he stands); at each, his drawn skin posed
   (SkinnedMesh.getVertexPosition, every 6th point) in the world, and every other drawn mesh of the shop whose world box
   comes within 6 cm of his box: its name, its parent's, and the nearest his skin comes to its own points (every 2nd point,
   posed if it is a body), with the points of his skin INSIDE its box. Then a picture from where the player kneels, turned
   onto him, at the phone's real size drawn at two pixels a point.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [SWAPJS=e4c2=<file>] sh tools/bslot.sh node tools/probes/pongnear.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/pongnear'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(5000);
for (const [label, ph] of [['seated', 'clearing:k,b,tA,x'], ['standing', 'clearing:k,b,tA,x,c']]) {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
  await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.pong && S.cast.pong.ready; }, null, { timeout: 900000, polling: 500 });
  await wall(3000);
  const r = await p.evaluate(() => {
    const E = window.__enc, S = E.stage, P = S.cast.pong, L = S.cast.lersi, W = S.film.worldS;
    W.updateWorldMatrix(true, true);
    const V = E.camera.position.constructor, v = new V();
    const own = new Set(); P.group.traverse(o => own.add(o)); if (L) L.group.traverse(o => own.add(o));
    const skin = [];
    P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += 6) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld); skin.push([v.x, v.y, v.z]); } });
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const q of skin) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], q[k]); hi[k] = Math.max(hi[k], q[k]); }
    const M = 0.06, near = [];
    const shown = (o) => { let q = o; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
    W.traverse(o => {
      if (!o.isMesh || own.has(o) || !shown(o)) return;
      const pos = o.geometry.attributes.position; if (!pos) return;
      /* (an instanced mesh is every copy at its own place: the display cases' stock is drawn so) */
      const mats = [];
      if (o.isInstancedMesh) { const Mx = o.matrixWorld.constructor; for (let k = 0; k < o.count; k++) { const m = new Mx(); o.getMatrixAt(k, m); mats.push(new Mx().multiplyMatrices(o.matrixWorld, m)); } }
      else mats.push(o.matrixWorld);
      const bl = [1e9, 1e9, 1e9], bh = [-1e9, -1e9, -1e9], pts = [];
      const step = o.isInstancedMesh ? Math.max(2, Math.ceil(pos.count / 60)) : 2;
      for (const mw of mats) for (let i = 0; i < pos.count; i += step) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(mw);
        pts.push([v.x, v.y, v.z]); bl[0] = Math.min(bl[0], v.x); bl[1] = Math.min(bl[1], v.y); bl[2] = Math.min(bl[2], v.z); bh[0] = Math.max(bh[0], v.x); bh[1] = Math.max(bh[1], v.y); bh[2] = Math.max(bh[2], v.z); }
      if (bh[0] < lo[0] - M || bl[0] > hi[0] + M || bh[1] < lo[1] - M || bl[1] > hi[1] + M || bh[2] < lo[2] - M || bl[2] > hi[2] + M) return;
      if (bh[1] - bl[1] < 0.005 && bh[1] < 0.02) return;                        // the floor itself
      let dmin = 1e9, at = null, inside = 0;
      for (const q of skin) {
        if (q[0] > bl[0] && q[0] < bh[0] && q[1] > bl[1] && q[1] < bh[1] && q[2] > bl[2] && q[2] < bh[2]) inside++;
        for (const t of pts) { const d = Math.hypot(q[0] - t[0], q[1] - t[1], q[2] - t[2]); if (d < dmin) { dmin = d; at = [q.map(x => +x.toFixed(3)), t.map(x => +x.toFixed(3))]; } }
      }
      near.push({ name: o.name || '(unnamed)', parent: (o.parent && o.parent.name) || '', box: [bl.map(x => +x.toFixed(2)), bh.map(x => +x.toFixed(2))], nearest: +dmin.toFixed(3), insideBox: inside, at });
    });
    near.sort((a, b) => a.nearest - b.nearest);
    return { pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), sitW: P.sitW, box: [lo.map(x => +x.toFixed(2)), hi.map(x => +x.toFixed(2))], skin: skin.length, near: near.slice(0, 12) };
  });
  console.log(label, JSON.stringify(r));
  /* his picture from where the player kneels, turned onto him */
  await p.evaluate((label) => { const E = window.__enc, S = E.stage, P = S.cast.pong, F = S.film, W = F.worldS, V = E.camera.position.constructor;
    const e = W.localToWorld(new V(F.CL.x, 0.88, F.CL.z)), t = P.group.getWorldPosition(new V()); E.yaw.position.copy(e);
    E.yaw.rotation.y = Math.atan2(-(t.x - e.x), -(t.z - e.z)); E.pitch.rotation.x = Math.atan2((label === 'standing' ? 1.0 : 0.45) - e.y, Math.hypot(t.x - e.x, t.z - e.z)); }, label);
  await wall(1500);
  await p.screenshot({ path: `${OUT}/${label}-from-the-kneel.png`, timeout: 240000 });
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
