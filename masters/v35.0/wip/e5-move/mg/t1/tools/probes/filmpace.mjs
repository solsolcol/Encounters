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
     ENC_DIST=<snapshot> CHROMIUM_PATH=... CH=e5c4 ASK=turn END=A [STEP=0.1] [FAST=1.9] [CUT=1.5] sh tools/bslot.sh node tools/probes/filmpace.mjs
   BOB=1 (e5c4's R104: "instead of a straight camera glide, it should have natural bobbing effect to show the walking
   effect"): also the eye's height, roll and nod at each step, and for every shot the seconds he WALKS (over WALK m/s on
   the ground, his eye at standing height) and the bob there: the height's rise and fall over a step, read as the height
   less its own mean over BOBWIN seconds, peak to peak. A walked second with under GLIDE metres of it is a GLIDE (counted,
   listed, and the exit code 1, as a fast step is). Use STEP=0.05 so a step's rise and fall is seen. */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CH = process.env.CH || 'e5c4', ASK = process.env.ASK || 'turn', K = process.env.END || '', FILM = process.env.FILM || '', OPEN = !!process.env.OPEN;
const STEP = +(process.env.STEP || 0.1), FAST = +(process.env.FAST || 1.9), CUT = +(process.env.CUT || 1.5);
const BOB = !!process.env.BOB, WALK = +(process.env.WALK || 0.6), GLIDE = +(process.env.GLIDE || 0.012), BOBWIN = +(process.env.BOBWIN || 0.6);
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
    E.yaw.updateMatrixWorld(true); const m = E.camera.matrixWorld.elements;
    out.push({ t: +t.toFixed(3), x: E.yaw.position.x, z: E.yaw.position.z, y: E.yaw.position.y, roll: E.camRoll(), nod: E.pitch.rotation.x, shot: F.shot || '', seg: F.seg == null ? null : F.seg,
               fov: E.camera.fov, dx: -m[8], dy: -m[9], dz: -m[10] });
  }
  return out;
}, { dur, STEP });
/* (a film that says which of its shots each moment is in, `seg` in its stage's films.state(): the last key at or before
   it that is a cut. Two moments in different shots are either side of a cut, however near: a short cut, 0.87 m with the
   look turned under CUTANG, read as a glide and its lens as a jump. A film that does not say is read by CUT and CUTANG) */
const segCut = (a, c) => a.seg != null && c.seg != null && a.seg !== c.seg;
const what = OPEN ? 'the opening' : FILM ? 'film ' + FILM : 'ending ' + K;
console.log(`${CH} ${what}: ${dur.toFixed(2)} s, sampled every ${STEP} s`);
/* (NOTWALK=<shot>,...: shots whose pace is not a walker's, a taxi's ride or a run, named by the film: printed with their pace,
   never counted over FAST. The finale's taxi rides at 6.5 m/s and his run in the first glimpse at up to 4.4) */
const NOTWALK = new Set((process.env.NOTWALK || '').split(',').filter(Boolean)), ridden = [];
const shots = {}, fast = [];
for (let i = 1; i < rows.length; i++) {
  const a = rows[i - 1], c = rows[i], d = Math.hypot(c.x - a.x, c.z - a.z), v = d / STEP;
  if (d > CUT || segCut(a, c)) continue;         // (a cut)
  const s = shots[c.shot] || (shots[c.shot] = { d: 0, t: 0, max: 0, at: 0 });
  s.d += d; s.t += STEP; if (v > s.max) { s.max = v; s.at = c.t; }
  if (v > FAST) (NOTWALK.has(String(c.shot).split('>')[0]) ? ridden : fast).push(`${c.t.toFixed(1)} s ${c.shot} ${v.toFixed(2)} m/s`);
}
for (const [n, s] of Object.entries(shots)) if (s.d > 0.05)
  console.log(`  ${(n || '(unnamed)').padEnd(12)} ${s.d.toFixed(2).padStart(6)} m in ${s.t.toFixed(1).padStart(5)} s: mean ${(s.d / s.t).toFixed(2)} m/s, fastest ${s.max.toFixed(2)} m/s at ${s.at.toFixed(1)} s`);
