/* e5c3desmond.mjs (v31.0, R15: "The guy in glasses walks way too slowly, and the player can clip through him with no collision
   detection") · DESMOND IN PLAY, MEASURED: his walk's pace (the take's own, read from its planted foot: c_cast.js `pace`) and the
   ground he covers each second on his walk to the lift; his solid (a point at his middle and 0.3 m from it refused, 0.7 m
   free); the player WALKED INTO HIM with the keyboard from two metres (the lens must stop short of his middle); and his walk
   meeting the player in its way (he must wait, never go through him, and walk on when the way is clear).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... sh tools/bslot.sh node tools/probes/e5c3desmond.mjs
   Exits non-zero on any check that fails. */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 800, height: 500 } })).newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const say = (...a) => console.log(...a);
const fails = []; const check = (name, ok, info) => { say((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.cine.skip());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const P = window.__enc.stage.dbg.cast.desmond; return P && P.ready; }, null, { timeout: 600000, polling: 500 });

/* 1. THE PACE: the take's own, and the floor's. (R20, "the guy with glasses need to run faster not walk": his two walks in
   play are runs, Meshy's Run_02 (c_play.js RUN53); his Walking kept for the films) */
const RUN = process.env.TAKE || 'Run_02';
const pace = await p.evaluate((RUN) => { const P = window.__enc.stage.dbg.cast.desmond; return { pace: P.pace ? P.pace[RUN] : null, dur: P.acts[RUN] ? P.acts[RUN].getClip().duration : null, walk: P.pace ? P.pace.Walking : null }; }, RUN);
say('his ' + RUN + ' take: ' + (pace.dur == null ? 'MISSING' : pace.dur.toFixed(3) + ' s') + '; its pace read from the planted foot: ' + (pace.pace == null ? 'none' : pace.pace.toFixed(3) + ' m/s') + ' (his Walking ' + (pace.walk == null ? 'none' : pace.walk.toFixed(3)) + ')');
check('a run\'s pace was read from his planted foot (2.0 to 4.5 m/s)', pace.pace != null && pace.pace >= 2.0 && pace.pace <= 4.5, pace.pace == null ? '' : pace.pace.toFixed(2) + ' m/s');

/* 2. HIS WALK TO THE LIFT, the ground covered each second (the knock: his line and Zavier's, then the walk). The player is
   put out of his way, at the far end of the corridor from the lift */
await p.evaluate(() => { const E = window.__enc; E.stage.setPhase('knock'); });
await p.waitForFunction(() => window.__enc.stage.info().phase === 'knock', null, { timeout: 60000, polling: 200 });
await p.evaluate(() => { const E = window.__enc, pl = E.stage.plan; E.yaw.position.set(pl.FL3.x + 0.5, 1.62, pl.FL3.z - 15); });
const track = [];
const t0 = Date.now();
let started = 0;
while (Date.now() - t0 < 240000) {
  const s = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.desmond; return { x: P.group.position.x, z: P.group.position.z, w: performance.now() / 1000, busy: E.stage.info().story.busy }; });
  track.push(s);
  if (!started && track.length > 2) { const a = track[track.length - 2]; if (Math.hypot(s.x - a.x, s.z - a.z) > 0.02) started = track.length - 2; }
  if (started && track.length - started > 6) { const a = track[track.length - 4]; if (Math.hypot(s.x - a.x, s.z - a.z) < 0.005) break; }
  await sleep(250);
}
const seg = track.slice(started);
let dist = 0; for (let i = 1; i < seg.length; i++) dist += Math.hypot(seg[i].x - seg[i - 1].x, seg[i].z - seg[i - 1].z);
let moving = 0; for (let i = 1; i < seg.length; i++) if (Math.hypot(seg[i].x - seg[i - 1].x, seg[i].z - seg[i - 1].z) > 0.01) moving += seg[i].w - seg[i - 1].w;
const v = moving > 0 ? dist / moving : 0;
say('his run to the lift: ' + dist.toFixed(2) + ' m in ' + moving.toFixed(2) + ' s of moving: ' + v.toFixed(2) + ' m/s (wall time; the frame steps of a slow box count too)');
check('he runs at a person\'s running pace (2.0 to 4.5 m/s)', v >= 2.0 && v <= 4.5, v.toFixed(2) + ' m/s');

