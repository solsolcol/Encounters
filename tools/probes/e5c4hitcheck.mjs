/* e5c4hitcheck.mjs (v32.0, R103 checked on the live build, 17 Dec 2026) · A HIT IN THE WAY BACK, BY THE THING ITSELF: the game
   begun (no instructions window, seed 4242) and left to the ghosts (nobody answers), until the first one lands; through it,
   at every look, the lens (its forward, its roll, its angle) and what is said. Prints the shake measured over the 0.85 s the
   code gives it (largest roll, largest turn of the look, the lens punched in) against the second before, and whether his
   groan (zv54u9 to zv54u11, else the old cry) was said. A picture just after the hit. Exit 1 on a page error or no hit.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4hitcheck.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4hitcheck'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
const say = (o) => console.log(JSON.stringify(o));
/* (every sound the page starts, by its buffer's length and the moment: his groan is played by the chapter's own world sound,
   which no log of the game's sees) */
await p.addInitScript(() => { window.__src54 = []; const st = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...a) { try { window.__src54.push([performance.now(), this.buffer ? +this.buffer.duration.toFixed(3) : -1]); } catch (e) {} return st.apply(this, a); }; });
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const R = window.__enc.stage.dbg.rails.people(); return R.SOLDIERS.every(g => g.P.ready) && R.PONTI.P.ready && R.LADY.P.ready; }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); window.__enc.stage.setPhase('back'); });
await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 300000, polling: 200 });
const look = () => p.evaluate(() => { const E = window.__enc, g = E.stage.info().story.rails, r = E.rails(), c = E.stage.dbg.cam(), V = E.stage.dbg.rails.voice(true);
  const src = window.__src54.splice(0);
  return { now: performance.now(), src, t: r.t, hits: g.hits, roll: E.camRoll(), f: [c[3], c[4], c[5]], fov: c[6], said: V.log.map(q => String(q[1] || '')).filter(Boolean).slice(-12) }; });
const rows = []; let hitAt = null, shot = false, t0 = Date.now();
while (Date.now() - t0 < 2400000) {
  const S = await look(); rows.push(S);
  if (hitAt == null && S.hits > 0) { hitAt = S.t; say({ hit: true, t: +S.t.toFixed(2) }); }
  if (hitAt != null && !shot && S.t >= hitAt + 0.15) { shot = true; await p.screenshot({ path: OUT + '/hit-0.15s.png' }); }
  if (hitAt != null && S.t > hitAt + 1.6) break;
}
if (hitAt == null) { say({ verdict: 'no hit came' }); await b.close(); process.exit(1); }
const ang = (a, c) => Math.acos(Math.max(-1, Math.min(1, (a[0] * c[0] + a[1] * c[1] + a[2] * c[2]) / (Math.hypot(...a) * Math.hypot(...c))))) * 57.2958;
const before = rows.filter(r => r.t < hitAt && r.t > hitAt - 1.2), during = rows.filter(r => r.t >= hitAt && r.t <= hitAt + 0.85);
const ref = before.length ? before[before.length - 1] : rows[0];
const rollMax = Math.max(...during.map(r => Math.abs(r.roll - ref.roll))) * 57.2958, turnMax = Math.max(...during.map(r => ang(r.f, ref.f)));
const rollBefore = before.length > 1 ? Math.max(...before.map(r => Math.abs(r.roll - before[0].roll))) * 57.2958 : 0, turnBefore = before.length > 1 ? Math.max(...before.map(r => ang(r.f, before[0].f))) : 0;
const fovMin = Math.min(...during.map(r => r.fov)), said = [...new Set(rows.filter(r => r.t >= hitAt - 0.2).flatMap(r => r.said))];
const groan = said.filter(k => /zv54u(9|10|11)\b/.test(k)), cry = said.filter(k => /zv54u\d/.test(k));
/* the sounds begun from the look before the hit to half a second after it, by their lengths (zv54u9 1.69 s, u10 2.41, u11 1.37) */
const hi = rows.findIndex(r => r.hits > 0), srcs = rows.slice(Math.max(0, hi), hi + 6).flatMap(r => r.src.map(q => q[1]));
const groanLen = srcs.filter(d => [1.69, 2.41, 1.37].some(L => Math.abs(d - L) < 0.12));
say({ samples: during.length, shake: { rollDeg: +rollMax.toFixed(1), turnDeg: +turnMax.toFixed(1), lensFrom: +ref.fov.toFixed(1), lensTo: +fovMin.toFixed(1) },
      secondBefore: { rollDeg: +rollBefore.toFixed(1), turnDeg: +turnBefore.toFixed(1) }, said, groan, soundsAtHit: srcs, groanLike: groanLen });
say({ verdict: (rollMax > 3 && turnMax > 2 ? 'SHAKE SEEN' : 'NO SHAKE') + ' · ' + (groanLen.length ? 'A GROAN-LENGTH SOUND STARTED AT THE HIT (' + groanLen.join(', ') + ' s)' : groan.length ? 'GROAN SAID ' + groan.join(',') : 'NO GROAN-LENGTH SOUND'), errors: errs.length });
await b.close(); process.exit(errs.length ? 1 : 0);
