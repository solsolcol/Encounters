/* v29.0 · R26/R33: A ROBED BODY'S LEGS THROUGH ITS ROBE, COUNTED AT EVERY FRAME OF A FILM (Chad, 30 Nov 2026: "as pho
   walked up the stairs, his legs clipped out of his robes ... It is so obvious"; "Are you sure your frame viewing approach
   even works?"). tools/probes/pholegs.mjs counts the same thing on a model's own takes outside the game; this counts it in
   the game, on the body as the film lays it (the climb lays his legs after his walk), at every frame a film draws.
   At each moment the film is sought (every picture of a film is a function of its clock), and the body the film draws is
   skinned on the CPU exactly as the GPU skins it (SkinnedMesh.getVertexPosition), the level it draws now (P.lvNow). Each
   point is a LEG's (skinned most to a thigh, shin or foot bone, or the grafted legs' LegGraftUp/Low) or the ROBE's below
   his waist (skinned most to a Skirt chain bone), or neither. Every edge of a leg triangle is tested against every robe
   triangle near it (a 4 cm grid): an edge passing through the cloth is a leg out through the robe. Prints each moment's
   count (with the part and height of the worst), the moments with any, and the most; writes JSON.
     ENC_DIST=<snap> CHROMIUM_PATH=/opt/pw-browsers/chromium [FROM=s] [UNTIL=s] [STEP=0.0333] [WHO=phoStand]
       [OUT=dir] sh tools/bslot.sh node tools/probes/robecross.mjs        (the opening film; WHO a key of stage.films.people())
   PROOF (R33's rule, "it must catch what he saw"): run on a build from before R26's fix (snap-t1) over the climb, it must
   count edges through the robe where Chad saw them; on the fixed build, none. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), STEP = +(process.env.STEP || 1 / 30), WHO = process.env.WHO || 'phoStand';
const OUT = process.env.OUT || '/tmp/robecross'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n = 2) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => { try { return window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2; } catch { return false; } }, null, { timeout: 1500000, polling: 250 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
await p.evaluate(() => {
  window.__robeCross = function (who) {
    const S = window.__enc.stage, F = S.films || {}, PP = F.people ? F.people() : {}, P = PP[who]; if (!P || !P.lv) return { err: 'no ' + who };
    const lv = P.lvNow >= 0 && P.lv[P.lvNow] ? P.lvNow : 1, L = (P.lv[lv] || []).filter(q => q && q.isSkinnedMesh && q.skeleton);
    if (!P.group.visible || !L.length) return { shown: false };
    const V = L[0].position.constructor, v = new V(), legRe = /^(Left|Right)(UpLeg|Leg|Foot|ToeBase|Toe_End|LegGraftUp|LegGraftLow)$/, robeRe = /^Skirt/;
    let crossT = 0, worst = null; const by = {};
    for (const m of L) {
      m.updateWorldMatrix(true, false); m.skeleton.update();
      const g = m.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, ix = g.index; if (!pos || !si || !sw || !ix) continue;
      const nm = m.skeleton.bones.map(bn => bn.name.replace(/^mixamorig:?/, '')), n = pos.count, cls = new Uint8Array(n), part = new Array(n);
      for (let i = 0; i < n; i++) { let best = -1, bw = 0; for (let j = 0; j < 4; j++) { const w = sw.getComponent(i, j); if (w > bw) { bw = w; best = si.getComponent(i, j); } }
        const s = nm[best] || ''; if (legRe.test(s)) { cls[i] = 1; part[i] = s; } else if (robeRe.test(s)) cls[i] = 2; }
      const W = new Float32Array(n * 3); let any = false;
      for (let i = 0; i < n; i++) { if (!cls[i]) continue; any = true; m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); W[3 * i] = v.x; W[3 * i + 1] = v.y; W[3 * i + 2] = v.z; }
      if (!any) continue;
      const tri = ix.array, nt = tri.length / 3, robeT = [], legE = new Set();
      for (let t = 0; t < nt; t++) { const a = tri[3 * t], b2 = tri[3 * t + 1], c = tri[3 * t + 2];
        if (cls[a] === 2 && cls[b2] === 2 && cls[c] === 2) robeT.push(t);
        else if (cls[a] === 1 && cls[b2] === 1 && cls[c] === 1) for (const [x, y] of [[a, b2], [b2, c], [c, a]]) legE.add(x < y ? x * n + y : y * n + x); }
      const CELL = 0.04, grid = new Map(), key = (i, j, k) => i + ',' + j + ',' + k;
      for (const t of robeT) { const a = tri[3 * t], b2 = tri[3 * t + 1], c = tri[3 * t + 2];
        let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
        for (const q of [a, b2, c]) { x0 = Math.min(x0, W[3 * q]); x1 = Math.max(x1, W[3 * q]); y0 = Math.min(y0, W[3 * q + 1]); y1 = Math.max(y1, W[3 * q + 1]); z0 = Math.min(z0, W[3 * q + 2]); z1 = Math.max(z1, W[3 * q + 2]); }
        for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(y0 / CELL); j <= Math.floor(y1 / CELL); j++) for (let k = Math.floor(z0 / CELL); k <= Math.floor(z1 / CELL); k++) {
          const kk = key(i, j, k); let c2 = grid.get(kk); if (!c2) grid.set(kk, c2 = []); c2.push(t); } }
      const stamp = new Int32Array(nt).fill(-1); let eid = 0;
      const hit = (p0, p1, a, b2, c) => { // segment p0-p1 against triangle a,b2,c (Moller-Trumbore), strictly inside the segment
        const ax = W[3 * a], ay = W[3 * a + 1], az = W[3 * a + 2], e1x = W[3 * b2] - ax, e1y = W[3 * b2 + 1] - ay, e1z = W[3 * b2 + 2] - az, e2x = W[3 * c] - ax, e2y = W[3 * c + 1] - ay, e2z = W[3 * c + 2] - az;
        const dx = W[3 * p1] - W[3 * p0], dy = W[3 * p1 + 1] - W[3 * p0 + 1], dz = W[3 * p1 + 2] - W[3 * p0 + 2];
        const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-12) return false;
        const inv = 1 / det, tx = W[3 * p0] - ax, ty = W[3 * p0 + 1] - ay, tz = W[3 * p0 + 2] - az, u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) return false;
        const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, w = (dx * qx + dy * qy + dz * qz) * inv; if (w < 0 || u + w > 1) return false;
        const s = (e2x * qx + e2y * qy + e2z * qz) * inv; return s > 1e-4 && s < 1 - 1e-4; };
      for (const e of legE) { const a = Math.floor(e / n), b2 = e % n; eid++;
        const x0 = Math.min(W[3 * a], W[3 * b2]), x1 = Math.max(W[3 * a], W[3 * b2]), y0 = Math.min(W[3 * a + 1], W[3 * b2 + 1]), y1 = Math.max(W[3 * a + 1], W[3 * b2 + 1]), z0 = Math.min(W[3 * a + 2], W[3 * b2 + 2]), z1 = Math.max(W[3 * a + 2], W[3 * b2 + 2]);
        let found = false;
        for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL) && !found; i++) for (let j = Math.floor(y0 / CELL); j <= Math.floor(y1 / CELL) && !found; j++) for (let k = Math.floor(z0 / CELL); k <= Math.floor(z1 / CELL) && !found; k++) {
          const c2 = grid.get(key(i, j, k)); if (!c2) continue;
          for (const t of c2) { if (stamp[t] === eid) continue; stamp[t] = eid; if (hit(a, b2, tri[3 * t], tri[3 * t + 1], tri[3 * t + 2])) { found = true; break; } } }
        if (found) { crossT++; const pt = part[a] || part[b2]; by[pt] = (by[pt] || 0) + 1;
          const y = (W[3 * a + 1] + W[3 * b2 + 1]) / 2 - P.group.position.y; if (!worst || y > worst.y) worst = { part: pt, y: +y.toFixed(3) }; } }
    }
    return { shown: true, lv, cross: crossT, by, worst };
  };
});
const rows = []; const t0 = Math.max(0, FROM), t1 = Math.min(dur - 0.01, UNTIL);
console.log('film', dur.toFixed(2), 's; measuring', WHO, 'from', t0, 'to', t1.toFixed(2), 'every', STEP.toFixed(4), 's');
for (let t = t0; t <= t1 + 1e-6; t += STEP) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(2);
  const r = await p.evaluate((w) => window.__robeCross(w), WHO); r.t = +t.toFixed(4); rows.push(r);
  if (r.cross > 0) console.log('  t', t.toFixed(3), 'cross', r.cross, JSON.stringify(r.by), 'worst', JSON.stringify(r.worst));
}
const withAny = rows.filter(r => r.cross > 0), most = rows.reduce((m, r) => (r.cross > (m ? m.cross : -1) ? r : m), null);
console.log('moments', rows.length, '| shown', rows.filter(r => r.shown).length, '| with any leg edge through the robe', withAny.length, '| most', most ? most.cross + ' at ' + most.t : '-');
console.log('errors', errs.length); for (const e of errs.slice(0, 8)) console.log(' ', e);
fs.writeFileSync(OUT + '/robecross.json', JSON.stringify({ who: WHO, from: t0, until: t1, step: STEP, rows }));
await b.close();
process.exit(errs.some(e => e.startsWith('PAGEERROR')) ? 1 : 0);
