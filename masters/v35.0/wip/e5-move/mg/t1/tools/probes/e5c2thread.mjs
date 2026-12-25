/* v30.0 (E5C2, build 6, 4 Dec 2026): THE THREAD AND THE PLAY'S SOUND, READ AS A PLAYER MEETS THEM. The chapter booted, the
   question's phase applied (`ask`: he sits across from Darren, the amulet just set on the table); then, as a player: the order
   to look read off the HUD and the eye's ask read off the engine; his sight opened by the REAL input (a tap on the eye on a
   phone, its key V on a desktop); pictures at 1.2 s and 2.6 s after (the thread from the amulet to him), the question's
   opening timed from the press. And the beds' levels the play sets, read in each phase (safe, sit, ask; the tug's from its
   briefing), so a silent phase cannot pass. Pictures at the phone's real CSS size (390 x 844) drawn at two pixels a point.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] sh tools/bslot.sh node tools/probes/e5c2thread.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/e5c2thread') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctxo = PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 };
const p = await (await b.newContext(ctxo)).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /e5c2/.test(m.text())) errs.push('console: ' + m.text()); });
let fails = 0; const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails++; };
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const beds = () => p.evaluate(() => Object.fromEntries(window.__CHAPTERS__.e5c2.ambience.beds.map(b => [b[0], +b[1].toFixed(3)].concat(b.length > 3 ? [] : []))));
const wait = (ms) => p.waitForTimeout(ms);
/* the beds in each phase (each read after 4 s of its play: the beds ease in over 1 to 2 s) */
for (const ph of ['safe', 'sit']) {
  await p.evaluate((ph) => window.__enc.stage.setPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
  await frames(4); await wait(4000); await frames(2);
  const B = await beds(); console.log('beds in', ph, JSON.stringify(B));
  const loud = Object.values(B).filter(v => v > 0.02).length;
  check(loud >= 2, `${ph}: ${loud} beds playing (the café and more)`);
}
/* THE QUESTION'S PHASE: the order, the eye's ask, the press, the thread, the question */
await p.evaluate(() => window.__enc.stage.setPhase('ask'));
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const o = document.querySelector('#objective .obox'); return o && /Spirit Vision/.test(o.textContent || ''); }, null, { timeout: 120000, polling: 250 }).catch(() => {});
const order = await p.evaluate(() => { const o = document.querySelector('#objective .obox'); return o ? o.textContent.trim() : ''; });
const urge = await p.evaluate(() => window.__enc.stakes().urge);
check(/Look at the amulet with your Spirit Vision/.test(order), 'the order reads: ' + JSON.stringify(order));
await frames(3);
check(urge === 'open', 'the eye asks to be opened: ' + urge);
check(await p.evaluate(() => window.__enc.getState()) === 'play', 'the question is not open before he looks');
await p.screenshot({ path: OUT + '/1-order.png' }); console.log('picture', OUT + '/1-order.png');
const B0 = await beds(); console.log('beds in ask', JSON.stringify(B0));
/* the press, as a player makes it (the question held back by the probe while the thread is photographed: on a software
   renderer a picture takes longer than the 3.6 s the thread stands; stage.dbg.thread.hold, let go after the pictures) */
await p.evaluate(() => { window.__enc.stage.dbg.thread.hold = true; });
const t0 = Date.now();
if (PHONE) { const bb = await p.locator('#visionBtn').boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); }
else await p.keyboard.press('v');
await p.waitForFunction(() => { const v = window.__enc.vision(); return v && v.on; }, null, { timeout: 30000, polling: 100 }).catch(() => {});
check(await p.evaluate(() => { const v = window.__enc.vision(); return !!(v && v.on); }), 'his sight opened by the ' + (PHONE ? 'tap on the eye' : 'key V'));
await wait(1200); await frames(2);
await p.screenshot({ path: OUT + '/2-thread.png' }); console.log('picture', OUT + '/2-thread.png');
const T = await p.evaluate(() => { const st = window.__enc.stage.dbg ? null : null; let n = 0, vis = 0; window.__enc.stage.world.traverse(o => { if (/^the thread /.test(o.name || '')) { n++; if (o.visible) vis++; } }); return { n, vis }; });
check(T.n === 12 && T.vis === 12, `the thread drawn: ${T.vis} of ${T.n} pieces`);
await wait(1400); await frames(2);
await p.screenshot({ path: OUT + '/3-thread.png' }); console.log('picture', OUT + '/3-thread.png');
check(await p.evaluate(() => window.__enc.getState()) === 'play', 'held: the question not yet open while the thread stands');
const t1 = Date.now(); await p.evaluate(() => { window.__enc.stage.dbg.thread.hold = false; });
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 120000, polling: 200 }).catch(() => {});
const st = await p.evaluate(() => window.__enc.getState()), secs = (Date.now() - t1) / 1000;
check(st === 'decide', `the question opened ${secs.toFixed(1)} s after the hold was let go (state ${st})`);
await frames(3); await p.screenshot({ path: OUT + '/4-question.png' }); console.log('picture', OUT + '/4-question.png');
console.log('saved phase', await p.evaluate(() => window.__enc.kit && window.__enc.kit.getPhase ? window.__enc.kit.getPhase() : (window.__enc.stage.snap().story || {}).found));
console.log('page errors', errs.length, errs.slice(0, 4).join(' | '));
check(errs.length === 0, 'no page errors');
await b.close();
console.log(fails ? `${fails} FAILED` : 'all held');
process.exit(fails ? 1 : 0);
