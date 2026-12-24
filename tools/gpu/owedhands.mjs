/* owedhands.mjs · DARREN'S HANDS WHILE HE IS TAKEN, LOOKED AT (24 Dec 2026, for tools/gpu/owed.sh; the check owed since R30 of docs/V30.0-E5C2-PLAN.md: "His hands are clipping through his legs"). Episode 5 chapter 2 opened to play and its phase KEEP HIM SAFE laid (his
   take Taken2 held as the game holds it); three pictures at 1,350 x 1,650, the page's words hidden: `stand`, what a player standing beside his table sees, by the game's own lens; `left` and `right`, each of his hands from close by, by a narrow lens (never a picture
   enlarged). In numbers beside each hand: its wrist's bend, its elbow, how far its joint is from the line of each thigh, over the bench's top and before the bench's front. The skin's own depths are tools/probes/e5c2bench.mjs HANDS=1's.
     ENC_DIST=<build> CHROMIUM_PATH=... OUT=<folder> node tools/gpu/owedhands.mjs */
import { chromium } from 'playwright'; import fs from 'node:fs'; import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/owedhands'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH), p = await (await b.newContext({ viewport: { width: 900, height: 1100 }, deviceScaleFactor: 1.5 })).newPage(), errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click()); await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 300000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('safe'));
await p.waitForFunction(() => { const E = window.__enc, C = E.stage.dbg.cast; return E.getState() === 'play' && C && C.darren && C.darren.ready; }, null, { timeout: 300000, polling: 300 });
await p.addStyleTag({ content: '#hud, #objective, #stats, .soundBtn, #hint, #stick, #reticle, #caption, #sub, .cBtn, #event, #hotmarks, #waypoint, #interact { visibility: hidden !important; }' });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await frames(20); await p.waitForTimeout(3000);
/* (the eye rides the floor in play, so the floor is told to stand under the eye wanted: tools/probes/e5c2throat.mjs's way) */
const lens = (name) => p.evaluate((name) => { const E = window.__enc, S = E.stage, P = S.dbg.cast.darren, V = P.group.position.constructor, B = {}; P.group.updateMatrixWorld(true);
  P.group.traverse(o => { if (o.isBone) { const n = o.name.replace(/^mixamorig:?/, ''); if (!B[n]) B[n] = o; } }); const at = (n) => B[n] ? B[n].getWorldPosition(new V()) : new V();
  const L = at('LeftHand'), R = at('RightHand'), H = name === 'left' ? L : R, out = H.z > (L.z + R.z) / 2 ? 1 : -1;
  const eye = name === 'stand' ? new V(1.3, 1.62, P.group.position.z + 1.05) : new V(H.x - 0.55, H.y + 0.4, H.z + out * 0.75), to = name === 'stand' ? L.clone().add(R).multiplyScalar(0.5).add(new V(0, 0.2, 0)) : H;
  if (!S.__g0) S.__g0 = S.groundAt; S.groundAt = () => eye.y - 1.62; const d = to.clone().sub(eye); E.yaw.position.copy(eye); E.yaw.rotation.y = Math.atan2(-d.x, -d.z); E.pitch.rotation.x = Math.atan2(d.y, Math.hypot(d.x, d.z));
  const cam = E.pitch.children.find(o => o.isCamera); cam.fov = name === 'stand' ? 72 : 38; cam.updateProjectionMatrix();
  const seg = (q, a, c) => { const ac = c.clone().sub(a), t = Math.max(0, Math.min(1, q.clone().sub(a).dot(ac) / ac.lengthSq())); return q.distanceTo(a.clone().addScaledVector(ac, t)); }, cm = (x) => +(x * 100).toFixed(1), dg = (x) => +(x * 57.2958).toFixed(0);
  const r = { take: P.cur, second: P.acts[P.cur] ? +P.acts[P.cur].time.toFixed(2) : null, level: P.lv.map((q, i) => q && q[0] && q[0].visible ? i : -1).filter(i => i >= 0), eye: eye.toArray().map(x => +x.toFixed(2)) };
  for (const s of ['Left', 'Right']) { const h = at(s + 'Hand'), f = at(s + 'ForeArm'), u = at(s + 'Arm'), o = s === 'Left' ? 'Right' : 'Left', q = B[s + 'Hand'].getWorldQuaternion(B[s + 'Hand'].quaternion.clone());
    r[s] = { hand: h.toArray().map(x => +x.toFixed(3)), wristBend: dg(h.clone().sub(f).normalize().angleTo(new V(0, 1, 0).applyQuaternion(q).normalize())), elbowBend: 180 - dg(u.clone().sub(f).angleTo(h.clone().sub(f))),
      cmFromOwnThighLine: cm(seg(h, at(s + 'UpLeg'), at(s + 'Leg'))), cmFromOtherThighLine: cm(seg(h, at(o + 'UpLeg'), at(o + 'Leg'))), cmOverBenchTop: cm(h.y - S.plan.BENCH.seat), cmBeforeBenchFront: cm(S.plan.BENCH.x0 - h.x) }; }
  return r; }, name);
for (const name of ['stand', 'left', 'right']) { await lens(name); await frames(8); await p.waitForTimeout(700); const r = await lens(name); await frames(3); await p.screenshot({ path: OUT + '/darren-hands-' + name + '.png' }); console.log('HANDS', name, JSON.stringify(r)); }
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 10)) console.log(' ', e); await b.close(); process.exit(errs.length ? 1 : 0);
