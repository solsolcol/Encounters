/* v30.0 (R122) · WHAT ELSE AN APP SWITCH DOES, read on the game itself (episode 5 chapter 2, begun as the selector begins it):
     SOUND   in its opening film and again in play, the page hidden as a phone hides it: the sound's clock (the
             AudioContext's) must stop with the picture and go on as the page shows (main.js, the hide handler);
     GIVEUP  in play, the graphics context lost and never given back (the browser's own WEBGL_lose_context, no restore):
             the game must save and load the page again once shown for CTX_GIVEUP ms (main.js ctxGuard), its Continue
             landing where the save is.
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
console.log('ERRORS', errs.length ? errs.slice(0, 8).join('\n  ') : 'none');
await b.close();
