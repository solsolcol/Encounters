/* e5c4bot.mjs (v32.0, the tracker's M6b.3 and M6b.5) · THE WAY BACK'S GAME PLAYED BY A PLAYER'S HANDS AT A HUMAN REACTION
   TIME (v21.2: a reaction game is tested on a clock with a simulated human delay, never by a probe that answers in the same
   instant, nor by one that waits so long that everything has already landed: e5c4rails.mjs's own steps are the second).
   The player here SEES what the screen shows (a ghost's ring: white, amber, red and closing) and ANSWERS `REACT` seconds of
   the game's own clock after he first could (this box draws a frame a second; the game's clock gives a tenth of a second
   a frame, so "seconds" are the game's, and a real phone's player has the same time):
     - a RED ring (it is striking): a breath at it, if he has one; with none, EYES DOWN until it has passed;
     - an AMBER one (near, or the pontianak diving): a breath at it, keeping one breath back unless nothing else is near;
     - nothing near and under three breaths: EYES DOWN until they are back (the lady in red walks while they are);
   by the browser's own input (CDP touches on a phone's frame), never by calling the game.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> REACT=0.35 sh tools/bslot.sh node tools/probes/e5c4bot.mjs
       REACT=0.35   the player's reaction, seconds of the game's clock      ONLY=soldier   one kind's stage alone
       SLOPPY=0.1   the share of taps that miss by a hand's width (a thumb is not a mouse)
   Writes <OUT>/voice.json (everything said, by the game's clock: read by tools/probes/e5c4said.py).
   Prints one JSON line an event and, at the end, the run: seconds, cleared, hit (and by which kind), let through,
   breaths wasted, Sanity, and how long each answer really took. Exit 1 on a page error or a run that never ends. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4bot'; fs.mkdirSync(OUT, { recursive: true });
const REACT = +(process.env.REACT || 0.35), ONLY = process.env.ONLY || '', SLOPPY = +(process.env.SLOPPY || 0), GRABREACT = +(process.env.GRABREACT || 0.45);   // (R97: how soon he starts tapping once held, wall seconds)
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: process.env.SHOTS ? 2 : 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* every body in before the walk begins (a real player's curtain holds them: a probe's jump to the phase does not) */
await p.waitForFunction(() => { const R = window.__enc.stage.dbg.rails.people(); return R.SOLDIERS.every(g => g.P.ready) && R.PONTI.P.ready && R.LADY.P.ready; }, null, { timeout: 600000, polling: 300 });
if (ONLY) await p.evaluate((k) => window.__enc.stage.dbg.rails.only(k), ONLY);
/* (the instructions window is its own check: this player begins past it; AT=<stretch>[,<stopped>] begins at a later stretch) */
await p.evaluate(([at, seed]) => { const D = window.__enc.stage.dbg.rails; D.brief(false); if (seed) D.seed(+seed); if (at) D.at(+at.split(',')[0], +(at.split(',')[1] || 0)); }, [process.env.AT || '', process.env.SEED || '']);
await p.evaluate(() => window.__enc.stage.setPhase('back'));
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('the rails never opened'); await b.close(); process.exit(1); }
const cdp = await ctx.newCDPSession(p);
const pts = new Map();
const down = async (id, x, y) => { pts.set(id, { x: Math.round(x), y: Math.round(y), id, radiusX: 8, radiusY: 8, force: 1 }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [...pts.values()] }); };
const up = async (id) => { const pt = pts.get(id); pts.delete(id); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pt ? [pt] : [] }); };
/* one look at the screen: the game's clock, his breath, his eyes, every ghost with where its ring is drawn */
const look = () => p.evaluate(() => {
  const E = window.__enc, i = E.stage.info(), g = i.story.rails, r = E.rails(), c = E.stage.dbg.cam(), e = [c[0], c[1], c[2]], f = [c[3], c[4], c[5]], fov = c[6], asp = c[7];
  const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const rt = nrm(cross(f, [0, 1, 0])), u = cross(rt, f), tn = Math.tan(fov * Math.PI / 360);
  const scr = (pt) => { if (!pt) return null; const v = [pt[0] - e[0], pt[1] - e[1], pt[2] - e[2]], z = v[0] * f[0] + v[1] * f[1] + v[2] * f[2]; if (z < 0.1) return null;
    return [((v[0] * rt[0] + v[1] * rt[1] + v[2] * rt[2]) / (z * tn * asp) * 0.5 + 0.5) * innerWidth, (-(v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / (z * tn) * 0.5 + 0.5) * innerHeight]; };
  return { on: r.on, t: r.t, held: r.held, hold: r.holdAt, breath: g.breath, down: g.down, clears: g.clears, hits: g.hits, through: g.through, misses: g.misses, taps: g.taps, s: g.s, wave: g.wave,
           stg: g.stg, nerve: g.nerve, broken: g.broken, chant: g.chant, look: g.look, failed: g.failed, ranks: g.ranks, perfects: g.perfects, phase: i.phase, grab: g.grab, streak: g.streak,
           sanity: E.stats && typeof E.stats === 'object' ? E.stats.sanity : null, state: E.getState(),
           score: E.stage.dbg.rails.score ? (() => { const q = E.stage.dbg.rails.score(), w = q.want || {}; return { on: q.on.map(n => n.slice(4)).sort().join(' '), want: Object.keys(w).filter(k => w[k] > 0.002).map(k => k.slice(4) + (w[k] < 1 ? ':' + w[k] : '')).join(' ') }; })() : null,
           ghosts: g.ghosts.map(q => ({ kind: q[0], st: q[1], gap: q[2], ring: q[7], in: q[8], id: q[9], xy: scr(q[6]) })) }; });
const OPEN = { pocong: ['come', 'tell', 'strike', 'lie', 'situp', 'rise', 'lower', 'stand', 'hangUp', 'fall', 'cross', 'vault'], soldier: ['rank', 'march', 'halt', 'charge', 'grab', 'stand', 'mark'], pontianak: ['hang', 'dive', 'perch', 'arc'], redlady: ['stand', 'tell', 'strike'] };
/* (build 112: CHANT ALOUD pressed as a phone player presses it, a finger on its button at the screen's foot: its key, C, is
   a desktop's, and on a phone's frame the key press did nothing, so the bot's chant never came) */
const chantTap = async () => { const r = await p.evaluate(() => { const e = [...document.querySelectorAll('.cBtn')].find(b => { const q = b.getBoundingClientRect(), cs = getComputedStyle(b); return /CHANT/i.test(b.textContent || '') && q.width > 0 && q.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; });
  if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
  if (!r) return false; await down(5, r[0], r[1]); await up(5); return true; };
const onScreen = (xy) => xy && xy[0] > 6 && xy[1] > 6 && xy[0] < 384 && xy[1] < 838;
const seen = new Map();                         // a ghost's own key -> the game's clock when the player could first tell what it was doing
const keyOf = (q) => q.id;                       // (each ghost's own name in the chapter's snapshot: the list's order changes as they go)
const R = { answers: [], byKind: {}, heldFor: 0, holds: 0, lastHits: 0, lastThrough: 0, t0: null, t1: null };
let rnd = 12345; const rand = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
let holding = false, holdSince = 0, wall0 = Date.now(), S = await look();
R.t0 = S.t;
/* the attempt's own draw (R39): which entrance at which place, and the side each comes from */
const PLAN = await p.evaluate(() => window.__enc.stage.dbg.rails.plan());
say({ plan: PLAN.map(w => w.join(':')) });
{ const by = {}; for (const w of PLAN) { (by[w[0]] = by[w[0]] || {})[w[3]] = ((by[w[0]] || {})[w[3]] || 0) + 1; } say({ sides: by }); }
/* SHOTS=1: a picture a moment after each wave begins, as a stretch is cleared (his look back at the nine), as the tree's
   ring opens and as the chant's button stands: every entrance and every piece of the game's screen, read full size after */
const SHOTS = !!process.env.SHOTS, due = []; let lastWave = -1, lastRanks = '', lookShot = false, chantShot = false;
const shoot = async (name) => { await p.screenshot({ path: `${OUT}/${name}.png` }); say({ shot: name, t: +S.t.toFixed(2), s: S.s }); };
for (let n = 0; n < 60000 && S.on; n++) {
  if (SHOTS) {
    if (S.wave !== lastWave) { lastWave = S.wave; const nm = 'w' + String(S.wave).padStart(2, '0') + '-' + ((PLAN[S.wave - 1] || [])[2] || 'x'); due.push({ at: S.t + 0.8, name: nm + '-a' }, { at: S.t + 2.0, name: nm + '-b' }, { at: S.t + 3.4, name: nm + '-c' }, { at: S.t + 5.0, name: nm + '-d' }); }
    if (S.ranks !== lastRanks) { lastRanks = S.ranks; due.push({ at: S.t + 1.25, name: 'glance' + S.ranks.length }); }
    if (S.look === 'warn' && !lookShot) { lookShot = true; await shoot('look-' + S.wave); } if (!S.look) lookShot = false;
    if (S.chant >= 1 && !chantShot) { chantShot = true; await shoot('chantbtn'); } if (S.chant < 1) chantShot = false;
    for (const d of due.slice()) if (S.t >= d.at) { due.splice(due.indexOf(d), 1); await shoot(d.name); }
  }
  if (Date.now() - wall0 > 50 * 60 * 1000) { console.log('the run never ended'); errs.push('never ended'); break; }
  /* what he can tell now: each open ghost's state as its ring shows it (red, amber, only there) */
  const open = S.ghosts.map((q) => ({ ...q, key: keyOf(q), red: q.ring > 0, amber: !(q.ring > 0) && (q.gap < 7 || q.st === 'dive' || q.st === 'arc') })).filter(q => OPEN[q.kind] && OPEN[q.kind].includes(q.st) && q.in);
  /* (15 Dec 2026: a ghost's id is REUSED, the chapter keeps a pool; a key left from the one before made the next one "seen"
     seconds ago, and this player answered it with no reaction time at all (its own log: a strike "answered 16 s after it
     turned red"). What is not on his screen now is forgotten, so the next one to wear the id is seen for the first time) */
  { const cur = new Set(open.map(q => q.key + (q.red ? ':red' : q.amber ? ':amber' : ':there'))); for (const k of [...seen.keys()]) if (k !== 'look' && !cur.has(k)) seen.delete(k); }
  for (const q of open) { const k = q.key + (q.red ? ':red' : q.amber ? ':amber' : ':there'); if (!seen.has(k)) seen.set(k, S.t); q.since = seen.get(k); }
  if (S.hits > R.lastHits) { const who = S.ghosts.find(q => q.st === 'through' || q.st === 'round'); R.byKind[who ? who.kind : '?'] = (R.byKind[who ? who.kind : '?'] || 0) + (S.hits - R.lastHits); say({ t: +S.t.toFixed(2), hit: who ? who.kind : '?', hits: S.hits, sanity: S.sanity }); R.lastHits = S.hits; }
  if (S.through > R.lastThrough) { say({ t: +S.t.toFixed(2), through: S.through }); R.lastThrough = S.through; }
  const red = open.filter(q => q.red).sort((a, b) => b.ring - a.ring)[0], amber = open.filter(q => q.amber).sort((a, b) => a.gap - b.gap)[0];
  const ready = (q) => q && S.t - q.since >= REACT;
  let want = null;                                     // 'tap' a ghost, or hold / let go his eyes
  if (S.score && S.score.want !== R.lastWant) { R.lastWant = S.score.want; R.scoreSaid = (R.scoreSaid || 0) + 1; if (R.scoreSaid <= 60) say({ t: +S.t.toFixed(2), score: S.score.want, sounding: S.score.on }); }
  if (S.score) { for (const k of S.score.want.split(' ')) if (k) (R.wanted = R.wanted || {})[k.split(':')[0]] = +(((R.wanted || {})[k.split(':')[0]] || 0) + 1); R.looks = (R.looks || 0) + 1; if (!S.score.on && S.score.want) R.silent = (R.silent || 0) + 1; }
  R.lowNerve = Math.min(R.lowNerve == null ? 1 : R.lowNerve, S.nerve);
  if (S.failed) { say({ t: +S.t.toFixed(2), failed: S.failed, stg: S.stg, broken: S.broken }); break; }
  /* (THE WAY BACK ENDS WHERE THE TREE'S FIGHT BEGINS: that part has its own player, e5c4boss.mjs) */
  if (S.phase !== 'tree') R.tLast = S.t;
  if (S.phase === 'tree') { say({ t: +S.t.toFixed(2), reached: 'the tree', nerve: S.nerve, broken: S.broken, sanity: S.sanity }); break; }
  /* EACH STRETCH BY ITSELF (every one must be clearable and none free): what it cost him, said as the next begins */
  if (S.stg !== R.lastStg) { if (R.st0) say({ stretchDone: R.lastStg, seconds: +(S.t - R.st0.t).toFixed(1), cleared: S.clears - R.st0.clears, hit: S.hits - R.st0.hits, through: S.through - R.st0.through, misses: S.misses - R.st0.misses,
                                              sanity: [R.st0.sanity, S.sanity], nerve: [R.st0.nerve, S.nerve], lowestNerve: +(R.lowNerve == null ? 1 : R.lowNerve).toFixed(2), stopped: S.broken - R.st0.broken, rank: (S.ranks || '').slice(-1) });
    R.lowNerve = null;
    R.st0 = { t: S.t, clears: S.clears, hits: S.hits, through: S.through, misses: S.misses, sanity: S.sanity, nerve: S.nerve, broken: S.broken };
    R.lastStg = S.stg; say({ t: +S.t.toFixed(2), stretch: S.stg, s: S.s, nerve: S.nerve, broken: S.broken, ranks: S.ranks }); }
  /* (R97) SEIZED BY A SOLDIER: a reaction late, he taps as fast as a thumb does (about six a second of the WALL's clock: the
     hold is timed on the wall, the game's clock slowed under it), anywhere on the screen, until the hold breaks or lands */
  if (S.grab) { const [k, w] = S.grab;
    /* (this box's loop takes several of the game's frames: the taps a thumb would have made since the last look are sent together,
       each its own touch, so the rate against the hold's own clock is a thumb's, about six a second) */
    if (w >= GRABREACT) { if (R.grabW == null || R.grabW > w) R.grabW = w - 0.17; const due = Math.min(5, Math.floor((w - R.grabW) / 0.17));
      for (let i = 0; i < due; i++) { await down(1, 195 + i * 3, 470); await up(1); R.mash = (R.mash || 0) + 1; } if (due > 0) R.grabW += due * 0.17;
      if (process.env.HOLDLOG) say({ t: +S.t.toFixed(2), hold: [+k.toFixed(3), +w.toFixed(3)], sent: due, wall: Date.now() - wall0 }); }
    else if (process.env.HOLDLOG) say({ t: +S.t.toFixed(2), hold: [+k.toFixed(3), +w.toFixed(3)], sent: 0, wall: Date.now() - wall0 });
    if (!R.inGrab) { R.inGrab = true; R.grabs = (R.grabs || 0) + 1; say({ t: +S.t.toFixed(2), seized: true }); }
    S = await look(); continue; }
  if (R.inGrab) { R.inGrab = false; R.grabW = null; say({ t: +S.t.toFixed(2), seized: false, clears: S.clears, hits: S.hits }); }
  /* CHANT ALOUD, as soon as it is full and something is coming (its key: C) */
  if (S.chant >= 1 && (open.length >= 3 || (open.length >= 2 && S.nerve < 0.5))) { const tapped = await chantTap(); if (tapped) R.chants = (R.chants || 0) + 1; say({ t: +S.t.toFixed(2), chant: tapped ? true : 'no button found', open: open.length });
    /* (R100, build 110: the chant's wave and what it ends, photographed the first two times) */
    if (SHOTS && (R.waveShots || 0) < 2) { R.waveShots = (R.waveShots || 0) + 1; await shoot('chant-wave-' + R.waveShots); }
    S = await look(); continue; }
  /* THE TREE LOOKS: its ring is seen a reaction late; then his eyes go down and stay down until it has looked away */
  if (S.look === 'warn' || S.look === 'held') { if (!seen.has('look')) seen.set('look', S.t);
    if (!holding && S.t - seen.get('look') >= REACT && S.hold) { await down(2, S.hold[0], S.hold[1]); holding = true; holdSince = S.t; R.holds++; say({ t: +S.t.toFixed(2), eyes: 'down', for: 'the look' }); }
    S = await look(); continue; }
  seen.delete('look');
  if (red) { if (S.breath > 0) { if (ready(red) && onScreen(red.xy) && !holding) want = { tap: red }; else if (holding && ready(red)) want = { eyes: false }; }
             else if (ready(red) && !holding) want = { eyes: true }; }
  else if (holding) { if (S.breath >= 5 || (amber && amber.gap < 4.5 && S.breath >= 2 && ready(amber))) want = { eyes: false }; }
  else if (amber && ready(amber) && onScreen(amber.xy) && (S.breath > 1 || open.length === 1)) want = { tap: amber };
  /* (R38: one that is only THERE, far off: with breath to spare he blows it where it stands; never the lady: she is three breaths) */
  else if (S.breath >= 4 && open.some(q => !q.red && !q.amber && q.kind !== 'redlady' && onScreen(q.xy) && ready(q))) want = { tap: open.filter(q => !q.red && !q.amber && q.kind !== 'redlady' && onScreen(q.xy) && ready(q)).sort((a, b) => a.gap - b.gap)[0], far: true };
  else if (S.breath < 3 && !open.some(q => q.gap < 8 && q.kind !== 'redlady') && !open.some(q => q.kind === 'redlady' && q.gap < 5)) want = { eyes: true };
  if (want && want.tap) {
    const q = want.tap, miss = SLOPPY > 0 && rand() < SLOPPY, x = q.xy[0] + (miss ? 70 : 0), y = q.xy[1];
    await down(1, x, y); await up(1);
    const S2 = await look(); R.answers.push({ kind: q.kind, st: q.st, ring: +q.ring.toFixed(2), took: +(S2.t - q.since).toFixed(2), cleared: S2.clears > S.clears, sloppy: miss });
    if (want.far) R.farTaps = (R.farTaps || 0) + 1;
    say({ t: +S.t.toFixed(2), tap: q.kind, st: q.st, ring: +q.ring.toFixed(2), gap: q.gap, took: +(S2.t - q.since).toFixed(2), breath: S2.breath, clears: S2.clears });
    for (const k of [...seen.keys()]) if (k.startsWith(q.key)) seen.set(k, S2.t);          // (he looks again before he answers the same one twice)
    S = S2; continue;
  }
  if (want && want.eyes === true && S.hold) { await down(2, S.hold[0], S.hold[1]); holding = true; holdSince = S.t; R.holds++; say({ t: +S.t.toFixed(2), eyes: 'down', breath: S.breath }); }
  else if (want && want.eyes === false) { await up(2); holding = false; R.heldFor += S.t - holdSince; say({ t: +S.t.toFixed(2), eyes: 'up', breath: S.breath }); }
  S = await look();
}
if (holding) await up(2);
R.t1 = R.tLast != null && S.t < R.tLast ? R.tLast : S.t;      // (R97: the results card opens the rails again, its clock from 0: the run's end is the last look before it)
const took = R.answers.map(a => a.took).sort((a, b) => a - b), med = took.length ? took[took.length >> 1] : null;
await p.screenshot({ path: `${OUT}/end.png` });
/* (R97: the way back's results card: read, then a tap goes on, as a player's) */
const card = await p.waitForFunction(() => { try { const c = window.__enc.stage.info().story.rails.card; return c != null && c > 1.6; } catch { return false; } }, null, { timeout: 60000, polling: 200 }).then(() => true, () => false);
if (card) { await p.screenshot({ path: `${OUT}/card.png` }); await down(1, 195, 420); await up(1); say({ card: true }); }
const film = await p.waitForFunction(() => { const E = window.__enc; return E.getState() === 'cine' || E.stage.info().phase === 'turn'; }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
say({ music: { looks: R.looks || 0, wanted: R.wanted || {}, looksWithNothingSounding: R.silent || 0 } });
/* WHAT WAS SAID (R35): the game's whole voice log, [seconds of the game's clock, the line's key], kept beside the run for
   tools/probes/e5c4said.py (who spoke, how often, the longest stretch with nobody speaking) */
{ const vo = await p.evaluate(() => { const v = window.__enc.stage.dbg.rails.voice; return v ? v(true) : null; }).catch(() => null);
  if (vo) { fs.writeFileSync(`${OUT}/voice.json`, JSON.stringify({ t0: R.t0, t1: R.t1, n: vo.n, log: vo.log })); say({ voice: { said: vo.n, logged: vo.log.length } }); } }
say({ run: { react: REACT, only: ONLY || 'all', seconds: +(R.t1 - R.t0).toFixed(1), cleared: S.clears, hit: S.hits, hitBy: R.byKind, seized: R.grabs || 0, mashed: R.mash || 0, through: S.through, misses: S.misses, taps: S.taps, sanity: S.sanity,
             stretch: S.stg, nerve: S.nerve, stopped: S.broken, ranks: S.ranks, perfects: S.perfects, chants: R.chants || 0, failed: S.failed || '',
             farTaps: R.farTaps || 0, eyesDown: { times: R.holds, seconds: +R.heldFor.toFixed(1) }, answers: R.answers.length, medianAnswer: med, slowest: took.length ? took[took.length - 1] : null, film } });
console.log('ERRORS', errs.length, errs.slice(0, 8));
await b.close(); process.exit(errs.length ? 1 : 0);
