/* e5c4r97.mjs (v32.0, R97 of docs/V32.0-E5C4-PLAN.md: his five ticks) · THE WAY BACK'S NEW PIECES, HELD AND PHOTOGRAPHED: each
   ghost's own end stepped through (the pocong's cloth folding empty, the soldier crumbling to ash, the pontianak burning from
   the hair, the lady going up in red smoke); a soldier's hold and the fight to break it; the mark of the side a hit came from;
   the taps' marks (a miss, a hit, a PERFECT); the streak (two, twelve, lost); the way back's results card. The game is HELD
   (dbg.rails.freeze) and stepped by exact amounts (dbg.rails.step), as e5c4ghosts.mjs does; the card runs on its own clock.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4r97.mjs
       DESK=1   a desktop's frame (1280 x 720) instead of a phone's (390 x 844 at two pixels a point)
       ONLY=die|hold|hurt|taps|streak|card[,close]   one part (close: the card's fold after CONTINUE, with card)
   One JSON line a picture. Exit 1 on a page error, a body that never landed, or a card that never opened. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4r97'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, ONLY = process.env.ONLY || '';
const want = (k) => !ONLY || ONLY.split(',').includes(k);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); D.only('none of them'); window.__enc.stage.setPhase('back'); });
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('the rails never opened'); await b.close(); process.exit(1); }
const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const D = (fn, ...a) => p.evaluate(([fn, a]) => window.__enc.stage.dbg.rails[fn](...a), [fn, a]);
let bad = 0, n = 0;
const shot = async (name, extra) => { await fr(4); const f = `${OUT}/${String(++n).padStart(2, '0')}-${name}.png`; await p.screenshot({ path: f, timeout: 300000 }); say(Object.assign({ shot: f }, extra || {})); };
/* the lens held straight down the road a moment, then the game held */
await D('look', 0, -0.06, 1); await fr(45); await D('freeze', true); await D('clear');
for (const k of ['pocong', 'soldier', 'pontianak', 'redlady']) await D('lay', k, k === 'pontianak' ? 'hang' : k === 'pocong' ? 'come' : 'stand', 0, { gap: 7 });
const landed = await p.waitForFunction(() => window.__enc.stage.info().story.rails.ghosts.every(g => g[8] === true), null, { timeout: 600000, polling: 300 }).then(() => true, () => false);
say({ step: 'bodies', landed }); if (!landed) bad++;
await D('clear'); await fr(3);
const stepTo = async (from, to) => { for (let t = from; t < to - 1e-6; t += 0.05) await D('step', Math.min(0.05, to - t)); };
if (want('die')) {
  /* [kind, gap, d, y, the moments photographed (seconds into its end)] */
  const DIES = [['pocong', 4.2, 0.3, undefined, [0.06, 0.3, 0.5, 0.62, 0.95, 1.25]],
                ['soldier', 4.6, 0.3, undefined, [0.2, 0.45, 0.7, 0.95, 1.2, 1.42]],
                ['pontianak', 5.2, 0.6, 1.2, [0.12, 0.35, 0.6, 0.9, 1.2, 1.45]],
                ['redlady', 4.4, 0.3, undefined, [0.2, 0.45, 0.75, 1.0, 1.3, 1.75]]];
  for (const [k, gap, d, y, ts] of DIES) {
    await D('clear'); await fr(2);
    const s0 = await D('die', k, gap, d, y); let t = 0;
    for (const T of ts) { await stepTo(t, T); t = T; const r = await p.evaluate(() => window.__enc.stage.info().story.rails.ghosts.map(g => [g[0], g[1], g[5]]));
      await shot(`die-${k}-${T.toFixed(2)}`, { kind: k, t: T, ghosts: r, laid: !!s0 }); }
  }
  await D('clear');
}
if (want('hold')) {
  await D('clear'); const h1 = await D('hold', 0.18, 0.4); await shot('hold-start', { ok: !!h1, grab: h1 && h1.grab });
  await D('clear'); const h2 = await D('hold', 0.62, 1.5); await shot('hold-mid', { ok: !!h2, grab: h2 && h2.grab });
  await D('clear'); const h3 = await D('hold', 0.9, 2.2); await shot('hold-late', { ok: !!h3, grab: h3 && h3.grab });
  if (!h1 || !h2) bad++;
  await D('clear');
}
if (want('grabplay')) {
  /* (the hold broken by REAL taps: the game held still, so the hold's own clock stands and only the taps move its ring; each
     tap a touch through the browser's own input (CDP), never a call of the game. 0.15 to start, 0.16 a tap: the sixth breaks it) */
  await D('clear'); const h = await D('hold', 0.15, 0); const ks = [];
  const W2 = await p.evaluate(() => [innerWidth, innerHeight]);
  for (let i = 0; i < 7; i++) { await p.touchscreen.tap(Math.round(W2[0] * 0.5 + i * 3), Math.round(W2[1] * 0.56)); await fr(2);
    const r = await p.evaluate(() => { const g = window.__enc.stage.info().story.rails; return { grab: g.grab, clears: g.clears, ghosts: g.ghosts.map(q => [q[0], q[1]]) }; }); ks.push(r);
    if (!r.grab) break; }
  const broke = ks.length && !ks[ks.length - 1].grab && ks[ks.length - 1].ghosts.some(q => q[0] === 'soldier' && q[1] === 'back');
  say({ step: 'grabplay', held: !!h, taps: ks.length, ring: ks.map(r => r.grab ? r.grab[0] : 'broke'), broke, after: ks[ks.length - 1] });
  if (!broke) bad++;
  await D('step', 0.3); await shot('grab-broken', { broke }); await D('clear');
}
if (want('grabpace')) {
  /* (R97: can a THUMB break it? On the fake clock (the standing rule, v21.2): a soldier's hold laid as it begins, the hold's own
     clock moved by the game's own tick to each moment a thumb would tap, a human's start first (0.45 s), and each tap a REAL touch
     through the browser. Three a second must fail; four just make it; five and six with room) */
  const W2 = await p.evaluate(() => [innerWidth, innerHeight]); const out = [];
  for (const rate of [3, 4, 5, 6, 8]) {
    await D('clear'); const h = await D('hold', 0.15, 0); if (!h) { bad++; say({ step: 'grabpace', rate, laid: false }); continue; }
    let g = await D('holdTick', 0.45), taps = 0, at = 0.45, res = 'held';
    while (g && g.grab) { await p.touchscreen.tap(Math.round(W2[0] * 0.5 + (taps % 3) * 4), Math.round(W2[1] * 0.56)); taps++; await fr(1);
      g = await p.evaluate(() => window.__enc.stage.info().story.rails);
      if (!g.grab) { res = g.ghosts.some(q => q[0] === 'soldier' && q[1] === 'back') ? 'broke' : 'landed'; break; }
      g = await D('holdTick', 1 / rate); at += 1 / rate;
      if (!g.grab) { res = g.ghosts.some(q => q[0] === 'soldier' && q[1] === 'back') ? 'broke' : 'landed'; break; } }
    out.push({ rate, taps, at: +at.toFixed(2), res }); }
  const ok = out.find(o => o.rate === 3).res !== 'broke' && out.filter(o => o.rate >= 4).every(o => o.res === 'broke');
  say({ step: 'grabpace', ok, out }); if (!ok) bad++; await D('clear');
}
if (want('hurt')) {
  for (const [nm, a] of [['ahead-right', 0.55], ['right', 1.57], ['behind-left', -2.5]]) { await D('clear'); await D('hurt', a); await D('step', 0); await shot('hurt-' + nm, { a }); }
  await D('hurt', null); await D('clear');
}
if (want('taps')) {
  const W = await p.evaluate(() => [innerWidth, innerHeight]);
  await D('taps', [[W[0] * 0.3, W[1] * 0.45, 'miss', 0.12], [W[0] * 0.7, W[1] * 0.38, 'hit', 0.06], [W[0] * 0.55, W[1] * 0.6, 'perf', 0.06]]); await D('step', 0); await shot('taps');
  await D('taps', []); await D('step', 0);
}
if (want('streak')) {
  for (const [nm, v, lost] of [['streak-2', 2], ['streak-4', 4], ['streak-12', 12], ['streak-lost', 7, true]]) { await D('streak', v, !!lost); await D('step', 0); await shot(nm, { v, lost: !!lost }); }
  await D('streak', 0); await D('step', 0);
}
if (want('card')) {
  await D('clear'); await D('freeze', false);
  await D('results', [{ r: 'S', clears: 9, perf: 4, shots: 11, landed: 10, hits: 0 }, { r: 'A', clears: 12, perf: 5, shots: 16, landed: 13, hits: 1 }, { r: 'S', clears: 10, perf: 6, shots: 12, landed: 11, hits: 0 },
                      { r: 'B', clears: 14, perf: 3, shots: 22, landed: 15, hits: 2 }, { r: 'A', clears: 11, perf: 4, shots: 15, landed: 12, hits: 1 }]);
  const w = await D('win');
  const open = await p.waitForFunction(() => { try { const c = window.__enc.stage.info().story.rails.card; return c != null && c > 2.6; } catch { return false; } }, null, { timeout: 300000, polling: 200 }).then(() => true, () => false);
  say({ step: 'card', w, open }); if (!open) bad++;
  await shot('card', { open });
  /* (R98: the card's close, CONTINUE pressed as a desktop presses it, the Enter key on the mode's own button; three frames of
     its fold and its line, then what follows) */
  if (open && want('close')) {
    await p.keyboard.press('Enter');
    /* (the fold held at a share of its length for each picture, rgDbg.cardHold: this box draws a frame a second and the whole
       close passed between two pictures; then let go, and what follows) */
    for (const [nm, u] of [['close-a', 0.15], ['close-b', 0.4], ['close-c', 0.62], ['close-d', 0.85]]) {
      const h = await D('cardHold', u); await fr(3);
      const st = await p.evaluate(() => { const r = window.__enc.stage.info().story.rails; return { card: r.card, closing: r.closing, state: window.__enc.getState() }; });
      say({ step: nm, u, h, st }); await shot(nm, st); }
    await D('cardHold', null); await fr(6);
    { const st = await p.evaluate(() => ({ state: window.__enc.getState() })); say({ step: 'close-after', st }); await shot('close-after', st); }
  }
}
say({ done: true, errs: errs.length, bad });
await b.close(); process.exit(errs.length || bad ? 1 : 0);
