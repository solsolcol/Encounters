/* v29.0 (R67): THE SEESAW IN THE BREAKING, played on a phone through the real input path and photographed. Episode 5
   chapter 1 booted (?ch=e5c1, the opening skipped), the breaking's phase set; its briefing photographed (the seesaw's own
   picture under its title); START tapped as a finger taps it; left alone a moment (photographed tipped, its high side lit,
   the bowl tipped with it); then the high side tapped by real touches each frame for a few seconds (photographed near
   level); the event's state printed at each step (tilt, flips, taps, share level) and every page error.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] [HOLD=4] [VIEW=desktop INPUT=keys|mouse] node tools/probes/e5c1seesaw.mjs
   (v29.1, R117) VIEW=desktop: 1280 x 800, the mouse and the keys; START clicked; the high side pressed with A or D
   (INPUT=keys, the brief's own words) or clicked on its half of the screen (INPUT=mouse) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c1seesaw'; fs.mkdirSync(OUT, { recursive: true });
const HOLD = +(process.env.HOLD || 4);
const DESK = process.env.VIEW === 'desktop', INPUT = process.env.INPUT || 'keys';
const W0 = DESK ? 1280 : 390, H0 = DESK ? 800 : 844;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }
                                    : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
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
const tap = async (x, y) => { if (DESK) { await p.mouse.click(x, y); return; } const c = await p.context().newCDPSession(p);
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await c.detach(); };
/* (R90: the chant's caption at its tallest, two lines of Pali over two of their meaning, up from before START, so the
   seesaw is measured against it while the round is live: measured after a wait instead, the first round had already been
   lost on the ground and the seesaw stood down) */
await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 600, text: 'Yaṅ kiñci vittaṁ idha vā huraṁ vā, saggesu vā yaṁ ratanaṁ paṇītaṁ', sub: 'Whatever treasure there is here or beyond, whatever precious jewel in the heavens' }]));
const btn = await p.evaluate(() => { const r = document.getElementById('evBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
await tap(btn[0], btn[1]);
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.started && !d.briefing && d.t > 1.8); }, null, { timeout: 300000, polling: 200 });
await p.screenshot({ timeout: 240000, path: `${OUT}/2-tipped.png` }); console.log('PIC tipped', JSON.stringify(await ev()));
/* (R90: the seesaw against the caption, each box measured in CSS pixels at the moment of the picture above: the seesaw's
   every part must end above the caption's top) */
{ const R = await p.evaluate(() => { const box = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
    const cap = document.getElementById('caption'), ss = document.getElementById('evSeesaw'); let low = -Infinity;
    if (ss) for (const el of ss.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && !el.classList.contains('ssgl') && !el.classList.contains('ssgr')) low = Math.max(low, r.bottom); }
    return { caption: cap ? box(cap) : null, captionOn: cap ? cap.classList.contains('on') : null, seesawLowest: Number.isFinite(low) ? Math.round(low) : null }; });
  console.log('R90', JSON.stringify(R), R.caption && R.captionOn && R.seesawLowest != null ? (R.seesawLowest < R.caption[1] ? 'CLEAR by ' + (R.caption[1] - R.seesawLowest) + ' px' : 'OVERLAP') : 'NOT MEASURED (no caption or no seesaw drawn)'); }
/* the high side tapped each frame for HOLD seconds of the event's clock (a finger's real touches through CDP) */
const t0 = (await ev()).t; let n = 0;
for (;;) { const d = await ev(); if (!d || d.t > t0 + HOLD) break;
  if (Math.abs(d.sa) > 0.03) { if (DESK && INPUT === 'keys') await p.keyboard.press(d.sa > 0 ? 'KeyA' : 'KeyD'); else await tap(d.sa > 0 ? Math.round(W0 * 0.18) : Math.round(W0 * 0.82), Math.round(H0 * 0.62)); n++; } else await frames(1); }
await p.screenshot({ timeout: 240000, path: `${OUT}/3-held.png` }); console.log('PIC held', n, 'taps', JSON.stringify(await ev()));
console.log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
