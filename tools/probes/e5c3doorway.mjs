/* e5c3doorway.mjs (v31.0, R18: "And why is there this line or bar running across the doorway") · THE CORRIDORS' DOORWAYS,
   photographed from play on a phone's real page (390 x 844 at two pixels a point): 304's open door from the corridor as his
   screenshot has it (the knock: "Go with Desmond to his room."), the third floor's corridor looked down from the lift and
   from the fire stairs, and the fifth's. A doorway must stand open to the floor: no rail or skirting across it.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c3doorway.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3doorway'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('knock'));
await p.waitForFunction(() => window.__enc.stage.info().phase === 'knock', null, { timeout: 60000, polling: 200 });
const look = (eye, at) => p.evaluate(([eye, at]) => {
  const E = window.__enc, dx = at[0] - eye[0], dy = at[1] - eye[1], dz = at[2] - eye[2];
  E.yaw.position.set(eye[0], eye[1], eye[2]); E.yaw.rotation.y = Math.atan2(-dx, -dz);
  E.pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
}, [eye, at]);
/* the floor's own frame: the corridor x -0.95..0.95, 304's door (bay 1: doorZ 1 = -6.4 + 0.8) at z -5.6 on the right
   (x 0.95), the lift at z 3.2, the fire stairs at z -17; the fifth floor 60 m along -z */
const VIEWS = {
  'door304': [[-0.6, 1.62, -5.5], [4.5, 1.05, -5.9]],
  'door304-near': [[0.2, 1.62, -5.0], [3.6, 0.9, -6.1]],
  'cor3-down': [[0, 1.62, 2.6], [0, 1.2, -17]],
  'cor3-up': [[0, 1.62, -16.2], [0, 1.2, 3.2]],
  'cor5-down': [[0, 1.62, -57.4], [0, 1.2, -77]]
};
for (const [name, [eye, at]] of Object.entries(VIEWS)) {
  await look(eye, at); await frames(8);
  await p.screenshot({ path: `${OUT}/doorway-${name}.png` });
  console.log('shot', name);
}
console.log('ERRORS', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
