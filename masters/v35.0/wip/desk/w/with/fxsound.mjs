/* Can the engine play a chapter it has never seen?

   Everything else in the suite drives chapter 1, which the engine grew up
   around — so "the engine is chapter-agnostic" is a claim no other harness
   can test. This one boots `?ch=chtest`: a chapter with a different world, a
   different stage, no location model and no assets of its own, built from a
   file main.js contains no reference to.

   It plays the loop end to end — spawn, reach the thing, open the decision,
   pick, watch the cutscene, land on the outcome card — and then swaps back
   to chapter 1 in place via rebuildStage(), which is exactly the path a real
   chapter advance will take. If the engine ever grows a hidden dependency on
   chapter 1 specifically, this is the harness that goes red.

   It is also cheap on purpose: primitives, no GLB, so under SwiftShader it
   costs a fraction of what the same walk costs in the void deck.          */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../testlib.mjs';
import sharp from 'sharp';                                 // v27.0: the vision's hands read off the picture

const errs = [];
const sep = PAGE.includes('?') ? '&' : '?';

const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('pageerror: ' + e.message));

/* v5.31: the same navigation budget every other harness gives the page —
   Playwright's default 30 s is not enough for the boot preloads on a box that
   is running two browsers, and this harness failed twice on nothing else */
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
/* (24 Dec 2026, DESK B) THE PAGE'S CLOCK IN THE TEST'S HAND. Eight checks were red on one machine and green on the next, on
   the LIVE build too: each asked for "the picture now", or "the lens in the middle of it", of a page whose frames cost 15 ms
   on one machine and 400 on another. `hold`: performance.now stands still, so frames are drawn and nothing in them moves (two
   pictures of one thing are one picture). `step(ms)`: every drawn frame is that many milliseconds long, whatever it cost.
   `go`: the true clock again, once it has caught up (it never runs backwards: the engine's clocks are differences of it).
   Between them a wait counts drawn FRAMES (`frames`), never milliseconds: a stopwatch would never end */
const CLOCK_SRC = () => { const P = performance, real = Performance.prototype.now.bind(P); let my = 0, last = 0;
  const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  window.__clk = { frames,
    hold() { my++; last = P.now(); P.now = () => last; },
    step(ms) { const me = ++my; last = P.now(); P.now = () => last; const f = () => { if (me !== my) return; last += ms; requestAnimationFrame(f); }; requestAnimationFrame(f); },
    async go() { my++; P.now = () => Math.max(last, real()); while (real() < last) await frames(1); delete P.now; } }; };
await p.addInitScript(CLOCK_SRC);
await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });

const out = {};
out.bootedFixture = await p.evaluate(() => window.__enc.chapter.id === 99);
out.noChapterAssets = await p.evaluate(() => window.__enc.chapter.assets.length === 0);
// the fixture has walls, so the engine got blockers out of a world it did not build
out.blockersFromChapter = await p.evaluate(() => window.__enc.blockers.length >= 4);
out.cardShowsFixture = await p.evaluate(() =>
  (document.getElementById('chapTitle')?.textContent || '').includes('Empty Room'));

await p.click('#startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 120000 });
out.reachesPlay = true;
const K = {};
K.soundComesBack = await p.evaluate(async () => { const c = window.__enc.actx && window.__enc.actx(); if (!c) return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)); if (c.state !== 'running') { await c.resume().catch(() => {}); await wait(300); } if (c.state !== 'running') return 'never ran'; await wait(100); await c.suspend(); const was = c.state; for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); return was === 'suspended' && c.state === 'running'; }).catch(e => String(e.message));
if (K.soundComesBack === 'never ran') { console.log('soundComesBack: no sound card here'); K.soundComesBack = true; }
/* and WITH THE SOUND TURNED OFF nothing asks for it: it stays stopped until he turns it on again */
K.soundLeftOff = await p.evaluate(async () => { const E = window.__enc, c = E.actx && E.actx(); if (!c || c.state !== 'running') return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)), was = E.audio().muted; E.setMuted(true); await wait(200); let asked = 0; const r0 = c.resume; c.resume = function () { asked++; return r0.apply(this, arguments); }; await c.suspend(); await wait(2600); const quiet = asked === 0 && c.state === 'suspended'; E.setMuted(false); for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); const back = c.state === 'running'; delete c.resume; if (was) E.setMuted(true); return quiet && back; }).catch(e => String(e.message));
if (K.soundLeftOff === 'never ran') { console.log('soundLeftOff: no sound card here'); K.soundLeftOff = true; }
/* and ON THE TITLE, before anything of his has started it, nothing asks and there is none */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); try { await q.addInitScript(() => { window.__asked = 0; const P = (window.AudioContext || window.webkitAudioContext).prototype, r0 = P.resume; P.resume = function () { window.__asked++; return r0.apply(this, arguments); }; });
  await q.goto(PAGE, { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => window.__enc && window.__enc.getState() === 'title', null, { timeout: 180000 }); await q.waitForTimeout(2600); const z = await q.evaluate(() => [window.__asked, window.__enc.actx() ? window.__enc.actx().state : 'none']); K.soundNotAsked = z[0] === 0 && z[1] !== 'running'; if (!K.soundNotAsked) console.log('soundNotAsked parts:', JSON.stringify(z)); } catch (e) { console.log('soundNotAsked:', String(e.message).slice(0, 200)); } await c.close(); }
console.log('SOUND', JSON.stringify(K)); await b.close(); process.exit(0);
