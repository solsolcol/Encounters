/* v29.1 (R112): PONG ON THE FLOOR, THROUGH THE FILMS THAT SEAT HIM AND THE MOMENT HE GETS UP. Episode 4 chapter 2 booted,
   the clearing's bookmark applied; then each film that seats him (the visit's last shot, the examination's turn to the
   shelf and a few of its held shots, the clearing's homage and its water) played from play and sought to each time
   (a seek pauses it; every picture a function of the film's clock), three frames drawn, SETTLE ms, photographed; then
   the warning from its bookmark, the player's look turned to Pong, and from the moment he is told to stand the page's
   clock made to advance STEP_MS a drawn frame (tools/probes/filmlive.mjs's slowed clock), so his rising is photographed
   a step at a time however slowly this box draws.
     ENC_DIST=<snap> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] [SWAPJS=e4c2=src/chapters/e4/e4c2.js]
       sh tools/bslot.sh node tools/probes/pongfilms.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/pongfilms') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
const SETTLE = +(process.env.SETTLE || 1500), STEP_MS = +(process.env.STEP_MS || 50);
const FILMS = [['visit', [23.9, 25.2]], ['exam', [8, 16, 22, 32.5, 33.1, 33.7]], ['clear', [2.0, 25.5]]];
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const bookmark = async (ph) => {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
  await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
  await p.evaluate(() => { window.__fsClear = 0; });
  await p.waitForFunction(() => { const o = parseFloat(getComputedStyle(document.getElementById('cineFade')).opacity) || 0, now = performance.now();
    if (o >= 0.02) { window.__fsClear = 0; return false; } if (!window.__fsClear) window.__fsClear = now; return now - window.__fsClear > 2000; }, null, { timeout: 900000, polling: 250 });
};
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(6000);
for (const [film, ts] of FILMS) {
  /* (R113) the examined bookmark: 'clearing:k,b,tA' starts the examination film by itself 0.6 s after it is applied (applyPhase:
     told, not examined), so a film asked for after that was refused and the EXAMINATION was photographed under its name */
  await bookmark('clearing:k,b,tA,x');
  const okFilm = await p.evaluate((k) => window.__enc.kit.film(k), film); console.log(el(), 'film', film, okFilm);
  if (okFilm !== true) { console.log('FAIL: the film', film, 'was refused'); process.exitCode = 1; await b.close(); process.exit(1); }
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
  for (const t of ts) {
    await p.evaluate((t) => window.__enc.cine.seek(t), t);
    await frames(3); await p.waitForTimeout(SETTLE);
    const s = await p.evaluate(() => { const E = window.__enc, P = E.stage.cast.pong; return { t: +E.cine.t().toFixed(2), fov: +E.camera.fov.toFixed(1),
      pong: P && [P.group.position.x, P.group.position.z, P.sitW].map(v => +(+v).toFixed(2)), vis: !!(P && P.group.visible) }; });
    await p.screenshot({ path: `${OUT}/${film}-${String(t).replace('.', '_')}.png`, timeout: 240000 });
    console.log(el(), film, t, JSON.stringify(s));
  }
  await p.evaluate(() => { const C = window.__enc.cine; C.seek(C.dur() - 0.05); C.resume(); });
  await p.waitForFunction(() => !window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
}
/* the warning: from its bookmark (the clearing done, `c`), his look on Pong, and the slowed clock from the moment Pong is told to stand */
await bookmark('clearing:k,b,tA,x,c');
await p.evaluate((STEP_MS) => {
  const E = window.__enc, d = Math.PI / 180;
  const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
  let virt = 0; window.__virt = () => virt;
  const look = () => { E.yaw.rotation.y = -38 * d; E.pitch.rotation.x = -4 * d; };
  const slowDown = () => {
    virt = realNow(); window.__slowAt = virt;
    performance.now = () => virt;
    window.requestAnimationFrame = (cb) => realRaf(() => cb(virt + 5000));
    const tick = () => { virt += STEP_MS; look(); realRaf(tick); };
    realRaf(tick);
  };
  const watch = () => { const P = E.stage.cast.pong; look(); if (P && P.seated === false) slowDown(); else realRaf(watch); };
  realRaf(watch);
}, STEP_MS);
await p.waitForFunction(() => window.__slowAt > 0, null, { timeout: 900000, polling: 200 });
let last = -1e9;
for (let i = 0; i < 16;) {
  const v = await p.evaluate(() => window.__virt() - window.__slowAt);
  if (v - last < 100) { await p.waitForTimeout(150); continue; }
  last = v;
  const s = await p.evaluate(() => { const P = window.__enc.stage.cast.pong; return { sitW: +P.sitW.toFixed(3), pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), st: window.__enc.getState() }; });
  await p.screenshot({ path: `${OUT}/rise-${String(i).padStart(2, '0')}.png`, timeout: 240000 });
  console.log(el(), 'RISE', i, (v / 1000).toFixed(2) + 's', JSON.stringify(s)); i++;
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
