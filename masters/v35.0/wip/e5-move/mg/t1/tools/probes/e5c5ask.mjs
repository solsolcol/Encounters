/* e5c5ask.mjs (v33.0, R33 of the finale, the AAA pass's D3) · THE QUESTION AS A SHOT, PHOTOGRAPHED: episode 5 chapter 5 booted
   into the question's phase (`ask`, as a Continue lands it), the decision opened as the chapter opens it (askBegin, 0.6 s
   after), and the screen photographed full size at moments after it opened (AT, seconds of wall time): his eyes going to
   her face, the lens closing on it, the window drawn over the picture (the engine's ninety-eighth seam). With each picture
   the lens's angle, his look, the window's class and its sheet's box. A phone's 390 x 844 at two pixels a point (PHONE=1),
   else a desktop's 1,280 x 800.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHONE=1] [AT=1.5,8,20] [LEDGER=H] OUT=<dir> node tools/probes/e5c5ask.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, AT = (process.env.AT || '1.5,8,20').split(',').map(Number), LEDGER = process.env.LEDGER || '';
const OUT = process.env.OUT || '/tmp/e5c5ask'; fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', e => { errs++; log('PAGEERROR', String(e).slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), 'ask' + (LEDGER ? ':' + LEDGER : ''));
const opened = await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
log('the decision opened', opened);
const t0 = Date.now();
for (const [i, s] of AT.entries()) {
  const wait = s * 1000 - (Date.now() - t0); if (wait > 0) await p.waitForTimeout(wait);
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const m = await p.evaluate(() => { const E = window.__enc, d = document.getElementById('decide'), pn = d.querySelector('.panel'), r = pn.getBoundingClientRect();
    return { st: E.getState(), fov: +E.camera.fov.toFixed(2), yaw: +E.yaw.rotation.y.toFixed(3), pitch: +E.pitch.rotation.x.toFixed(3),
             scene: d.classList.contains('scene'), sheet: [Math.round(r.top), Math.round(r.height)], page: [innerWidth, innerHeight] }; });
  const f = `${OUT}/${PHONE ? 'p' : 'd'}-ask-${String(i + 1).padStart(2, '0')}-${s}.png`;
  await p.screenshot({ path: f });
  log(s + 's', JSON.stringify(m), f.split('/').pop());
}
log('errors', errs);
await b.close();
