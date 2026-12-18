/* e5c5seat.mjs (v33.0, R12) · CHERYL IN AN ARMCHAIR, SEATED ON HER POSED SKIN (CLAUDE.md, v16.8: "Seat a sitter on his posed
   skin"; v26.3, "Feet on the ground are MEASURED too"): she is posed in a seated take at a room's armchair (its chairAt and
   chairRy, as the films stand her: c_yfilm.js standF), lifted by DY and moved along the way the chair faces by DF, and at
   each offset clipscan's own measure (its ANALYSE) is read round the chair: her crossings with the chair (how many, how
   deep); then her lowest point and where her feet are against the floor. The best offset photographed full size from in
   front, from her side and from above (OUT/seat-*.png), a phone's 390 x 844 at two pixels a point.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [ROOM=r1203] [TAKE=Asleep_Chair] [T=2] [DYS=0,0.05,...] [DFS=0,0.05,...] OUT=<dir>
       node tools/probes/e5c5seat.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const ROOM = process.env.ROOM || 'r1203', TAKE = process.env.TAKE || 'Asleep_Chair', TT = +(process.env.T || 2);
const DYS = (process.env.DYS || '0,0.04,0.08,0.12,0.16,0.2').split(',').map(Number), DFS = (process.env.DFS || '0,0.06,0.12').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/e5c5seat'; fs.mkdirSync(OUT, { recursive: true });
const CS = fs.readFileSync(new URL('./clipscan.mjs', import.meta.url), 'utf8'), A0 = CS.indexOf('const ANALYSE = '), A1 = CS.indexOf('\n};\n', A0);
const ANALYSE = (0, eval)('(' + CS.slice(A0 + 'const ANALYSE = '.length, A1 + 2) + ')');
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
await p.evaluate(() => window.__enc.stage.applyPhase('hers:n'));
await p.waitForTimeout(5000);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn{visibility:hidden !important}' }).catch(() => {});
/* her posed at an offset, held there every frame (the play's own frame would put her back) */
const POSE = async (dy, df) => p.evaluate(({ ROOM, TAKE, TT, dy, df }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, R = D.rooms[ROOM];
  const C = R.chairAt, ry = R.chairRy, x = C[0] + Math.sin(ry) * df, z = C[2] + Math.cos(ry) * df;
  window.__seatHold = () => { P.hidden = false; P.group.position.set(x, dy, z); P.group.rotation.y = ry; P.group.visible = true; if (P.acts && P.acts[TAKE]) D.fn.pose(P, TAKE, TT, true); };
  window.__seatHold(); P.group.updateMatrixWorld(true);
  /* (the lens stood in the chair's own room, 1.6 m before her: the world draws only the place the lens is in, b_world.js worldTick) */
  if (!window.__spotHold) { const ex = x + Math.sin(ry) * 1.6, ez = z + Math.cos(ry) * 1.6; window.__spotHold = { e: [ex, 1.25, ez], ry: Math.atan2(-(x - ex), -(z - ez)), px: -0.25 }; }
  return { x, z, ry }; }, { ROOM, TAKE, TT, dy, df });
const held = (n = 6) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__seatHold && window.__seatHold();
  if (H) { E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; } if (++k >= n) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }), n);
/* (VIEWS=1: the take as the films stand it (dy 0, no offset), photographed from the two films' own eyes: glimpse 2's
   (from the room's entry, c_yfilm.js picGlimpse n 2) and ending C's after (from the room's middle, endPic): phone shape) */
