/* v29.0 · WHAT STILL SOUNDS UNDER THE CARDS (Chad, 2 Dec 2026, R107 of docs/V29.0-E5C1-PLAN.md: "Why at the results and
   outcome part, the player's panting voice can still be heard at that part?"). Episode 5 chapter 1 booted, the decision's
   bookmark applied (stage.applyPhase('ask')), an answer clicked (END, A by default), its film skipped once past the skip's
   3 s, then the chapter's own beds read (window.__CHAPTERS__.e5c1.ambience.beds: the volume the engine gives each loop,
   before its duck) every second for SECS seconds on the outcome card (state 'result'), then Next pressed and read again on
   the rank card (state 'complete'). A bed over 0.005 is printed by name: u51breath is his breathing.
     ENC_DIST=<snap> CHROMIUM_PATH=... [END=A] [SECS=6] [CHFILE=<e5c1.js>] sh tools/bslot.sh node tools/probes/cardbeds.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const END = process.env.END || 'A', SECS = +(process.env.SECS || 6);
const CHSRC = process.env.CHFILE ? fs.readFileSync(process.env.CHFILE, 'utf8') : null;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
if (CHSRC) await p.route(new RegExp('/assets/e5c1\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC }));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
const beds = () => p.evaluate(() => {
  const B = (window.__CHAPTERS__.e5c1.ambience || {}).beds || [];
  return { state: window.__enc.getState(), on: B.filter(x => +x[1] > 0.005).map(x => x[0] + ' ' + (+x[1]).toFixed(3)) };
});
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.applyPhase('ask'));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 500 });
await p.waitForFunction(() => { const P = document.querySelector('#decide .panel'); return P && P.getAnimations().every(a => a.playState === 'finished'); }, null, { timeout: 120000, polling: 200 });
await wall(1500);
log('at the decision', JSON.stringify(await beds()));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect();
  return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(END));
await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 250 });
await p.waitForFunction(() => window.__enc.cine.t() > 3.3, null, { timeout: 600000, polling: 250 });
log('in the film', JSON.stringify(await beds()));
await p.evaluate(() => window.__enc.cine.skip());
await p.waitForFunction(() => window.__enc.getState() === 'result', null, { timeout: 600000, polling: 250 });
for (let i = 0; i <= SECS; i++) { log('result +' + i + 's', JSON.stringify(await beds())); await wall(1000); }
await p.waitForFunction(() => { const n = document.getElementById('nextBtn'); return n && !n.classList.contains('hide') && getComputedStyle(n).visibility !== 'hidden' && !n.disabled; }, null, { timeout: 600000, polling: 500 }).catch(() => log('(next never offered)'));
await p.evaluate(() => document.getElementById('nextBtn').click());
await p.waitForFunction(() => window.__enc.getState() === 'complete', null, { timeout: 600000, polling: 250 }).catch(() => log('(no complete state)'));
for (let i = 0; i <= 3; i++) { log('complete +' + i + 's', JSON.stringify(await beds())); await wall(1000); }
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
