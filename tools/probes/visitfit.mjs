/* v29.1 (R124): THE VISIT'S LAST SHOT HOLDS PONG AT THE MASTER'S SIDE (masters/v25.0/parts/b_build4.js: "seated now, his
   things set out; Pong on the floor at his side (v29.1); the master looks up at him"); build 4's move to x 1.5 left him cut
   at the right edge of a 1280 x 800 desktop. Episode 4 chapter 2 booted at W x H, the visit film played from play and
   sought into its last shot (T); there: Pong's drawn skin (every 4th point, posed) carried to the screen UNCLIPPED through
   the film's own lens, and through the same lens at wider angles (FOVS, the eye and aim unchanged), his extent across and
   up (NDC, -1..1; the letterbox's band in NDC too), and the master's head; the narrowest angle that holds all of Pong
   inside 0.95 across and the band up and down.
     ENC_DIST=<snap> CHROMIUM_PATH=... [W=1280 H=800] [T=25] [FOVS=46,48,50,52,54,56] [SWAPJS=e4c2=<file>] [OUT=dir]
       sh tools/bslot.sh node tools/probes/visitfit.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const W = +(process.env.W || 1280), H = +(process.env.H || 800), TENV = process.env.T ? +process.env.T : null;   // T: seconds into the film; absent, two before its end (inside the last shot: mat + 2.1 to mat + 4.4, then a second of black)
const FOVS = (process.env.FOVS || '46,48,50,52,54,56').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/visitfit'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x'));
await p.waitForFunction(() => { const S = window.__enc.stage; return window.__enc.getState() === 'play' && S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 300 });
const ok = await p.evaluate(() => window.__enc.kit.film('visit'));
if (ok !== true) { console.log('FAIL: the visit was refused'); process.exit(1); }
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
const T = TENV !== null ? TENV : +(await p.evaluate(() => window.__enc.cine.dur())) - 2.0;
console.log('film length', await p.evaluate(() => window.__enc.cine.dur()), 'seek', T);
await p.evaluate((t) => window.__enc.cine.seek(t), T); await frames(3); await p.waitForTimeout(800);
const r = await p.evaluate((FOVS) => {
  const E = window.__enc, S = E.stage, P = S.cast.pong, L = S.cast.lersi, cam = E.camera;
  P.group.updateWorldMatrix(true, true);
  const V = cam.position.constructor, v = new V(), pts = [];
  P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 4) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld); pts.push(v.clone()); } });
  const bars = ['barTop', 'barBot'].map(id => document.getElementById(id)).filter(Boolean); let y0 = 0, y1 = innerHeight;
  for (const bEl of bars) { const q = bEl.getBoundingClientRect(); if (q.height > 0 && getComputedStyle(bEl).display !== 'none') { if (q.top <= 1) y0 = Math.max(y0, q.bottom); else y1 = Math.min(y1, q.top); } }
  const band = [+(1 - 2 * y1 / innerHeight).toFixed(3), +(1 - 2 * y0 / innerHeight).toFixed(3)];
  const head = L.head ? L.head.getWorldPosition(new V()) : null;
  const c2 = cam.clone(), out = { fov: +cam.fov.toFixed(2), aspect: +cam.aspect.toFixed(3), band, pongAt: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), sitW: +(+P.sitW).toFixed(2), rows: [] };
  /* the copy keeps the lens's PLACE: a clone has no parent (the lens rides the look's rig), so its own matrices are set from
     the real one's and never recomputed from its local transform (which put it at the origin: every point read as behind) */
  cam.updateWorldMatrix(true, false); c2.matrixAutoUpdate = false; c2.matrixWorld.copy(cam.matrixWorld); c2.matrixWorldInverse.copy(cam.matrixWorld).invert();
  for (const f of [cam.fov].concat(FOVS)) { c2.fov = f; c2.updateProjectionMatrix();
    let x0 = 9, x1 = -9, ya = 9, yb = -9, behind = 0; for (const q of pts) { if (q.clone().applyMatrix4(c2.matrixWorldInverse).z > -0.05) { behind++; continue; } const s = q.clone().project(c2); x0 = Math.min(x0, s.x); x1 = Math.max(x1, s.x); ya = Math.min(ya, s.y); yb = Math.max(yb, s.y); }
    const h = head ? head.clone().project(c2) : null;
    out.rows.push({ fov: f, behind, pongX: [+x0.toFixed(3), +x1.toFixed(3)], pongY: [+ya.toFixed(3), +yb.toFixed(3)], whole: x1 <= 0.95 && x0 >= -0.95 && ya >= band[0] && yb <= band[1], head: h ? [+h.x.toFixed(3), +h.y.toFixed(3)] : null }); }
  return out; }, FOVS);
console.log(JSON.stringify(r));
await p.screenshot({ path: `${OUT}/visit-${W}x${H}-${T}.png`, timeout: 240000 });
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
