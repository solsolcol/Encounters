/* e5c5at.mjs (v33.0, R12) · WHAT STANDS AT A POINT? clipscan names an unnamed built piece only by its colour ("col:ffffff
   piece"); a lead is never read without knowing what it is. At a play phase (PHASE), for each point (POINTS 'x,y,z;...'),
   every drawn mesh whose world box holds the point (3 cm round it): its own name and its ancestors' up to the scene, its
   material's name and colour, and its box. With SHOTS=1 each point is also photographed full size from 1.2 m off (the lens
   stood in the point's own place, so the world draws it: b_world.js worldTick), looking at it, a phone's 390 x 844 at two
   pixels a point.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... PHASE=room POINTS='7.41,0.5,-27.72;...' [SHOTS=1] OUT=<dir>
       node tools/probes/e5c5at.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHASE = process.env.PHASE || 'room', OUT = process.env.OUT || '/tmp/e5c5at'; fs.mkdirSync(OUT, { recursive: true });
const POINTS = (process.env.POINTS || '').split(';').filter(Boolean).map(s => s.split(',').map(Number));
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
await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), PHASE);
/* (a phase that opens a window, the night's own card, is let pass: its window over the picture would be photographed) */
await p.waitForFunction(() => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); return E.getState() === 'play' || E.getState() === 'decide'; }, null, { timeout: 600000, polling: 300 });
await p.waitForTimeout(4000);
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn{visibility:hidden !important}' }).catch(() => {});
const rows = [];
for (const [i, pt] of POINTS.entries()) {
  /* the lens in the point's place first: the world draws one place at a time */
  await p.evaluate((pt) => { const E = window.__enc; E.yaw.position.set(pt[0] + 0.8, 1.5, pt[2] + 0.9); }, pt);
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
  const hits = await p.evaluate((pt) => { const E = window.__enc, T = E.stage.dbg.THREE, out = [], box = new T.Box3(), v = new T.Vector3(pt[0], pt[1], pt[2]);
    E.scene.updateMatrixWorld(true);
    E.scene.traverse(o => { if (!o.isMesh || !o.geometry) return; let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) { vis = false; break; } if (!vis) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).expandByScalar(0.03);
      if (!box.containsPoint(v)) return;
      const names = []; for (let q = o; q && q !== E.scene; q = q.parent) names.push(q.name || ('<' + q.type + '>'));
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      out.push({ chain: names.join(' < ').slice(0, 160), mat: m ? (m.name || '') : '', col: m && m.color ? m.color.getHexString() : '', tex: !!(m && m.map),
        box: [box.min.toArray().map(x => +x.toFixed(2)), box.max.toArray().map(x => +x.toFixed(2))], tris: o.geometry.index ? o.geometry.index.count / 3 : o.geometry.attributes.position.count / 3 }); });
    return out; }, pt);
  rows.push({ pt, hits }); log('point', pt.join(','), hits.length, 'meshes');
  for (const h of hits) log('   ', h.col, h.tex ? 'tex' : '', h.mat, '|', h.chain, '|', JSON.stringify(h.box), h.tris);
  if (process.env.SHOTS) {
    await p.evaluate((pt) => { const E = window.__enc, e = [pt[0] + 0.85, Math.max(0.5, pt[1] + 0.35), pt[2] + 0.85];
      window.__atHold = { e, ry: Math.atan2(-(pt[0] - e[0]), -(pt[2] - e[2])), px: Math.atan2(pt[1] - e[1], Math.hypot(pt[0] - e[0], pt[2] - e[2])) }; }, pt);
    await p.evaluate(() => new Promise(r => { let k = 0; const f = () => { const E = window.__enc, H = window.__atHold; E.yaw.position.set(H.e[0], H.e[1], H.e[2]); E.yaw.rotation.y = H.ry; E.pitch.rotation.x = H.px;
      if (++k >= 8) r(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    await p.screenshot({ path: `${OUT}/at-${i}.png`, timeout: 240000 }); log('shot', i);
  }
}
fs.writeFileSync(OUT + '/at.json', JSON.stringify(rows, null, 1));
log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
