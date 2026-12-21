/* e5c5glimpse.mjs (v33.0, R12) · A FILM FROM PLAY PHOTOGRAPHED AT MOMENTS OF ITS OWN CLOCK: episode 5 chapter 5 booted into a
   phase (the save's phase string), the film started as the play starts it (kit.film, laid at its first instant), and at
   each moment of TS the film is held on its own clock (cine.seek), two frames drawn, photographed full size and let go on.
   A phone's 390 x 844 at two pixels a point (PHONE=1), else a desktop's 1,280 x 800. For the glimpses (glimpse1, glimpse2,
   glimpse3) and any film the play opens.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... FILM=glimpse2 PHASE='hers:n' [TS=0.8,2,3.2] [PHONE=1] [SEAT='{"dozeDy":0}'] OUT=<dir>
       node tools/probes/e5c5glimpse.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const FILM = process.env.FILM || 'glimpse2', PHASE = process.env.PHASE || 'hers:n', PHONE = !!process.env.PHONE;
const TS = (process.env.TS || '0.8,2,3.2').split(',').map(Number), OUT = process.env.OUT || '/tmp/e5c5glimpse'; fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', e => { errs++; log('PAGEERROR', String(e).slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), PHASE);
/* (R14 of the finale) SEAT='{"dozeDy":0,"dozeDf":0}': her seats' numbers (c_yfilm.js SEAT55) set before the film, to try a place */
if (process.env.SEAT) log('seat', await p.evaluate((v) => JSON.stringify(Object.assign(window.__enc.stage.dbg.seat, JSON.parse(v))), process.env.SEAT));
await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play'; }, null, { timeout: 600000, polling: 300 });
await p.waitForTimeout(3000);
log('film started', await p.evaluate((f) => window.__enc.kit.film(f, { layFirst: true }), FILM));
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 100 });
/* (QUICK=1, R37 of the finale: a quick moment's words read where a player meets them) the film let run until a minigame opens
   in it (its quick ring, at the moment's own clock), photographed as it shows after a few drawn frames, then let go */
if (process.env.QUICK) {
  const ok = await p.waitForFunction(() => { const E = window.__enc; return E.getState() !== 'cine' || (E.kit.eventActive && E.kit.eventActive()); }, null, { polling: 'raf', timeout: 600000 }).then(() => true, () => false);
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
  await p.waitForTimeout(400);
  /* the moment's own briefing first (taught where it first comes): photographed, then its START pressed as a player presses it,
     and the ring waited for */
  const st = await p.evaluate(() => { const b = document.getElementById('evBtn'), r = b && b.getBoundingClientRect(); return r && r.width > 0 && b.classList.contains('go') && getComputedStyle(b).visibility !== 'hidden' ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
  if (st) { await p.screenshot({ path: `${OUT}/${PHONE ? 'p' : 'd'}-${FILM}-brief.png`, timeout: 240000 });
    /* (a briefing takes no press in its first moments: pressed after 1.2 s, as e5c5exch.mjs does after 0.6, and again if the
       ring has not come in two minutes) */
    const shown = () => p.waitForFunction(() => { const E = window.__enc, d = E.kitDebug ? E.kitDebug() : null, ev = d && d.event;
      return !!ev && ev.started && !ev.briefing && (ev.t || 0) > 0.15; }, null, { polling: 300, timeout: 120000 }).then(() => true, () => false);
    for (let k = 0; k < 3; k++) { await p.waitForTimeout(1200);
      const b2 = await p.evaluate(() => { const b = document.getElementById('evBtn'), r = b && b.getBoundingClientRect(); return r && r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
      if (b2) { if (PHONE) await p.touchscreen.tap(b2.x, b2.y); else await p.mouse.click(b2.x, b2.y); }
      log('START pressed', k + 1, JSON.stringify(await p.evaluate(() => { const E = window.__enc, d = E.kitDebug ? E.kitDebug() : null, ev = d && d.event, q = document.getElementById('evQuick');
        return { st: E.getState(), kind: ev ? ev.kind : null, started: ev ? ev.started : null, briefing: ev ? ev.briefing : null, t: ev ? +(+ev.t || 0).toFixed(2) : null,
                 q: q ? { cls: q.className, disp: getComputedStyle(q).display, vis: getComputedStyle(q).visibility, op: getComputedStyle(q).opacity, w: Math.round(q.getBoundingClientRect().width) } : null }; })));
      if (await shown()) { log('ring', JSON.stringify(await p.evaluate(() => { const q = document.getElementById('evQuick'), w = q && q.querySelector('.qword'), r = w && w.getBoundingClientRect(), m = q && q.querySelector('.qring'), rm = m && m.getBoundingClientRect();
          return { word: w ? w.textContent : null, wordBox: r ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null, ringBox: rm ? [rm.left, rm.top, rm.right, rm.bottom].map(Math.round) : null,
                   page: [innerWidth, innerHeight], inside: !!r && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, qx: q.style.getPropertyValue('--qx'), qy: q.style.getPropertyValue('--qy') }; })));
        break; } }
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); }
  const f = `${OUT}/${PHONE ? 'p' : 'd'}-${FILM}-quick.png`;
  await p.screenshot({ path: f, timeout: 240000 });
  log('quick', ok, JSON.stringify(await p.evaluate(() => { const q = document.getElementById('evQuick'), r = q && q.getBoundingClientRect(), w = q && q.querySelector('.word, .qWord, span');
    return q ? { shown: getComputedStyle(q).display !== 'none' && r.width > 0, text: q.innerText.replace(/\s+/g, ' ').trim(), box: [r.left, r.top, r.width, r.height].map(Math.round) } : null; })), f.split('/').pop());
}
for (const [i, t] of TS.entries()) {
  const ok = await p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || E.cine.t() >= t; }, t, { polling: 'raf', timeout: 300000 }).then(() => true, () => false);
  const held = await p.evaluate((t) => { const E = window.__enc; if (E.getState() !== 'cine') return null; E.cine.seek(t); return E.cine.t(); }, t);
  if (held == null || !ok) { log('the film ended before', t); break; }
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const f = `${OUT}/${PHONE ? 'p' : 'd'}-${FILM}-${String(i + 1).padStart(2, '0')}-${t}.png`;
  await p.screenshot({ path: f, timeout: 240000 }); log('shot', t, f.split('/').pop());
  await p.evaluate(() => window.__enc.cine.resume());
}
log('errors', errs);
await Promise.race([b.close(), new Promise(r => setTimeout(r, 15000))]);
process.exit(errs ? 1 : 0);
