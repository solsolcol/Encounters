/* e5c4boss.mjs (v32.0, the tracker's M6b.4c) · THE FIGHT AT THE TREE PLAYED BY A PLAYER'S HANDS AT A HUMAN REACTION TIME.
   The chapter is put at its phase `tree` (a Continue lands there the same way); the player SEES what the screen shows and
   answers REACT seconds of the game's own clock after he first could (v21.2), by the browser's own touches:
     its HOLD ON RYAN: a pale light slides down each strand; on the lower half of a strand a breath snaps it (on the
       upper half a breath is a look up: never sent);
     THE TREE LOOKS after a strand is snapped: his eyes go down until it has looked away; what it sends meanwhile (a
       bundle let down, the soldiers) is answered as on the road: a red ring first, then an amber one;
     ITS HAIR ALONG THE GROUND once its hold is broken: each runner's tip, the furthest along first; the lady in red;
     ITS LAST HOLD (build 110, R100): the runners answered as before and CHANT ALOUD pressed the moment its meter is full;
     with no breath left: EYES DOWN until they are back.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> REACT=0.35 SHOTS=1 sh tools/bslot.sh node tools/probes/e5c4boss.mjs
       IDLE=1   the player does nothing at all (the fight must be LOST, and say so: a fight nobody can lose is no fight)
   Prints one JSON line an event and the run at the end. Exit 1 on a page error or a run that never ends. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4boss'; fs.mkdirSync(OUT, { recursive: true });
const REACT = +(process.env.REACT || 0.35), SHOTS = !!process.env.SHOTS, IDLE = !!process.env.IDLE;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const R = window.__enc.stage.dbg.rails.people(); return R.SOLDIERS.every(g => g.P.ready) && R.PONTI.P.ready && R.LADY.P.ready; }, null, { timeout: 600000, polling: 300 });
await p.evaluate(([seed]) => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(+seed || 4242); window.__enc.stage.setPhase('tree'); }, [process.env.SEED || '']);
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live && window.__enc.stage.dbg.rails.RB.on; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('the rails never opened under the tree'); await b.close(); process.exit(1); }
const cdp = await ctx.newCDPSession(p);
const pts = new Map();
const down = async (id, x, y) => { pts.set(id, { x: Math.round(x), y: Math.round(y), id, radiusX: 8, radiusY: 8, force: 1 }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [...pts.values()] }); };
const up = async (id) => { const pt = pts.get(id); pts.delete(id); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pt ? [pt] : [] }); };
const look = () => p.evaluate(() => {
  const E = window.__enc, i = E.stage.info(), g = i.story.rails, r = E.rails(), c = E.stage.dbg.cam(), e = [c[0], c[1], c[2]], f = [c[3], c[4], c[5]], fov = c[6], asp = c[7], RB = E.stage.dbg.rails.RB;
  const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const rt = nrm(cross(f, [0, 1, 0])), u = cross(rt, f), tn = Math.tan(fov * Math.PI / 360);
  const scr = (pt) => { if (!pt) return null; const v = [pt[0] - e[0], pt[1] - e[1], pt[2] - e[2]], z = v[0] * f[0] + v[1] * f[1] + v[2] * f[2]; if (z < 0.1) return null;
    return [((v[0] * rt[0] + v[1] * rt[1] + v[2] * rt[2]) / (z * tn * asp) * 0.5 + 0.5) * innerWidth, (-(v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / (z * tn) * 0.5 + 0.5) * innerHeight]; };
  return { on: r.on, boss: RB.on, ph: RB.ph, t: r.t, held: r.held, hold: r.holdAt, breath: g.breath, clears: g.clears, hits: g.hits, through: g.through, misses: g.misses, nerve: g.nerve, broken: g.broken, chant: g.chant,
           look: g.look, failed: g.failed, snaps: RB.snaps, tight: RB.tight, lift: +RB.lift.toFixed(3), runN: RB.runN, phase: i.phase, state: E.getState(),
           sanity: E.stats && typeof E.stats === 'object' ? E.stats.sanity : null,
           strands: RB.strands.map(S => ({ i: S.i, st: S.st, u: +S.u.toFixed(3), xy: (S.st === 'slide' || S.st === 'tight') ? scr(S.at) : null })),
           runners: RB.runners.map(Q => ({ i: Q.i, on: Q.on, u: +Q.u.toFixed(3), xy: Q.on ? scr(Q.tip) : null })),
           ghosts: g.ghosts.map(q => ({ kind: q[0], st: q[1], gap: q[2], ring: q[7], in: q[8], id: q[9], xy: scr(q[6]) })) }; });
const OPEN = { pocong: ['come', 'tell', 'strike', 'lie', 'situp', 'rise', 'lower', 'stand', 'hangUp', 'fall', 'cross', 'vault'], soldier: ['rank', 'march', 'halt', 'charge', 'grab', 'stand', 'mark'], pontianak: ['hang', 'dive', 'perch', 'arc'], redlady: ['stand', 'tell', 'strike'] };
/* (build 112: CHANT ALOUD pressed as a phone player presses it, a finger on its button at the screen's foot: its key, C, is
   a desktop's, and on a phone's frame the key press did nothing, so the bot's chant never came) */
