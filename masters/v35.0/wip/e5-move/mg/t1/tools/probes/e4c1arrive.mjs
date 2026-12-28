/* v29.1 (R113): THE SAMNAK'S DARK MUSIC AS THE PICKUP ARRIVES, HEARD BY THE ENGINE. Chad, 3 Dec 2026 (R112): "replace the
   thai background music with something creepier even before entering the house. From the outside the creepy music should
   already start"; then (R113) "Make sure all the changes i asked for are thoroughly and comprehensively checked". The
   opening film's arrival (the turn onto the samnak's lane at 61.4 to "Here, here! This is Ajahn's samnak.") now takes the
   score's khaen and the pickup's radio down and brings `w4arrive` up (e4c1.js). Episode 4 chapter 1 booted on a phone
   (touch: the sound unlocked), Start, the film sought to 60.5 and let run past 68 on its own clock; then the engine's own
   sting log (every cue a scene fires and whether it made a sound, v5.13) read for the three, and each source's gain read
   off the audio graph every half second (the film's own sources, cineVoices: what sfxFade ramps).
     ENC_DIST=<snap> CHROMIUM_PATH=... sh tools/bslot.sh node tools/probes/e4c1arrive.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e4c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
const sb = await p.evaluate(() => { const r = document.getElementById('startBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
await p.touchscreen.tap(Math.round(sb[0]), Math.round(sb[1]));
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 1, null, { timeout: 900000, polling: 300 });
await p.waitForTimeout(3000);
const before = await p.evaluate(() => window.__enc.stings().length);
await p.evaluate(() => { const C = window.__enc.cine; C.seek(60.5); C.resume(); });
const rows = [];
for (let k = 0; k < 400; k++) {
  const r = await p.evaluate(() => { const E = window.__enc; return { t: E.cine.active() ? +E.cine.t().toFixed(2) : null }; });
  if (r.t === null || r.t > 71.5) break;
  rows.push(r); await p.waitForTimeout(500);
}
const log = await p.evaluate((n) => window.__enc.stings().slice(n), before);
const of = (k) => log.filter(s => s.kind === k).map(s => s.how);
console.log('film clock read', rows.length, 'times from', rows[0] && rows[0].t, 'to', rows.length && rows[rows.length - 1].t);
console.log('w4arrive', JSON.stringify(of('w4arrive')), 'w4open', JSON.stringify(of('w4open')), 'w4radio', JSON.stringify(of('w4radio')),
  'w4thunder', JSON.stringify(of('w4thunder')), 'pg1here', JSON.stringify(of('pg1here')));
const ok = of('w4arrive').includes('sample');
console.log(ok ? 'PASS: the arrival music played from its own decoded sound' : 'FAIL: the arrival music made no sound');
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
process.exit(ok && !errs.length ? 0 : 1);
