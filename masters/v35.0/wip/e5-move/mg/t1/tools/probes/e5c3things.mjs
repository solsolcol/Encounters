/* e5c3things.mjs (v31.0, M4) · EPISODE 5 CHAPTER 3'S MESHY THINGS PHOTOGRAPHED WHERE THEY STAND: the spirit house through
   the opening film (sought to OPEN's moments, the film's own lens and light), then from play with the lens set at the
   chapter's own film places (stage.plan.FILMPLACE: the spirit house at its own height, 304 with his bag, down the fifth
   floor past the trolley, 508's door, the lobby's glass doors) and at a few more eyes of this probe's own (NEAR: the
   things at arm's length). A phone's real page (390 x 844 at two pixels a point) by default; DESK=1 a desktop's 1280 x 800.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [DESK=1] [OPEN=6,10,14,18] sh tools/bslot.sh node tools/probes/e5c3things.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3things'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, OPEN = (process.env.OPEN || '6,10,14,18,22').split(',').map(Number);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const tag = DESK ? 'desk' : 'phone';
const shot = async (n) => { await frames(3); await sleep(900); await p.screenshot({ path: `${OUT}/${n}-${tag}.png` }); console.log('shot', n); };
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine', null, { timeout: 900000, polling: 300 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 600000, polling: 300 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
console.log('opening', dur);
for (const t of OPEN) { if (t >= dur) continue; await p.evaluate((t) => window.__enc.cine.seek(t), t); await shot('open-' + t); }
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* the lens set at an eye looking at a point (the play's own rig: yaw turns, pitch tips; 0 looks -z) */
const look = (eye, at) => p.evaluate(([eye, at]) => {
  const E = window.__enc, dx = at[0] - eye[0], dy = at[1] - eye[1], dz = at[2] - eye[2];
  E.yaw.position.set(eye[0], eye[1], eye[2]); E.yaw.rotation.y = Math.atan2(-dx, -dz);
  E.pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
}, [eye, at]);
const FP = await p.evaluate(() => window.__enc.stage.plan.FILMPLACE);
for (const n of ['spirit', 'street', 'glass', 'room', 'hall5', 'door508', 'sofas']) { if (!FP[n]) continue; await look(FP[n].eye, FP[n].at); await shot('fp-' + n); }
/* NEAR: each thing at arm's length (its own place read from the world: things[...] by name) */
const near = await p.evaluate(() => {
  const S = window.__enc.stage, W = S.plan.WORLD, out = {};
  const T = (W && W.things) || {};
  for (const n of ['spirit', 'hkTrolley', 'bag', 'dbag', 'plantL']) { const g = T[n]; if (!g) continue; g.updateWorldMatrix(true, false);
    const v = g.getWorldPosition(new (g.position.constructor)()); out[n] = [v.x, v.y, v.z]; }
  return out;
});
console.log('near', JSON.stringify(near));
const NEAR = { spirit: [[0.35, 1.55, 1.7], 1.25], hkTrolley: [[-1.3, 1.5, 0.6], 0.6], bag: [[-0.6, 1.45, 0.9], 0.6], dbag: [[0.9, 1.4, 0.8], 0.15], plantL: [[0.6, 1.5, -1.6], 0.8] };
for (const [n, [d, yAt]] of Object.entries(NEAR)) { const c = near[n]; if (!c) { console.log('no', n); continue; }
  await look([c[0] + d[0], d[1], c[2] + d[2]], [c[0], yAt, c[2]]); await shot('near-' + n); }
console.log(errs.length ? errs.join('\n') : 'ERRORS 0');
await b.close();
