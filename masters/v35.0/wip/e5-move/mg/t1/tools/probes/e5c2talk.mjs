/* v30.0 (E5C2, build 4, 4 Dec 2026): DARREN'S SEATED TAKES AGAINST HIS TABLE AND HIS CUP, MEASURED OVER THEIR WHOLE LENGTH.
   The film clip scan found his talking hand inside his cup of kopi (ending A at 21 s, ending D at 3 s) and his forearm 6 cm
   into the table's edge (ending A at 24 s): a take whose hands go where the table is. This reads each take as the films pose
   it (the chapter's own pose(), on his own seat, in the 'sit' phase where the table stands before him), every STEP s of its
   length: his hands' least x (toward the table), the deepest of his points inside the table's top (a disc TOP_T thick under
   its top, where it stands), the nearest of his hands to his cup's side (negative: inside) and how many are inside, the
   lowest of his hands where they are over the table. DX moves the table (and his cup with it) that far along x to try a
   place before it is built. So a window of a take, or a place, is chosen by number.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [TAKES=Sitting_Answering_Questions,Chair_Sit_Idle_M] [STEP=0.1] [DX=0,-0.1,-0.18]
       [TOP_T=0.03] sh tools/bslot.sh node tools/probes/e5c2talk.mjs
   BLEND=1 (v30.0, R74, 7 Dec 2026: "darren hands clips through the table when calling the other master on the phone"): the
   films ease him from his rest (Chair_Sit_Idle_M, his hands on his thighs, UNDER the table's top) into his talk
   (Sitting_Answering_Questions from 2.0 s, his hands over it) and back, and a blend of the two carried his hands through the
   top's edge, 4.8 cm (endings A, B and D; neither take alone goes in more than 2 mm). With BLEND=1 each DX is read over the
   blend itself as the films pose it: the talk's weight W from 0.05 to 0.95, the talk at 2.0 to 9.0 s, the rest at 0.5, 2.0
   and 4.0 s: the deepest in the top and where, so the table's place is chosen by number */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const TAKES = (process.env.TAKES || 'Sitting_Answering_Questions,Chair_Sit_Idle_M').split(',');
const STEP = +(process.env.STEP || 0.1), DX = (process.env.DX || '0').split(',').map(Number), TOP_T = +(process.env.TOP_T || 0.03);
const BLEND = process.env.BLEND === '1';
/* THINGS=a,b,..: also each named thing of the world (its drawn box where it stands now), his hands' nearest approach to it
   (negative: inside, by the shallower way out); CUP=x,z;x,z: his cup tried at those places on the table (in the table's own
   frame, where it stands at 0.2,0.08) */
const THINGS = (process.env.THINGS || '').split(',').filter(Boolean);
const CUP = (process.env.CUP || '').split(';').filter(Boolean).map(s => s.split(',').map(Number));
/* (build 9: the water glass set before him as he sits, `glassT`, hidden in the phase this reads; GLASS='dx,dz;dx,dz' shows it
   and tries it moved by each offset from where it stands (world metres), THINGS naming it: his hands' nearest approach to it
   over every take, so its place on the table is chosen by number, as the cup's was) */