const chantTap = async () => { const r = await p.evaluate(() => { const e = [...document.querySelectorAll('.cBtn')].find(b => { const q = b.getBoundingClientRect(), cs = getComputedStyle(b); return /CHANT/i.test(b.textContent || '') && q.width > 0 && q.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; });
  if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
  if (!r) return false; await down(5, r[0], r[1]); await up(5); return true; };
const onScreen = (xy) => xy && xy[0] > 6 && xy[1] > 6 && xy[0] < 384 && xy[1] < 838;
const seen = new Map(), R = { t0: 0, taps: 0, snapsAt: [], holds: 0, heldFor: 0, lastHits: 0, lastThrough: 0, lastPh: 0, shots: 0 };
let holding = false, holdSince = 0, wall0 = Date.now(), S = await look(); R.t0 = S.t;
const shoot = async (name) => { if (!SHOTS) return; await p.screenshot({ path: `${OUT}/${String(++R.shots).padStart(2, '0')}-${name}.png` }); say({ shot: name, t: +S.t.toFixed(2) }); };
const due = [{ at: S.t + 1.5, name: 'begins' }, { at: S.t + 4.2, name: 'strands' }]; let lookShot = 0, tightShot = false, p2Shot = false, ladyShot = false, runShot = 0;
say({ begin: { t: +S.t.toFixed(2), ph: S.ph, nerve: S.nerve, breath: S.breath, strands: S.strands.map(q => q.st).join(',') } });
for (let n = 0; n < 60000 && S.on && S.boss; n++) {
  if (Date.now() - wall0 > 40 * 60 * 1000) { console.log('the run never ended'); errs.push('never ended'); break; }
  for (const d of due.slice()) if (S.t >= d.at) { due.splice(due.indexOf(d), 1); await shoot(d.name); }
  if (S.look && lookShot < 2 && (S.look === 'held' || S.look === 'warn')) { lookShot++; await shoot('look-' + S.look); }
  if (S.tight && !tightShot) { tightShot = true; await shoot('tight'); }
  if (S.ph === 2 && !p2Shot) { p2Shot = true; due.push({ at: S.t + 0.4, name: 'its-hold-whole' }, { at: S.t + 2.6, name: 'hair-on-the-ground' }); }
  if (S.ph === 2 && runShot < 3 && S.runners.some(q => q.on && q.u > 0.55)) { runShot++; await shoot('runner-' + runShot); }
  if (!ladyShot && S.ghosts.some(q => q.kind === 'redlady')) { ladyShot = true; due.push({ at: S.t + 0.6, name: 'the-lady-by-ryan' }); }
  if (S.ph !== R.lastPh) { R.lastPh = S.ph; say({ t: +S.t.toFixed(2), phase: S.ph, snaps: S.snaps, nerve: S.nerve, breath: S.breath }); }
  if (S.hits > R.lastHits) { say({ t: +S.t.toFixed(2), hit: true, hits: S.hits, sanity: S.sanity }); R.lastHits = S.hits; }
  if (S.through > R.lastThrough) { say({ t: +S.t.toFixed(2), through: S.through, nerve: S.nerve }); R.lastThrough = S.through; }
  if (S.failed) { say({ t: +S.t.toFixed(2), failed: S.failed, nerve: S.nerve, tight: S.tight }); await shoot('lost'); break; }
  if (IDLE) { S = await look(); continue; }
  const open = S.ghosts.map((q) => ({ ...q, red: q.ring > 0, amber: !(q.ring > 0) && (q.gap < 7 || q.st === 'dive' || q.st === 'arc') })).filter(q => OPEN[q.kind] && OPEN[q.kind].includes(q.st) && q.in);
  const mark = (k) => { if (!seen.has(k)) seen.set(k, S.t); return seen.get(k); }, ready = (k) => S.t - mark(k) >= REACT;
  /* THE TREE LOOKS: eyes down a reaction after its ring is seen, until it has looked away */
  if (S.look === 'warn' || S.look === 'held') {
    if (!holding && ready('look') && S.hold) { await down(2, S.hold[0], S.hold[1]); holding = true; holdSince = S.t; R.holds++; say({ t: +S.t.toFixed(2), eyes: 'down', for: 'the look' });
      /* (his lids while his eyes are down: one picture half a second in, the first time) */
      if (!R.downShot) { R.downShot = true; due.push({ at: S.t + 0.5, name: 'eyes-down' }); } }
    S = await look(); continue; }
  seen.delete('look');
  const red = open.filter(q => q.red).sort((a, b) => b.ring - a.ring)[0], amber = open.filter(q => q.amber).sort((a, b) => a.gap - b.gap)[0];
  const strand = S.ph === 1 ? S.strands.filter(q => q.xy && onScreen(q.xy) && (q.st === 'tight' || q.u >= 0.56)).sort((a, b) => b.u - a.u)[0] : null;
  const runner = S.ph >= 2 ? S.runners.filter(q => q.on && q.xy && onScreen(q.xy) && q.u >= 0.25).sort((a, b) => b.u - a.u)[0] : null;
  let tap = null, why = '';
  if (holding) { if (S.breath >= 4 || ((red || strand || runner) && S.breath >= 1)) { await up(2); holding = false; R.heldFor += S.t - holdSince; say({ t: +S.t.toFixed(2), eyes: 'up', breath: S.breath }); } S = await look(); continue; }
  if (S.breath <= 0) { if (S.hold) { await down(2, S.hold[0], S.hold[1]); holding = true; holdSince = S.t; R.holds++; say({ t: +S.t.toFixed(2), eyes: 'down', for: 'breath' }); } S = await look(); continue; }
  /* (R100, build 110: ITS LAST HOLD, phase 3, cannot be blown: CHANT ALOUD (its key, C) the moment the meter is full) */
  if (!IDLE && S.ph === 3 && S.chant >= 1 && ready('chant3')) { const tapped = await chantTap(); if (tapped) R.chants = (R.chants || 0) + 1; seen.delete('chant3'); say({ t: +S.t.toFixed(2), chant: tapped ? true : 'no button found', ph: S.ph }); S = await look(); continue; }
  if (red && onScreen(red.xy) && ready(red.id + ':red')) { tap = red.xy; why = 'red ' + red.kind; }
  else if (strand && ready('s' + strand.i + (strand.st === 'tight' ? ':tight' : ':low'))) { tap = strand.xy; why = 'strand ' + strand.i + ' u ' + strand.u + ' ' + strand.st; }
  else if (runner && ready('r' + runner.i + ':' + S.runN)) { tap = runner.xy; why = 'runner ' + runner.i + ' u ' + runner.u; }
  else if (amber && onScreen(amber.xy) && ready(amber.id + ':amber') && S.breath > 1) { tap = amber.xy; why = 'amber ' + amber.kind; }
  if (tap) { await down(1, tap[0], tap[1]); await up(1); R.taps++; const S2 = await look();
    say({ t: +S.t.toFixed(2), tap: why, at: tap.map(v => Math.round(v)), breath: S2.breath, snaps: S2.snaps, clears: S2.clears, misses: S2.misses, nerve: S2.nerve });
    if (S2.snaps > S.snaps) { R.snapsAt.push(+S.t.toFixed(1)); for (const k of [...seen.keys()]) if (/^s\d/.test(k)) seen.delete(k); }
    S = S2; continue; }
  S = await look();
}
if (holding) await up(2);
const ended = await p.waitForFunction(() => { const E = window.__enc; return E.stage.info().phase === 'turn' || E.getState() !== 'play'; }, null, { timeout: 60000, polling: 100 }).then(() => true, () => false);
const E2 = await p.evaluate(() => ({ phase: window.__enc.stage.info().phase, state: window.__enc.getState(), rails: window.__enc.rails().on }));
await p.screenshot({ path: `${OUT}/end.png` });
say({ run: { react: REACT, idle: IDLE, seconds: +(S.t - R.t0).toFixed(1), phase: S.ph, snaps: S.snaps, snapsAt: R.snapsAt, taps: R.taps, cleared: S.clears, hit: S.hits, through: S.through, misses: S.misses, nerve: S.nerve,
             stopped: S.broken, sanity: S.sanity, failed: S.failed || '', chants: R.chants || 0, eyesDown: { times: R.holds, seconds: +R.heldFor.toFixed(1) }, ended, after: E2 } });
/* WHAT WAS SAID (R35): the fight's whole voice log, kept beside the run for tools/probes/e5c4said.py */
{ const vo = await p.evaluate(() => { const v = window.__enc.stage.dbg.rails.voice; return v ? v(true) : null; }).catch(() => null);
  if (vo) { fs.writeFileSync(`${OUT}/voice.json`, JSON.stringify({ t0: R.t0, t1: S.t, n: vo.n, log: vo.log })); say({ voice: { said: vo.n, logged: vo.log.length } }); } }
console.log('ERRORS', errs.length, errs.slice(0, 8));
await b.close(); process.exit(errs.length ? 1 : 0);
