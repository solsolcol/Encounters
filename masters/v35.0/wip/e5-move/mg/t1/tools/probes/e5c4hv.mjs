/* e5c4hv.mjs (v32.0, build 112; R98 of the tracker's CP10.10) · THE WALK IN'S HEAVY PLACES PHOTOGRAPHED: each a dark smoke low
   over the road, and his own breath going out into it as he comes near (no window, no button since R98). From a fresh
   ?ch=e5c4 (no save): play; the amulet worn through the kit; the walk in stepped down the road three metres at a time (a
   shortcut, as e5c4skel.mjs's: where he stands is set; the chapter's own frame does the rest); at the FIRST heavy place: a
   picture from 14 m (the smoke ahead), then from 5 m looking at it, and pictures as fast as this box takes them while his
   breath goes out and the smoke breaks up. Prints each heavy place's state as it changes. Phone frame, two pixels a point.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4hv.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4hv'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const t0 = Date.now(), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0) + 's', ...a);
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n); };
const stand = (s, d = 0) => p.evaluate(([s, d]) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(s, d); E.yaw.position.set(q[0], 1.62, q[1]); E.yaw.rotation.y = P.yawIn(s); }, [s, d]);
const hv = () => p.evaluate(() => window.__enc.stage.dbg.IN.hv.map(h => ({ i: h.i, s: +h.s.toFixed(1), d: +h.d.toFixed(1), st: h.st })));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => window.__enc.stage.dbg.IN.asked, null, { timeout: 600000, polling: 400 });
await p.evaluate(() => { const k = window.__enc.kit || (window.__enc.stage && window.__enc.stage.kit); if (k && k.equip && !k.equipped('amulet')) k.equip('amulet'); });
const RS = await p.evaluate(() => window.__enc.stage.plan.RS);
let H = await hv(); log('heavy places', JSON.stringify(H));
const first = H[0];
/* down the road to 14 m short of it, three metres at a time, as the line follows */
let s = RS.spawn;
while (s < first.s - 14) { s = Math.min(first.s - 14, s + 3); await stand(s); await sleep(700); }
await sleep(2500); await shot('hv-a-14m'); log('at 14 m', JSON.stringify(await hv()), JSON.stringify(await p.evaluate(() => window.__enc.stage.info().story.walkIn)));
await stand(first.s - 9, first.d * 0.4); await sleep(1500); await shot('hv-b-9m');
/* within its reach, looking at it: his breath goes out by itself */
await p.evaluate(([s, d, hs, hd]) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(s, d), h = P.roadPos(hs, hd); E.yaw.position.set(q[0], 1.62, q[1]); E.yaw.rotation.y = Math.atan2(h[0] - q[0], h[1] - q[1]) + Math.PI; }, [first.s - 5, 0, first.s, first.d]);
for (let i = 0; i < 6; i++) { await shot('hv-c-breath-' + i); }
log('after', JSON.stringify(await hv()));
await sleep(2000); await shot('hv-d-after');
log('errors', errs.length); await b.close(); process.exit(errs.length ? 1 : 0);
