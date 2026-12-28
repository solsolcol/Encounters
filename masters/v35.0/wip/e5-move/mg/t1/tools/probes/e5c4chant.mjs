/* e5c4chant.mjs (v32.0, 17 Dec 2026; his R110 and R111) · THE WALK IN'S WHISPERED CHANT, HEARD AS IT COMES AND GOES.
   R110: "the player's whispering chant should come and go when there is red smoke entity around, or when the other devotees
   mention his chanting, or just come and go intermittently during the walk, and not constant throughout the entire walk";
   R111: "Fade in and out his whispering chant so that it doesn't start and stop abruptly".
   From a fresh ?ch=e5c4 (no save read or written): play; the walk in's instructions not opened (IN.taught); he is stood down
   the road at a walker's pace (PACE m/s of wall time; where he stands is set and faced down the road, the chapter's own
   frame does the rest: the line follows, the beats fire, the lines are said, the heavy places come and break up), from the
   spawn to the hill's foot, where the fence's film takes over. Every 0.25 s of wall time: where he is, the phase, the
   chant's wanted level (IN.chantK), the level the bed is actually played at (the chapter's own bed row), whether the group
   is talking of it, whether a spell is on, and the heavy places' states, written to disk as it comes (OUT/chant.jsonl).
   REPORT: the share of the walk (after his line) the chant is heard (bed over 0.05), each stretch it is heard and each it is
   not, with where and why; the fastest the bed's level rose and fell in a quarter second (a step reads as a jump);
   and each heavy place's stretch with the chant's level there.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> [PACE=1.4] [LIMIT=240]
       sh tools/bslot.sh node tools/probes/e5c4chant.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4chant'; fs.mkdirSync(OUT, { recursive: true });
const PACE = +(process.env.PACE || 1.4), LIMIT = +(process.env.LIMIT || 240);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const done = async (why, bad) => { log(why); console.log('ERRORS', errs.length, JSON.stringify(errs.slice(0, 20))); await b.close(); process.exit(errs.length || bad ? 1 : 0); };
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await sleep(2000);
const start = await p.evaluate(() => { const E = window.__enc, D = E.stage.dbg; D.IN.taught = true;
  /* the chapter's own declaration: its beds, the row the mixer writes the chant's level into */
  const C = (window.__CHAPTERS__ || {}).e5c4, beds = C && C.ambience && C.ambience.beds;
  return { phase: E.stage.info().phase, s: D.lead.s, far: D.lead.far, beds: beds ? beds.map(b => b[0]) : null }; });
log('PLAY', JSON.stringify(start));
if (!start.beds || !start.beds.includes('u54chant')) await done('no chant bed row found on the chapter', true);
const read = () => p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, I = D.IN, C = window.__CHAPTERS__.e5c4;
  const row = C.ambience.beds.find(b => b[0] === 'u54chant');
  return { st: E.getState(), ph: E.stage.info().phase, s: +D.lead.s.toFixed(2), far: +D.lead.far.toFixed(2), want: +(I.chantK || 0).toFixed(3),
    bed: +(row ? row[1] : 0).toFixed(4), talk: !!I.talk, spell: !!I.spOn, on: I.done.has('chantOn'),
    hv: I.hv.map(h => [+h.s.toFixed(1), h.st]) }; });
const stand = (s) => p.evaluate((s) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(s, 0);
  E.yaw.position.x = q[0]; E.yaw.position.z = q[1]; E.yaw.rotation.y = P.yawIn(s); E.pitch.rotation.x = -0.05; }, s);
const fd = fs.openSync(OUT + '/chant.jsonl', 'w'), rows = [];
const s0 = start.s, t0 = Date.now();
for (;;) {
  const t = (Date.now() - t0) / 1000;
  const r = await read(); r.t = +t.toFixed(2); rows.push(r); fs.writeSync(fd, JSON.stringify(r) + '\n');
  if (r.ph !== 'in' || r.st !== 'play') { if (r.st !== 'play' && r.ph === 'in') { await sleep(250); continue; } log('walk in ended', r.ph, r.st, 'at s', r.s); break; }
  if (t > LIMIT) { log('LIMIT reached at s', r.s); break; }
  await stand(s0 + PACE * t);
  await sleep(250);
}
fs.closeSync(fd);
/* THE READING: from his line (chantOn) to the walk's end */
const from = rows.findIndex(r => r.on), R0 = from >= 0 ? rows.slice(from) : [];
const heard = (r) => r.bed > 0.05;
const runs = []; let cur = null;
for (const r of R0) { const h = heard(r); if (!cur || cur.h !== h) { if (cur) runs.push(cur); cur = { h, t0: r.t, t1: r.t, s0: r.s, s1: r.s, why: new Set(), peak: 0 }; }
  cur.t1 = r.t; cur.s1 = r.s; cur.peak = Math.max(cur.peak, r.bed);
  if (h) cur.why.add(r.talk ? 'talk' : r.spell ? 'spell' : r.want >= 0.99 ? 'tree' : r.want > 0 ? 'heavy' : 'fading'); }
if (cur) runs.push(cur);
let up = 0, dn = 0, upAt = null, dnAt = null;
for (let i = 1; i < rows.length; i++) { const dt = rows[i].t - rows[i - 1].t; if (dt <= 0.05) continue; const v = (rows[i].bed - rows[i - 1].bed) / dt;
  if (v > up) { up = v; upAt = rows[i].t; } if (-v > dn) { dn = -v; dnAt = rows[i].t; } }
const total = R0.length ? R0[R0.length - 1].t - R0[0].t : 0, on = runs.filter(x => x.h).reduce((a, x) => a + (x.t1 - x.t0), 0);
const REP = { pace: PACE, walked: rows.length ? [rows[0].s, rows[rows.length - 1].s] : null, from_his_line_s: R0.length ? R0[0].s : null,
  share_heard: total ? +(on / total).toFixed(2) : null,
  stretches: runs.map(x => ({ heard: x.h, t: [x.t0, x.t1], s: [x.s0, x.s1], secs: +(x.t1 - x.t0).toFixed(1), peak: +x.peak.toFixed(2), why: [...x.why] })),
  fastest_rise_per_s: +up.toFixed(2), at: upAt, fastest_fall_per_s: +dn.toFixed(2), fall_at: dnAt, samples: rows.length };
fs.writeFileSync(OUT + '/report.json', JSON.stringify(REP, null, 1));
console.log('REPORT', JSON.stringify(REP));
await done('end', false);
