/* e5c4fall.mjs (v32.0, 16 Dec 2026, R86's pictures: Uncle Benny, down after his fall in ending D, lay a hand's width above the footway)
   A FALLEN BODY AGAINST THE GROUND, measured: ending D answered as a player answers it, its film sought to moments after Uncle Benny
   goes down, and at each his skin's lowest point (every 10th point of every drawn skin), his hips, the offset the people machinery lays
   under the take (P.rise / P.offY) and the takes' weights, one JSON line a moment.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh node tools/probes/e5c4fall.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH); const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => document.getElementById('startBtn').click()); await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
const CK = await p.evaluate(() => window.__enc.stage.dbg.clocks.end().D);
await p.evaluate(() => window.__enc.stage.setPhase('turn'));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 300 });
for (let k = 0; k < 4; k++) { await new Promise(r => setTimeout(r, 1500)); const bt = await p.evaluate(() => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[3] && B[3].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
  if (bt && await p.evaluate(() => window.__enc.getState()) === 'decide') await p.mouse.click(bt.x, bt.y);
  if (await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 30000, polling: 300 }).then(() => true, () => false)) break; }
for (const dt of [0.0, 1.0, 2.6, 4.5]) {
  await p.evaluate((t) => window.__enc.cine.seek(t), CK.js54D2 + dt);
  await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 4 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
  const r = await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.benny, T = E.stage.dbg.THREE, v = new T.Vector3(); let m = Infinity, n = 0, vis = [];
    P.group.updateWorldMatrix(true, true);
    P.model.traverse(o => { if (!o.isSkinnedMesh) return; vis.push([o.name, o.visible, o.geometry.attributes.position.count]); if (!o.visible) return; const pos = o.geometry.attributes.position;
      for (let j = 0; j < pos.count; j += 10) { o.getVertexPosition(j, v); v.applyMatrix4(o.matrixWorld); if (v.y < m) m = v.y; n++; } });
    const h = new T.Vector3(); if (P.hips) P.hips.getWorldPosition(h);
    return { gy: +P.group.position.y.toFixed(3), my: +P.model.position.y.toFixed(3), rise: !!(P.rise && P.rise.Fall_Down), riseOff: P.rise && P.rise.Fall_Down ? P.rise.Fall_Down.off.map(x => +x.toFixed(3)) : null,
             offY: P.offY ? P.offY.Fall_Down : null, w: Object.fromEntries(Object.entries(P.w || {}).filter(([k, x]) => x > 0.001).map(([k, x]) => [k, +x.toFixed(2)])), ftime: P.acts.Fall_Down ? +P.acts.Fall_Down.time.toFixed(2) : null,
             lowest: +m.toFixed(3), n, hipsY: +h.y.toFixed(3), skins: vis,
             /* (his painted shadow: a flat mesh with a 64-pixel canvas picture; whether it is drawn, where, and every parent's visibility) */
             shadow: (() => { let S = null, best = Infinity; E.scene.traverse(o => { if (o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width === 64 && o.geometry && o.geometry.type === 'PlaneGeometry' && o.material.map.isCanvasTexture) { const d = Math.hypot(o.position.x - h.x, o.position.z - h.z); if (d < best) { best = d; S = o; } } });
               if (!S) return null; let up = true; for (let q = S.parent; q; q = q.parent) if (!q.visible) up = false;
               return { vis: S.visible, up, op: +S.material.opacity.toFixed(2), pos: [S.position.x, S.position.y, S.position.z].map(v => +v.toFixed(2)), body: [h.x, h.z].map(v => +v.toFixed(2)) }; })() }; });
  console.log('dt', dt, JSON.stringify(r));
}
console.log('ERRORS', errs.length, errs.slice(0, 3)); await b.close(); process.exit(0);