if (process.env.VIEWS) {
  for (const [vn, eyeF, fov] of [['glimpse2', 'g2', 48], ['endC-after', 'ca', 56]]) {
    await p.evaluate(({ ROOM, TAKE, eyeF, fov }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, R = D.rooms[ROOM], C = R.chairAt, ry = R.chairRy;
      window.__seatHold = () => { P.hidden = false; P.group.position.set(C[0], 0, C[2]); P.group.rotation.y = ry; P.group.visible = true; if (P.acts && P.acts[TAKE]) D.fn.pose(P, TAKE, 2, true); };
      const e = eyeF === 'g2' ? [R.X(1.0), 1.62, R.Z(R.W * 0.45)] : [R.X(3.2), 1.62, R.Z(1.6)], t = [C[0], 0.8, C[2]];
      window.__spotHold = { e, ry: Math.atan2(-(t[0] - e[0]), -(t[2] - e[2])), px: Math.atan2(t[1] - e[1], Math.hypot(t[0] - e[0], t[2] - e[2])) };
      const cam = window.__enc.camera; cam.fov = fov; cam.updateProjectionMatrix(); }, { ROOM, TAKE, eyeF, fov });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__seatHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/view-${vn}.png`, timeout: 240000 }); log('shot', vn);
  }
  log('errors', errs.length); await b.close(); process.exit(0);
}
/* (LENSES='name@e,y,d>dx,y,dz,fov;...': HER ASLEEP AS THE FILMS LAY HER (stage.dbg.fn.doze: her seat's numbers and her head's
   laying from stage.dbg.seat; LOOK='f,l,u,reach' laid over them for this run, DOZE='dy,df' likewise), photographed from each
   lens: its eye in the room's own frame as the films write it (R.X(e), y, R.Z(d)), looking at a point given from the chair
   (its place + dx, dz; y the height), with the lens's own angle: the shots of glimpse 2 and ending C's last, tried before
   they are written) */
if (process.env.LENSES) {
  /* (a target written 'r' first is in the room's own frame too: 'r3.0,0.9,1.0,60', e, y, d, the angle) */
  const LS = process.env.LENSES.split(';').filter(Boolean).map(q => { const [n, r] = q.split('@'); const [e, t] = r.split('>'); const room = t[0] === 'r';
    const tt = (room ? t.slice(1) : t).split(',').map(Number); return { n, e: e.split(',').map(Number), t: tt.slice(0, 3), fov: tt[3] || 50, room }; });
  for (const l of LS) {
    await p.evaluate(({ ROOM, l, LOOK, DOZE, TT }) => { const S = window.__enc.stage, D = S.dbg, R = D.rooms[ROOM], C = R.chairAt;
      if (LOOK) D.seat.dozeLook = LOOK.split(',').map(Number);
      if (DOZE) { const [dy, df] = DOZE.split(',').map(Number); D.seat.dozeDy = dy; D.seat.dozeDf = df; }
      window.__seatHold = () => D.fn.doze(C, R.chairRy, TT);
      const e = [R.X(l.e[0]), l.e[1], R.Z(l.e[2])], t = l.room ? [R.X(l.t[0]), l.t[1], R.Z(l.t[2])] : [C[0] + l.t[0], l.t[1], C[2] + l.t[2]];
      window.__spotHold = { e, ry: Math.atan2(-(t[0] - e[0]), -(t[2] - e[2])), px: Math.atan2(t[1] - e[1], Math.hypot(t[0] - e[0], t[2] - e[2])), fov: l.fov }; },
      { ROOM, l, LOOK: process.env.LOOK || '', DOZE: process.env.DOZE || '', TT });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold, cam = E.camera; window.__seatHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; cam.fov = H.fov; cam.updateProjectionMatrix();
      if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/lens-${l.n}.png`, timeout: 240000 }); log('shot', l.n);
  }
  log('errors', errs.length); await b.close(); process.exit(0);
}
/* (TS=<times>: only pictures from in front at each moment of the take, at DYS[0] and DFS[0]: what the take does over its length) */
if (process.env.TS) {
  for (const tt of process.env.TS.split(',').map(Number)) {
    await p.evaluate((tt) => { window.__seatT = tt; }, tt);
    const at = await p.evaluate(({ ROOM, TAKE, dy, df }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, R = D.rooms[ROOM];
      const C = R.chairAt, ry = R.chairRy, x = C[0] + Math.sin(ry) * df, z = C[2] + Math.cos(ry) * df;
      window.__seatHold = () => { P.hidden = false; P.group.position.set(x, dy, z); P.group.rotation.y = ry; P.group.visible = true; if (P.acts && P.acts[TAKE]) D.fn.pose(P, TAKE, window.__seatT, true); };
      const ex = x + Math.sin(ry) * 1.6, ez = z + Math.cos(ry) * 1.6; window.__spotHold = { e: [ex, 1.25, ez], ry: Math.atan2(-(x - ex), -(z - ez)), px: -0.28 };
      const cam = window.__enc.camera; cam.fov = 50; cam.updateProjectionMatrix(); return { x, z, ry }; }, { ROOM, TAKE, dy: DYS[0], df: DFS[0] });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__seatHold();
      E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px; if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/take-${TAKE}-${tt}.png`, timeout: 240000 }); log('shot', TAKE, tt);
  }
  log('errors', errs.length); await b.close(); process.exit(0);
}
const res = [];
for (const df of DFS) for (const dy of DYS) {
  const at = await POSE(dy, df); await held(4);
  const X = await p.evaluate(ANALYSE, [0.05, 1.6, 0.05, at.x, at.z]).catch(e => ({ pairs: [], err: String(e) }));
  const mine = (X.pairs || []).filter(q => /person/.test(q.a.label + ' ' + q.b.label));
  const chair = mine.filter(q => new RegExp(ROOM + 'Chair').test(q.a.label + ' ' + q.b.label));
  const low = await p.evaluate(() => { const P = window.__enc.stage.dbg.cast.cheryl, V = P.group.position.constructor, v = new V(); let lo = 9, feet = [];
    P.group.updateMatrixWorld(true); P.group.traverse(m => { if (!m.isSkinnedMesh || !m.visible) return; m.skeleton.update(); const n = m.geometry.attributes.position.count;
      for (let i = 0; i < n; i += 3) { m.getVertexPosition(i, v); m.localToWorld(v); if (v.y < lo) lo = v.y; } }); return +lo.toFixed(3); });
  const row = { df, dy, hits: chair.reduce((s, q) => s + q.hits, 0), pairs: chair.length, ext: chair.map(q => q.at.map(a => a.map(x => +x.toFixed(2)))), other: mine.filter(q => !chair.includes(q)).map(q => [q.a.label.slice(0, 40), q.b.label.slice(0, 40), q.hits]), lowest: low };
  res.push(row); log('df', df, 'dy', dy, 'chair hits', row.hits, 'lowest point', low, row.other.length ? 'other ' + JSON.stringify(row.other).slice(0, 160) : '');
}
fs.writeFileSync(OUT + '/seat.json', JSON.stringify(res, null, 1));
/* the best: fewest hits with her lowest point not under the floor; ties to the smallest lift */
const ok = res.filter(r => r.lowest > -0.01); const best = (ok.length ? ok : res).slice().sort((a, b) => a.hits - b.hits || a.dy - b.dy)[0];
log('best', JSON.stringify(best).slice(0, 300));
const at = await POSE(best.dy, best.df);
for (const [n, dx, dz, h] of [['front', 0, 1.6, 1.25], ['side', 1.6, 0, 1.0], ['above', 0.3, 0.5, 2.4]]) {
  await p.evaluate(({ at, dx, dz, h }) => { const E = window.__enc, Y = E.yaw, P = E.pitch, cam = E.camera, s = Math.sin(at.ry), c = Math.cos(at.ry);
    /* in the chair's own frame: forward (the way she faces) and to her side */
    const ex = at.x + s * dz + c * dx, ez = at.z + c * dz - s * dx, tx = at.x, ty = 0.65, tz = at.z;
    window.__spotHold = { e: [ex, h, ez], ry: Math.atan2(-(tx - ex), -(tz - ez)), px: Math.atan2(ty - h, Math.hypot(tx - ex, tz - ez)) }; cam.fov = 50; cam.updateProjectionMatrix(); }, { at, dx, dz, h });
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__seatHold && window.__seatHold(); E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px;
    if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  await p.screenshot({ path: `${OUT}/seat-${n}.png`, timeout: 240000 }); log('shot', n);
}
log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
