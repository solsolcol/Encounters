/* e5c5lift.mjs (v33.0, R21 of the finale) · HER HANDS ON HER LEGS, SEEN: she is stood in a seated take the way the films
   stand her (stage.dbg.fn.stand: the take posed, then the arm lift of c_yfilm.js laid), at 1203's armchair, and photographed
   from in front, from beside and from three quarters at a phone's 390 x 844 drawn two pixels a point (DESK=1 a desktop's
   1,280 x 800), the lens 1.3 m off at her lap's height looking at her lap and chest: what the lift does to her hands, full
   size. TAKES='Chair_Sit_Idle_M:9.9,Sit_and_Doze_Off:4' (a take and its moment); the chair's own place (DY, DF along its
   facing) as the films lay it (stage.dbg.seat) unless given.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [TAKES=...] [DESK=1] [EYEY=0.95 TY=0.42 DIST=1.45 FOV=58] OUT=<dir> node tools/probes/e5c5lift.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
import { swapAssets } from './swap.mjs';
const OUT = process.env.OUT || '/tmp/e5c5lift'; fs.mkdirSync(OUT, { recursive: true });
const TAKES = (process.env.TAKES || 'Chair_Sit_Idle_M:9.9,Sit_and_Doze_Off:4').split(',').map(s => { const [n, t] = s.split(':'); return [n, +(t || 0)]; });
const DESK = !!process.env.DESK, ROOM = process.env.ROOM || 'r1203';
/* (the lens: EYEY its height, TY the height it looks at, DIST how far off, FOV its angle: her whole lap and hands in the frame) */
const EYEY = +(process.env.EYEY || 0.95), TY = +(process.env.TY || 0.42), DIST = +(process.env.DIST || 1.45), FOV = +(process.env.FOV || 58);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); await swapAssets(p); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.applyPhase('hers:n'));
await p.waitForTimeout(4000);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn,#stats,#hint,#stick{visibility:hidden !important}' }).catch(() => {});
/* (R22) SEAT='{"dozeDf":0.3}': her seat's numbers for this run (c_yfilm.js SEAT55); CHAIRS='sx,sy,sz,dz': the room's armchair
   reshaped as e5c5seat.mjs does it (its model scaled on its own axes, moved dz along its depth), to try a chair before it is built */
if (process.env.SEAT) log('seat', await p.evaluate((v) => JSON.stringify(Object.assign(window.__enc.stage.dbg.seat, JSON.parse(v))), process.env.SEAT));
if (process.env.CHAIRS) log('chair', await p.evaluate(({ ROOM, v }) => { const o = window.__enc.scene.getObjectByName(ROOM + 'Chair'); if (!o) return 'no chair';
  const t = o.children[0] || o; t.scale.x *= v[0]; t.scale.y *= v[1]; t.scale.z *= v[2]; t.position.z += v[3]; o.updateMatrixWorld(true); return JSON.stringify(t.scale.toArray()); },
  { ROOM, v: process.env.CHAIRS.split(',').map(Number) }));
/* (her pose and its lift laid as the LAST thing before the world is drawn, the way a film's frame lays them after the play's
   own takes have run: held from a frame callback, the play's loop ran her takes again after it and the lift never showed) */
await p.evaluate(() => { const E = window.__enc, sc = E.scene, prev = sc.onBeforeRender;
  sc.onBeforeRender = function (...a) { if (window.__liftHold) { window.__liftHold(); const P = E.stage.dbg.cast.cheryl; if (P && P.group) P.group.updateWorldMatrix(true, true); } if (prev) return prev.apply(this, a); }; });
for (const [TK, TT] of TAKES) {
  for (const [vn, ang] of [['front', 0], ['q', 0.75], ['side', 1.5708]]) {
    const r = await p.evaluate(({ ROOM, TK, TT, ang, EYEY, TY, DIST }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, R = D.rooms[ROOM], C = R.chairAt, ry = R.chairRy;
      if (!P || !P.ready || !P.acts[TK]) return 'no take ' + TK;
      const df = D.seat.dozeDf || 0, x = C[0] + Math.sin(ry) * df, z = C[2] + Math.cos(ry) * df, y = D.seat.dozeDy || 0;
      window.__liftHold = () => D.fn.stand(P, x, z, ry, TT, TK, y);
      const a = ry + ang, ex = x + Math.sin(a) * DIST, ez = z + Math.cos(a) * DIST, t = [x + Math.sin(ry) * 0.15, TY, z + Math.cos(ry) * 0.15];
      window.__spotHold = { e: [ex, EYEY, ez], ry: Math.atan2(-(t[0] - ex), -(t[2] - ez)), px: Math.atan2(t[1] - EYEY, Math.hypot(t[0] - ex, t[2] - ez)) };
      return 'ok'; }, { ROOM, TK, TT, ang, EYEY, TY, DIST });
    if (r !== 'ok') { log(r); continue; }
    await p.evaluate((FOVV) => new Promise(res => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__liftHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; E.camera.fov = FOVV; E.camera.updateProjectionMatrix();
      if (++k >= 10) res(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }), FOV);
    const f = `${OUT}/${DESK ? 'd' : 'p'}-${TK}-${TT}-${vn}.png`;
    await p.screenshot({ path: f, timeout: 240000 }); log('shot', f.split('/').pop());
  }
}
const lift = await p.evaluate(() => { const P = window.__enc.stage.dbg.cast.cheryl, o = {}; for (const k in (P.sliftBy || {})) { const S = P.sliftBy[k]; o[k] = S ? Object.fromEntries(Object.entries(S.byLv).map(([lv, R]) => [lv === '0' ? 'full' : 'near', Object.fromEntries(Object.entries(R).map(([sd, r]) => [sd, { hand: +r.L.toFixed(3), elbow: +r.Le.toFixed(3) }]))])) : null; } return o; });
log('lift', JSON.stringify(lift));
log('errors', errs.length, errs.slice(0, 3).join(' | '));
await Promise.race([b.close(), new Promise(r => setTimeout(r, 15000))]);
process.exit(errs.length ? 1 : 0);
