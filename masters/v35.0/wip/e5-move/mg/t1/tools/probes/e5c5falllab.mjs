/* e5c5falllab.mjs (v33.0, R58 of the finale: "You think these arms like that is acceptable?") · HER FALL'S TAKES IN THE LAB:
   her room (PHASE hers), her model swapped for a file not yet built (SWAP, tools/probes/swap.mjs), she stood where her heel
   catches (AT 'x,z,ry'), each take of TAKES posed at each moment of TS, armclip's own measure read (every forearm and hand
   against her own body), and each moment photographed twice: from where his eyes are in the film (EYE 'x,y,z', looking at her
   real head) and from above her (2.3 m over her hips): a phone's 390 x 844 at two pixels a point.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... SWAP=p55cheryl=<file.glb> TAKES=falling_down,Knock_Down TS=0.6,1.0,1.6,2.2 OUT=<dir>
       node tools/probes/e5c5falllab.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
import { swapAssets } from './swap.mjs';
const TAKES = (process.env.TAKES || 'falling_down').split(','), TS = (process.env.TS || '0.6,1.0,1.6,2.2').split(',').map(Number);
const AT = (process.env.AT || '6.85,-29.6,0.238').split(',').map(Number), EYE = (process.env.EYE || '5.82,1.62,-29.46').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/e5c5falllab'; fs.mkdirSync(OUT, { recursive: true });
const ARMSRC = fs.readFileSync(new URL('./armclip.js', import.meta.url), 'utf8');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
await swapAssets(p);
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.applyPhase('hers'));
await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play'; }, null, { timeout: 900000, polling: 300 });
await p.waitForTimeout(4000);
await p.evaluate(ARMSRC);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn{visibility:hidden !important}' }).catch(() => {});
log('takes on her', JSON.stringify(await p.evaluate((T) => { const P = window.__enc.stage.dbg.cast.cheryl; return T.map(t => [t, !!(P.acts && P.acts[t])]); }, TAKES)));
const res = [];
for (const take of TAKES) for (const tt of TS) {
  await p.evaluate(({ take, tt, AT }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl;
    window.__takeHold = () => { P.hidden = false; P.group.position.set(AT[0], 0, AT[1]); P.group.rotation.y = AT[2]; P.group.visible = true; if (P.acts && P.acts[take]) D.fn.pose(P, take, tt, false); P.group.updateWorldMatrix(true, true); }; }, { take, tt, AT });
  const head = await p.evaluate(() => { window.__takeHold(); const S = window.__enc.stage, P = S.dbg.cast.cheryl, v = new S.dbg.THREE.Vector3(); let h = null, hips = null;
    P.group.traverse(q => { if (q.isBone && /^(mixamorig:?)?Head$/.test(q.name)) h = q; if (q.isBone && /^(mixamorig:?)?Hips$/.test(q.name)) hips = q; });
    const r = {}; if (h) { h.getWorldPosition(v); r.head = [v.x, v.y, v.z]; } if (hips) { hips.getWorldPosition(v); r.hips = [v.x, v.y, v.z]; } return r; });
  for (const view of ['eye', 'top']) {
    await p.evaluate(({ view, EYE, head }) => { const H = head.head || [0, 1, 0], C = head.hips || H;
      const e = view === 'eye' ? EYE : [C[0] + 0.25, C[1] + 2.3, C[2] + 0.25], t = view === 'eye' ? H : C;
      const dx = t[0] - e[0], dy = t[1] - e[1], dz = t[2] - e[2];
      window.__lensHold = { e, ry: Math.atan2(-dx, -dz), px: Math.atan2(dy, Math.hypot(dx, dz)) }; }, { view, EYE, head });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__lensHold; window.__takeHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; if (++k >= 6) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/${take}-${tt.toFixed(2)}-${view}.png`, timeout: 240000 }); }
  const A = await p.evaluate(() => { try { window.__takeHold(); return window.__armclip(); } catch (e) { return 'ERR ' + e.message; } });
  const mine = Array.isArray(A) ? A.filter(q => /cheryl/.test(JSON.stringify(q))) : A;
  res.push({ take, t: tt, head, arms: mine }); log(take, tt, JSON.stringify(head), 'arms', JSON.stringify(mine).slice(0, 300));
}
fs.writeFileSync(OUT + '/lab.json', JSON.stringify(res, null, 1));
log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
