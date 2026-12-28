/* v29.1 (R124): THE TRAY WITH ALL THREE PIECES ON IT, measured. R115 moved the Phra Ngan across the tray (episode 4 chapter
   1) and its checks looked at the tray AFTER the choice (one piece gone); before the choice all three stand on it together.
   The chapter booted, the items' bookmark applied, and once the choice window is up (the tray laid as the master lays it):
   each piece's drawn points (every point, its own meshes) in the world, each pair's nearest gap and the points of each
   inside the other's box, and each piece's lowest point against the tray's top under it.
     ENC_DIST=<snap> CHROMIUM_PATH=... [SWAPJS=e4c1=<file>] sh tools/bslot.sh node tools/probes/trayall.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
await p.goto(PAGE + '?ch=e4c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('items'));
await p.waitForFunction(() => window.__enc.getState() === 'choose', null, { timeout: 900000, polling: 300 });
await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const E = window.__enc; let tray = null; E.scene.traverse(o => { if (!tray && o.userData && o.userData.pieces && o.userData.env) tray = o; });
  if (!tray) return { tray: 'NOT FOUND' };
  tray.updateWorldMatrix(true, true);
  const V = E.camera.position.constructor, v = new V(), P = {};
  for (const [k, g] of Object.entries(tray.userData.pieces)) { const pts = []; let shown = true; for (let q = g; q; q = q.parent) if (!q.visible) shown = false;
    g.traverse(o => { if (!o.isMesh) return; const pos = o.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); pts.push([v.x, v.y, v.z]); } });
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const q of pts) for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], q[c]); hi[c] = Math.max(hi[c], q[c]); }
    P[k] = { shown, n: pts.length, lo, hi, pts }; }
  /* the tray's top under the pieces: its own drawn points (not the pieces') near each piece's lowest */
  const trayPts = []; tray.traverse(o => { if (!o.isMesh) return; for (const g of Object.values(tray.userData.pieces)) { let a = o; while (a && a !== g) a = a.parent; if (a === g) return; }
    const pos = o.geometry.attributes.position; for (let i = 0; i < pos.count; i += 2) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); trayPts.push([v.x, v.y, v.z]); } });
  const keys = Object.keys(P), pairs = [];
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) { const A = P[keys[i]], B = P[keys[j]]; let d = 1e9, inA = 0;
    const sa = Math.max(1, Math.floor(A.pts.length / 1500)), sb = Math.max(1, Math.floor(B.pts.length / 1500));
    for (let a = 0; a < A.pts.length; a += sa) { const q = A.pts[a]; if (q[0] > B.lo[0] && q[0] < B.hi[0] && q[1] > B.lo[1] && q[1] < B.hi[1] && q[2] > B.lo[2] && q[2] < B.hi[2]) inA++;
      for (let b2 = 0; b2 < B.pts.length; b2 += sb) { const t = B.pts[b2]; const e = Math.hypot(q[0] - t[0], q[1] - t[1], q[2] - t[2]); if (e < d) d = e; } }
    pairs.push([keys[i] + '/' + keys[j], +d.toFixed(4), inA]); }
  const rest = {}; for (const k of keys) { const A = P[k], cx = (A.lo[0] + A.hi[0]) / 2, cz = (A.lo[2] + A.hi[2]) / 2; let top = -1e9;
    for (const q of trayPts) if (Math.hypot(q[0] - cx, q[2] - cz) < 0.03) top = Math.max(top, q[1]); rest[k] = { lowest: +A.lo[1].toFixed(4), trayTop: top > -1e9 ? +top.toFixed(4) : null }; }
  return { pieces: Object.fromEntries(keys.map(k => [k, { shown: P[k].shown, n: P[k].n, size: [0, 1, 2].map(c => +(P[k].hi[c] - P[k].lo[c]).toFixed(3)) }])), pairs, rest };
});
console.log(JSON.stringify(r));
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
