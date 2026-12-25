/* v31.0 (E5C3, R51, Chad, 12 Dec 2026: "Why is the text cropped like that? And is this text even necessary? ... I believe the
   text during the minigame also has this problem"): THE WORDS THROWN OVER THE SCREEN IN BACK AWAY, WHERE A PLAYER SEES THEM.
   kit.pop's words (the seventy-seventh seam) never wrapped: a sentence wider than its page was held by its right end and ran
   off the left; and the words for BLOW rested over the top of BLOW itself. On each page asked for (PAGES, default his Samsung
   page 384 x 650 and 390 x 844, both touch), BACK AWAY begun as a player begins it (START pressed), the amulet put on so BLOW
   is up, then each of the chapter's own words laid as the chapter lays them (its words read from the chapter, its places),
   held at its rest, read (its box against the page and against BLOW) and photographed full size.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [PAGES=384x650,390x844,740x340] node tools/probes/e5c3pops.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || 'pops-out'; fs.mkdirSync(OUT, { recursive: true });
const PAGES = (process.env.PAGES || '384x650,390x844').split(',').map(s => s.split('x').map(Number));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const b = await chromium.launch(LAUNCH);
const out = [], errs = [];
for (const [w, h] of PAGES) {
  const phone = !(w >= 1000);
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: phone, isMobile: phone });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(w + 'x' + h + ': ' + e.message));
  const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
  await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
  await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
  await sleep(1200);
  { const r = await p.evaluate(() => { const e = document.getElementById('evBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
    if (phone) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); }
  await p.waitForFunction(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
  await p.evaluate(() => window.__enc.kit.equip('amulet'));
  await p.waitForFunction(() => { const e = document.querySelector('.cBtn.cMid'); return !!e && e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== 'none'; }, null, { timeout: 120000, polling: 200 });
  await frames(8); await sleep(600);
  const W = await p.evaluate(() => { const c = (window.__CHAPTERS__ || {}).e5c3; return c && c.words ? c.words : null; });
  const asks = [
    ['blowBlind', { screen: { sx: 0.5, sy: 0.6 }, tone: 'white' }],
    ['blowFar', { screen: { sx: 0.5, sy: 0.6 }, tone: 'white' }],
    ['blowFace', { screen: { sx: 0.5, sy: 0.6 }, tone: 'white' }],
    ['blowReady', { screen: { sx: 0.5, sy: 0.6 }, tone: 'gold' }],
    ['hitCount', { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', big: true }],
    /* (the sentence that was cut off on his phone, taken out of the chapter at R51: laid here only as the longest word the
       seam has been given, to read the engine's fit) */
    ['__amulet', { screen: { sx: 0.5, sy: 0.62 }, tone: 'white' }]
  ];
  for (const [k, o] of asks) {
    const text = k === '__amulet' ? 'You took off your LP Phiboon amulet to shower.' : k === 'hitCount' ? String(W && W.hitCount || 'HIT {n} OF {of}').replace('{n}', '2').replace('{of}', '4') : (W && W[k]) || k;
    await p.evaluate(([text, o]) => window.__enc.kit.pop(text, Object.assign({ secs: 9000, key: 'probe' }, o)), [text, o]);
    await frames(6); await sleep(500); await frames(4);
    const r = await p.evaluate(() => {
      const el = document.querySelector('#popLayer .popW'), q = el && el.getBoundingClientRect();
      const bl = document.querySelector('.cBtn.cMid'), b = bl && bl.getBoundingClientRect();
      const lab = bl && bl.querySelector('.invLabel'), lb = lab && lab.getBoundingClientRect();
      let ink = null;
      try { const rg = document.createRange(); rg.selectNodeContents(el); const rs = [...rg.getClientRects()]; ink = rs.length ? { l: Math.min(...rs.map(x => x.left)), r: Math.max(...rs.map(x => x.right)), t: Math.min(...rs.map(x => x.top)), b: Math.max(...rs.map(x => x.bottom)), lines: rs.length } : null; } catch (e) {}
      const meet = (a, c) => !!a && !!c && a.l < c.right && a.r > c.left && a.t < c.bottom && a.b > c.top;
      return { W: innerWidth, H: innerHeight, cls: el && el.className, box: q && [Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)],
               ink: ink && [Math.round(ink.l), Math.round(ink.t), Math.round(ink.r), Math.round(ink.b), ink.lines],
               off: !!ink && (ink.l < 0 || ink.r > innerWidth || ink.t < 0 || ink.b > innerHeight),
               overBlow: meet(ink, b), overLabel: meet(ink, lb), blow: b && [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)] };
    });
    out.push(Object.assign({ page: w + 'x' + h, word: k, text }, r));
    await p.screenshot({ path: `${OUT}/${w}x${h}-${k}.png` });
  }
  await p.evaluate(() => window.__enc.kit.pop('.', { screen: { sx: 0.5, sy: 0.5 }, secs: 0.01, key: 'probe' }));
  await ctx.close();
}
for (const r of out) console.log(JSON.stringify(r));
console.log('errors', errs.length ? errs.join(' | ') : 'none');
const bad = out.filter(r => r.off || r.overBlow || r.overLabel);
console.log('faults', bad.length);
await b.close(); process.exit(errs.length || bad.length ? 1 : 0);
