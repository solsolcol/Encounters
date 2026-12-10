/* v31.0 (R9 of docs/V31.0-E5C3-PLAN.md, R127 of docs/V30.0-E5C2-PLAN.md: "Also when putting the amulet back on the shelf, it
   also clips into other objects"). WHERE THE AMULET IS SET DOWN, MEASURED AGAINST EVERYTHING DRAWN THERE. Episode 5 chapter 2
   booted, a phase applied, and for each place the chapter can put Darren's amulet (stage.plan.WORLD: amuletAt('shelf'), the
   lower board by the till, where play and ending D leave it; amuletAt('top'), the top board, ending C; parcelAt('top'), the
   napkin and the amulet on the top board, ending A; amuletAt('table')) the amulet (and the napkin where it is laid) taken as
   its own box in the world (precise, from its posed vertices), and every other drawn mesh near it read point by point: every
   vertex and every triangle's middle of it inside that box (shrunk by SHRINK m, default 0.002, so a surface it merely stands
   on is not counted), named, counted, with how deep the deepest is. A thing that stands where the amulet stands is IN it.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHASE=safe] [PLACES=shelf,top,parcel,table] [SHRINK=0.002] [NEAR=0.03]
       [MOVE='top:dx,dz[,dy];shelf:dx,dz'] (a trial shift of a place, metres, to measure a cure before it is written)
       [MAP=top|shelf] (the board under that place seen from above: the highest surface of everything drawn there over a
       2 cm grid, a character a cell: '.' the board's own top, 1..9 cm above it, '#' 10 cm or more, ' ' no board; A the
       amulet's own footprint)
       sh tools/bslot.sh node tools/probes/e5c2shelf.mjs
   Prints one line a place and a JSON summary; exits 1 if anything is inside the amulet at any place measured. */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHASE = process.env.PHASE || 'safe';
