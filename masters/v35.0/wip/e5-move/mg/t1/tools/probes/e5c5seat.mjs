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
/* (CHAIRW=<k> [CHAIRAX=x|z]: the room's armchair drawn k times as wide on its own axis, to try a wider chair before it is
   built: her takes' knees spread wider than this chair's arms) */
/* (CHAIRS='sx,sy,sz,dz': the armchair's model scaled on its own three axes and moved dz on its own depth axis, the way
   b_world.js lays it: lower, shallower, its back's front kept where it was) */
if (process.env.CHAIRS) await p.evaluate(({ ROOM, v }) => { const E = window.__enc, o = E.scene.getObjectByName(ROOM + 'Chair');
  if (!o) return 'no chair'; let m = null; o.traverse(q => { if (!m && q.isMesh) m = q; });
  const t = o.children[0] || o; t.scale.x *= v[0]; t.scale.y *= v[1]; t.scale.z *= v[2]; t.position.z += v[3]; o.updateMatrixWorld(true); return [t.name || t.type, t.scale.toArray(), t.position.toArray()]; },
  { ROOM, v: process.env.CHAIRS.split(',').map(Number) }).then(r => console.log('chair reshaped', JSON.stringify(r)));
if (process.env.CHAIRW) await p.evaluate(({ ROOM, k, ax }) => { const E = window.__enc, o = E.scene.getObjectByName(ROOM + 'Chair');
  if (!o) return 'no chair'; o.scale[ax] *= k; o.updateMatrixWorld(true); return o.scale.toArray(); }, { ROOM, k: +process.env.CHAIRW, ax: process.env.CHAIRAX || 'x' }).then(r => console.log('chair scaled', JSON.stringify(r)));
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
/* (SOLVE=1: SEATED BY CONTACT, NOT BY "NO CROSSING": a take placed where nothing crosses can be floating in front of
   the chair (18 Dec 2026: every zero-crossing place found by the sweeps held her 20 to 30 cm out from its back, leaning on
   air). So the chair is read where she must touch it, by rays at its own mesh: its cushion's top (down at its middle) and
   its back's front (backward from there, a quarter metre over the cushion); her body is read where it must touch: her
   bottom (the lowest point of her skin within 18 cm of her hips, sideways) and her back (her rearmost point between her
   hips and 45 cm over them). She is lifted until her bottom is on the cushion and moved until her back is on the chair's
   back; then the crossings, her lowest point against the floor, and pictures from beside and in front) */
