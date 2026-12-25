/* v30.0 · R66 (Chad, 7 Dec 2026: "Look at this video , of how things look on Samsung browser, a ton of issues, especially the
   various labels overlapping each other. Chrome is totally fine, only Samsung browser has these problems"). His screen
   recording (Samsung Internet, episode 4 chapter 5's tag-team fight) measured: the stats exactly 64vw wide as designed and
   their words at their designed size (no text zoom), but the page only about 384 x 650 points: Samsung Internet keeps its
   address bar AND its bottom toolbar on screen over a page that never scrolls, where Chrome has one bar. This probe draws the
   same fight at a phone's real CSS size for each case, the reader on touch, two device pixels a point:
     VIEWS='384x650,384x704' (default: his Samsung's page, then Chrome's on the same phone), UA=samsung|chrome (the browser
     the page is told it is; default samsung for every view), SCREEN=384x832 (the phone's whole screen, what a page made
     whole-screen gets), TAP=1 (the title touched and Start pressed by REAL taps, as a player does, so the page may ask for
     the whole screen: every ask counted, granted or not, and the page's size after), and photographs: 00 the title after
     the first tap, 01 the lesson's start (objective, caption, party list).
     Every HUD box's rectangle is written beside each picture (boxes.json), and each pair that overlaps is listed.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [VIEWS=..] [UA=samsung] [OUT=dir] node tools/probes/samsungfit.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/samsungfit'; fs.mkdirSync(OUT, { recursive: true });
const VIEWS = (process.env.VIEWS || '384x650,384x704').split(',').map(v => v.split('x').map(Number));
const UAS = {
  samsung: 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/31.0 Chrome/148.0.0.0 Mobile Safari/537.36',
  chrome: 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Mobile Safari/537.36'
};
const UA = UAS[process.env.UA || 'samsung'], TAP = process.env.TAP === '1';
const SCREEN = (process.env.SCREEN || '').split('x').map(Number);
const b = await chromium.launch(LAUNCH);
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const errs = [];
/* the HUD's boxes that can meet in the fight: each one shown on screen, its rectangle */
const BOXES = ['#stats', '#objective .obox', '#caption', '#tagParty', '#tagMate', '#tagArrow', '#tagCount', '#tagMarks',
  '#tagHud', '#nofire', '#mute', '#menuBtn', '#banner', '.pop'];
const boxes = (p) => p.evaluate((BOXES) => {
  const out = [];
  for (const sel of BOXES) for (const e of document.querySelectorAll(sel)) {
    const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) continue;
    const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    out.push({ sel, id: e.id || e.className || '', x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
      text: (e.innerText || '').replace(/\s+/g, ' ').slice(0, 60) });
  }
  return { w: innerWidth, h: innerHeight, out };
}, BOXES);
const meets = (L) => { const r = []; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
  const A = L[i], B = L[j]; if (A.sel === B.sel) continue;
  const ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x), oy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
  if (ox > 2 && oy > 2) r.push(`${A.sel} x ${B.sel}: ${ox} x ${oy}`); } return r; };
for (const [W, H] of VIEWS) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: UA,
    ...(SCREEN.length === 2 && SCREEN[0] ? { screen: { width: SCREEN[0], height: SCREEN[1] } } : {}) });
  const p = await ctx.newPage();
  /* every ask for the whole screen counted, whoever asks (so a browser that must never ask is seen not to) */
  await p.addInitScript(() => { window.__fsAsks = 0; const P = Element.prototype, f = P.requestFullscreen;
    if (f) P.requestFullscreen = function (...a) { window.__fsAsks++; return f.apply(this, a); }; });
  const fsRead = () => p.evaluate(() => ({ asks: window.__fsAsks, whole: !!document.fullscreenElement, w: innerWidth, h: innerHeight,
    root: getComputedStyle(document.documentElement).colorScheme, body: getComputedStyle(document.body).colorScheme,
    meta: (document.querySelector('meta[name="color-scheme"]') || {}).content || '' }));
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
  await p.goto(PAGE + '?ch=e4c5', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  say(W + 'x' + H, 'booted', JSON.stringify(await fsRead()));
  if (TAP) {
    /* the title touched where no button is (its top left), as a player's first touch, then Start pressed by a real tap */
    await p.waitForFunction(() => { const s = document.getElementById('startBtn'); return s && s.getBoundingClientRect().width > 0; }, null, { timeout: 180000, polling: 300 });
    await p.touchscreen.tap(20, 20); await p.waitForTimeout(1500);
    say('after the first tap', JSON.stringify(await fsRead()));
    await p.screenshot({ path: `${OUT}/${W}x${H}-00-title.png`, timeout: 300000 });
    const sb = await p.evaluate(() => { const r = document.getElementById('startBtn').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await p.touchscreen.tap(Math.round(sb.x), Math.round(sb.y));
    await p.waitForTimeout(1500); say('after Start', JSON.stringify(await fsRead()));
  } else await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  await p.evaluate(() => window.__enc.stage.setPhase('fight'));
  await p.waitForFunction(() => window.__enc.kit.eventActive() && window.__enc.kit.tagState().on, null, { timeout: 300000, polling: 500 });
  await p.evaluate(() => window.__enc.stage.snap().story.fight.lab.open());
  await p.waitForFunction(() => !window.__enc.kit.eventActive() && window.__enc.kit.tagState().live, null, { timeout: 300000, polling: 500 });
  const lab = (fn, ...a) => p.evaluate(([fn, a]) => { const L = window.__enc.stage.snap().story.fight.lab; return L[fn] ? L[fn](...a) : 'no ' + fn; }, [fn, a]);
  say('start', await lab('start'));
  await lab('place', 'pho', 0.0, 1.6); await lab('place', 'zav', 1.7, -0.6);
  await lab('swapOn');
  await p.waitForFunction(() => { const s = window.__enc.kit.tagState(); return s.party && s.party.tiles.length === 2; }, null, { timeout: 120000, polling: 300 });
  await p.waitForFunction(() => { const a = document.getAnimations().filter(x => x.animationName === 'tpIn'); return a.length > 0 && a.every(x => x.playState === 'finished'); }, null, { timeout: 120000, polling: 200 });
  /* a caption laid as the fight lays one (the kit's own verb), so the picture holds the objective, the caption and the list */
  await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 60, text: 'The fire only chases them. They hide, and they come back.', sub: 'Grandmaster Pho' }]));
  await p.waitForTimeout(2500);
  for (const [k, what] of [[1, 'start']]) {
    const f = `${OUT}/${W}x${H}-${String(k).padStart(2, '0')}-${what}.png`;
    await p.screenshot({ path: f, timeout: 300000 });
    const B = await boxes(p);
    fs.writeFileSync(f.replace(/\.png$/, '.boxes.json'), JSON.stringify(B, null, 1));
    say('pic', f, 'window', B.w + 'x' + B.h, '| overlaps:', JSON.stringify(meets(B.out.filter(q => q.sel !== '#tagMarks'))), '|', JSON.stringify(await fsRead()));
  }
  await ctx.close();
}
console.log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
