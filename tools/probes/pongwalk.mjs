/* v29.1 (R124: "You should know logically with the changes u made, what else could break"): WHAT POPG'S MOVE CHANGED
   THAT NOTHING HAD CHECKED. Build 4 moved Pong's floor spot to x 1.5, z 0, so where he stands once cleared (PSTAND, 12 cm
   toward the room) moved too, and with it the start of his walk to the shutter in the warning (b_build3.js warning():
   PSTAND -> (1.4, 1.6) -> (0.9, 2.5)), a path walked in play that the player may turn and watch. Episode 4 chapter 2
   booted on a phone, the cleared bookmark applied (a Continue there plays the warning again: warning(resumed)), and while
   he walks, every 0.3 s of wall time: his drawn skin (every 6th point, posed) against every other shown mesh of the shop
   within 0.3 m of his box (instanced stock placed copy by copy): the nearest gap and the points of his skin inside each
   one's box; his feet's lowest point against the floor. A picture from where the player kneels, turned onto him, at the
   walk's start, middle and end.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [SWAPJS=e4c2=<file>] sh tools/bslot.sh node tools/probes/pongwalk.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/pongwalk'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await sleep(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x,c'));
await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.pong && S.cast.pong.ready && window.__enc.getState() === 'play'; }, null, { timeout: 900000, polling: 300 });
const measure = () => p.evaluate(() => {
  const E = window.__enc, S = E.stage, P = S.cast.pong, W = S.film.worldS; W.updateWorldMatrix(true, true);
  const V = E.camera.position.constructor, v = new V(), M4 = E.camera.matrixWorld.constructor;
  const own = new Set(); P.group.traverse(o => own.add(o)); if (S.cast.lersi) S.cast.lersi.group.traverse(o => own.add(o));
  const skin = []; P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 6) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld); skin.push([v.x, v.y, v.z]); } });
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const q of skin) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], q[k]); hi[k] = Math.max(hi[k], q[k]); }
  const shown = (o) => { let q = o; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
  const near = [];
  W.traverse(o => { if (!o.isMesh || own.has(o) || !shown(o)) return; const pos = o.geometry.attributes.position; if (!pos) return;
    const ms = []; if (o.isInstancedMesh) { for (let k = 0; k < o.count; k++) { const m = new M4(); o.getMatrixAt(k, m); ms.push(new M4().multiplyMatrices(o.matrixWorld, m)); } } else ms.push(o.matrixWorld);
    const step = Math.max(1, Math.ceil(pos.count / 3000)), pts = []; const bl = [1e9, 1e9, 1e9], bh = [-1e9, -1e9, -1e9];
    for (const mw of ms) for (let i = 0; i < pos.count; i += step) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(mw); pts.push([v.x, v.y, v.z]);
      for (let k = 0; k < 3; k++) { bl[k] = Math.min(bl[k], pts[pts.length - 1][k]); bh[k] = Math.max(bh[k], pts[pts.length - 1][k]); } }
    if (bh[0] < lo[0] - 0.3 || bl[0] > hi[0] + 0.3 || bh[2] < lo[2] - 0.3 || bl[2] > hi[2] + 0.3 || bl[1] > hi[1]) return;
    if (bh[1] - bl[1] < 0.005 && bh[1] < 0.02) return;                       // the floor
    let d = 1e9, inside = 0; for (const q of skin) { if (q[0] > bl[0] && q[0] < bh[0] && q[1] > bl[1] && q[1] < bh[1] && q[2] > bl[2] && q[2] < bh[2]) inside++;
      for (const t of pts) { const e = Math.hypot(q[0] - t[0], q[1] - t[1], q[2] - t[2]); if (e < d) d = e; } }
    near.push([o.name || (o.parent && o.parent.name) || '(unnamed)', +d.toFixed(3), inside, [bl.map(x => +x.toFixed(2)), bh.map(x => +x.toFixed(2))]]); });
  near.sort((a, b) => a[1] - b[1]);
  return { at: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), walking: !!P.walk, sitW: +(+P.sitW).toFixed(2), footLow: +lo[1].toFixed(3), near: near.slice(0, 3) };
});
const look = async (tag) => { await p.evaluate(() => { const E = window.__enc, S = E.stage, P = S.cast.pong, F = S.film, W = F.worldS, V = E.camera.position.constructor;
    const e = W.localToWorld(new V(F.CL.x, F.KNEEL.y, F.CL.z)), t = P.group.getWorldPosition(new V()); E.yaw.position.copy(e);
    E.yaw.rotation.y = Math.atan2(-(t.x - e.x), -(t.z - e.z)); E.pitch.rotation.x = Math.atan2(0.9 - e.y, Math.hypot(t.x - e.x, t.z - e.z)); });
  await frames(3); await p.screenshot({ path: `${OUT}/${tag}.png`, timeout: 240000 }); };
let started = false, done = false, k = 0, worst = 1e9;
const t0 = Date.now();
while (Date.now() - t0 < 240000) {
  const r = await measure(); k++;
  if (r.walking && !started) { started = true; console.log('walk starts', JSON.stringify(r)); await look('1-start'); }
  if (started) { console.log('  ', JSON.stringify(r)); if (r.near[0]) worst = Math.min(worst, r.near[0][1]); }
  if (started && !r.walking) { done = true; console.log('walk ends', JSON.stringify(r)); await look('3-end'); break; }
  if (started && k % 6 === 3) await look('2-mid-' + k);
  await sleep(300);
}
console.log(started ? (done ? 'the walk measured' : 'TIMEOUT: still walking') : 'NO WALK SEEN', 'nearest gap', worst === 1e9 ? '-' : worst);
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
