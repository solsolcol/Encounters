/* v33.0 · THE ENGINE TEST'S FILM MOTION-BLUR CHECK, ALONE, with its own counts (22 Dec 2026: smearCineOn was false on build 155's run of the whole test; which of its four conditions, and is it the box's speed?)
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/probes/fxsmear.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH); const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => console.log('PAGEERROR', e.message));
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
await p.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.click('#startBtn'); await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 120000 });
const until = (fn, ms = 30000) => p.waitForFunction(fn, null, { timeout: ms });
for (let round = 0; round < 2; round++) for (const cineOn of [false, true]) {
  const ok = await p.evaluate((cineOn) => { const e = window.__enc; window.__smDone = null; window.__sm = { cine: 0, d0: e.cold().smear.drawn, d1: 0, pop: null, red: 0, ms: [] };
    e.kit.smear(0.8, cineOn ? { secs: 0, cine: true, trail: 0.3 } : { secs: 0 });
    const ok = e.kit.film('lay', { onDone: () => { window.__sm.d1 = e.cold().smear.drawn; window.__smDone = true; e.kit.smear(0, { secs: 0 }); e.kit.fade(0, 0.3); } });
    window.__sm.d0 = e.cold().smear.drawn; let last = performance.now();
    const f = () => { const now = performance.now(); if (e.getState() === 'cine') { window.__sm.cine++; window.__sm.ms.push(Math.round(now - last)); if (window.__sm.cine === 1) window.__sm.pop = e.kit.pop('test', { screen: { sx: 0.5, sy: 0.4 }, secs: 2, tone: 'red', cine: cineOn });
        if (document.querySelector('#popLayer .popW.red')) window.__sm.red++; } last = now; if (!window.__smDone) requestAnimationFrame(f); };
    requestAnimationFrame(f); return ok; }, cineOn);
  await until(() => window.__smDone === true && window.__enc.getState() === 'play', 60000).catch(() => console.log('did not end'));
  const C = await p.evaluate(() => window.__sm);
  console.log(JSON.stringify({ round, cineOn, started: ok, cine: C.cine, drawn: C.d1 - C.d0, pop: C.pop, red: C.red, ms: C.ms, pass: C.cine >= 3 && (cineOn ? C.d1 - C.d0 >= 2 && C.pop === true && C.red >= 1 : C.d1 === C.d0 && C.pop === false && C.red === 0) }));
  await until(() => !window.__enc.cold().smear.tex, 20000).catch(() => {});
}
await b.close();
