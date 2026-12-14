/* e5c4rails.mjs (v32.0, the tracker's M6b and S89.2) · THE WAY BACK'S GAME DRIVEN BY REAL TOUCHES ON A PHONE'S FRAME.
   The chapter booted to play, the walk back begun (setPhase('back'): the rails open), and the game played by the browser's
   own input path (CDP touches, each finger its own id), never by calling the game:
     1. a tap on the first pocong as it comes: it is thrown back (clears +1, a breath spent);
     2. EYES DOWN held (one finger resting on the hold) as the next one throws itself: it goes through him (through +1,
        hits 0), his breath comes back;
     3. THE TWO-THUMB LAW: with that finger still on the hold, a SECOND finger taps the picture: the tap is told (taps +1);
     4. nothing done to the next one: it lands (hits +1, Sanity down): the scare's frame photographed;
     5. the rest cleared by taps to the rail's end: the rails are left and THE TURN's film begins.
   Every step waits on the game's own state (no fixed waits), every page error is counted, a picture is written at each
   step (a phone's frame at two pixels a point), and the numbers are printed as one JSON line a step.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4rails.mjs   [DESK=1: a mouse and Space] */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4rails'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
const shot = async (n) => { await p.screenshot({ path: `${OUT}/${n}.png` }); };
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('back'));
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
const S = () => p.evaluate(() => { const E = window.__enc, i = E.stage.info(); return { rails: E.rails(), g: i.story.rails, state: E.getState(), phase: i.phase, sanity: typeof E.stats === 'function' ? E.stats().sanity : (E.stats && typeof E.stats === 'object' && E.stats.sanity != null ? +E.stats.sanity : null) }; });
say({ step: 'open', live, ...(await S()) });
if (!live) { console.log('ERRORS', errs.length, errs.slice(0, 6)); await b.close(); process.exit(1); }
await shot('00-open');

/* where a place in the world is on the screen, from the lens as the chapter reports it (no roll while nothing has hit him) */
const screenOf = (pt) => p.evaluate((pt) => { const c = window.__enc.stage.dbg.cam(), e = [c[0], c[1], c[2]], f = [c[3], c[4], c[5]], fov = c[6], asp = c[7];
  const nrm = (v) => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const r = nrm(cross(f, [0, 1, 0])), u = cross(r, f), v = [pt[0] - e[0], pt[1] - e[1], pt[2] - e[2]], z = v[0] * f[0] + v[1] * f[1] + v[2] * f[2];
  if (z < 0.1) return null; const t = Math.tan(fov * Math.PI / 360), x = (v[0] * r[0] + v[1] * r[1] + v[2] * r[2]) / (z * t * asp), y = (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / (z * t);
  return [(x * 0.5 + 0.5) * innerWidth, (-y * 0.5 + 0.5) * innerHeight]; }, pt);
const cdp = DESK ? null : await ctx.newCDPSession(p);
const pts = new Map();
const touch = async (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...pts.values()] });
const down = async (id, x, y) => { pts.set(id, { x: Math.round(x), y: Math.round(y), id, radiusX: 8, radiusY: 8, force: 1 }); await touch('touchStart'); };
/* (the browser's own rule, measured: tools/probes/e5c4presstap.mjs: a touchEnd LISTING a finger lifts THAT finger and leaves the
   others down; one with no points lifts all. This probe's first cut listed the fingers that stayed, and so lifted the hold) */
const up = async (id) => { const pt = pts.get(id); pts.delete(id); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pt ? [pt] : [] }); };
const tapAt = async (x, y) => { if (DESK) { await p.mouse.click(x, y); return; } await down(1, x, y); await up(1); };
const holdAt = async () => (await p.evaluate(() => window.__enc.rails().holdAt));
const holdDown = async () => { if (DESK) { await p.keyboard.down('Space'); return; } const h = await holdAt(); await down(2, h[0], h[1]); };
const holdUp = async () => { if (DESK) { await p.keyboard.up('Space'); return; } await up(2); };
const until = (fn, arg, ms = 180000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 50 }).then(() => true, () => false);
const firstGhost = async (states) => { const s = await S(); return (s.g.ghosts || []).find(g => states.includes(g[0])) || null; };
const tapGhost = async () => { const g = await firstGhost(['come', 'tell']); if (!g) return false; const at = await screenOf([g[5][0], g[5][1] + 1.1, g[5][2]]); if (!at) return false; await tapAt(at[0], at[1]); return true; };