console.log(fast.length ? `over ${FAST} m/s: ${fast.length} steps\n  ` + fast.join('\n  ') : `nothing over ${FAST} m/s`);
if (ridden.length) console.log(`over ${FAST} m/s in shots that are not a walk (NOTWALK): ${ridden.length} steps, fastest ${Math.max(...ridden.map(x => +x.split(' ').slice(-2)[0])).toFixed(2)} m/s`);
const glides = [];
if (BOB) {
  /* (R104) the bob: the height less its mean over BOBWIN seconds round each step; walked steps are those over WALK m/s
     with no cut either side; each run of walked steps is one walk, its bob the peak to peak of that height */
  const n = rows.length, half = Math.max(1, Math.round(BOBWIN / STEP / 2)), hp = rows.map((r, i) => {
    let a = 0, c = 0; for (let j = Math.max(0, i - half); j <= Math.min(n - 1, i + half); j++) { if (Math.hypot(rows[j].x - r.x, rows[j].z - r.z) > CUT * (Math.abs(j - i) + 1)) continue; a += rows[j].y; c++; }
    return r.y - a / c; });
  const walked = rows.map((r, i) => { if (i === 0 || i === n - 1) return false; const a = rows[i - 1], c = rows[i + 1], d1 = Math.hypot(r.x - a.x, r.z - a.z), d2 = Math.hypot(c.x - r.x, c.z - r.z);
    return d1 <= CUT && d2 <= CUT && !segCut(a, r) && !segCut(r, c) && (d1 + d2) / (2 * STEP) >= WALK && r.y > 1.2 && r.y < 2.0; });
  let i = 0; const walks = [];
  while (i < n) { if (!walked[i]) { i++; continue; } let j = i; while (j + 1 < n && walked[j + 1]) j++;
    const seg = hp.slice(i, j + 1), ro = rows.slice(i, j + 1).map(r => r.roll), no = rows.slice(i, j + 1).map(r => r.nod);
    const p2p = Math.max(...seg) - Math.min(...seg), dist = rows.slice(i + 1, j + 1).reduce((s, r, k) => s + Math.hypot(r.x - rows[i + k].x, r.z - rows[i + k].z), 0);
    walks.push({ t0: rows[i].t, t1: rows[j].t, shot: rows[i].shot, secs: rows[j].t - rows[i].t + STEP, dist, p2p, roll: Math.max(...ro) - Math.min(...ro), nod: Math.max(...no) - Math.min(...no) });
    i = j + 1; }
  console.log(`walks (over ${WALK} m/s at standing height): ${walks.length}`);
  for (const w of walks) { const g = w.secs >= 0.3 && w.p2p < GLIDE; if (g) glides.push(w);
    console.log(`  ${w.t0.toFixed(2)}-${w.t1.toFixed(2)} s ${(w.shot || '(unnamed)').padEnd(10)} ${w.dist.toFixed(2)} m in ${w.secs.toFixed(2)} s (${(w.dist / w.secs).toFixed(2)} m/s): bob ${(w.p2p * 100).toFixed(1)} cm, roll ${(w.roll * 57.3).toFixed(2)} deg, nod ${(w.nod * 57.3).toFixed(2)} deg${g ? '   GLIDE' : ''}`); }
  console.log(glides.length ? `glides (walked with under ${GLIDE * 100} cm of bob): ${glides.length}` : 'no glide: every walk bobs');
}
/* (v33.0, LENS=1: a camera move measured as a move, the finale's way: a lens that changes by over LENSJ degrees in one step
   where neither the eye jumped nor the look turned more than CUTANG degrees (a cut), and a look that turns faster than WHIP
   degrees a second for LONG seconds or more outside a cut (a whip: 200 by default, a quick turn of a person's head at its
   fastest); both listed, the exit code 1 on either) */
const lensj = [], whips = [];
if (process.env.LENS) {
  const LENSJ = +(process.env.LENSJ || 1.5), CUTANG = +(process.env.CUTANG || 25), WHIP = +(process.env.WHIP || 200), LONG = +(process.env.LONG || 0.15);
  const ang = (a, c) => Math.acos(Math.max(-1, Math.min(1, a.dx * c.dx + a.dy * c.dy + a.dz * c.dz))) * 57.2958;
  let run = 0, runAt = 0, runMax = 0;
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], c = rows[i], d = Math.hypot(c.x - a.x, c.z - a.z), g = ang(a, c), cut = d > CUT || g > CUTANG || segCut(a, c);
    if (!cut && Math.abs(c.fov - a.fov) > LENSJ) lensj.push(`${c.t.toFixed(2)} s ${c.shot} ${a.fov.toFixed(1)} -> ${c.fov.toFixed(1)} deg`);
    const w = g / STEP;
    if (!cut && w > WHIP) { if (!run) runAt = c.t; run += STEP; runMax = Math.max(runMax, w); }
    else { if (run >= LONG) whips.push(`${runAt.toFixed(2)} s ${a.shot} for ${run.toFixed(2)} s, up to ${runMax.toFixed(0)} deg/s`); run = 0; runMax = 0; }
  }
  console.log(lensj.length ? `lens jumps (over ${LENSJ} deg in a step, no cut): ${lensj.length}\n  ` + lensj.join('\n  ') : 'no lens jump');
  console.log(whips.length ? `look whips (over ${WHIP} deg/s for ${LONG} s, no cut): ${whips.length}\n  ` + whips.join('\n  ') : 'no look whip');
}
console.log('errors', errs.length); for (const e of errs.slice(0, 6)) console.log(' ', e);
await b.close();
process.exit(fast.length || errs.length || glides.length || lensj.length || whips.length ? 1 : 0);