if (process.env.SOLVE) {
  const sol = await p.evaluate(({ ROOM, TAKE, TT }) => { const S = window.__enc.stage, D = S.dbg, T = D.THREE, P = D.cast.cheryl, R = D.rooms[ROOM], C = R.chairAt, ry = R.chairRy;
    const fx = Math.sin(ry), fz = Math.cos(ry), ch = window.__enc.scene.getObjectByName(ROOM + 'Chair');
    if (!ch) return { err: 'no chair' };
    ch.updateMatrixWorld(true);
    const rc = new T.Raycaster(); const hit = (o, d) => { rc.set(new T.Vector3(...o), new T.Vector3(...d).normalize()); rc.far = 3; const h = rc.intersectObject(ch, true); return h.length ? h[0].point : null; };
    const top = hit([C[0], 2.0, C[2]], [0, -1, 0]); if (!top) return { err: 'no cushion under the middle' };
    const back = hit([C[0], top.y + 0.25, C[2]], [-fx, 0, -fz]);
    const backF = back ? (back.x - C[0]) * fx + (back.z - C[2]) * fz : null;
    /* her, at no offset */
    P.hidden = false; P.group.position.set(C[0], 0, C[2]); P.group.rotation.y = ry; P.group.visible = true; D.fn.pose(P, TAKE, TT, true); P.group.updateMatrixWorld(true);
    const hips = new T.Vector3(); let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /hips/i.test(o.name)) hb = o; }); if (!hb) return { err: 'no hips bone' };
    hb.getWorldPosition(hips);
    let bottom = 9, rear = 9; const v = new T.Vector3(), hipF = (hips.x - C[0]) * fx + (hips.z - C[2]) * fz;
    P.group.traverse(m => { if (!m.isSkinnedMesh || !m.visible) return; m.skeleton.update(); const n = m.geometry.attributes.position.count;
      for (let i = 0; i < n; i += 2) { m.getVertexPosition(i, v); m.localToWorld(v);
        const dx = v.x - hips.x, dz = v.z - hips.z, side = Math.abs(dx * fz - dz * fx), fwd = (v.x - C[0]) * fx + (v.z - C[2]) * fz;
        /* (her bottom: under her hips, within 18 cm of them sideways AND 15 cm along the way she faces: not her feet) */
        if (side < 0.18 && Math.abs(fwd - hipF) < 0.15 && v.y < hips.y && v.y > hips.y - 0.3 && v.y < bottom) bottom = v.y;
        if (v.y > hips.y && v.y < hips.y + 0.45 && side < 0.2 && fwd < rear) rear = fwd; } });
    const dy = top.y - bottom, df = backF != null ? backF - rear : 0;
    return { top: +top.y.toFixed(3), backF: backF != null ? +backF.toFixed(3) : null, hipsY: +hips.y.toFixed(3), bottom: +bottom.toFixed(3), rear: +rear.toFixed(3), dy: +dy.toFixed(3), df: +df.toFixed(3) }; },
    { ROOM, TAKE, TT });
  log('solved', JSON.stringify(sol));
  if (sol.err) { await b.close(); process.exit(1); }
  const at = await POSE(sol.dy, sol.df); await held(4);
  const X = await p.evaluate(ANALYSE, [0.05, 1.6, 0.05, at.x, at.z]).catch(e => ({ pairs: [], err: String(e) }));
  const chair = (X.pairs || []).filter(q => /person/.test(q.a.label + ' ' + q.b.label) && new RegExp(ROOM + 'Chair').test(q.a.label + ' ' + q.b.label));
  const low = await p.evaluate(() => { const P = window.__enc.stage.dbg.cast.cheryl, V = P.group.position.constructor, v = new V(); let lo = 9;
    P.group.updateMatrixWorld(true); P.group.traverse(m => { if (!m.isSkinnedMesh || !m.visible) return; m.skeleton.update(); const n = m.geometry.attributes.position.count;
      for (let i = 0; i < n; i += 3) { m.getVertexPosition(i, v); m.localToWorld(v); if (v.y < lo) lo = v.y; } }); return +lo.toFixed(3); });
  log('seated: chair crossings', chair.reduce((s, q) => s + q.hits, 0), 'deepest', JSON.stringify(chair.map(q => q.at)).slice(0, 200), 'her lowest point (the floor is 0)', low);
  for (const [n, dx, dz, h] of [['side', 1.5, 0.1, 1.15], ['front', 0.25, 1.7, 1.3], ['above', 0.4, 0.6, 2.2]]) {
    await p.evaluate(({ at, dx, dz, h }) => { const s = Math.sin(at.ry), c = Math.cos(at.ry);
      const ex = at.x + s * dz + c * dx, ez = at.z + c * dz - s * dx, tx = at.x, ty = 0.6, tz = at.z;
      window.__spotHold = { e: [ex, h, ez], ry: Math.atan2(-(tx - ex), -(tz - ez)), px: Math.atan2(ty - h, Math.hypot(tx - ex, tz - ez)) }; const cam = window.__enc.camera; cam.fov = 50; cam.updateProjectionMatrix(); }, { at, dx, dz, h });
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__spotHold; window.__seatHold && window.__seatHold(); E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px;
      if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/solved-${n}.png`, timeout: 240000 }); log('shot', n);
  }
  log('errors', errs.length); await b.close(); process.exit(0);
}
/* (FIT=1, R38 of the finale, 21 Dec 2026: "She is still floating off the sofa or chair. Cant you move her into the chair more
   without her legs clipping into it?". THE CHAIR FITTED TO HER: her body is read at each moment of FITTS (the sleeping take's
   window: her bottom's rearmost point, and the rearmost point of her legs under the cushion's top, in front of her hips), the
   chair by rays (its cushion's top at its middle, its back's front a quarter metre over the cushion, its seat's front just
   under the cushion's top); she is moved back until her bottom is CLEAR_B behind... on the back's front, and where her legs
   would then go into the seat's front the chair is made shallower (its depth scaled about its back's front, so its back
   stays where it was) until its front stands CLEAR_L in front of... behind her legs; then the crossings, her seat on the
   cushion, and pictures from beside, in front and above. Prints `fit` {k, shift, df, dy} for the chapter) */
if (process.env.FIT) {
  const FITTS = (process.env.FITTS || '4.0,5.6,7.2').split(',').map(Number), CB = +(process.env.CLEAR_B || 0.01), CL = +(process.env.CLEAR_L || 0.015);
  const rd = await p.evaluate(({ ROOM, TAKE, FITTS }) => { const S = window.__enc.stage, D = S.dbg, T = D.THREE, P = D.cast.cheryl, R = D.rooms[ROOM], C = R.chairAt, ry = R.chairRy;
    const fx = Math.sin(ry), fz = Math.cos(ry), ch = window.__enc.scene.getObjectByName(ROOM + 'Chair');
    if (!ch) return { err: 'no chair' };
    ch.updateMatrixWorld(true);
    const rc = new T.Raycaster(); const hit = (o, d) => { rc.set(new T.Vector3(...o), new T.Vector3(...d).normalize()); rc.far = 3; const h = rc.intersectObject(ch, true); return h.length ? h[0].point : null; };
    const al = (v) => (v.x - C[0]) * fx + (v.z - C[2]) * fz;
    const top = hit([C[0], 2.0, C[2]], [0, -1, 0]); if (!top) return { err: 'no cushion under the middle' };
    const back = hit([C[0], top.y + 0.25, C[2]], [-fx, 0, -fz]);
    const seatF = hit([C[0] + fx * 1.2, top.y - 0.03, C[2] + fz * 1.2], [-fx, 0, -fz]);
    const baseF = hit([C[0] + fx * 1.2, 0.2, C[2] + fz * 1.2], [-fx, 0, -fz]);
    const m = ch.children[0];
    const out = { top: +top.y.toFixed(3), backF: back ? +al(back).toFixed(3) : null, seatF: seatF ? +al(seatF).toFixed(3) : null, baseF: baseF ? +al(baseF).toFixed(3) : null,
                  mz: m ? +m.position.z.toFixed(4) : null, msz: m ? +m.scale.z.toFixed(4) : null, body: [] };
    for (const tt of FITTS) {
      P.hidden = false; P.group.position.set(C[0], 0, C[2]); P.group.rotation.y = ry; P.group.visible = true; D.fn.pose(P, TAKE, tt, true); P.group.updateMatrixWorld(true);
      let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /hips/i.test(o.name)) hb = o; }); if (!hb) return { err: 'no hips bone' };
      const hips = new T.Vector3(); hb.getWorldPosition(hips); const hA = al(hips);
      const v = new T.Vector3(); let bottom = 9, rearB = 9, calf = 9, calfY = null;
      const pts = [];
      P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; o.skeleton.update(); const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i += 2) { o.getVertexPosition(i, v); o.localToWorld(v); pts.push([v.x, v.y, v.z]); } });
      for (const q of pts) { const side = Math.abs((q[0] - hips.x) * fz - (q[2] - hips.z) * fx), a = (q[0] - C[0]) * fx + (q[2] - C[2]) * fz;
        if (side < 0.15 && a < hA + 0.04 && a > hA - 0.25 && q[1] < hips.y && q[1] > hips.y - 0.35 && q[1] < bottom) bottom = q[1]; }
      for (const q of pts) { const side = Math.abs((q[0] - hips.x) * fz - (q[2] - hips.z) * fx), a = (q[0] - C[0]) * fx + (q[2] - C[2]) * fz;
        if (side < 0.2 && q[1] < hips.y && q[1] > bottom - 0.005 && q[1] < bottom + 0.15 && a < hA + 0.04 && a < rearB) rearB = a;
        /* (her legs under the cushion's top, in front of her hips: what would go into the seat's front) */
        if (q[1] > 0.1 && q[1] < top.y - 0.01 && a > hA + 0.05 && a < calf) { calf = a; calfY = q[1]; } }
      out.body.push({ tt, hipsA: +hA.toFixed(3), hipsY: +hips.y.toFixed(3), bottom: +bottom.toFixed(3), rearB: +rearB.toFixed(3), calf: +calf.toFixed(3), calfY: calfY != null ? +calfY.toFixed(3) : null });
    }
    return out; }, { ROOM, TAKE, FITTS });
  log('read', JSON.stringify(rd));
  if (rd.err) { await b.close(); process.exit(1); }
  /* her move: her bottom's rearmost CB in front of the back's front, the same for every moment (the worst moment rules) */
  const shift = Math.min(...rd.body.map(q => rd.backF + CB - q.rearB));
  const dy = +(rd.top - Math.min(...rd.body.map(q => q.bottom))).toFixed(3);
  /* her legs then stand at calf + shift; the seat's front must be CL behind the nearest of them */
  const legs = Math.min(...rd.body.map(q => q.calf)) + shift, want = legs - CL;
  const front = Math.max(rd.seatF != null ? rd.seatF : -9, rd.baseF != null ? rd.baseF : -9);
  let k = 1; if (front > want) k = (want - rd.backF) / (front - rd.backF);
  /* the depth scaled about the back's front: in the model's own frame its depth runs along the chair's facing (its front at +z) */
  const mzNew = rd.mz + (1 - k) * (rd.backF - rd.mz);
  const fit = { k: +k.toFixed(4), msz: +(rd.msz * k).toFixed(4), mz: +mzNew.toFixed(4), df: +shift.toFixed(3), dy, legs: +legs.toFixed(3), front: +front.toFixed(3), want: +want.toFixed(3) };
  log('fit', JSON.stringify(fit));
  await p.evaluate(({ ROOM, k, mz }) => { const o = window.__enc.scene.getObjectByName(ROOM + 'Chair'), m = o && o.children[0]; if (!m) return; m.scale.z *= k; m.position.z = mz; o.updateMatrixWorld(true); }, { ROOM, k, mz: mzNew });
  const res = [];
  for (const tt of FITTS) {
    await p.evaluate((tt) => { window.__fitT = tt; }, tt);
    const at = await p.evaluate(({ ROOM, TAKE, dy, df }) => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, R = D.rooms[ROOM];
      const C = R.chairAt, ry = R.chairRy, x = C[0] + Math.sin(ry) * df, z = C[2] + Math.cos(ry) * df;
      window.__seatHold = () => { P.hidden = false; P.group.position.set(x, dy, z); P.group.rotation.y = ry; P.group.visible = true; if (P.acts && P.acts[TAKE]) D.fn.pose(P, TAKE, window.__fitT, true); };
      window.__seatHold(); P.group.updateMatrixWorld(true);
      if (!window.__spotHold) { const ex = x + Math.sin(ry) * 1.6, ez = z + Math.cos(ry) * 1.6; window.__spotHold = { e: [ex, 1.25, ez], ry: Math.atan2(-(x - ex), -(z - ez)), px: -0.25 }; }
      return { x, z, ry }; }, { ROOM, TAKE, dy, df: shift });
    await held(4);
    const X = await p.evaluate(ANALYSE, [0.05, 1.6, 0.05, at.x, at.z]).catch(e => ({ pairs: [], err: String(e) }));
    const chair = (X.pairs || []).filter(q => /person/.test(q.a.label + ' ' + q.b.label) && new RegExp(ROOM + 'Chair').test(q.a.label + ' ' + q.b.label));
    res.push({ tt, hits: chair.reduce((s2, q) => s2 + q.hits, 0), ext: chair.map(q => q.at.map(a2 => a2.map(x => +x.toFixed(2)))) });
    log('fitted at', tt, 'chair hits', res[res.length - 1].hits, JSON.stringify(res[res.length - 1].ext).slice(0, 200));
    if (tt === FITTS[Math.floor(FITTS.length / 2)]) for (const [n, dx, dz, h] of [['side', 1.5, 0.1, 1.0], ['front', 0.25, 1.7, 1.3], ['behind', 0.15, -0.6, 1.7]]) {
      await p.evaluate(({ at, dx, dz, h }) => { const s3 = Math.sin(at.ry), c3 = Math.cos(at.ry);
        const ex = at.x + s3 * dz + c3 * dx, ez = at.z + c3 * dz - s3 * dx, tx = at.x, ty = 0.6, tz = at.z;
        window.__spotHold = { e: [ex, h, ez], ry: Math.atan2(-(tx - ex), -(tz - ez)), px: Math.atan2(ty - h, Math.hypot(tx - ex, tz - ez)) }; const cam = window.__enc.camera; cam.fov = 50; cam.updateProjectionMatrix(); }, { at, dx, dz, h });
      await held(8);
      await p.screenshot({ path: `${OUT}/fit-${n}.png`, timeout: 240000 }); log('shot', n);
    }
  }
  fs.writeFileSync(OUT + '/fit.json', JSON.stringify({ read: rd, fit, res }, null, 1));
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
  /* (R24 of the finale: "so she doesn't clip nor float". HER BOTTOM ON THE CUSHION, measured: her buttocks are the skin
     BEHIND her hip joint's line (up to 20 cm behind it, 4 cm before it), within 15 cm of it sideways and under it; the part
     within 2 cm of its own lowest point is her seat. (The first cut of this measure took the skin up to 15 cm IN FRONT of the
     joint: in her doze her calves are tucked up under her thighs there, so it read her calves, 11 cm under her buttocks, as
     her bottom.) From over each point of her seat a ray goes down at the chair alone, and the cushion's top found there is
     held against the point: `sup` the share of her seat with the chair under it, `gap` the middle of how far her seat stands
     over it (under 0: sunk into it), `lo` and `hi` the least and the most) */
  const seatGap = await p.evaluate(({ ROOM }) => { const S = window.__enc.stage, D = S.dbg, T = D.THREE, P = D.cast.cheryl, ch = window.__enc.scene.getObjectByName(ROOM + 'Chair');
    if (!ch) return null; ch.updateMatrixWorld(true); P.group.updateMatrixWorld(true);
    const ry = P.group.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry); let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /hips/i.test(o.name)) hb = o; });
    if (!hb) return null; const hips = new T.Vector3(); hb.getWorldPosition(hips);
    const v = new T.Vector3(), pts = [];
    P.group.traverse(m => { if (!m.isSkinnedMesh || !m.visible) return; m.skeleton.update(); const n = m.geometry.attributes.position.count;
      for (let i = 0; i < n; i += 2) { m.getVertexPosition(i, v); m.localToWorld(v); const dx = v.x - hips.x, dz = v.z - hips.z;
        const along = dx * fx + dz * fz; if (Math.abs(dx * fz - dz * fx) < 0.15 && along < 0.04 && along > -0.2 && v.y < hips.y && v.y > hips.y - 0.35) pts.push(v.clone()); } });
    if (!pts.length) return null; const bot = Math.min(...pts.map(q => q.y)), seat = pts.filter(q => q.y < bot + 0.02);
    const rc = new T.Raycaster(), down = new T.Vector3(0, -1, 0), gaps = []; let under = 0;
    for (let i = 0; i < seat.length; i += Math.max(1, Math.floor(seat.length / 240))) { const q = seat[i];
      rc.set(new T.Vector3(q.x, hips.y + 0.05, q.z), down); rc.far = 1.2; const h = rc.intersectObject(ch, true);
      if (h.length) { under++; gaps.push(q.y - h[0].point.y); } else gaps.push(null); }
    const g = gaps.filter(x => x != null).sort((a, b) => a - b), n = gaps.length;
    return { bottom: +bot.toFixed(3), sup: +(under / n).toFixed(2), gap: g.length ? +g[Math.floor(g.length / 2)].toFixed(3) : null,
      lo: g.length ? +g[0].toFixed(3) : null, hi: g.length ? +g[g.length - 1].toFixed(3) : null, n }; }, { ROOM });
  const row = { df, dy, seat: seatGap, hits: chair.reduce((s, q) => s + q.hits, 0), pairs: chair.length, ext: chair.map(q => q.at.map(a => a.map(x => +x.toFixed(2)))), other: mine.filter(q => !chair.includes(q)).map(q => [q.a.label.slice(0, 40), q.b.label.slice(0, 40), q.hits]), lowest: low };
  res.push(row); log('df', df, 'dy', dy, 'chair hits', row.hits, 'lowest point', low, 'her seat', JSON.stringify(seatGap), row.other.length ? 'other ' + JSON.stringify(row.other).slice(0, 160) : '');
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