const PLACES = (process.env.PLACES || 'shelf,top,parcel,table').split(',').filter(Boolean);
const SHRINK = +(process.env.SHRINK || 0.002), NEAR = +(process.env.NEAR || 0.03);
const MAP = process.env.MAP || '';
const MOVE = Object.fromEntries((process.env.MOVE || '').split(';').filter(Boolean).map(s => { const [k, v] = s.split(':'); return [k, v.split(',').map(Number)]; }));
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 400 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.setPhase(ph), PHASE);
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
/* (every model landed: the amulet and the shelf are loaded models) */
await p.waitForFunction(() => { try { const T = window.__enc.stage.plan.WORLD.things; let n = 0; T.amulet.traverse(o => { if (o.isMesh) n++; }); return n > 0; } catch { return false; } }, null, { timeout: 600000, polling: 500 });
const OUT = await p.evaluate(({ PLACES, SHRINK, NEAR, MOVE, MAP }) => {
  const W = window.__enc.stage.plan.WORLD, T = W.things, A = T.amulet, N = T.parcel;
  let root = A; while (root.parent) root = root.parent;
  const B3 = (() => { let c = null; root.traverse(o => { if (!c && o.isMesh && o.geometry) { o.geometry.computeBoundingBox(); c = o.geometry.boundingBox.constructor; } }); return c; })();
  const V3 = A.position.constructor;
  const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const under = (o, g) => { for (let q = o; q; q = q.parent) if (q === g) return true; return false; };
  const boxOf = (g) => { g.updateWorldMatrix(true, true); const bx = new B3(); bx.makeEmpty(); const v = new V3();
    g.traverse(o => { if (!o.isMesh || !o.geometry || !shown(o)) return; const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); bx.expandByPoint(v); } });
    return bx; };
  const res = [];
  for (const where of PLACES) {
    /* (a place may be named twice or more with a trial each: 'top@a', its shift MOVE['top@a']) */
    const base = where.split('@')[0];
    if (base === 'parcel') W.parcelAt('top'); else { W.parcelAt('none'); W.amuletAt(base); }
    const mv = MOVE[where]; if (mv) { A.position.x += mv[0]; A.position.z += mv[1]; A.position.y += mv[2] || 0; if (base === 'parcel') { N.position.x += mv[0]; N.position.z += mv[1]; } }
    root.updateMatrixWorld(true);
    const ab = boxOf(A), nb = base === 'parcel' ? boxOf(N) : null;
    const inner = ab.clone(); inner.min.x += SHRINK; inner.min.z += SHRINK; inner.max.x -= SHRINK; inner.max.z -= SHRINK; inner.min.y += SHRINK; inner.max.y -= SHRINK;
    /* (the napkin's own box too, where it is laid, its height its paper's: what goes through the napkin is counted as well) */
    const nin = nb ? nb.clone() : null; if (nin) { nin.min.x += SHRINK; nin.min.z += SHRINK; nin.max.x -= SHRINK; nin.max.z -= SHRINK; nin.min.y += 0.0005; }
    const near = ab.clone().expandByScalar(NEAR); if (nb) near.union(nb.clone().expandByScalar(NEAR));
    const hits = {}; const v = new V3(), m = new V3();
    const depth = (q) => Math.min(q.x - inner.min.x, inner.max.x - q.x, q.y - inner.min.y, inner.max.y - q.y, q.z - inner.min.z, inner.max.z - q.z);
    root.traverse(o => {
      if (!o.isMesh || !o.geometry || o.isSkinnedMesh || !shown(o) || under(o, A) || under(o, N)) return;
      const ob = new B3().setFromObject(o); if (!ob.intersectsBox(near)) return;
      const pos = o.geometry.attributes.position, idx = o.geometry.index, w = [];
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); w.push(v.clone()); }
      let n = 0, deep = 0, at = null;
      const test = (q) => { if (inner.containsPoint(q)) { n++; const d = depth(q); if (d > deep) { deep = d; at = [+q.x.toFixed(3), +q.y.toFixed(3), +q.z.toFixed(3)]; } }
        else if (nin && nin.containsPoint(q)) { n++; const d = Math.min(q.x - nin.min.x, nin.max.x - q.x, q.z - nin.min.z, nin.max.z - q.z); if (d > deep) { deep = d; at = [+q.x.toFixed(3), +q.y.toFixed(3), +q.z.toFixed(3), 'napkin']; } } };
      for (const q of w) test(q);
      const tri = idx ? idx.count : pos.count;
      for (let i = 0; i < tri; i += 3) { const a = w[idx ? idx.getX(i) : i], b2 = w[idx ? idx.getX(i + 1) : i + 1], c = w[idx ? idx.getX(i + 2) : i + 2];
        m.copy(a).add(b2).add(c).multiplyScalar(1 / 3); test(m); }
      const nm = (o.name || '?') + ' < ' + ((o.parent && o.parent.name) || '?') + ' < ' + ((o.parent && o.parent.parent && o.parent.parent.name) || '?');
      if (n) hits[nm] = { n, deep: +deep.toFixed(4), at };
    });
    const r = (bx) => bx ? [[+bx.min.x.toFixed(3), +bx.min.y.toFixed(3), +bx.min.z.toFixed(3)], [+bx.max.x.toFixed(3), +bx.max.y.toFixed(3), +bx.max.z.toFixed(3)]] : null;
    res.push({ where, moved: mv || null, amulet: r(ab), napkin: r(nb), at: [+A.position.x.toFixed(3), +A.position.y.toFixed(3), +A.position.z.toFixed(3)], hits });
  }
  /* THE MAP: every drawn non-skinned mesh's triangles over the board (not the amulet's, not the napkin's), the highest
     surface at each 2 cm cell's middle between the board's top - 2 cm and + 35 cm */
  let map = null;
  if (MAP) {
    W.parcelAt('none'); W.amuletAt(MAP); root.updateMatrixWorld(true);
    const y0 = A.position.y, ab = boxOf(A), cx = A.position.x, cz = A.position.z, step = 0.02, nx = 22, nz = 40;
    const xs = [...Array(nx)].map((_, i) => cx - 0.17 + i * step), zs = [...Array(nz)].map((_, i) => cz - 0.39 + i * step);
    const top = xs.map(() => zs.map(() => -1));
    const v = new V3(); const lo = y0 - 0.02, hi = y0 + 0.35;
    root.traverse(o => {
      if (!o.isMesh || !o.geometry || o.isSkinnedMesh || !shown(o) || under(o, A) || under(o, N)) return;
      const ob = new B3().setFromObject(o); if (ob.max.y < lo || ob.min.y > hi || ob.max.x < xs[0] || ob.min.x > xs[nx - 1] || ob.max.z < zs[0] || ob.min.z > zs[nz - 1]) return;
      const pos = o.geometry.attributes.position, idx = o.geometry.index, w = [];
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); w.push(v.x, v.y, v.z); }
      const n = idx ? idx.count : pos.count;
      for (let t = 0; t < n; t += 3) {
        const q = [0, 1, 2].map(k => (idx ? idx.getX(t + k) : t + k) * 3);
        const ax = w[q[0]], ay = w[q[0] + 1], az = w[q[0] + 2], bx = w[q[1]], by = w[q[1] + 1], bz = w[q[1] + 2], ccx = w[q[2]], cy = w[q[2] + 1], ccz = w[q[2] + 2];
        if (Math.max(ay, by, cy) < lo || Math.min(ay, by, cy) > hi) continue;
        const d = (bz - ccz) * (ax - ccx) + (ccx - bx) * (az - ccz); if (Math.abs(d) < 1e-12) continue;
        const i0 = Math.max(0, Math.floor((Math.min(ax, bx, ccx) - xs[0]) / step)), i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx, ccx) - xs[0]) / step));
        const j0 = Math.max(0, Math.floor((Math.min(az, bz, ccz) - zs[0]) / step)), j1 = Math.min(nz - 1, Math.ceil((Math.max(az, bz, ccz) - zs[0]) / step));
        for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
          const x = xs[i], z = zs[j];
          const l1 = ((bz - ccz) * (x - ccx) + (ccx - bx) * (z - ccz)) / d, l2 = ((ccz - az) * (x - ccx) + (ax - ccx) * (z - ccz)) / d, l3 = 1 - l1 - l2;
          if (l1 < -1e-6 || l2 < -1e-6 || l3 < -1e-6) continue;
          const y = l1 * ay + l2 * by + l3 * cy; if (y >= lo && y <= hi && y > top[i][j]) top[i][j] = y;
        }
      }
    });
    const rows = [];
    for (let i = nx - 1; i >= 0; i--) { let r = (xs[i] >= 0 ? '+' : '') + xs[i].toFixed(2) + ' ';
      for (let j = 0; j < nz; j++) { const h = top[i][j], inA = xs[i] >= ab.min.x && xs[i] <= ab.max.x && zs[j] >= ab.min.z && zs[j] <= ab.max.z;
        r += inA ? 'A' : h < 0 ? ' ' : h <= y0 + 0.005 ? '.' : h >= y0 + 0.1 ? '#' : String(Math.min(9, Math.round((h - y0) * 100))); }
      rows.push(r); }
    map = { y0: +y0.toFixed(3), z0: +zs[0].toFixed(3), z1: +zs[nz - 1].toFixed(3), rows };
  }
  W.parcelAt('none'); W.amuletAt('shelf');
  return { res, map };
}, { PLACES, SHRINK, NEAR, MOVE, MAP });
const out = OUT.res, map = OUT.map;
if (map) { console.log(`THE BOARD under '${MAP}' (its top ${map.y0} m; z ${map.z0} at the left to ${map.z1}; x down the side, the wall at the top):`); for (const r of map.rows) console.log('  ' + r); }
let bad = 0;
for (const r of out) {
  const k = Object.keys(r.hits);
  if (k.length) bad++;
  console.log(`${r.where}${r.moved ? ' moved ' + r.moved.join(',') : ''}: amulet at ${r.at.join(', ')}, its box ${JSON.stringify(r.amulet)}${r.napkin ? ', the napkin ' + JSON.stringify(r.napkin) : ''}`);
  console.log(k.length ? k.map(n => `   IN IT: ${n}: ${r.hits[n].n} points, the deepest ${(r.hits[n].deep * 100).toFixed(1)} cm in at ${r.hits[n].at.join(', ')}`).join('\n') : '   nothing inside it');
}
console.log(JSON.stringify({ places: out.length, bad, errors: errs.slice(0, 5) }));
await b.close();
process.exit(bad || errs.length ? 1 : 0);
