/* e5c3window.mjs (v31.0, R12 and R13: "the view from the hotel room window into the city below"; "The entire view of the
   city needs to be improved") · EPISODE 5 CHAPTER 3'S TOWN THROUGH THE ROOMS' WINDOWS, photographed from play: the lens set
   in 304 (where he starts; pressed to the glass looking straight out, down to the lane, at the chedi, along the lane both
   ways as far as the window lets an eye turn, up at the sky; from the back of the room), in 214 (the second floor) and in
   508 (the fifth, dark). Every way an eye at the window can look, so an edge of the town's picture, a gap or a face turned
   the wrong way shows. A phone's real page (390 x 844 at two pixels a point) by default; DESK=1 a desktop's 1280 x 800.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [DESK=1] [ONLY=n1,n2] sh tools/bslot.sh node tools/probes/e5c3window.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3window'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const tag = DESK ? 'desk' : 'phone';
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* the lens set at an eye looking at a point (the play's own rig: yaw turns, pitch tips; 0 looks -z) */
const look = (eye, at) => p.evaluate(([eye, at]) => {
  const E = window.__enc, dx = at[0] - eye[0], dy = at[1] - eye[1], dz = at[2] - eye[2];
  E.yaw.position.set(eye[0], eye[1], eye[2]); E.yaw.rotation.y = Math.atan2(-dx, -dz);
  E.pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
}, [eye, at]);
/* the places: 304 and 214 look out of bay 1 (its window's middle 4.4 m along -z from the floor's origin), 508 out of bay 3
   (12.4); the window's glass at x 5.98 of the floor's own; an eye pressed to it stands at 5.5 */
const E = 1.62, deg = Math.PI / 180;
const out = (x, z, a, e, d = 25) => [x + d * Math.cos(a * deg) * Math.cos(e * deg), E + d * Math.sin(e * deg), z + d * Math.sin(a * deg) * Math.cos(e * deg)];
const VIEWS = {
  '304-spawn': [[4.0, E, -3.7], out(4.0, -3.7, 0, 0)],
  '304-level': [[5.5, E, -4.4], out(5.5, -4.4, 0, 0)],
  '304-chedi': [[5.5, E, -4.4], out(5.5, -4.4, -20, 4)],
  '304-down': [[5.6, E, -4.4], out(5.6, -4.4, -8, -38)],
  '304-left': [[5.6, E, -3.4], out(5.6, -3.4, -66, -2)],
  '304-right': [[5.6, E, -5.4], out(5.6, -5.4, 62, -2)],
  '304-up': [[5.6, E, -4.4], out(5.6, -4.4, 0, 32)],
  '304-back': [[2.0, E, -4.4], out(2.0, -4.4, -6, 2)],
  '214-level': [[205.5, E, -4.4], out(205.5, -4.4, -10, 0)],
  '508-level': [[5.5, E, -72.4], out(5.5, -72.4, -10, -6)]
};
for (const [n, [eye, at]] of Object.entries(VIEWS)) {
  if (ONLY && !ONLY.includes(n)) continue;
  await look(eye, at); await frames(4); await sleep(900);
  await p.screenshot({ path: `${OUT}/win-${n}-${tag}.png` }); console.log('shot', n);
}
console.log(errs.length ? errs.join('\n') : 'ERRORS 0');
await b.close();