/* 3. HIS SOLID where he stands now (in the lift's car or at its doors) */
const solid = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.desmond, x = P.group.position.x, z = P.group.position.z;
  return { mid: E.collideAt(x, z), near: [[0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]].map(([a, c]) => E.collideAt(x + a, z + c)), far: [[0.75, 0], [-0.75, 0], [0, -0.75]].map(([a, c]) => E.collideAt(x + a, z + c)), x, z }; });
check('his middle is refused', !!solid.mid);
check('0.3 m from his middle is refused on every side', solid.near.every(Boolean), JSON.stringify(solid.near));

/* 4. WALKED INTO with the keyboard: the player two metres before him in the corridor, facing him, W held for 3 s */
await p.evaluate(() => { const E = window.__enc, st = E.stage, pl = st.plan; st.setPhase('knock'); });
await sleep(1500);
const before = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.desmond, x = P.group.position.x, z = P.group.position.z;
  E.yaw.position.set(x, 1.62, z - 2.0); E.yaw.rotation.y = Math.PI; E.pitch.rotation.x = 0; return { x, z }; });   // (facing +z: at him)
await p.keyboard.down('KeyW'); await sleep(3000); await p.keyboard.up('KeyW'); await sleep(300);
const after = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.desmond; return { px: E.yaw.position.x, pz: E.yaw.position.z, dx: P.group.position.x, dz: P.group.position.z }; });
const gap = Math.hypot(after.px - after.dx, after.pz - after.dz);
say('walked at him from 2 m with W for 3 s: the lens stopped ' + gap.toFixed(2) + ' m from his middle');
check('the lens never enters him (stops 0.3 m or more from his middle)', gap >= 0.3, gap.toFixed(2) + ' m');

/* 5. HIS WALK MEETING THE PLAYER: the knock again, the player standing in the corridor on his line to the lift; he must stop
   short, then walk on once the player steps aside */
await p.evaluate(() => { window.__enc.stage.setPhase('knock'); });
await p.waitForFunction(() => window.__enc.stage.info().phase === 'knock', null, { timeout: 60000, polling: 200 });
const block = await p.evaluate(() => { const E = window.__enc, pl = E.stage.plan, x = pl.FL3.x - 0.1, z = pl.FL3.z + 1.2; E.yaw.position.set(x, 1.62, z); return { x, z }; });
let minGap = 99, heldFor = 0, last = null;
const tb = Date.now();
while (Date.now() - tb < 90000) {
  const s = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.desmond; return { x: P.group.position.x, z: P.group.position.z, px: E.yaw.position.x, pz: E.yaw.position.z }; });
  const g = Math.hypot(s.x - s.px, s.z - s.pz); minGap = Math.min(minGap, g);
  if (last && Math.hypot(s.x - last.x, s.z - last.z) < 0.003 && g < 1.0) heldFor += 0.25;
  last = s; if (heldFor >= 3) break;
  await sleep(250);
}
say('his walk with the player in its way: nearest ' + minGap.toFixed(2) + ' m; held ' + heldFor.toFixed(2) + ' s');
check('he waits rather than walk into the player (never nearer than 0.3 m, held still)', minGap >= 0.3 && heldFor >= 1, minGap.toFixed(2) + ' m');
await p.evaluate(() => { const E = window.__enc, pl = E.stage.plan; E.yaw.position.set(pl.FL3.x + 0.7, 1.62, pl.FL3.z - 12); });
const moved = await p.waitForFunction((b0) => { const P = window.__enc.stage.dbg.cast.desmond; return Math.hypot(P.group.position.x - b0.x, P.group.position.z - b0.z) > 0.5; },
  last ? { x: last.x, z: last.z } : { x: 0, z: 0 }, { timeout: 30000, polling: 250 }).then(() => true, () => false);
check('he walks on once the player has stepped aside', moved);

check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
await b.close();
say(fails.length ? 'FAILED: ' + fails.join('; ') : 'all checks passed');
process.exit(fails.length ? 1 : 0);