/* 1 · the first one, tapped as it comes */
let ok = await until(() => { const g = window.__enc.stage.info().story.rails; return g.ghosts.some(q => q[0] === 'come' && q[1] < 9 && q[1] > 3); });
await shot('01-coming');
const s1a = await S(); const tapped1 = ok && await tapGhost();
ok = await until((c) => window.__enc.stage.info().story.rails.clears > c, s1a.g.clears, 30000);
await shot('02-thrown-back');
const s1 = await S(); say({ step: 'tap', tapped: tapped1, cleared: ok, breathBefore: s1a.g.breath, breath: s1.g.breath, clears: s1.g.clears, taps: s1.rails.taps });

/* 2 · EYES DOWN held as the next one throws itself: it goes through him */
ok = await until(() => window.__enc.stage.info().story.rails.ghosts.some(q => q[0] === 'tell'));
await holdDown();
const heldOn = await until(() => window.__enc.rails().held === true, null, 10000);
await until(() => window.__enc.stage.info().story.rails.down > 0.9, null, 20000);
await shot('03-eyes-down');
const thr0 = (await S()).g.through;
ok = await until((t) => window.__enc.stage.info().story.rails.through > t, thr0, 60000);
const s2 = await S(); say({ step: 'eyesDown', held: heldOn, through: s2.g.through, hits: s2.g.hits, breath: s2.g.breath, wentThrough: ok });

/* 3 · the two-thumb law: the hold still down, a second finger taps the picture */
const t3 = (await S()).rails.taps;
await tapAt(DESK ? 700 : 250, DESK ? 300 : 300);
const told = await until((t) => window.__enc.rails().taps > t, t3, 10000);
const s3 = await S(); say({ step: 'tapUnderHold', told, stillHeld: s3.rails.held, taps: s3.rails.taps });
await shot('04-tap-under-hold');
await holdUp();
await until(() => window.__enc.rails().held === false, null, 10000);

/* 4 · nothing done to the next one: it lands */
const h4 = (await S());
ok = await until(() => window.__enc.stage.info().story.rails.ghosts.some(q => q[0] === 'strike'), null, 240000);
await shot('05-strike');
const hit = await until((h) => window.__enc.stage.info().story.rails.hits > h, h4.g.hits, 30000);
await shot('06-scare');
const s4 = await S(); say({ step: 'scare', struck: ok, hit, hits: s4.g.hits, sanityBefore: h4.sanity, sanity: s4.sanity });

/* 5 · the rest cleared by taps, to the rail's end */
let taps5 = 0;
for (let i = 0; i < 400; i++) {
  const s = await S(); if (!s.rails.on) break;
  if (s.g.breath <= 0) { await holdDown(); await until(() => window.__enc.stage.info().story.rails.breath >= 4, null, 30000); await holdUp(); continue; }
  const g = (s.g.ghosts || []).find(q => (q[0] === 'come' && q[1] < 10 && q[1] > 2.6) || q[0] === 'tell');
  if (g) { if (await tapGhost()) taps5++; await until((c) => { const r = window.__enc.stage.info().story.rails; return r.clears > c || !r.on; }, s.g.clears, 4000); }
  else await until(() => { const r = window.__enc.stage.info().story.rails; return !r.on || r.ghosts.some(q => (q[0] === 'come' && q[1] < 10 && q[1] > 2.6) || q[0] === 'tell'); }, null, 20000);
}
const s5 = await S(); await shot('07-end');
const film = await until(() => { const E = window.__enc; return E.getState() === 'cine' || E.stage.info().phase === 'turn'; }, null, 120000);
const s6 = await S(); say({ step: 'end', taps: taps5, railsOff: !s5.rails.on, film, clears: s5.g.clears, hits: s5.g.hits, through: s5.g.through, misses: s5.g.misses, state: s6.state, phase: s6.phase,
                            noHold: await p.evaluate(() => !document.getElementById('railsHold') && !document.body.classList.contains('railsOn')) });
console.log('ERRORS', errs.length, errs.slice(0, 8));
await b.close();
process.exit(errs.length ? 1 : 0);
