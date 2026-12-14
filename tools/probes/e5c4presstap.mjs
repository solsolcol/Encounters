/* e5c4presstap.mjs (v32.0, CP2.3) · IS A PERSON WHO HAS LAPSED PRESSED BY A TAP WHILE THE OTHER THUMB HOLDS THE STICK?
   The walk back's game (KEEP THEM WALKING) is played walking: one thumb on the stick, the other tapping whoever has
   lapsed, a mark that follows a walking person. Episode 5 chapter 3 found (R14) that a browser makes no `click` of a
   tap made while another finger is on the glass: its BLOW, pressed by its click, did nothing as he backed away. This
   asks the same of this chapter's press, three ways, each with real touches through CDP (their own points and ids):
     (1) the mark on the person tapped alone;
     (2) the stick held and drawn back (he walks backwards, facing them) and the mark tapped with a second finger;
     (3) the stick held and the on-screen badge tapped with a second finger.
   A press is read by the thing itself: the game's own count of lapses he settled goes up by one. Each is tried on
   whichever lapse the game deals next, and says whether that person was walking or stopped. The lapse's own clock is
   held long (the probe asks whether the press lands, never how fast a slow machine can make it).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4presstap.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4presstap'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
const cdp = await ctx.newCDPSession(p);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 3) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await sleep(1500);
await p.evaluate(() => { const E = window.__enc; E.stage.dbg.KW.fill = 600; E.stage.setPhase('back'); });
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
await sleep(1200);
{ const r = await p.evaluate(() => { const e = document.getElementById('evBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
  await p.touchscreen.tap(r.x, r.y); }
await p.waitForFunction(() => window.__enc.stage.dbg.G.on && window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
/* (the game deals its lapses only once he has walked on from lamp B: he is stood a few metres along, the line follows) */
await p.evaluate(() => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(P.RS.lampB - 6, 0); E.yaw.position.set(q[0], E.yaw.position.y, q[1]); });
console.log('the game is on; he stands at lamp B less six metres');
const T = (pts) => cdp.send('Input.dispatchTouchEvent', pts);
const SX = 78, SY = 640;
/* wait for a lapse, turn him to face the one who lapsed, and answer where their mark is on the glass */
const lapse = async () => {
  await p.waitForFunction(() => { const G = window.__enc.stage.dbg.G; return G.on && !G.down && !!G.cur; }, null, { timeout: 600000, polling: 150 });
  return p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, G = D.G; return { who: G.cur.F.name, kind: G.cur.L.kind, walking: !!G.cur.F.walking, held: !!G.cur.F.held, caught: G.caught, noticed: G.noticed }; });
};
const where = () => p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, G = D.G; return JSON.stringify({ state: E.getState(), on: G.on, down: G.down, t: +G.t.toFixed(1), next: +G.next.toFixed(1), cur: !!G.cur, lead: +D.lead.s.toFixed(1), noticed: G.noticed, info: E.stage.info().phase }); });
const face = () => p.evaluate(() => { const E = window.__enc, G = E.stage.dbg.G, y = E.yaw.position; E.yaw.rotation.y = Math.atan2(-(G.at.x - y.x), -(G.at.z - y.z)); E.pitch.rotation.x = 0; });
const markAt = () => p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, G = D.G, cam = E.camera; cam.updateMatrixWorld(true);
  const v = new D.THREE.Vector3(G.at.x, G.at.y, G.at.z).project(cam), d = Math.hypot(G.at.x - E.yaw.position.x, G.at.z - E.yaw.position.z);
  const bd = document.getElementById('interact'), bb = bd && !bd.classList.contains('hide') ? (bd.querySelector('.ibadge') || bd) : null, br = bb ? bb.getBoundingClientRect() : null;
  const marks = [...document.querySelectorAll('#hotmarks .hmark')].filter(e => e.style.display !== 'none').map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2), Math.round(r.width)]; });
  return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight, z: v.z, dist: +d.toFixed(1), badge: br ? { x: br.x + br.width / 2, y: br.y + br.height / 2, w: Math.round(br.width), h: Math.round(br.height), text: (document.getElementById('itxt') || {}).textContent } : null, marks,
           walking: !!(G.cur && G.cur.F.walking), eye: [+E.yaw.position.x.toFixed(2), +E.yaw.position.z.toFixed(2)] }; });
