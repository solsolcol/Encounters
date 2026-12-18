/* e5c5take.mjs (v33.0, R12) · ONE PERSON IN ONE TAKE, READ FOR ITS ARMS AND PHOTOGRAPHED (CLAUDE.md, v31.0 R7: "EVERY ARM AND
   HAND IS MEASURED AGAINST SKIN BEFORE A PERSON GOES LIVE"; "A take that sinks a hand is framed away from it or replaced
   by another of Meshy's"): at a play phase, PERSON (a cast name: clerk, cheryl, driver) is stood at AT ('x,z,ry', or
   'clerk' for the lobby's own clerk station) in each take of TAKES at each moment of TS, and armclip's own measure
   (tools/probes/armclip.js) reads every forearm and hand inside his own body; each take photographed from in front at
   chest height and from his right side, a phone's 390 x 844 at two pixels a point, the lens stood in his own place.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... PERSON=clerk AT=clerk TAKES=Idle_3,sway [TS=0.5,2,4] [PHASE=room] OUT=<dir>
       node tools/probes/e5c5take.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PERSON = process.env.PERSON || 'clerk', ATS = process.env.AT || 'clerk', PHASE = process.env.PHASE || 'room';
const TAKES = (process.env.TAKES || 'Idle_3').split(','), TS = (process.env.TS || '0.5,2,4').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/e5c5take'; fs.mkdirSync(OUT, { recursive: true });
const ARMSRC = fs.readFileSync(new URL('./armclip.js', import.meta.url), 'utf8');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), PHASE);
/* (a phase that opens a window, the night's own card, is let pass: its window over the picture would be photographed) */
await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play' || E.getState() === 'decide'; }, null, { timeout: 600000, polling: 300 });
await p.waitForTimeout(4000);
await p.evaluate(ARMSRC);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn{visibility:hidden !important}' }).catch(() => {});
const at = await p.evaluate(({ ATS, PERSON }) => { const S = window.__enc.stage;
  if (ATS === 'clerk') { const C = S.plan.STATION.lobby.clerk; return { x: C.x, z: C.z, ry: C.ry }; }
  const [x, z, ry] = ATS.split(',').map(Number); return { x, z, ry }; }, { ATS, PERSON });
log('at', JSON.stringify(at));
const res = [];
for (const take of TAKES) for (const tt of TS) {
  await p.evaluate(({ PERSON, take, tt, at }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast[PERSON];
    window.__takeHold = () => { P.hidden = false; P.group.position.set(at.x, 0, at.z); P.group.rotation.y = at.ry; P.group.visible = true; if (P.acts && P.acts[take]) D.fn.pose(P, take, tt, true); P.group.updateMatrixWorld(true); };
    /* the lens 1.4 m before him at chest height, looking at his middle */
    const s = Math.sin(at.ry), c = Math.cos(at.ry), e = [at.x + s * 1.4, 1.35, at.z + c * 1.4];
    window.__lensHold = { e, ry: Math.atan2(-(at.x - e[0]), -(at.z - e[2])), px: Math.atan2(1.0 - e[1], 1.4) }; }, { PERSON, take, tt, at });
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__lensHold; window.__takeHold();
    E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; if (++k >= 6) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  const A = await p.evaluate(() => { try { window.__takeHold(); return window.__armclip(); } catch (e) { return 'ERR ' + e.message; } });
  const mine = Array.isArray(A) ? A.filter(q => new RegExp(PERSON).test(JSON.stringify(q))) : A;
  res.push({ take, t: tt, arms: mine }); log(take, tt, 'arms', JSON.stringify(mine).slice(0, 400));
  if (tt === TS[Math.floor(TS.length / 2)]) {
    await p.screenshot({ path: `${OUT}/${PERSON}-${take}-front.png`, timeout: 240000 });
    await p.evaluate(({ at }) => { const s = Math.sin(at.ry), c = Math.cos(at.ry), e = [at.x + c * 1.3 + s * 0.3, 1.3, at.z - s * 1.3 + c * 0.3];
      window.__lensHold = { e, ry: Math.atan2(-(at.x - e[0]), -(at.z - e[2])), px: Math.atan2(1.0 - e[1], 1.33) }; }, { at });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__lensHold; window.__takeHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; if (++k >= 6) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/${PERSON}-${take}-side.png`, timeout: 240000 }); log('shot', take);
  }
}
fs.writeFileSync(OUT + '/take.json', JSON.stringify(res, null, 1));
log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
