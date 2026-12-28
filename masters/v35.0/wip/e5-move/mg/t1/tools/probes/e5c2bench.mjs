/* v30.0 (E5C2, 4 Dec 2026): DARREN AGAINST THE BENCH, MEASURED. A picture of a body on a seat says nothing exact about where
   its back meets the backrest or its hips the cushion; this measures it. The chapter is booted, a phase applied, and in
   the page Darren's posed skin (his near body, every second point, moved by its bones) is read against the bench as it is
   drawn: the bench's FRONT at each height (a ray from the room toward the wall at his z) and its SEAT TOP across its depth
   (a ray down), so a point of his skin past the bench's front above the seat is IN THE BACKREST and a point under the seat
   top over the cushion is SUNK INTO THE SEAT. Each phase is read at several moments of the take it holds (its own clock
   set, nothing else moved); TRY=dx,dx,... also reads him moved that far along x (toward the wall +), to choose his spot.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHASES=safe,tug,sit] [TRY=-0.1,0,0.1] [N=5] [TAKE=name AT=t,t] [REAR=1] sh tools/bslot.sh node tools/probes/e5c2bench.mjs
   Prints, per phase and moment: the take and its time; his hips and head; the bench's seat top and front by height; his
   rearmost point by height; the deepest point in the backrest and in the seat (and how many points are in each). */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHASES = (process.env.PHASES || 'safe,tug,sit').split(',');
