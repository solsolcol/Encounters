/* v29.1 (R116's blind look): THE PIECE ON LERSI CHIN'S PALMS, MEASURED. A reader with only the pictures said of the
   examination's shots (episode 4 chapter 2, 34.6 and 37.6 s) that the Phra Ngan "straddles the inner edges of both palms
   with no contact, so it reads as hovering". The chapter booted on a phone, the examined bookmark applied, the
   examination film played from play and sought to each moment (TIMES); there: the piece he holds (the master's holdObj)
   as drawn, every point of it, and every point of his skin carried by a hand or finger bone (posed); the piece's lowest
   point, its base's footprint (the points within 8 mm of its lowest) and, under each of its base points, the highest
   hand skin within 1 cm across: the gap from the base down to the palm (+ a gap, - sunk), how many base points have a
   palm under them at all, and the nearest skin to the base. A picture of each moment at the phone's size.
     ENC_DIST=<snap> CHROMIUM_PATH=... [TIMES=34.6,37.6] [OUT=dir] [SWAPJS=e4c2=<file>] sh tools/bslot.sh node tools/probes/phrpalm.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/phrpalm'; fs.mkdirSync(OUT, { recursive: true });
const TIMES = (process.env.TIMES || '34.6,37.6').split(',').map(Number);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x'));
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
const ok = await p.evaluate(() => window.__enc.kit.film('exam'));
if (ok !== true) { console.log('FAIL: the examination was refused'); process.exit(1); }
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
for (const t of TIMES) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(3); await p.waitForTimeout(1200);
  const r = await p.evaluate(() => {
    const E = window.__enc, P = E.stage.cast.lersi, obj = P.holdObj;
    if (!obj) return { held: null };
    const V = E.camera.position.constructor, v = new V();
    let shown = true; for (let q = obj; q; q = q.parent) if (!q.visible) shown = false;
    obj.updateWorldMatrix(true, true); P.group.updateWorldMatrix(true, true);
    const pts = []; obj.traverse(o => { if (!o.isMesh) return; const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld); pts.push([v.x, v.y, v.z]); } });
    const lo = Math.min(...pts.map(q => q[1])), hi = Math.max(...pts.map(q => q[1]));
    const base = pts.filter(q => q[1] < lo + 0.008);
    const skin = [];
    P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const g = o.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!si) return;
      const hb = o.skeleton.bones.map(b => /(Left|Right)Hand/.test(b.name));
      for (let i = 0; i < pos.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (hb[si.getComponent(i, c)]) w += sw.getComponent(i, c); if (w < 0.5) continue;
        o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); skin.push([v.x, v.y, v.z]); } });
    let under = 0, gaps = [], near = 1e9;
    for (const q of base) { let top = -1e9; for (const s of skin) if (Math.abs(s[0] - q[0]) < 0.01 && Math.abs(s[2] - q[2]) < 0.01 && s[1] < q[1] + 0.03) top = Math.max(top, s[1]);
      if (top > -1e9) { under++; gaps.push(q[1] - top); }
      for (const s of skin) { const d = Math.hypot(s[0] - q[0], s[1] - q[1], s[2] - q[2]); if (d < near) near = d; } }
    gaps.sort((a, b) => a - b);
    const bx = [Math.min(...base.map(q => q[0])), Math.max(...base.map(q => q[0]))], bz = [Math.min(...base.map(q => q[2])), Math.max(...base.map(q => q[2]))];
    return { held: obj.name || obj.type, shown, tall: +(hi - lo).toFixed(3), lowY: +lo.toFixed(3), basePts: base.length, baseW: [+(bx[1] - bx[0]).toFixed(3), +(bz[1] - bz[0]).toFixed(3)],
             handPts: skin.length, underPalm: under, gapMin: gaps.length ? +gaps[0].toFixed(4) : null, gapMid: gaps.length ? +gaps[gaps.length >> 1].toFixed(4) : null,
             gapMax: gaps.length ? +gaps[gaps.length - 1].toFixed(4) : null, nearestSkin: +near.toFixed(4) };
  });
  console.log('t', t, JSON.stringify(r));
  await p.screenshot({ path: `${OUT}/exam-${String(t).replace('.', '_')}.png`, timeout: 240000 });
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
