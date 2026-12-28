/* v30.0 (E5C2): THE TOPS OF THINGS WHERE SOMETHING WILL BE SET DOWN, MEASURED. The chapter booted, a phase applied, and for
   each named thing (stage.plan.WORLD.things[name]) a ray cast straight down at each point given (from 3 m up), the heights
   of every surface of that thing it passes (top first): a board's top, a shelf's second board, a seat. Nothing is guessed.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHASE=sit] PTS='shelf:-2.40,-4.6;shelf:-2.40,-4.35;till:-1.95,-4.6' sh tools/bslot.sh node tools/probes/e5c2top.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHASE = process.env.PHASE || 'safe';
const PTS = (process.env.PTS || '').split(';').filter(Boolean).map(s => { const [n, xz] = s.split(':'); const [x, z] = xz.split(',').map(Number); return [n, x, z]; });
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
const out = await p.evaluate((PTS) => {
  const S = window.__enc.stage, T = S.plan.WORLD.things, res = [];
  for (const [name, x, z] of PTS) {
    const g = T[name]; if (!g) { res.push([name, x, z, 'no such thing']); continue; }
    g.updateWorldMatrix(true, true); const V3 = g.position.constructor, a = new V3(), hits = [];
    g.traverse(o => { if (!o.isMesh || !o.geometry || o.isSkinnedMesh) return; const pos = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count : pos.count, w = [];
      for (let i = 0; i < pos.count; i++) { a.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); w.push(a.x, a.y, a.z); }
      for (let i = 0; i < n; i += 3) { const v = [0, 1, 2].map(k => (idx ? idx.getX(i + k) : i + k) * 3);
        const [ax, ay, az] = [w[v[0]], w[v[0] + 1], w[v[0] + 2]], [bx, by, bz] = [w[v[1]], w[v[1] + 1], w[v[1] + 2]], [cx, cy, cz] = [w[v[2]], w[v[2] + 1], w[v[2] + 2]];
        /* the triangle's height at (x, z) if (x, z) is inside its shadow on the floor */
        const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-12) continue;
        const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, l3 = 1 - l1 - l2;
        if (l1 < 0 || l2 < 0 || l3 < 0) continue; hits.push(+(l1 * ay + l2 * by + l3 * cy).toFixed(3)); } });
    hits.sort((u, v) => v - u); const uniq = []; for (const h of hits) if (!uniq.length || Math.abs(uniq[uniq.length - 1] - h) > 0.004) uniq.push(h);
    res.push([name, x, z, uniq.slice(0, 8)]);
  }
  return res;
}, PTS);
for (const r of out) console.log(JSON.stringify(r));
console.log('errs', JSON.stringify(errs.slice(0, 5)));
await b.close();
