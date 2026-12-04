/* v30.0 (E5C2, build 9's checks): THE GAP BETWEEN THE CALL AND THE TEACHING, MEASURED. Every play-through since build 6 waited
   two minutes and more on this machine for the teaching to begin after the call was skipped (tools/probes/e5c2play.mjs, "no
   film: the teaching", then its Esc found it playing). This plays the chapter's own hand-off (the tug of war's end:
   tugDone, the call, then the teaching) and reads, every half second from the call's skip until the teaching's first frame,
   the engine's state, the film playing, the fade over the screen and the loading word; and photographs the screen 2 s and
   6 s after the skip. A phone (390 x 844 at 2, touch).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] sh tools/bslot.sh node tools/probes/e5c2gap.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c2gap'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(1) + 's', ...a);
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('tug'));
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!d && d.briefing; }, null, { timeout: 600000, polling: 300 });
/* the game ended as it ends for a player who is spent: START pressed, nothing pressed after, its strength runs out */
{ const r = await p.evaluate(() => { const e = document.getElementById('evBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
  await p.touchscreen.tap(r.x, r.y); }   // (START is a press on the overlay, a real tap: a scripted click is no press)
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 900000, polling: 200 });
say('the call is on');
await p.waitForTimeout(3600);
const read = () => p.evaluate(() => { const E = window.__enc, f = document.getElementById('cineFade'), ld = document.getElementById('loading');
  return { state: E.getState(), film: E.cine && E.cine.active && E.cine.active() ? (E.cine.key ? E.cine.key() : 'on') : null,
           fade: f ? +(+getComputedStyle(f).opacity).toFixed(2) : null, loading: ld ? getComputedStyle(ld).display !== 'none' && +(+getComputedStyle(ld).opacity).toFixed(2) : null,
           phase: E.stage.info().story.phase }; });
const sk = await p.evaluate(() => { const e = document.getElementById('cineSkip'), r = e && e.getBoundingClientRect(); return r && r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; });
if (sk) await p.touchscreen.tap(sk.x, sk.y); else await p.keyboard.press('Escape');
const tSkip = Date.now(); say('skipped the call');
let shot2 = false, shot6 = false, last = '';
for (let k = 0; k < 600; k++) {
  const r = await read(), s = JSON.stringify(r), dt = (Date.now() - tSkip) / 1000;
  if (s !== last) { say('+' + dt.toFixed(1), s); last = s; }
  if (!shot2 && dt >= 2) { shot2 = true; await p.screenshot({ path: OUT + '/gap-2s.png' }); say('picture 2 s'); }
  if (!shot6 && dt >= 6) { shot6 = true; await p.screenshot({ path: OUT + '/gap-6s.png' }); say('picture 6 s'); }
  if (r.state === 'cine' && dt > 1) { say('the teaching is on after', dt.toFixed(1), 's'); break; }
  if (r.phase === 'sit' && r.state === 'play') { say('the sit phase reached with no teaching seen after', dt.toFixed(1), 's'); break; }
  await p.waitForTimeout(500);
}
say('errors', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
