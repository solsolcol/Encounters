/* e5c5look.mjs (v33.0, R33: the AAA pass's look) · A PLACE PHOTOGRAPHED AS A LOOK IS TRIED: e5c5spot.mjs's way (episode 5
   chapter 5 booted into a phase, the eye stood at each spot and turned at its target, the HUD hidden), with PRE, a script run
   in the page once the phase has settled and before the first spot (a look's numbers tried without a build: kit.grade,
   kit.daylight, the painted pools' strength, the people's film light). Full size: a phone's 390 x 844 at two pixels a point,
   a touch context; DESK=1 a desktop's 1,280 x 800.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... PHASE='room:b,c,l' ROOM=r914 SPOTS='name@e,y,d>e,y,d;...' [PRE='<js>'] [TAG=a]
       [DESK=1] OUT=<dir> node tools/probes/e5c5look.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
import { swapAssets } from './swap.mjs';
const PHASE = process.env.PHASE || 'room', OUT = process.env.OUT || '/tmp/e5c5spot', FOV = +(process.env.FOV || 60), DESK = process.env.DESK === '1';
fs.mkdirSync(OUT, { recursive: true });
const SPOTS = (process.env.SPOTS || '').split(';').filter(Boolean).map(s => { const [n, r] = s.split('@'); const [e, t] = r.split('>');
  return { n, e: e.split(',').map(Number), t: t.split(',').map(Number) }; });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
/* (R25 of the finale) SWAP='e5c5=<file>': a file tried without a build (swap.mjs); ROOM=r914: every spot given in that room's
   own terms (e metres in from its corridor wall, y up, d out from the wall it shares: b_world.js roomKit), not the world's */
await swapAssets(p);
const ROOM = process.env.ROOM || '';
p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), PHASE);
await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play' || E.getState() === 'decide'; }, null, { timeout: 600000, polling: 300 });
await p.waitForTimeout(5000);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,.hotMark,#hotMarks,#aimDot{visibility:hidden !important}' }).catch(() => {});
if (process.env.PRE) { const r = await p.evaluate((code) => { try { return String((0, eval)(code)); } catch (e) { return 'PRE threw: ' + e.message; } }, process.env.PRE); log('pre', String(r).slice(0, 300)); await p.waitForTimeout(2500); }
for (const s of SPOTS) {
  await p.evaluate(({ e, t, fov, ROOM }) => { const E = window.__enc, Y = E.yaw, P = E.pitch, cam = E.camera;
    if (ROOM) { const R = E.stage.dbg.rooms[ROOM]; e = [R.X(e[0]), e[1], R.Z(e[2])]; t = [R.X(t[0]), t[1], R.Z(t[2])]; }
    Y.position.set(e[0], e[1], e[2]); const dx = t[0] - e[0], dy = t[1] - e[1], dz = t[2] - e[2];
    Y.rotation.y = Math.atan2(-dx, -dz); P.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); cam.fov = fov; cam.updateProjectionMatrix();
    window.__spotHold = { e, ry: Y.rotation.y, px: P.rotation.x }; }, { e: s.e, t: s.t, fov: FOV, ROOM });
  /* (held for the frames it is drawn in: play's own frame would walk him back to where he stood) */
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px;
    if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  const f = `${OUT}/${s.n}${process.env.TAG ? '-' + process.env.TAG : ''}${DESK ? '-desk' : ''}.png`;
  await p.screenshot({ path: f, timeout: 240000 }); log('shot', s.n, f);
}
log('errors', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
