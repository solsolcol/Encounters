/* e5c3pace.mjs (v31.0, R59: "why did the player suddenly fly at so fast speed when walking in the corridor to the room?")
   · THE PACE OF HIS EYE IN A FILM, MEASURED ON THE GROUND. The chapter booted (?ch=e5c3), the lobby's question opened as
   e5c3ends.mjs opens it, the answer END pressed, and the ending's film SOUGHT every STEP seconds (every picture a function
   of the film's clock, v6.4); at each, where his eye stands on the floor (yaw's x and z). Printed: every stretch whose pace
   over the ground is over FAST m/s (a walk is 1.2 to 1.5, a brisk walk 1.6 to 1.8; 2.5 a jog), with its shot's name, and
   for every shot its distance, time and mean pace. A cut is a jump, not a pace: a step of over 1.5 m in one STEP is read
   as a cut and left out.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... END=C [STEP=0.1] [FAST=1.9] sh tools/bslot.sh node tools/probes/e5c3pace.mjs
   (FILM=door|lift: one of play's own films started as play starts it, instead of an ending) */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const K = process.env.END || 'C', STEP = +(process.env.STEP || 0.1), FAST = +(process.env.FAST || 1.9), FILM = process.env.FILM || '';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
if (FILM) { await sleep(800); await p.evaluate((k) => window.__enc.kit.film(k, {}), FILM); }
else {
  await p.evaluate(() => window.__enc.stage.applyPhase('lift'));
  await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
  await sleep(1200);
  /* (the answer pressed as a finger presses it, as e5c3ends.mjs does) */
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
  await p.touchscreen.tap(bt.x, bt.y);
}
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 300 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
const rows = await p.evaluate(async ({ dur, STEP }) => {
  const E = window.__enc, out = [];
  for (let t = 0; t <= dur + 1e-6; t += STEP) {
    E.cine.seek(t);
    const F = E.stage.films.state();
    out.push({ t: +t.toFixed(3), x: E.yaw.position.x, z: E.yaw.position.z, shot: F.shot || '' });
  }
  return out;
}, { dur, STEP });
console.log(`${FILM ? 'film ' + FILM : 'ending ' + K}: ${dur.toFixed(2)} s, sampled every ${STEP} s`);
const shots = {}, fast = [];
for (let i = 1; i < rows.length; i++) {
  const a = rows[i - 1], c = rows[i], d = Math.hypot(c.x - a.x, c.z - a.z), v = d / STEP;
  if (d > 1.5) continue;                         // (a cut)
  const s = shots[c.shot] || (shots[c.shot] = { d: 0, t: 0, max: 0, at: 0 });
  s.d += d; s.t += STEP; if (v > s.max) { s.max = v; s.at = c.t; }
  if (v > FAST) fast.push(`${c.t.toFixed(1)} s ${c.shot} ${v.toFixed(2)} m/s`);
}
for (const [n, s] of Object.entries(shots)) if (s.d > 0.05)
  console.log(`  ${n.padEnd(10)} ${s.d.toFixed(2).padStart(6)} m in ${s.t.toFixed(1).padStart(5)} s: mean ${(s.d / s.t).toFixed(2)} m/s, fastest ${s.max.toFixed(2)} m/s at ${s.at.toFixed(1)} s`);
console.log(fast.length ? `over ${FAST} m/s: ${fast.length} steps\n  ` + fast.join('\n  ') : `nothing over ${FAST} m/s`);
console.log('errors', errs.length); for (const e of errs.slice(0, 6)) console.log(' ', e);
await b.close();
