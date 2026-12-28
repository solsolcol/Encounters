/* v29.1 (R112/R113): THE PHRA NGAN ON PA NOI'S TRAY, as the player sees it, in episode 4 chapter 1. Chad, 3 Dec 2026:
   "change the nang kwak to phra ngan instead ... the model need to be changed"; then "Make sure all the changes i asked
   for are thoroughly and comprehensively checked". The chapter booted, the items' bookmark applied: the game turns his
   look down onto the tray beside his mat (lookTray, at the game's own lens) and opens the choice window over it. For the
   picture the window is set aside (display none: the probe's only touch), so the frame is what his eyes see under it;
   the tray's three pieces found by the tray's own record (userData.pieces), the Phra Ngan's box measured over every
   point of every mesh it holds; its height and place on screen in CSS pixels; then a picture at a phone's real size drawn
   at two pixels a point. A second picture with the window shown, as the player meets it.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] sh tools/bslot.sh node tools/probes/phrtray.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/phrtray'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /failed to load|threw/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('items'));
await p.waitForFunction(() => window.__enc.getState() === 'choose', null, { timeout: 900000, polling: 300 });
await wall(2500);                                         // the pieces' scans landed, the turn settled
const measure = () => p.evaluate(() => {
  const E = window.__enc, cam = E.camera; let tray = null;
  E.scene.traverse(o => { if (!tray && o.userData && o.userData.pieces && o.userData.env) tray = o; });
  if (!tray) return { tray: 'NOT FOUND' };
  const V = cam.position.constructor, out = { tray: tray.visible ? 'shown' : 'HIDDEN', pitch: +E.pitch.rotation.x.toFixed(3), fov: +cam.fov.toFixed(1) };
  cam.updateMatrixWorld(true); tray.updateWorldMatrix(true, true);
  for (const [k, grp] of Object.entries(tray.userData.pieces)) {
    let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], n = 0, sx = [1e9, -1e9], sy = [1e9, -1e9]; const v = new V();
    grp.traverse(o => { if (!o.isMesh || !o.visible) return; let q = o, vis = true; while (q) { if (!q.visible) vis = false; q = q.parent; } if (!vis) return;
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += 3) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); n++;
        lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y), Math.min(lo[2], v.z)]; hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y), Math.max(hi[2], v.z)];
        const s = v.clone().project(cam); const px = (s.x * 0.5 + 0.5) * innerWidth, py = (-s.y * 0.5 + 0.5) * innerHeight;
        sx = [Math.min(sx[0], px), Math.max(sx[1], px)]; sy = [Math.min(sy[0], py), Math.max(sy[1], py)]; } });
    out[k] = n ? { shown: grp.visible, h: +(hi[1] - lo[1]).toFixed(3), screen: { x0: Math.round(sx[0]), x1: Math.round(sx[1]), y0: Math.round(sy[0]), y1: Math.round(sy[1]), tall: Math.round(sy[1] - sy[0]) },
                     dist: +Math.hypot((lo[0] + hi[0]) / 2 - cam.getWorldPosition(new V()).x, (lo[1] + hi[1]) / 2 - cam.getWorldPosition(new V()).y, (lo[2] + hi[2]) / 2 - cam.getWorldPosition(new V()).z).toFixed(2) }
                 : { shown: grp.visible, points: 0 };
  }
  return out;
});
console.log(el(), 'TRAY', JSON.stringify(await measure()));
await p.screenshot({ path: `${OUT}/1-choose-window.png`, timeout: 240000 }); console.log(el(), 'PIC 1-choose-window');
await p.evaluate(() => { document.getElementById('choose').style.display = 'none'; });
await wall(800);
await p.screenshot({ path: `${OUT}/2-his-look-at-the-tray.png`, timeout: 240000 }); console.log(el(), 'PIC 2-his-look-at-the-tray');
await p.evaluate(() => { document.getElementById('choose').style.display = ''; });
console.log('errors', errs.length ? errs.slice(0, 8).join('\n') : 'none');
await b.close();