const GLASS = (process.env.GLASS || '').split(';').filter(Boolean).map(s => s.split(',').map(Number));
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 400 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('sit'));
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const C = window.__enc.stage.dbg.cast; return C && C.darren && C.darren.ready; }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 8 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
const out = await p.evaluate(([TAKES, STEP, DX, TOP_T, THINGS, CUP, GLASS, BLEND]) => {
  const S = window.__enc.stage, P = S.dbg.cast.darren, F = S.dbg.fn, W = S.plan.WORLD.things, TB = S.plan.TABLE;
  const V3 = P.group.position.constructor, v = new V3(), tw = new V3(), cw = new V3();
  const takes = Object.keys(P.acts);
  const tg = W.table, x0 = tg.position.x, res = {};
  const boxOf = (o) => { o.updateWorldMatrix(true, true); let mn = [9, 9, 9], mx = [-9, -9, -9], w = new V3();
    o.traverse(q => { if (!q.isMesh || !q.geometry) return; for (let a = q; a; a = a.parent) if (!a.visible) return; const pos = q.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += 3) { w.fromBufferAttribute(pos, i).applyMatrix4(q.matrixWorld); mn = [Math.min(mn[0], w.x), Math.min(mn[1], w.y), Math.min(mn[2], w.z)]; mx = [Math.max(mx[0], w.x), Math.max(mx[1], w.y), Math.max(mx[2], w.z)]; } });
    return mn[0] < 9 ? [mn, mx] : null; };
  const measure = () => {
    const boxes = THINGS.map(n => W[n] ? boxOf(W[n]) : null), near = THINGS.map(() => 9);
    tg.updateWorldMatrix(true, true); tg.getWorldPosition(tw); W.cupDarren.getWorldPosition(cw);
    let hx = 9, inT = 0, deepT = 0, cupGap = 9, inCup = 0, lowOver = 9; P.group.updateMatrixWorld(true);
    for (const q of [].concat(...P.lv.map(l => l || []))) { if (!q.visible) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si) continue;
      const names = q.skeleton.bones.map(b => b.name); q.skeleton.update();
      for (let i = 0; i < pos.count; i += 2) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; best = si.getComponent(i, c); } }
        q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
        const hand = /Hand/.test(names[best] || ''), rT = Math.hypot(v.x - tw.x, v.z - tw.z);
        if (rT < TB.r && v.y < TB.top + 0.003 && v.y > TB.top - TOP_T) { inT++; deepT = Math.max(deepT, Math.min(TB.top + 0.003 - v.y, TB.r - rT)); }
        if (hand) boxes.forEach((B, k) => { if (!B) return; const [mn, mx] = B;
          const ins = v.x > mn[0] && v.x < mx[0] && v.y > mn[1] && v.y < mx[1] && v.z > mn[2] && v.z < mx[2];
          const dd = ins ? -Math.min(v.x - mn[0], mx[0] - v.x, v.y - mn[1], mx[1] - v.y, v.z - mn[2], mx[2] - v.z)
                         : Math.hypot(Math.max(mn[0] - v.x, 0, v.x - mx[0]), Math.max(mn[1] - v.y, 0, v.y - mx[1]), Math.max(mn[2] - v.z, 0, v.z - mx[2]));
          if (dd < near[k]) near[k] = dd; });
        if (hand) { hx = Math.min(hx, v.x); if (rT < TB.r) lowOver = Math.min(lowOver, v.y);
          if (v.y > cw.y - 0.005 && v.y < cw.y + 0.10) { const d = Math.hypot(v.x - cw.x, v.z - cw.z) - 0.065; if (d < 0) inCup++; cupGap = Math.min(cupGap, d); } } } }
    const r3 = (x) => +x.toFixed(3);
    return [r3(hx), r3(deepT), inT, r3(cupGap), inCup, r3(lowOver), ...near.map(r3)];
  };
  const cup0 = W.cupDarren.position.clone(), cups = CUP.length ? CUP : [[cup0.x, cup0.z]];
  const gl = W.glassT, g0 = gl ? gl.position.clone() : null, gvis = gl ? gl.visible : false, glasses = GLASS.length ? GLASS : [[0, 0]];
  if (GLASS.length && gl) gl.visible = true;
  for (const [gx, gz] of glasses) { if (gl && g0) gl.position.set(g0.x + gx, g0.y, g0.z + gz);
  for (const [cx, cz] of cups) for (const dx of DX) { tg.position.x = x0 + dx; W.cupDarren.position.set(cx, cup0.y, cz);
    if (BLEND) { const rows = [];
      for (const rT of [0.5, 2.0, 4.0]) for (let tt = 2.0; tt <= 9.0 + 1e-6; tt += 0.25) for (let wk = 0.05; wk < 0.951; wk += 0.05) {
        F.pose(P, 'Sitting_Answering_Questions', tt, true, 'Chair_Sit_Idle_M', 1 - wk, rT); rows.push([+rT.toFixed(2), +tt.toFixed(2), +wk.toFixed(2), ...measure()]); }
      const worst = rows.reduce((a, r) => (r[4] > a[4] ? r : a), rows[0]);
      res['BLEND dx ' + dx] = { len: rows.length, rows: [], worst, inTop: rows.filter(r => r[5] > 0).length, deep1: rows.filter(r => r[4] > 0.01).length };
      continue; }
    for (const name of TAKES) { if (!P.acts[name]) { res[dx + ' ' + name] = 'NO SUCH TAKE'; continue; }
      const len = P.acts[name].getClip().duration, rows = [];
      for (let t = 0; t <= len + 1e-6; t += STEP) { F.pose(P, name, t, false); rows.push([+t.toFixed(2), ...measure()]); }
      res[(GLASS.length ? 'glass ' + gx + ',' + gz + ' ' : '') + 'cup ' + cx + ',' + cz + ' dx ' + dx + ' ' + name] = { len: +len.toFixed(2), rows }; } } }
  if (gl && g0) { gl.position.copy(g0); gl.visible = gvis; }
  W.cupDarren.position.copy(cup0);
  tg.position.x = x0;
  return { takes, res, table: [tw.x, tw.z], top: TB.top, r: TB.r };
}, [TAKES, STEP, DX, TOP_T, THINGS, CUP, GLASS, BLEND]);
console.log('TAKES OF HIS', out.takes.join(', '));
console.log('table at', JSON.stringify(out.table), 'top', out.top, 'r', out.r, '(each row: t, hands least x, deepest in the top, points in it, hand to cup side, hand points in the cup, hands lowest over the table)');
for (const [k, R] of Object.entries(out.res)) {
  if (typeof R === 'string') { console.log(k, R); continue; }
  if (R.worst) { console.log('==', k, 'poses', R.len, '| with points in the top', R.inTop, '| deeper than 1 cm', R.deep1, '| worst [rest t, talk t, W, least x, deepest, points, ...]', JSON.stringify(R.worst)); continue; }
  const bad = R.rows.filter(r => r[2] > 0 && r[2] > 0 || r[5] > 0);
  console.log('==', k, 'len', R.len, 'rows', R.rows.length, '| least x', Math.min(...R.rows.map(r => r[1])), '| in the top at', bad.filter(r => r[3] > 0).length, 'moments, deepest', Math.max(...R.rows.map(r => r[2])),
              '| in the cup at', R.rows.filter(r => r[5] > 0).length, 'moments | nearest the cup', Math.min(...R.rows.map(r => r[4])));
  for (const r of R.rows) console.log('   ', JSON.stringify(r));
}
console.log('page errors', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