const caught = () => p.evaluate(() => window.__enc.stage.dbg.G.caught);
const rows = [];
const one = async (name, how) => {
  console.log('waiting for a lapse:', await where());
  const L = await lapse(); await face(); await frames(3); await sleep(300); await face(); await frames(2);
  const before = await caught(); let m = await markAt();
  await p.screenshot({ path: `${OUT}/${name}-before.png` });
  if (how === 'alone') { const at = Date.now() / 1000; await T({ type: 'touchStart', touchPoints: [{ x: m.x, y: m.y, id: 1 }], timestamp: at }); await sleep(70); await T({ type: 'touchEnd', touchPoints: [], timestamp: at + 0.08 }); }
  else {
    /* the first thumb goes down on the stick and draws it back: he walks backwards, still facing them */
    await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY, id: 1 }] }); await sleep(120);
    await T({ type: 'touchMove', touchPoints: [{ x: SX, y: SY + 46, id: 1 }] }); await sleep(900); await frames(3);
    const eye0 = m.eye; await face(); await frames(2); m = await markAt(); m.moved = +Math.hypot(m.eye[0] - eye0[0], m.eye[1] - eye0[1]).toFixed(2);
    const q = how === 'badge' ? m.badge : m;
    if (!q) { rows.push({ name, how, lapse: L, mark: m, pressed: false, why: 'no ' + how + ' on the glass' }); await T({ type: 'touchEnd', touchPoints: [] }); return; }
    /* HOW ONE FINGER OF TWO IS LIFTED THROUGH CDP, tried on a blank page with every touch event logged (14 Dec 2026):
       a touchEnd LISTING a finger lifts that finger and leaves the other down; a touchEnd with no points lifts all; a
       touchMove or touchStart that leaves a finger out lifts nothing (the finger stays down). This probe's first two
       runs got it wrong both ways (a touchEnd listing the stick's finger let go of the stick; a touchMove without the
       second finger never lifted it), and episode 5 chapter 3's e5c3blowtap.mjs has the second mistake too: its
       presses were finger-down presses, so its answers stood) */
    /* (what the page saw of the second finger, and how long it was down BY THE EVENTS' OWN TIMES: the engine times a tap
       by them (v24.2), and on a machine drawing a frame or two a second the two calls land far further apart than a
       real tap's 80 ms unless each carries its own time: the fourth run of this probe, 14 Dec 2026) */
    await p.evaluate(() => { if (window.__seenOn) { window.__seen = []; return; } window.__seenOn = true; window.__seen = []; const t0 = {};
      for (const t of ['touchstart', 'touchend', 'touchcancel']) window.addEventListener(t, (e) => { for (const c of e.changedTouches) { if (t === 'touchstart') t0[c.identifier] = e.timeStamp;
        window.__seen.push(t + ':' + c.identifier + '@' + Math.round(c.clientX) + ',' + Math.round(c.clientY) + (t === 'touchstart' ? '' : ' down ' + Math.round(e.timeStamp - (t0[c.identifier] || 0)) + ' ms')); } }, { capture: true, passive: true }); });
    const at = Date.now() / 1000;
    await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY + 46, id: 1 }, { x: q.x, y: q.y, id: 2 }], timestamp: at }); await sleep(70);
    await T({ type: 'touchEnd', touchPoints: [{ x: q.x, y: q.y, id: 2 }], timestamp: at + 0.08 }); await sleep(250); await frames(2);
    m.stickStillHeld = await p.evaluate(() => document.getElementById('stick').classList.contains('on'));
    m.seen = await p.evaluate(() => window.__seen.join(' '));
    await T({ type: 'touchEnd', touchPoints: [] });
  }
  await frames(3); await sleep(300);
  const after = await caught();
  rows.push({ name, how, who: L.who, kind: L.kind, walkingAtTap: m.walking, dist: m.dist, at: [Math.round(m.x), Math.round(m.y)], marks: m.marks, badge: m.badge && [Math.round(m.badge.x), Math.round(m.badge.y), m.badge.w, m.badge.h, m.badge.text], moved: m.moved, stickStillHeld: m.stickStillHeld, seen: m.seen, pressed: after === before + 1 });
  console.log(JSON.stringify(rows[rows.length - 1]));
  await p.screenshot({ path: `${OUT}/${name}-after.png` });
};
const RUNS = (process.env.RUNS || 'alone,mark,badge,mark,mark').split(',');
for (let i = 0; i < RUNS.length; i++) await one((i + 1) + '-' + (RUNS[i] === 'alone' ? 'alone' : 'stick-' + RUNS[i]), RUNS[i]);
const st = await p.evaluate(() => { const G = window.__enc.stage.dbg.G; return { caught: G.caught, noticed: G.noticed, lapses: G.lapses, state: window.__enc.getState() }; });
console.log('END', JSON.stringify(st), 'ERRORS', errs.length, errs.slice(0, 5).join(' | '));
const ok = rows.filter(r => r.how !== 'badge').every(r => r.pressed) && !errs.length;
console.log(ok ? 'PASS: a tap on the one who lapsed presses them, alone and with the other thumb on the stick' : 'FAIL');
await b.close(); process.exit(ok ? 0 : 1);
