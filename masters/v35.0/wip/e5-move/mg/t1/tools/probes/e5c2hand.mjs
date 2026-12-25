/* v30.0 · e5c2, R63/R64 check: the music a film hands to play. JOB=open: the opening film from just before "Come in first..." to its end,
   the chapter card, and 8 s of play; JOB=turn: closing up's last order (the coffees set down) by the hotspot's own call,
   the turn film from 4 s before its black to its end, and 8 s of KEEP HIM SAFE. Every ~0.1 s of wall time: the state, the
   film's clock, every bed of the chapter over 0.003 (the volume the engine is told) and whether the engine lets it be heard
   in that state (the engine's own rule: never under the title or a card in state 'chapter'), and the hand-over (stage.hand).
   ENC_DIST=<dist> CHROMIUM_PATH=... JOB=open|turn sh tools/bslot.sh node tools/probes/e5c2hand.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const JOB = process.env.JOB || 'open';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
const sample = () => p.evaluate(() => {
  const E = window.__enc, A = window.__CHAPTERS__.e5c2.ambience, L = window.__hand = [];
  let last = -1, stop = false; window.__handStop = () => { stop = true; };
  const f = () => { const st = E.getState(), t = E.cine.active() ? E.cine.t() : -1, now = performance.now();
    if (now - last > 100) { last = now; const m = {};
      for (const x of A.beds) if (+x[1] > 0.003) m[x[0].replace('u52', '')] = +(+x[1]).toFixed(3) * (st !== 'title' && st !== 'chapter' ? 1 : -1);
      const H = E.stage && E.stage.hand; L.push({ w: Math.round(now), st, t: +t.toFixed(2), m, hand: H && H.bed ? H.bed + ' ' + (+H.k).toFixed(2) : '' }); }
    if (!stop && L.length < 6000) requestAnimationFrame(f); };
  requestAnimationFrame(f);
});
if (JOB === 'open') {
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2, null, { timeout: 1500000, polling: 250 });
  await sample();
  await p.evaluate(() => { window.__enc.cine.seek(14.0); window.__enc.cine.resume(); });
  log('seeked');
} else {
  await toPlay(p, 1500000);
  await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null && window.__enc.stage.info().applied, null, { timeout: 900000, polling: 500 });
  await p.evaluate(() => window.__enc.stage.applyPhase('close:a,b,k,m,v'));
  await p.waitForFunction(() => window.__enc.stage.phase === 'close' && window.__enc.getState() === 'play', null, { timeout: 600000, polling: 500 });
  await p.waitForTimeout(3000);
  log('coffee down', await p.evaluate(() => { const H = window.__enc.stage.hotspots.find(h => h.id === 'coffeeTable'); return H && H.enabled() ? H.onInteract() : 'not enabled'; }));
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2, null, { timeout: 1500000, polling: 250 });
  const dur = await p.evaluate(() => window.__enc.cine.dur());
  await sample();
  await p.evaluate((d) => { window.__enc.cine.seek(d - 5.5); window.__enc.cine.resume(); }, dur);
  log('turn seeked to', (dur - 5.5).toFixed(2), 'of', dur.toFixed(2));
}
await p.waitForFunction(() => window.__enc.getState() === 'play' && !window.__enc.cine.active(), null, { timeout: 1500000, polling: 300 });
log('in play');
await p.waitForTimeout(8000);
await p.evaluate(() => window.__handStop());
const L = await p.evaluate(() => window.__hand);
let prev = null, lastW = -1e9;
for (const r of L) {
  const key = r.st + '|' + JSON.stringify(Object.keys(r.m));
  if (key !== prev || r.w - lastW >= 400) { console.log(String(((r.w - L[0].w) / 1000).toFixed(1)).padStart(6), r.st.padEnd(8), String(r.t).padStart(6), JSON.stringify(r.m), r.hand); prev = key; lastW = r.w; }
}
console.log('errors', errs.length ? errs.join('\n') : 'none');
await b.close();
