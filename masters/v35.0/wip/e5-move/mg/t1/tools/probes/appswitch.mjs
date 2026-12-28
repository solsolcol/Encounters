/* v30.0 (R122) · WHAT ELSE AN APP SWITCH DOES, read on the game itself (episode 5 chapter 2, begun as the selector begins it):
     SOUND   in its opening film and again in play, the page hidden as a phone hides it: the sound's clock (the
             AudioContext's) must stop with the picture and go on as the page shows (main.js, the hide handler);
     GIVEUP  in play, the graphics context lost and never given back (the browser's own WEBGL_lose_context, no restore):
             the game must save and load the page again once shown for CTX_GIVEUP ms (main.js ctxGuard), its Continue
             landing where the save is.
     HELD    (build 46) what is held as he leaves, and what waits with the sound: the page left as a phone leaves it (the
             window's blur, hidden, then frozen: no frame, no timer) and shown again. In the opening film: the film's
             clock on its first frame back (stepped by the time since it showed, never the time away). In play: a W held
             (he must stand still once back: its release went to the other app); the touch stick held (the same, where
             the browser sends no cancel of its own); the save as the page hides (where he stands, not up to 8 s
             before); the captions over a voice (kit.captions: waiting with the voice, not ahead of it by the time away).
   One line a reading; a hard limit on each wait.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [MODE=SOUND|GIVEUP] [OUT=dir] node tools/probes/appswitch.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const MODE = process.env.MODE || 'SOUND', OUT = process.env.OUT || '/tmp/appswitch'; fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; let loads = 0;
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message.slice(0, 160)));
p.on('load', () => { loads++; });
const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || e.classList.contains('hide')) return null; const r = e.getBoundingClientRect(); return r.width > 0 ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel);
const vis = (st) => p.evaluate((st) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => st });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => st === 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); }, st);
/* (the sound's own context: __enc.actx since build 45; on a build before it, found by the probe's own hook on the
   AudioContext constructor, laid before the page's first line) */
