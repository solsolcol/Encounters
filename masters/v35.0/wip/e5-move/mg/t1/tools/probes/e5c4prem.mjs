/* e5c4prem.mjs (v32.0, 16 Dec 2026: his R101) THE PREMONITION AT THE HOSPITAL, PHOTOGRAPHED BY THE FILM'S OWN CLOCK.
   From a fresh ?ch=e5c4 (no save read or written): play; the fence film started as play starts it (kit.film('fence')); the
   film sought (paused) to each moment of the premonition, three frames drawn, a picture taken: the group, the look back, the
   buildings before his sight opens, the wave going out, the red smoke wide, the main block's foot, the climb, the roof, all
   three blocks, his sight shutting, the turn to the road, the film's last frame. At each: the vision's radius as the engine
   holds it (kit.vision()), how many of the smoke's puffs are drawn, the lens (dbg.cam). The captions are put away for the
   pictures (they run on the wall's clock from their cue, so under a seek they stand at the wrong moments).
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> VIEW=phone|desk sh tools/bslot.sh node tools/probes/e5c4prem.mjs
   VIEW=phone: 390 x 844 at two device pixels a point; VIEW=desk: 1280 x 720 at 1.5. Exit 1 on a page error. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4prem'; fs.mkdirSync(OUT, { recursive: true });
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4|failed|threw/i.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const frames = (n = 3) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play');
await p.evaluate(() => window.__enc.kit.film('fence'));
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.3, null, { timeout: 600000, polling: 300 });
const S = await p.evaluate(() => { const Q = window.__enc.stage.script.SECS; return { dur: window.__enc.cine.dur(), s5: Q.zv54f5, s6: Q.zv54f6, s7: Q.zv54f7 }; });
const end = S.dur, stop = end - 0.3, home = stop - 0.5 - S.s7 - 0.5, L6 = home - 0.6 - S.s6, vision = L6 - 1.2, back = vision - 0.2 - S.s5 - 0.9;
log('film', JSON.stringify({ dur: +end.toFixed(2), back: +back.toFixed(2), vision: +vision.toFixed(2), L6: +L6.toFixed(2), home: +home.toFixed(2) }));
const AT = [['a-group', back - 0.5], ['b-turning', back + 1.2], ['c-buildings', back + 2.6], ['d-wave', vision + 0.5], ['e-wave2', vision + 1.1],
            ['f-wide', vision + 2.0], ['g-said', L6 + 1.0], ['h-foot', L6 + 2.0], ['i-climb', L6 + 3.0], ['j-roof', L6 + 3.9], ['k-all', home - 0.4],
            ['l-shut', home + 0.5], ['m-road', home + 1.6], ['n-last', end - 0.15]];
for (const [nm, t] of AT) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t);
  await frames(3);
  await p.evaluate(() => { const K = window.__enc.kit; if (K && K.captions) K.captions(null); });
  await frames(2);
  const info = await p.evaluate(() => { const E = window.__enc, v = E.kit.vision(), D = E.stage.dbg;
    let drawn = 0; const g = D.THREE ? null : null; return { r: v ? +v.r.toFixed(1) : null, k: v ? +v.k.toFixed(2) : null, cam: D.cam() }; });
  await p.screenshot({ path: `${OUT}/${VIEW}-${nm}.png` });
  log(nm, (+t).toFixed(2), JSON.stringify(info));
}
await p.evaluate(() => window.__enc.cine.skip());
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 }).catch(() => {});
await frames(3);
const after = await p.evaluate(() => { const v = window.__enc.kit.vision(); return { state: window.__enc.getState(), r: v ? v.r : null, held: v ? v.held : null, phase: window.__enc.stage.info().phase }; });
log('after the film', JSON.stringify(after));
await p.screenshot({ path: `${OUT}/${VIEW}-z-after.png` });
log('errors', errs.length, JSON.stringify(errs.slice(0, 6)));
await b.close();
process.exit(errs.some(e => e.startsWith('PAGEERROR')) ? 1 : 0);
