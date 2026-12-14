/* filmpace.mjs (v32.0, from tools/probes/e5c3pace.mjs; Chad's R59 of episode 5 chapter 3: "why did the player suddenly fly
   at so fast speed when walking in the corridor to the room?") · THE PACE OF HIS EYE IN A FILM, MEASURED ON THE GROUND, for
   any chapter whose stage answers `films.state()` and whose question opens from a phase. The chapter booted (?ch=CH), then
   one of:
     OPEN=1         the opening film, measured as Start plays it
     FILM=<key>     one of play's own films, started as play starts it (kit.film)
     END=A..D       the question opened by the chapter's own applyPhase(ASK) and that answer pressed as a finger presses it
   and the film SOUGHT every STEP seconds (every picture a function of the film's clock, v6.4); at each, where his eye stands
   on the floor (yaw's x and z). Printed: for every shot its distance, time, mean and fastest pace; every step whose pace
   over the ground is over FAST m/s (a walk is 1.2 to 1.5, a brisk walk 1.6 to 1.8; 2.5 a jog). A cut is a jump, not a pace:
   a step of over CUT metres in one STEP is read as a cut and left out. Exit code 1 if anything is over FAST or the page
   threw (so a film that walks him is a check, not a look).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... CH=e5c4 ASK=turn END=A [STEP=0.1] [FAST=1.9] [CUT=1.5] sh tools/bslot.sh node tools/probes/filmpace.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CH = process.env.CH || 'e5c4', ASK = process.env.ASK || 'turn', K = process.env.END || '', FILM = process.env.FILM || '', OPEN = !!process.env.OPEN;
const STEP = +(process.env.STEP || 0.1), FAST = +(process.env.FAST || 1.9), CUT = +(process.env.CUT || 1.5);
if (!OPEN && !FILM && !K) { console.log('filmpace: give OPEN=1, FILM=<key> or END=A..D'); process.exit(2); }
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
if (!OPEN) {
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  if (FILM) { await sleep(800); const ok = await p.evaluate((k) => window.__enc.kit.film(k, {}), FILM); if (!ok) { console.log('filmpace: the engine would not play the film ' + FILM); await b.close(); process.exit(2); } }
  else {
    await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ASK);
    await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
    await sleep(1200);
    const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
    await p.touchscreen.tap(bt.x, bt.y);
  }
}
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
const rows = await p.evaluate(async ({ dur, STEP }) => {
  const E = window.__enc, out = [];
  for (let t = 0; t <= dur + 1e-6; t += STEP) {
    E.cine.seek(t);
    const F = E.stage.films && E.stage.films.state ? E.stage.films.state() : {};
    out.push({ t: +t.toFixed(3), x: E.yaw.position.x, z: E.yaw.position.z, shot: F.shot || '' });
  }
  return out;
}, { dur, STEP });
const what = OPEN ? 'the opening' : FILM ? 'film ' + FILM : 'ending ' + K;
console.log(`${CH} ${what}: ${dur.toFixed(2)} s, sampled every ${STEP} s`);
const shots = {}, fast = [];
for (let i = 1; i < rows.length; i++) {
  const a = rows[i - 1], c = rows[i], d = Math.hypot(c.x - a.x, c.z - a.z), v = d / STEP;
  if (d > CUT) continue;                         // (a cut)
  const s = shots[c.shot] || (shots[c.shot] = { d: 0, t: 0, max: 0, at: 0 });
  s.d += d; s.t += STEP; if (v > s.max) { s.max = v; s.at = c.t; }
  if (v > FAST) fast.push(`${c.t.toFixed(1)} s ${c.shot} ${v.toFixed(2)} m/s`);
}
for (const [n, s] of Object.entries(shots)) if (s.d > 0.05)
  console.log(`  ${(n || '(unnamed)').padEnd(12)} ${s.d.toFixed(2).padStart(6)} m in ${s.t.toFixed(1).padStart(5)} s: mean ${(s.d / s.t).toFixed(2)} m/s, fastest ${s.max.toFixed(2)} m/s at ${s.at.toFixed(1)} s`);
console.log(fast.length ? `over ${FAST} m/s: ${fast.length} steps\n  ` + fast.join('\n  ') : `nothing over ${FAST} m/s`);
console.log('errors', errs.length); for (const e of errs.slice(0, 6)) console.log(' ', e);
await b.close();
process.exit(fast.length || errs.length ? 1 : 0);