const snd = () => p.evaluate(() => { const E = window.__enc, a = E && E.actx ? E.actx() : (window.__asCtx || null); return a ? { state: a.state, t: +a.currentTime.toFixed(2) } : null; });
await p.addInitScript((k) => { try { if (!sessionStorage.getItem('asInit')) { sessionStorage.setItem('asInit', '1'); localStorage.clear(); localStorage.setItem(k, JSON.stringify({ reached: 'e5c2', t: Date.now() })); } } catch (e) {} }, 'mz.encounters.progress');
await p.addInitScript(() => { const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  const W = function (...a) { const c = new C(...a); window.__asCtx = c; return c; }; W.prototype = C.prototype; window.AudioContext = W; if (window.webkitAudioContext) window.webkitAudioContext = W; });
await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
/* a press first, as a player's, so the sound may start at all */
await p.touchscreen.tap(195, 600); await sleep(500);
await p.evaluate(() => window.__enc.startChapter('e5c2'));
if (MODE === 'SOUND') {
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 });
  await sleep(5000);
  const r = { filmBefore: await snd() };
  await vis('hidden'); await sleep(300); r.hidden0 = await snd(); await sleep(4000); r.hidden4 = await snd();
  await vis('visible'); await sleep(1500); r.shown = await snd();
  r.stoppedWhileHidden = !!(r.hidden0 && r.hidden4 && r.hidden4.state !== 'running' && Math.abs(r.hidden4.t - r.hidden0.t) < 0.05);
  r.backWhenShown = !!(r.shown && r.shown.state === 'running');
  say('film:', JSON.stringify(r));
  /* and in play */
  for (let t0 = Date.now(); Date.now() - t0 < 900000;) { const st = await p.evaluate(() => window.__enc.getState()); if (st === 'play') break; if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await p.touchscreen.tap(sk.x, sk.y); await sleep(1500); continue; } } await sleep(500); }
  await sleep(3000);
  const q = { playBefore: await snd() };
  await vis('hidden'); await sleep(300); q.hidden0 = await snd(); await sleep(4000); q.hidden4 = await snd();
  await vis('visible'); await sleep(1500); q.shown = await snd();
  q.stoppedWhileHidden = !!(q.hidden0 && q.hidden4 && q.hidden4.state !== 'running' && Math.abs(q.hidden4.t - q.hidden0.t) < 0.05);
  q.backWhenShown = !!(q.shown && q.shown.state === 'running');
  say('play:', JSON.stringify(q));
}
if (MODE === 'GIVEUP') {
  for (let t0 = Date.now(); Date.now() - t0 < 900000;) { const st = await p.evaluate(() => window.__enc.getState()); if (st === 'play') break; if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await p.touchscreen.tap(sk.x, sk.y); await sleep(1500); continue; } } await sleep(500); }
  await sleep(3000);
  const before = loads;
  say('lost for good:', await p.evaluate(() => { const x = window.__enc.renderer.getContext().getExtension('WEBGL_lose_context'); if (!x) return false; x.loseContext(); return true; }));
  let reloaded = false;
  for (let t0 = Date.now(); Date.now() - t0 < 40000;) { if (loads > before) { reloaded = true; break; } await sleep(500); }
  say('page loaded again:', reloaded, 'after', ((Date.now() - T0) / 1000).toFixed(0) + 's');
  if (reloaded) { await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await sleep(2000);
    say('after it:', JSON.stringify(await p.evaluate(() => { let save = null; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/checkpoint/i.test(k)) { try { const d = JSON.parse(localStorage.getItem(k)); save = { key: k, ch: d.ch || (d.run && d.run.ch) || null }; } catch (e) { save = { key: k }; } } } } catch (e) {} return { state: window.__enc.getState(), save }; }))); }
}
if (MODE === 'HELD') {
  const cdp = await ctx.newCDPSession(p);
  /* AWAY, as a phone's browser leaves a page: the window's blur, the page hidden, and NO FRAME DRAWN until it shows (the
     page's requestAnimationFrame held: its callbacks kept, and given back the moment the page shows, after the
     visibilitychange, as a browser draws again only once the page is visible). Returns where he stood as the page hid,
     read in the same task as the hidden event (so the save made by that event can be held against it) */
  const away = async (ms) => {
    const at = await p.evaluate(() => {
      window.__rafOrig = window.__rafOrig || window.requestAnimationFrame.bind(window);
      window.__heldCbs = [];
      window.requestAnimationFrame = (cb) => { window.__heldCbs.push(cb); return 0; };
      window.dispatchEvent(new Event('blur'));
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
      const y = window.__enc.yaw.position; return { x: +y.x.toFixed(3), z: +y.z.toFixed(3) };
    });
    await sleep(ms);
    await p.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
      document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('focus'));
      window.__fc = { r: window.__enc.cine.t() };
      window.requestAnimationFrame = window.__rafOrig;
      const cbs = window.__heldCbs; window.__heldCbs = [];
      for (const cb of cbs) window.requestAnimationFrame(cb);
      window.requestAnimationFrame(() => { window.__fc.f = window.__enc.cine.t(); });
    });
    return at;
  };
  const pos = () => p.evaluate(() => { const y = window.__enc.yaw.position; return { x: +y.x.toFixed(3), z: +y.z.toFixed(3) }; });
  const dist = (a, b) => +Math.hypot(a.x - b.x, a.z - b.z).toFixed(3);
  const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  /* 1 · the film's clock, in the opening film: its first frame back steps it by the time since it showed */
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 });
  await sleep(5000);
  await frames(2);
  await away(3000);
  await frames(3);
  const fc = await p.evaluate(() => window.__fc);
  const filmStep = (fc && fc.f != null && fc.r != null) ? +(fc.f - fc.r).toFixed(3) : null;
  say('film:', JSON.stringify({ atShow: fc && fc.r, firstFrame: fc && fc.f, firstStep: filmStep, ok: filmStep !== null && filmStep < 0.25 }));
  for (let t0 = Date.now(); Date.now() - t0 < 900000;) { const st = await p.evaluate(() => window.__enc.getState()); if (st === 'play') break; if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await p.touchscreen.tap(sk.x, sk.y); await sleep(1500); continue; } } await sleep(500); }
  await sleep(4000);
  /* 2 · a key: the CONTROL first (held, let go as a player lets go, read as the walk eases to a stop), then the same
     held as he leaves; after he is back it must ease to a stop as the control does, never walk on */
  await p.keyboard.down('KeyW'); await sleep(1500); await p.keyboard.up('KeyW');
  await sleep(400); const c1 = await pos(); await sleep(2500); const c2 = await pos();
  await p.keyboard.press('KeyS'); await sleep(300);
  await p.keyboard.down('KeyS'); await sleep(1500); await p.keyboard.up('KeyS'); await sleep(3000);
  await p.keyboard.down('KeyW'); await sleep(1500);
  await away(2000); await sleep(400); const k1 = await pos(); await sleep(2500); const k2 = await pos();
  await p.keyboard.up('KeyW'); await sleep(3000);
  const ctl = dist(c1, c2), kw = dist(k1, k2);
  say('key W held:', JSON.stringify({ controlAfterLetGo: ctl, afterBack: kw, ok: kw <= ctl + 0.05 }));
  /* 3 · the touch stick held as he leaves (where the browser sends no cancel of its own) */
  const SX = 95, SY = 540;
  const stickDown = async () => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: SX, y: SY, id: 7 }] });
    for (let i = 1; i <= 6; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: SX, y: SY + i * 10, id: 7 }] }); await sleep(40); } };
  await stickDown(); await sleep(1500);
  await away(2000); await sleep(400); const s1 = await pos(); await sleep(2500); const s2 = await pos();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(3000);
  const sw = dist(s1, s2);
  say('stick held:', JSON.stringify({ controlAfterLetGo: ctl, afterBack: sw, ok: sw <= ctl + 0.05 }));
  /* 4 · the save as the page hides: where he stood in that very task */
  const saveAt = () => p.evaluate(() => { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!/checkpoint/i.test(k)) continue; try { const d = JSON.parse(localStorage.getItem(k)); const a = d.at || null; return a ? { x: +(+a.x).toFixed(3), z: +(+a.z).toFixed(3), ch: d.ch || (d.st && d.st.ch) } : { keys: Object.keys(d) }; } catch (e) { return 'bad'; } } return null; });
  await p.keyboard.down('KeyW'); await sleep(1800); await p.keyboard.up('KeyW'); await sleep(200);
  const before = await saveAt();
  const atHide = await away(1500); await sleep(300);
  const after = await saveAt();
  say('save as it hides:', JSON.stringify({ atHide, before, after, offBefore: before && before.x != null ? dist(atHide, before) : null, offAfter: after && after.x != null ? dist(atHide, after) : null, ok: !!(after && after.x != null && dist(atHide, after) < 0.01) }));
  /* 5 · captions over a voice in play */
  await p.evaluate(() => window.__enc.kit.captions([{ at: 0, end: 3, text: 'AAA' }, { at: 3, end: 60, text: 'BBB' }]));
  await sleep(500); await frames(2);
  const cA = await p.evaluate(() => { const c = window.__enc.kit.captionNow(); return c ? c.text : null; });
  await away(5000); await sleep(900); await frames(2);
  const cB = await p.evaluate(() => { const c = window.__enc.kit.captionNow(); return c ? c.text : null; });
  await p.evaluate(() => window.__enc.kit.captions(null));
  say('captions:', JSON.stringify({ before: cA, afterBack: cB, ok: cA === 'AAA' && cB === 'AAA' }));
}
console.log('ERRORS', errs.length ? errs.slice(0, 8).join('\n  ') : 'none');
await b.close();
