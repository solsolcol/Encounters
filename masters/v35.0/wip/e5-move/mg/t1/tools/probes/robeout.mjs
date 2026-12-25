/* v29.0 · R26/R33: A ROBED BODY'S LEGS OUTSIDE ITS ROBE, WHATEVER THE LENS, AT EVERY FRAME OF A FILM (Chad, 30 Nov 2026: "as
   pho walked up the stairs, his legs clipped out of his robes"; "Where's the proper cloth simulation if his legs can clip out
   of his robes?"; "Are you sure your frame viewing approach even works?"). robeshow.mjs reads what a lens sees: a lens can
   hide a leg through the cloth (a high one) or see legs under any robe (a low one looks up it). This reads the cloth itself.
   At each moment the film is sought and the body skinned on the CPU as the GPU skins it (the level drawn now). In the body's
   own frame, the ROBE's points (skinned most to its cloth: Cloth_.., SkirtWaist, Skirt..) are cut into 2 cm slices up the
   body and 36 sectors round each slice's middle; each sector keeps the robe's outermost reach there. A LEG point (skinned
   most to a grafted leg's or a leg's bones) inside the robe's height at its place stands THROUGH the cloth when it is further
   out from its slice's middle than the robe's outermost reach in its sector and the two beside it, by more than `PAD` (4 mm),
   in its own slice and the slices above and below it, if it stands 3 cm or more over the hem in its own direction round the
   body (the hem is ragged: an ankle by its lowest corner is under its edge, not through it). Also each moment: the hem's highest point (the lowest robe point of
   each sector, the highest of them) against the lower of the two knees, in metres. Prints the moments with any leg through
   the cloth (how many points, the most, where), the hem's rise, and writes JSON.
     ENC_DIST=<snap> CHROMIUM_PATH=/opt/pw-browsers/chromium [FROM=s] [UNTIL=s] [STEP=0.0333] [WHO=phoStand] [PAD=0.004]
       [CHFILE=<e5c1.js>] [OUT=dir] sh tools/bslot.sh node tools/probes/robeout.mjs
   PROOF (R33: "a check must catch the fault he saw"): on build 5 at 26.2 s of the opening (his right calf and thigh through
   the robe's back, photographed) it must count legs through the cloth; on the fixed build, the same moments. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), STEP = +(process.env.STEP || 1 / 30), WHO = process.env.WHO || 'phoStand', PAD = +(process.env.PAD || 0.004);
const OUT = process.env.OUT || '/tmp/robeout'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 195, height: 422 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n = 2) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
if (process.env.CHFILE) { const CHSRC = fs.readFileSync(process.env.CHFILE, 'utf8');
  await p.route(new RegExp('/assets/e5c1\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC })); }
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => { try { return window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2; } catch { return false; } }, null, { timeout: 1500000, polling: 250 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
await p.evaluate((PAD) => {
  const cache = new WeakMap();
  window.__robeOut = function (who) {
    const E = window.__enc, S = E.stage, F = S.films || {}, PP = F.people ? F.people() : {}, P = PP[who]; if (!P || !P.lv) return { err: 'no ' + who };
    const lv = P.lvNow >= 0 && P.lv[P.lvNow] ? P.lvNow : 1, L = (P.lv[lv] || []).filter(q => q && q.isSkinnedMesh && q.skeleton);
    let shown = P.group.visible; for (let a = P.group.parent; a && shown; a = a.parent) if (!a.visible) shown = false;
    if (!shown || !L.length) return { shown: false };
    const V = P.group.position.constructor, v = new V();
    const legRe = /^(Left|Right)(UpLeg|Leg|Foot|ToeBase|Toe_End|LegGraftUp|LegGraftLow)$/, robeRe = /^(Cloth_\d+_\d+|SkirtWaist|Skirt[AMB]\d+)$/;
    P.group.updateWorldMatrix(true, true);
    const robe = [], legs = [];
    for (const m of L) {
      m.updateWorldMatrix(true, false); m.skeleton.update();
      const g = m.geometry, ps = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!ps || !si || !sw) continue;
      let K = cache.get(g);
      if (!K) { const nm = m.skeleton.bones.map(bn => bn.name.replace(/^mixamorig:?/, '')), cls = new Uint8Array(ps.count);
        for (let i = 0; i < ps.count; i++) { let best = -1, bw = 0; for (let j = 0; j < 4; j++) { const w = sw.getComponent(i, j); if (w > bw) { bw = w; best = si.getComponent(i, j); } }
          const s = nm[best] || ''; cls[i] = robeRe.test(s) ? 2 : legRe.test(s) ? (s.startsWith('Left') ? 3 : 4) : 0; }
        cache.set(g, K = { cls }); }
      for (let i = 0; i < ps.count; i++) { const c = K.cls[i]; if (!c) continue;
        m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); P.group.worldToLocal(v);
        (c === 2 ? robe : legs).push(v.x, v.y, v.z, c); } }
    if (!robe.length || !legs.length) return { shown: true, lv, robe: robe.length / 4, legs: legs.length / 4 };
    /* (the robe in 2 cm slices up the body, each slice's middle, and 36 sectors round it: the outermost reach) */
    const H = 0.02, NS = 36, sl = new Map();
    for (let i = 0; i < robe.length; i += 4) { const k = Math.floor(robe[i + 1] / H); let o = sl.get(k); if (!o) sl.set(k, o = { sx: 0, sz: 0, n: 0, pts: [] }); o.sx += robe[i]; o.sz += robe[i + 2]; o.n++; o.pts.push(i); }
    for (const [, o] of sl) { o.cx = o.sx / o.n; o.cz = o.sz / o.n; o.r = new Float32Array(NS).fill(-1); o.lo = new Float32Array(NS).fill(Infinity);
      for (const i of o.pts) { const dx = robe[i] - o.cx, dz = robe[i + 2] - o.cz, r = Math.hypot(dx, dz), s = ((Math.floor((Math.atan2(dz, dx) + Math.PI) / (2 * Math.PI) * NS) % NS) + NS) % NS; if (r > o.r[s]) o.r[s] = r; } }
    /* (the hem: the lowest robe point of each sector round the body's middle (the slices' middles' mean), the highest of them) */
    let mx = 0, mz = 0, mn = 0; for (const [, o] of sl) { mx += o.cx * o.n; mz += o.cz * o.n; mn += o.n; } mx /= mn; mz /= mn;
    const lo = new Float32Array(NS).fill(Infinity); for (let i = 0; i < robe.length; i += 4) { const s = ((Math.floor((Math.atan2(robe[i + 2] - mz, robe[i] - mx) + Math.PI) / (2 * Math.PI) * NS) % NS) + NS) % NS; if (robe[i + 1] < lo[s]) lo[s] = robe[i + 1]; }
    let hemTop = -Infinity; for (let s = 0; s < NS; s++) if (lo[s] < Infinity && lo[s] > hemTop) hemTop = lo[s];
    const knee = (n) => { for (const k of [n, 'mixamorig:' + n]) if (P.bone[k]) return P.group.worldToLocal(P.bone[k].getWorldPosition(new V())).y; return null; };
    const kL = knee('LeftLegGraftLow') ?? knee('LeftLeg'), kR = knee('RightLegGraftLow') ?? knee('RightLeg'), kneeLo = Math.min(kL ?? Infinity, kR ?? Infinity);
    /* (each leg point 3 cm or more over the hem in its own direction round the body (the hem is ragged: an ankle beside its
       lowest corner is under the robe's edge, not through its cloth), against the robe's reach in its sector and the two
       beside it, its slice and the two beside) */
    const res = { L: { through: 0, most: 0, at: null }, R: { through: 0, most: 0, at: null } };
    for (let i = 0; i < legs.length; i += 4) { const k = Math.floor(legs[i + 1] / H), o = sl.get(k); if (!o) continue;
      const sh = ((Math.floor((Math.atan2(legs[i + 2] - mz, legs[i] - mx) + Math.PI) / (2 * Math.PI) * NS) % NS) + NS) % NS;
      let hm = -Infinity; for (const ds of [-1, 0, 1]) { const h0 = lo[(sh + ds + NS) % NS]; if (h0 < Infinity && h0 > hm) hm = h0; }
      if (!(legs[i + 1] > hm + 0.03)) continue;
      let reach = -1, any = false;
      for (const kk of [k - 1, k, k + 1]) { const q = sl.get(kk); if (!q) continue;
        const dx = legs[i] - q.cx, dz = legs[i + 2] - q.cz, s = ((Math.floor((Math.atan2(dz, dx) + Math.PI) / (2 * Math.PI) * NS) % NS) + NS) % NS;
        for (const ds of [-1, 0, 1]) { const rr = q.r[(s + ds + NS) % NS]; if (rr >= 0) { any = true; if (rr > reach) reach = rr; } } }
      if (!any) continue;
      const r = Math.hypot(legs[i] - o.cx, legs[i + 2] - o.cz), over = r - reach;
      if (over > PAD) { const R = res[legs[i + 3] === 3 ? 'L' : 'R']; R.through++; if (over > R.most) { R.most = +over.toFixed(3); R.at = [+legs[i].toFixed(2), +legs[i + 1].toFixed(2), +legs[i + 2].toFixed(2)]; } } }
    return { shown: true, lv, L: res.L, R: res.R, hemOverKnee: kneeLo < Infinity ? +(hemTop - kneeLo).toFixed(3) : null };
  };
}, PAD);
const rows = []; const t0 = Math.max(0, FROM), t1 = Math.min(dur - 0.01, UNTIL);
console.log('film', dur.toFixed(2), 's; reading', WHO, 'from', t0, 'to', t1.toFixed(2), 'every', STEP.toFixed(4), 's; pad', PAD);
for (let t = t0; t <= t1 + 1e-6; t += STEP) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(2);
  const r = await p.evaluate((w) => window.__robeOut(w), WHO); r.t = +t.toFixed(4); rows.push(r);
  if (r.shown && r.L && (r.L.through || r.R.through)) console.log('  t', t.toFixed(3), 'through L', JSON.stringify(r.L), 'R', JSON.stringify(r.R), 'hem over knee', r.hemOverKnee);
  else if (Math.abs(t - Math.round(t)) < STEP / 2) console.log('  t', t.toFixed(2), r.shown ? 'clear; hem over knee ' + r.hemOverKnee : 'not drawn');
}
const shown = rows.filter(r => r.shown && r.L), any = shown.filter(r => r.L.through || r.R.through);
const hem = shown.reduce((m, r) => Math.max(m, r.hemOverKnee ?? -9), -9);
console.log('moments', rows.length, '| body drawn', shown.length, '| with a leg through the cloth:', any.length, '| most points', any.reduce((m, r) => Math.max(m, r.L.through + r.R.through), 0), '| the hem highest over the lower knee', hem.toFixed(3), 'm');
console.log('errors', errs.length); for (const e of errs.slice(0, 8)) console.log(' ', e);
fs.writeFileSync(OUT + '/robeout.json', JSON.stringify({ who: WHO, from: t0, until: t1, step: STEP, pad: PAD, rows }));
await b.close();
process.exit(errs.some(e => e.startsWith('PAGEERROR')) ? 1 : 0);
