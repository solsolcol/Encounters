/* v29.0 · R26/R33: HOW MUCH OF A ROBED BODY'S LEGS A LENS SEES, AT EVERY FRAME OF A FILM (Chad, 30 Nov 2026: "as pho walked
   up the stairs, his legs clipped out of his robes ... It is so obvious i cannot believe it passed right by you"; "Are you
   sure your frame viewing approach even works?"). tools/probes/robecross.mjs counts leg edges THROUGH the robe, and counted
   none on the build he saw it on: what he saw was his legs SHOWN (the back hem lifted to the knees, the calves bare under
   it), which crosses no cloth. This reads what the lens sees.
   At each moment the film is sought (every picture of a film is a function of its clock) and the body is skinned on the
   CPU exactly as the GPU skins it (SkinnedMesh.getVertexPosition), at the level it draws now (P.lvNow). Each point is a
   LEG's (skinned most to a thigh, shin or foot bone, or the grafted legs' LegGraftUp/Low) or not. A leg point is SEEN when
   it is inside the lens's view, between the film's black bars (#barTop, #barBot, as they stand), and no triangle of the same body that is not all leg covers it on the screen nearer the
   lens (a z-test against the body's own cloth, arms and hands: each covering triangle found by its box on a grid of the
   screen, tested by its projection and its depth, interpolated as the GPU does, 1/w linear). A seen point's HEIGHT ON THE
   LEG: 0 at the ankle, 1 at the knee, 2 at the hip joint, along that leg's own bones as posed. Prints each moment's highest
   seen point on each leg and how many seen points stand above `LIMIT`, the stretches with any, the most; writes JSON.
     ENC_DIST=<snap> CHROMIUM_PATH=/opt/pw-browsers/chromium [FROM=s] [UNTIL=s] [STEP=0.0333] [WHO=phoStand] [LIMIT=0.75]
       [LENS='[x,y,z,lx,ly,lz,fov]'] [W=195] [H=422] [CHFILE=<e5c1.js>] [OUT=dir] sh tools/bslot.sh node tools/probes/robeshow.mjs
   (W and H: the window, a phone's shape at half its size by default: the lens is the same at the same shape, the read is in
   the screen's own -1..1, and a phone draws two pixels a point, so a full-size window drew 780 x 1688 every frame in a
   GPU-less box: 9 s a moment. `at` is in the window's points: twice them on a 390 x 844 picture)
   (the opening film, reached as a player reaches it, by Start). LENS: a fixed lens of the probe's own (where it stands, the
   point it looks at, its vertical angle) in place of the film's, to read the cloth where a lens COULD see it, not only
   where the film's does: a camera that hides a fault has not mended it.
   PROOF (R33's rule: "a check must catch the fault he saw"): on build 5 (the build he saw it on) over the climb, through the
   film's own lens, it must report his calves seen up toward the knee where the pictures show it; then the fixed build. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), STEP = +(process.env.STEP || 1 / 30), WHO = process.env.WHO || 'phoStand';
const LIMIT = +(process.env.LIMIT || 0.75), LENS = process.env.LENS ? JSON.parse(process.env.LENS) : null, VW = +(process.env.W || 195), VH = +(process.env.H || 422);
const OUT = process.env.OUT || '/tmp/robeshow'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1, hasTouch: true, isMobile: VW < VH });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n = 2) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
/* (CHFILE: a scratch chapter file served in place of the build's own, as the lab and the films' probe serve it) */
if (process.env.CHFILE) { const CHSRC = fs.readFileSync(process.env.CHFILE, 'utf8');
  await p.route(new RegExp('/assets/e5c1\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC })); }
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => { try { return window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2; } catch { return false; } }, null, { timeout: 1500000, polling: 250 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
await p.evaluate(() => {
  window.__rsCache = new WeakMap();
  window.__robeShow = function (who, lens) {
    const E = window.__enc, S = E.stage, F = S.films || {}, PP = F.people ? F.people() : {}, P = PP[who]; if (!P || !P.lv) return { err: 'no ' + who };
    const lv = P.lvNow >= 0 && P.lv[P.lvNow] ? P.lvNow : 1, L = (P.lv[lv] || []).filter(q => q && q.isSkinnedMesh && q.skeleton);
    let shown = P.group.visible; for (let a = P.group.parent; a && shown; a = a.parent) if (!a.visible) shown = false;
    if (!shown || !L.length) return { shown: false };
    const cam0 = E.camera, V = cam0.position.constructor, v = new V();
    /* (the lens: the film's own as it stands this frame, or the probe's: a copy, so the film's is never touched) */
    let cam = cam0;
    if (lens) { cam = cam0.clone(); cam.aspect = innerWidth / innerHeight; cam.position.set(lens[0], lens[1], lens[2]); cam.up.set(0, 1, 0); cam.lookAt(lens[3], lens[4], lens[5]); cam.fov = lens[6];
      cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); }
    else cam0.updateMatrixWorld(true);
    const VM = cam.matrixWorldInverse.elements, PM = cam.projectionMatrix.elements;
    /* (a film's black bars hide the top and the bottom of the picture: a point under one is not seen) */
    const bar = (id) => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return r.height > 0.5 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' ? r : null; };
    const bt = bar('barTop'), bb = bar('barBot'), yHi = bt && bt.bottom > 0 ? 1 - 2 * Math.min(innerHeight, bt.bottom) / innerHeight : 1, yLo = bb && bb.top < innerHeight ? 1 - 2 * Math.max(0, bb.top) / innerHeight : -1;
    const legRe = /^(Left|Right)(UpLeg|Leg|Foot|ToeBase|Toe_End|LegGraftUp|LegGraftLow)$/;
    const bone = (n) => { for (const k of [n, 'mixamorig:' + n, 'mixamorig' + n]) if (P.bone[k]) return P.bone[k]; return null; };
    const pos = (b0) => b0 ? b0.getWorldPosition(new V()) : null;
    P.group.updateWorldMatrix(true, true);
    const LEG = {}; for (const sd of ['Left', 'Right']) {
      const hip = pos(bone(sd + 'LegGraftUp') || bone(sd + 'UpLeg')), knee = pos(bone(sd + 'LegGraftLow') || bone(sd + 'Leg')), ank = pos(bone(sd + 'Foot'));
      LEG[sd] = hip && knee && ank ? { hip, knee, ank } : null; }
    const heightOn = (sd, w) => { const G = LEG[sd]; if (!G) return null;
      const s = G.knee.clone().sub(G.ank), t = Math.max(-1, w.clone().sub(G.ank).dot(s) / s.lengthSq());
      if (t <= 1) return t;
      const u = G.hip.clone().sub(G.knee); return 1 + Math.min(1.5, w.clone().sub(G.knee).dot(u) / u.lengthSq()); };
    /* (every point of every skin drawn: its place in the world, then on the screen) */
    const all = [];
    for (const m of L) {
      m.updateWorldMatrix(true, false); m.skeleton.update();
      const g = m.geometry, ps = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, ix = g.index; if (!ps || !si || !sw || !ix) continue;
      const n = ps.count; let K = window.__rsCache.get(g);
      if (!K) { const nm = m.skeleton.bones.map(bn => bn.name.replace(/^mixamorig:?/, '')), leg = new Uint8Array(n), side = new Uint8Array(n);
        for (let i = 0; i < n; i++) { let best = -1, bw = 0; for (let j = 0; j < 4; j++) { const w = sw.getComponent(i, j); if (w > bw) { bw = w; best = si.getComponent(i, j); } }
          const s = nm[best] || ''; if (legRe.test(s)) { leg[i] = 1; side[i] = s.startsWith('Left') ? 1 : 2; } }
        K = { leg, side, W: new Float32Array(n * 3), X: new Float32Array(n), Y: new Float32Array(n), Dd: new Float32Array(n), inF: new Uint8Array(n) }; window.__rsCache.set(g, K); }
      const { leg, side, W, X, Y, Dd, inF } = K;
      for (let i = 0; i < n; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); W[3 * i] = v.x; W[3 * i + 1] = v.y; W[3 * i + 2] = v.z;
        const vx = VM[0] * v.x + VM[4] * v.y + VM[8] * v.z + VM[12], vy = VM[1] * v.x + VM[5] * v.y + VM[9] * v.z + VM[13], vz = VM[2] * v.x + VM[6] * v.y + VM[10] * v.z + VM[14];
        const cx = PM[0] * vx + PM[4] * vy + PM[8] * vz + PM[12], cy = PM[1] * vx + PM[5] * vy + PM[9] * vz + PM[13], cw = PM[3] * vx + PM[7] * vy + PM[11] * vz + PM[15];
        Dd[i] = -vz; if (cw > 1e-4) { X[i] = cx / cw; Y[i] = cy / cw; inF[i] = (Dd[i] > cam.near && X[i] >= -1 && X[i] <= 1 && Y[i] >= yLo && Y[i] <= yHi) ? 1 : 0; } else { X[i] = NaN; Y[i] = NaN; inF[i] = 0; } }
      all.push({ m, n, leg, side, W, X, Y, Dd, inF, tri: ix.array }); }
    /* (the covers: every triangle that is not all leg and whose box meets the box of the leg points in view, on a 96 x 96 grid
       of the screen) */
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
    for (const A of all) for (let i = 0; i < A.n; i++) if (A.leg[i] && A.inF[i]) { bx0 = Math.min(bx0, A.X[i]); bx1 = Math.max(bx1, A.X[i]); by0 = Math.min(by0, A.Y[i]); by1 = Math.max(by1, A.Y[i]); }
    if (!(bx1 >= bx0)) return { shown: true, lv, L: { max: null, above: 0, seen: 0, at: null }, R: { max: null, above: 0, seen: 0, at: null } };
    const G = 96, cell = (x) => Math.max(0, Math.min(G - 1, Math.floor((x + 1) / 2 * G))), grid = new Map();
    for (let mi = 0; mi < all.length; mi++) { const A = all[mi], tri = A.tri;
      for (let t = 0; t < tri.length; t += 3) { const a = tri[t], b2 = tri[t + 1], c = tri[t + 2];
        if (A.leg[a] && A.leg[b2] && A.leg[c]) continue;
        if (!(A.Dd[a] > cam.near && A.Dd[b2] > cam.near && A.Dd[c] > cam.near)) continue;
        const x0 = Math.min(A.X[a], A.X[b2], A.X[c]), x1 = Math.max(A.X[a], A.X[b2], A.X[c]), y0 = Math.min(A.Y[a], A.Y[b2], A.Y[c]), y1 = Math.max(A.Y[a], A.Y[b2], A.Y[c]);
        if (x1 < bx0 || x0 > bx1 || y1 < by0 || y0 > by1) continue;
        for (let i = cell(x0); i <= cell(x1); i++) for (let j = cell(y0); j <= cell(y1); j++) { const k = i * G + j; let c2 = grid.get(k); if (!c2) grid.set(k, c2 = []); c2.push(mi, t); } } }
    const covered = (px, py, pd) => { const c2 = grid.get(cell(px) * G + cell(py)); if (!c2) return false;
      for (let q = 0; q < c2.length; q += 2) { const A = all[c2[q]], t = c2[q + 1], a = A.tri[t], b2 = A.tri[t + 1], c = A.tri[t + 2];
        const ax = A.X[a], ay = A.Y[a], bx = A.X[b2], by = A.Y[b2], cx = A.X[c], cy = A.Y[c];
        const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(den) < 1e-12) continue;
        const l0 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den, l1 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den, l2 = 1 - l0 - l1;
        if (l0 < -1e-6 || l1 < -1e-6 || l2 < -1e-6) continue;
        const d = 1 / (l0 / A.Dd[a] + l1 / A.Dd[b2] + l2 / A.Dd[c]);
        if (d < pd - 0.001) return true; }
      return false; };
    const res = { L: { max: null, above: 0, seen: 0, at: null }, R: { max: null, above: 0, seen: 0, at: null } };
    for (const A of all) for (let i = 0; i < A.n; i++) { if (!A.leg[i] || !A.inF[i]) continue;
      if (covered(A.X[i], A.Y[i], A.Dd[i])) continue;
      const sd = A.side[i] === 1 ? 'Left' : 'Right', r = res[sd[0]], h = heightOn(sd, v.set(A.W[3 * i], A.W[3 * i + 1], A.W[3 * i + 2]));
      if (h == null) continue; r.seen++; if (h > LIMIT_) r.above++;
      if (r.max == null || h > r.max) { r.max = +h.toFixed(3); r.at = [+((A.X[i] * 0.5 + 0.5) * innerWidth).toFixed(0), +((-A.Y[i] * 0.5 + 0.5) * innerHeight).toFixed(0)]; } }
    const fw = new V(0, 0, -1).applyQuaternion(cam.getWorldQuaternion(new cam.quaternion.constructor())), cp = cam.getWorldPosition(new V());
    return { shown: true, lv, L: res.L, R: res.R, band: [+yLo.toFixed(3), +yHi.toFixed(3)], cam: [cp.x, cp.y, cp.z, cp.x + fw.x, cp.y + fw.y, cp.z + fw.z, cam.fov].map(q => +q.toFixed(3)) };
  };
});
await p.evaluate((L) => { window.LIMIT_ = L; }, LIMIT);
const rows = []; const t0 = Math.max(0, FROM), t1 = Math.min(dur - 0.01, UNTIL);
console.log('film', dur.toFixed(2), 's; reading', WHO, 'from', t0, 'to', t1.toFixed(2), 'every', STEP.toFixed(4), 's; limit', LIMIT, LENS ? 'lens ' + JSON.stringify(LENS) : "the film's lens");
for (let t = t0; t <= t1 + 1e-6; t += STEP) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(2);
  const r = await p.evaluate(([w, l]) => window.__robeShow(w, l), [WHO, LENS]); r.t = +t.toFixed(4); rows.push(r);
  if (r.shown && (r.L.above || r.R.above)) console.log('  t', t.toFixed(3), 'L', JSON.stringify(r.L), 'R', JSON.stringify(r.R));
  else if (Math.abs(t / 1 - Math.round(t)) < STEP / 2) console.log('  t', t.toFixed(2), r.shown ? 'clear: highest seen L ' + r.L.max + ' R ' + r.R.max : 'not drawn');
}
const shown = rows.filter(r => r.shown), any = shown.filter(r => r.L.above || r.R.above);
const hi = shown.reduce((m, r) => Math.max(m, r.L.max ?? -9, r.R.max ?? -9), -9);
console.log('moments', rows.length, '| body drawn', shown.length, '| with a leg seen above', LIMIT, ':', any.length, '| highest seen', hi.toFixed(3), '(0 ankle, 1 knee, 2 hip)');
console.log('errors', errs.length); for (const e of errs.slice(0, 8)) console.log(' ', e);
fs.writeFileSync(OUT + '/robeshow.json', JSON.stringify({ who: WHO, from: t0, until: t1, step: STEP, limit: LIMIT, lens: LENS, rows }));
await b.close();
process.exit(errs.some(e => e.startsWith('PAGEERROR')) ? 1 : 0);
