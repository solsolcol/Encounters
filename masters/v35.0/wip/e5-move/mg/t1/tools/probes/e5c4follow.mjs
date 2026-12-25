/* e5c4follow.mjs (v32.0, 16 Dec 2026, R69: "When walking ahead normally, everyone else walks too slow and gets left behind.
   Match the walking speed properly and ease the speed where ever needed. So people dont suddenly just dart around.")
   THE LINE KEEPS UP WITH HIM. From a fresh ?ch=e5c4 (no save read or written): play, the walk in (its instructions not
   opened: IN.taught); his eyes turned down the road (the road's own heading, yawIn) and W held, the engine's own walk
   (2.55 m/s), for HOLD seconds; then let go and stood STAND seconds. Every 0.25 s of wall time: his place on the road and
   each follower's place, speed and its walk's play rate, written to disk as it comes (OUT/follow.jsonl). Reports: the gap
   from him to the nearest of them while he walks and after he stops, how far each is behind its place, the fastest change
   of speed of any of them (a dart), the highest play rate (its feet's speed against its take's own). A desktop's frame.
   THE CLOCK: this box draws two or three frames a second, and the engine steps his walk at most 0.05 s a frame, so in
   wall time he walked at a tenth of his speed and the line's top speed was never asked for (the first run: 0.25 m/s).
   Once play stands, performance.now is stepped 1/60 s a drawn frame (the engine's clock and the chapter's wall clock both
   read it), so the walk is measured as a phone at 60 frames a second plays it; every time below is that clock's.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> [HOLD=20] [STAND=6] sh tools/bslot.sh node tools/probes/e5c4follow.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4follow'; fs.mkdirSync(OUT, { recursive: true });
const HOLD = +(process.env.HOLD || 20), STAND = +(process.env.STAND || 6);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript(() => {
  const realNow = performance.now.bind(performance), realRAF = window.requestAnimationFrame.bind(window);
  let base = null, frames = 0;
  performance.now = () => base == null ? realNow() : base + frames * (1000 / 60);
  window.__fakeClock = { on: () => { if (base != null) return; base = realNow(); const step = () => { frames++; realRAF(step); }; realRAF(step); }, t: () => base == null ? null : frames / 60 };
});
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
await sleep(3000);
const start = await p.evaluate(() => { const D = window.__enc.stage.dbg; D.IN.taught = true;
  return { phase: window.__enc.stage.info().phase, s: D.lead.s, far: D.lead.far, n: D.FOL.length, names: D.FOL.map(F => F.name) }; });
log('start', JSON.stringify(start));
if (!start.n) await done('no line of followers in this phase', true);
const rows = [], fd = fs.openSync(OUT + '/follow.jsonl', 'w');
const paces = await p.evaluate(() => { const D = window.__enc.stage.dbg, o = {}; for (const F of D.FOL) { const tk = F.P.takes54.walk; o[F.name] = F.P.pace && F.P.pace[tk] ? +F.P.pace[tk].toFixed(3) : null; } return o; });
log('their walks\' own pace (m/s)', JSON.stringify(paces));
const read = () => p.evaluate(() => { const E = window.__enc, D = E.stage.dbg;
  return { st: E.getState(), s: +D.lead.s.toFixed(3), far: +D.lead.far.toFixed(3), dir: D.lead.dir,
    fol: D.FOL.map(F => { const a = F.P && F.P.acts && F.P.acts[F.P.takes54.walk]; return { n: F.name, s: +F.s.toFixed(3), v: +F.v.toFixed(3), ts: a ? +a.timeScale.toFixed(3) : null, walking: !!F.walking, held: !!F.held }; }) }; });
const face = () => p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, P = E.stage.plan; if (P && P.yawIn) E.yaw.rotation.y = P.yawIn(D.lead.s); E.pitch.rotation.x = -0.05; });
const tick = async (t, held) => { const r = await read(); r.t = +t.toFixed(2); r.held = held; rows.push(r); fs.writeSync(fd, JSON.stringify(r) + '\n'); return r; };
await p.evaluate(() => window.__fakeClock.on());
const vt = () => p.evaluate(() => window.__fakeClock.t());
const untilV = (t) => p.waitForFunction((t) => window.__fakeClock.t() >= t, t, { timeout: 900000, polling: 50 });
await face(); await tick(0, false);
await p.keyboard.down('KeyW');
const v1 = await vt();
for (let k = 1; k * 0.25 <= HOLD; k++) { await untilV(v1 + k * 0.25); await face(); const r = await tick((await vt()) - v1, true); if (r.st !== 'play') { log('left play', r.st); break; } }
await p.keyboard.up('KeyW');
const v2 = await vt();
for (let k = 1; k * 0.25 <= STAND; k++) { await untilV(v2 + k * 0.25); await tick(HOLD + (await vt()) - v2, false); }
fs.closeSync(fd);
/* the reading */
const walk = rows.filter(r => r.held && r.t > 3), stood = rows.filter(r => !r.held && r.t > HOLD + STAND - 1.5);
const gap = (r) => Math.min(...r.fol.map(f => (r.far - f.s) * r.dir));
const his = walk.length > 1 ? ((walk[walk.length - 1].far - walk[0].far) * walk[0].dir) / (walk[walk.length - 1].t - walk[0].t) : 0;
const theirs = {}; for (const f of (walk[0] || { fol: [] }).fol) { const a = walk[0].fol.find(x => x.n === f.n), z = walk[walk.length - 1].fol.find(x => x.n === f.n); theirs[f.n] = +(((z.s - a.s) * walk[0].dir) / (walk[walk.length - 1].t - walk[0].t)).toFixed(2); }
let dart = 0, dartAt = null; for (let i = 1; i < rows.length; i++) { const dt = rows[i].t - rows[i - 1].t; if (dt <= 0.05) continue;
  for (const f of rows[i].fol) { const g = rows[i - 1].fol.find(x => x.n === f.n); if (!g) continue; const acc = Math.abs(f.v - g.v) / dt; if (acc > dart) { dart = acc; dartAt = { t: rows[i].t, n: f.n, from: g.v, to: f.v }; } } }
const tsMax = Math.max(0, ...rows.flatMap(r => r.fol.map(f => f.ts || 0)));
const R = { paces, his_speed: +his.toFixed(2), their_speed: theirs, gap_walking: walk.length ? { first: +gap(walk[0]).toFixed(2), last: +gap(walk[walk.length - 1]).toFixed(2), max: +Math.max(...walk.map(gap)).toFixed(2) } : null,
  gap_stood: stood.length ? +gap(stood[stood.length - 1]).toFixed(2) : null, fastest_speed_change: +dart.toFixed(2), at: dartAt, play_rate_max: +tsMax.toFixed(2), samples: rows.length };
fs.writeFileSync(OUT + '/report.json', JSON.stringify(R, null, 1));
console.log('REPORT', JSON.stringify(R));
await done('end', false);