const TRY = (process.env.TRY || '0').split(',').map(Number);
const N = +(process.env.N || 5);
const REGIONS = !!process.env.REGIONS, RAW = !!process.env.RAW, HANDS = !!process.env.HANDS;
const LIEAS = process.env.LIEAS ? process.env.LIEAS.split(';').map(x => { const [n, at, a, b, c] = x.split(':'); return [n, +at, [+a, +b, +c]]; }) : [null];
const TAKE = process.env.TAKE || '', AT = process.env.AT ? process.env.AT.split(',').map(Number) : null;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
for (const ph0 of PHASES) for (const LA of (ph0 === 'tug' ? LIEAS : [null])) {
  const ph = ph0;
  await p.evaluate((ph) => window.__enc.stage.setPhase(ph), ph);
  if (LA && LA[0]) { const r = await p.evaluate((LA) => window.__enc.stage.dbg.fn.lieTake(LA[0], LA[1], LA[2]), LA); console.log('LAID IN', LA[0], 'at', LA[1], JSON.stringify(r)); }
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
  await p.waitForFunction(() => { const C = window.__enc.stage.dbg.cast; return C && C.darren && C.darren.ready; }, null, { timeout: 600000, polling: 300 });
  await frames(6);
  const out = await p.evaluate(([N, TRY, ph, TAKE, AT, REGIONS, RAW, HANDS]) => {
    const LIE = (window.__enc.stage.dbg.cast.darren || {}).lieRead || null;
    const E = window.__enc, S = E.stage, P = S.dbg.cast.darren;
    const bench = S.plan.WORLD.things.bench, BENCH = S.plan.BENCH;
    const V3 = P.group.position.constructor;
    bench.updateWorldMatrix(true, true);
    /* the bench's triangles in the world, once (it never moves): a ray is tested against each (Moller-Trumbore) */
    const tris = []; { const a = new V3();
      bench.traverse(o => { if (!o.isMesh || !o.geometry || o.isSkinnedMesh) return; for (let q = o; q; q = q.parent) if (!q.visible) return;
        const pos = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count : pos.count, w = [];
        for (let i = 0; i < pos.count; i++) { a.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); w.push(a.x, a.y, a.z); }
        for (let i = 0; i < n; i += 3) { const i0 = idx ? idx.getX(i) : i, i1 = idx ? idx.getX(i + 1) : i + 1, i2 = idx ? idx.getX(i + 2) : i + 2;
          tris.push(w[i0 * 3], w[i0 * 3 + 1], w[i0 * 3 + 2], w[i1 * 3], w[i1 * 3 + 1], w[i1 * 3 + 2], w[i2 * 3], w[i2 * 3 + 1], w[i2 * 3 + 2]); } }); }
    /* the take he is in now: the heaviest acting take, read at N moments of its window (the whole take when nothing holds it) */
    let take = TAKE || null, wmax = -1;
    if (!take) for (const k in P.acts) { const a = P.acts[k], w = a.getEffectiveWeight(); if (a.getClip().duration > 0.2 && w > wmax) { wmax = w; take = k; } }
    const act = P.acts[take], len = act.getClip().duration, t0 = act.time;
    const keepW = {}; for (const k in P.acts) keepW[k] = P.acts[k].getEffectiveWeight();
    if (TAKE) { if (S.dbg.fn && S.dbg.fn.take) { P.win = P.win || {}; delete P.win[TAKE]; S.dbg.fn.take(P, TAKE, 0); }
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === TAKE ? 1 : 0); act.enabled = true; act.play(); }
    const skinPts = () => { const pts = [], v = new V3(); P.group.updateMatrixWorld(true);
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position; if (!pos) continue; q.skeleton && q.skeleton.update();
        for (let i = 0; i < pos.count; i += 2) { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); pts.push([v.x, v.y, v.z]); } }
      return pts; };
    const hit = (o, d) => { const [ox, oy, oz] = o, L = Math.hypot(...d), [dx, dy, dz] = d.map(v => v / L); let best = 5;
      for (let i = 0; i < tris.length; i += 9) {
        const e1x = tris[i + 3] - tris[i], e1y = tris[i + 4] - tris[i + 1], e1z = tris[i + 5] - tris[i + 2];
        const e2x = tris[i + 6] - tris[i], e2y = tris[i + 7] - tris[i + 1], e2z = tris[i + 8] - tris[i + 2];
        const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz;
        if (Math.abs(det) < 1e-12) continue; const inv = 1 / det;
        const tx = ox - tris[i], ty = oy - tris[i + 1], tz = oz - tris[i + 2], u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) continue;
        const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) * inv; if (v < 0 || u + v > 1) continue;
        const t = (e2x * qx + e2y * qy + e2z * qz) * inv; if (t > 1e-6 && t < best) best = t; }
      return best < 5 ? { x: ox + dx * best, y: oy + dy * best, z: oz + dz * best } : null; };
    const r3 = (x) => +x.toFixed(3);
    const res = []; res.regions = null; res.hands = null;
    const x0 = P.group.position.x;
    const times = AT ? AT : []; if (!AT) for (let k = 0; k < N; k++) times.push((k + 0.5) / N * len);
    const keepMP = P.model.position.clone(), keepMQ = P.model.quaternion.clone();
    if (RAW) { P.model.position.set(0, 0, 0); P.model.quaternion.set(0, 0, 0, 1); }
    for (const dx of TRY) for (const t of times) {
      P.group.position.x = x0 + dx;
      act.time = t; P.mixer.update(0); P.group.updateMatrixWorld(true);
      const pts = skinPts();
      let zmin = 1e9, zmax = -1e9, ymin = 1e9; for (const q of pts) { zmin = Math.min(zmin, q[2]); zmax = Math.max(zmax, q[2]); ymin = Math.min(ymin, q[1]); }
      const zc = (zmin + zmax) / 2;
      /* the bench as drawn, at his z: its front by height (rays toward the wall), its seat top across its depth (rays down) */
      const front = {}; for (let y = 0.05; y <= 1.35; y += 0.05) { const zs = [zc, zmin + 0.1, zmax - 0.1]; let fx = 1e9; for (const z of zs) { const h = hit([1.0, y, z], [1, 0, 0]); if (h) fx = Math.min(fx, h.x); } front[y.toFixed(2)] = fx < 1e8 ? r3(fx) : null; }
      const seat = {}; for (let x = BENCH.x0 + 0.02; x <= BENCH.x1 + 0.1; x += 0.04) { const h = hit([x, 2.0, zc], [0, -1, 0]); seat[x.toFixed(2)] = h ? r3(h.y) : null; }
      const frontAt = (y) => { const k = (Math.round(y / 0.05) * 0.05).toFixed(2); return front[k] != null ? front[k] : 1e9; };
      const seatAt = (x) => { const k = (BENCH.x0 + 0.02 + Math.round((x - BENCH.x0 - 0.02) / 0.04) * 0.04).toFixed(2); return seat[k] != null ? seat[k] : -1e9; };
      /* his rearmost point by height; the points in the backrest (past its front, above the seat top at that x) and sunk in the seat */
      /* a point is IN THE BENCH when it is past the bench's front at its height and under the bench's top at its x (the
         seat, the backrest, the base alike; behind the bench's back is the wall): its depth the shorter way out. OVER THE EDGE:
         a point lower than the seat's top plus 3 cm, in front of the seat (hanging in the air off it) */
      const rear = {}; let inB = 0, deep = 0, deepAt = null, in1 = 0, in2 = 0, in4 = 0, over = 0, overMax = 0;
      for (const [x, y, z] of pts) { const k = (Math.round(y / 0.05) * 0.05).toFixed(2); rear[k] = Math.max(rear[k] ?? -1e9, x);
        if (z < BENCH.z0 || z > BENCH.z1) continue;
        const fr = frontAt(y), top = x >= BENCH.x1 ? 9 : seatAt(x);
        if (x > fr && y < top && y > 0.02) { const d = Math.min(x - fr, top - y); if (d > 0.01) in1++; if (d > 0.02) in2++; if (d > 0.04) in4++; inB++;
          if (d > deep) { deep = d; deepAt = [r3(x), r3(y), r3(z)]; } }
        if (x < BENCH.x0 && y > 0.3 && y < BENCH.seat + 0.03) { over++; overMax = Math.max(overMax, BENCH.x0 - x); } }
      const inBack = inB, deepBack = deep, deepBackAt = deepAt, inSeat = [in1, in2, in4], deepSeat = over, deepSeatAt = r3(overMax);
      /* THE TABLE (where it stands now: its top a disc, 4 cm thick): his points inside it */
      let inT = 0, deepT = 0, deepTAt = null; const TB = S.plan.TABLE, tg = S.plan.WORLD.things.table;
      if (TB && tg) { tg.updateWorldMatrix(true, false); const cx = tg.position.x, cz = tg.position.z;
        for (const [x, y, z] of pts) if (Math.hypot(x - cx, z - cz) < TB.r && y < TB.top + 0.003 && y > TB.top - 0.045) { inT++; const d = Math.min(TB.top + 0.003 - y, TB.r - Math.hypot(x - cx, z - cz)); if (d > deepT) { deepT = d; deepTAt = [r3(x), r3(y), r3(z)]; } } }
      /* (v30.0, build 4: HIS CUP on the table, things.cupDarren, a cylinder 6.5 cm round from the saucer to 10 cm over it: his
         points inside it, and the nearest of his points to its axis within that height: how far his hands keep from it) */
      let inCup = 0, cupGap = null; const cupG = S.plan.WORLD.things.cupDarren;
      if (cupG) { cupG.updateWorldMatrix(true, false); const cw = new V3(); cupG.getWorldPosition(cw);
        for (const [x, y, z] of pts) if (y > cw.y - 0.005 && y < cw.y + 0.10) { const d = Math.hypot(x - cw.x, z - cw.z) - 0.065; if (d < 0) inCup++; if (cupGap == null || d < cupGap) cupGap = d; }
        res.cupAt = [r3(cw.x), r3(cw.y), r3(cw.z)]; }
      if (HANDS) { const v = new V3(), hand = { Left: [], Right: [] }, body = [];
        for (const q of P.lv[1]) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si) continue;
          const names = q.skeleton.bones.map(b => b.name);
          for (let i = 0; i < pos.count; i += 2) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; best = si.getComponent(i, c); } }
            const nm = names[best] || ''; q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
            const m = nm.match(/(Left|Right)Hand/); if (m) hand[m[1]].push([v.x, v.y, v.z]); else if (!/Arm|Shoulder/.test(nm)) body.push([v.x, v.y, v.z]); } }
        const out = {};
        for (const side of ['Left', 'Right']) { const H = hand[side]; if (!H.length) continue;
          /* for each point of the hand, the body's highest point within 3 cm across, under it: the hand's lowest gap over the
             body (negative: in it), and the share of the hand within 1.5 cm of the body */
          let gapMin = Infinity, near = 0, over = 0, hy = 0;
          for (const [x, y, z] of H) { hy += y; let top = -Infinity; for (const [bx, by, bz] of body) if (Math.abs(bx - x) < 0.03 && Math.abs(bz - z) < 0.03 && by < y + 0.08 && by > top) top = by;
            if (top > -Infinity) { over++; const g = y - top; if (g < gapMin) gapMin = g; if (Math.abs(g) < 0.015) near++; } }
          out[side] = { pts: H.length, overBody: over, gapMin: gapMin === Infinity ? null : r3(gapMin), near, y: r3(hy / H.length) }; }
        res.hands = res.hands || []; res.hands.push({ dx, t: +t.toFixed(2), out }); }
      if (REGIONS) { const part = (nm) => /Head|Neck/.test(nm) ? 'head' : /Hand/.test(nm) ? 'hands' : /ForeArm/.test(nm) ? 'forearms' : /Arm|Shoulder/.test(nm) ? 'arms'
            : /Spine1|Spine2|Chest/.test(nm) ? 'chest' : /Hips|Spine/.test(nm) ? 'pelvis' : /UpLeg/.test(nm) ? 'thighs' : /Leg/.test(nm) ? 'shins' : /Foot|Toe/.test(nm) ? 'feet' : 'other';
        const low = {}, v = new V3();
        for (const q of P.lv[1]) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si) continue;
          const names = q.skeleton.bones.map(b => b.name);
          for (let i = 0; i < pos.count; i += 2) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; best = si.getComponent(i, c); } }
            const rg = part(names[best] || ''); q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
            if (!low[rg] || v.y < low[rg][1]) low[rg] = [r3(v.x), r3(v.y), r3(v.z)]; } }
        res.regions = res.regions || []; res.regions.push({ dx, t: +t.toFixed(2), low }); }
      const hd = new V3(), hp = new V3(); P.head.getWorldPosition(hd); P.hips.getWorldPosition(hp);
      res.push({ dx, take, t: +t.toFixed(2), len: +len.toFixed(2), hips: hp.toArray().map(r3), head: hd.toArray().map(r3), zRange: [r3(zmin), r3(zmax)], footY: r3(ymin),
        seat, front, rear: Object.fromEntries(Object.entries(rear).map(([k, v]) => [k, r3(v)])),
        inBack, deepBack: r3(deepBack), deepBackAt, inSeat, deepSeat: r3(deepSeat), deepSeatAt, inT, deepT: r3(deepT), deepTAt, inCup, cupGap: cupGap == null ? null : r3(cupGap), pts: pts.length });
    }
    P.model.position.copy(keepMP); P.model.quaternion.copy(keepMQ);
    P.group.position.x = x0; act.time = t0; if (TAKE) for (const k in P.acts) P.acts[k].setEffectiveWeight(keepW[k]); P.mixer.update(0);
    return { LIE, hands: res.hands, ph, take, groupPos: P.group.position.toArray().map(r3), modelQ: P.model.quaternion.toArray().map(r3), res, regions: res.regions };
  }, [N, TRY, ph, TAKE, AT, REGIONS, RAW, HANDS]);
  if (out.LIE) console.log('  lieRead', JSON.stringify(out.LIE));
  console.log('PHASE', ph, 'take', out.take, 'group', JSON.stringify(out.groupPos), 'q', JSON.stringify(out.modelQ));
  if (out.regions) for (const r of out.regions) console.log('  REGIONS dx', r.dx, 't', r.t, JSON.stringify(r.low));
  if (out.hands) for (const r of out.hands) console.log('  HANDS dx', r.dx, 't', r.t, JSON.stringify(r.out));
  let first = true;
  for (const r of out.res) {
    if (first) { console.log('  seat top by x', JSON.stringify(r.seat)); console.log('  bench front by y', JSON.stringify(r.front)); first = false; }
    console.log(`  dx ${r.dx} ${r.take} t ${r.t}/${r.len} hips ${JSON.stringify(r.hips)} head ${JSON.stringify(r.head)} z ${JSON.stringify(r.zRange)} low ${r.footY} | IN BENCH ${r.inBack} (>1cm ${r.inSeat[0]}, >2cm ${r.inSeat[1]}, >4cm ${r.inSeat[2]}) deepest ${r.deepBack} at ${JSON.stringify(r.deepBackAt)} | over the edge ${r.deepSeat} by ${r.deepSeatAt} | IN TABLE ${r.inT} deepest ${r.deepT} at ${JSON.stringify(r.deepTAt)} | IN CUP ${r.inCup} gap ${r.cupGap}`);
    if (process.env.REAR) console.log('    rear by y', JSON.stringify(r.rear));
  }
}
console.log('errs', JSON.stringify(errs.slice(0, 10)));
await b.close();
