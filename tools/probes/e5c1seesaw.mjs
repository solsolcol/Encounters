/* v29.0 (R67): THE SEESAW IN THE BREAKING, played on a phone through the real input path and photographed. Episode 5
   chapter 1 booted (?ch=e5c1, the opening skipped), the breaking's phase set; its briefing photographed (the seesaw's own
   picture under its title); START tapped as a finger taps it; left alone a moment (photographed tipped, its high side lit,
   the bowl tipped with it); then the high side tapped by real touches each frame for a few seconds (photographed near
   level); the event's state printed at each step (tilt, flips, taps, share level) and every page error.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [HOLD=4] node tools/probes/e5c1seesaw.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c1seesaw'; fs.mkdirSync(OUT, { recursive: true });
const HOLD = +(process.env.HOLD || 4);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 300)); });
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const ev = () => p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? { kind: d.kind, t: d.t, briefing: d.briefing, started: d.started, sa: d.sa, sdir: d.sdir, sflips: d.sflips, staps: d.staps, share: d.share, sground: d.sground } : null; });
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('breaking'));
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.briefing); }, null, { timeout: 300000, polling: 300 });
await frames(10);
await p.screenshot({ timeout: 240000, path: `${OUT}/1-brief.png` }); console.log('PIC brief', JSON.stringify(await ev()));
const tap = async (x, y) => { const c = await p.context().newCDPSession(p);
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await c.detach(); };
const btn = await p.evaluate(() => { const r = document.getElementById('evBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
await tap(btn[0], btn[1]);
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.started && !d.briefing && d.t > 1.8); }, null, { timeout: 300000, polling: 200 });
await p.screenshot({ timeout: 240000, path: `${OUT}/2-tipped.png` }); console.log('PIC tipped', JSON.stringify(await ev()));
/* the high side tapped each frame for HOLD seconds of the event's clock (a finger's real touches through CDP) */
const t0 = (await ev()).t; let n = 0;
for (;;) { const d = await ev(); if (!d || d.t > t0 + HOLD) break;
  if (Math.abs(d.sa) > 0.03) { await tap(d.sa > 0 ? 70 : 320, 520); n++; } else await frames(1); }
await p.screenshot({ timeout: 240000, path: `${OUT}/3-held.png` }); console.log('PIC held', n, 'taps', JSON.stringify(await ev()));
console.log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
