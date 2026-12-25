/* e5c4bed.mjs (v32.0, 16 Dec 2026, R91: "for the long walk to the hospital, the entire part is silent with no background
   music") THE PLAY'S BEDS READ AS THEY ARE MIXED: episode 5 chapter 4 booted from a fresh ?ch=e5c4 to play (the walk in),
   and every second for SECS seconds the volume the chapter's beds frame (c_play.js bedsTick) gives each of its declared beds
   (the chapter's own ambience.beds, which the engine's ambient frame plays), with the phase. The walk in's music (u54min)
   must stand at 1 through the walk in; a bed whose name the chapter never listed (a_sounds.js U54_SOUNDS) reads 0.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [SECS=8] sh tools/bslot.sh node tools/probes/e5c4bed.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const SECS = +(process.env.SECS || 8);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied && window.__enc.stage.info().phase === 'in'; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
let bad = 0;
for (let i = 0; i < SECS; i++) {
  await p.waitForTimeout(1000);
  const r = await p.evaluate(() => { const C = window.__CHAPTERS__ && window.__CHAPTERS__.e5c4, E = window.__enc;
    return { phase: E.stage.info().phase, state: E.getState(), beds: C ? C.ambience.beds.map(b => b[0] + '=' + (+b[1]).toFixed(2)) : null }; });
  const min = r.beds && r.beds.find(s => s.startsWith('u54min='));
  console.log(JSON.stringify({ t: i + 1, phase: r.phase, state: r.state, beds: r.beds }));
  if (i >= 4 && r.phase === 'in' && r.state === 'play' && !(min && +min.split('=')[1] > 0.5)) bad++;
}
console.log(JSON.stringify({ run: 'beds', errors: errs.length, errs: errs.slice(0, 5), minMissing: bad }));
await b.close(); process.exit(errs.length || bad ? 1 : 0);
