/* e5c5spot.mjs (v33.0, R12) · A LEAD PHOTOGRAPHED WHERE IT IS: episode 5 chapter 5 booted into a phase (a phase string as the
   save holds it), the play's own eye stood at each spot and turned at its target, and photographed full size (a phone's
   390 x 844 CSS at two pixels a point, a touch context; DESK=1 a desktop's 1,280 x 800). For reading what tools/probes/
   e5c5clips.mjs names (a pair is a lead until it is looked at: CLAUDE.md, "Things passing through one another are
   MEASURED", v26.2). HUD hidden in the picture.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... PHASE='room:n,b,c,l' SPOTS='name@ex,ey,ez>tx,ty,tz;...' [FOV=60] [DESK=1]
       OUT=<dir> node tools/probes/e5c5spot.mjs */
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
/* (VISION=1, R65 of the finale: Spirit Vision opened as the player opens it (the eye's own toggle), for the glimpses' shimmer
   over their things, c_play.js glimTick; held open while each spot is drawn) */
/* (its opening wave runs on the game's clock, a frame's step at most 0.05 s: on a box drawing in software four seconds of the
   wall are a few tenths of its 2.2 s, and the first pictures showed the burn front crossing the room, everything white: wait
   for it to stand fully open, by its own reading) */
if (process.env.VISION === '1') { await p.evaluate(() => window.__enc.visionToggle());
  await p.waitForFunction(() => { const v = window.__enc.kit.vision(); return !!v && v.on && v.r >= 59; }, null, { timeout: 600000, polling: 500 }).catch(() => log('vision did not open fully'));
  await p.waitForTimeout(1500); log('vision', JSON.stringify(await p.evaluate(() => { const v = window.__enc.kit.vision(); return v ? { on: v.on, r: v.r } : null; }))); }
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,.hotMark,#hotMarks,#aimDot{visibility:hidden !important}' }).catch(() => {});
for (const s of SPOTS) {
  await p.evaluate(({ e, t, fov, ROOM }) => { const E = window.__enc, Y = E.yaw, P = E.pitch, cam = E.camera;
    if (ROOM) { const R = E.stage.dbg.rooms[ROOM]; e = [R.X(e[0]), e[1], R.Z(e[2])]; t = [R.X(t[0]), t[1], R.Z(t[2])]; }
    Y.position.set(e[0], e[1], e[2]); const dx = t[0] - e[0], dy = t[1] - e[1], dz = t[2] - e[2];
    Y.rotation.y = Math.atan2(-dx, -dz); P.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); cam.fov = fov; cam.updateProjectionMatrix();
    window.__spotHold = { e, ry: Y.rotation.y, px: P.rotation.x }; }, { e: s.e, t: s.t, fov: FOV, ROOM });
  /* (held for the frames it is drawn in: play's own frame would walk him back to where he stood) */
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px;
    if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  const f = `${OUT}/${s.n}${DESK ? '-desk' : ''}.png`;
  await p.screenshot({ path: f, timeout: 240000 }); log('shot', s.n, f);
}
log('errors', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
