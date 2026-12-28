/* v29.1 (R112/R113): THE PHRA NGAN ON THE SHELF BY HIS SHOP'S DOOR in Lersi Chin's chapter (episode 4 chapter 2), where
   the player sees it in play. Chad, 3 Dec 2026: "especially for the lersi chin episode where it is placed on the shelf, the
   size need to be adjusted so that it is big enough to be visible"; then "Make sure all the changes i asked for are
   thoroughly and comprehensively checked". The chapter booted, each phase the shelf stands in applied (the shop at dawn,
   the night), every eye placed IN THE SHOP'S OWN FRAME (worldS, converted to the world: the shop is not at the world's
   origin, which is why phrangan.mjs's views looked at the wrong wall) and turned onto the piece's own middle as drawn
   (props.pieces' group, its world box), so the piece stands where a player who looks at it sees it; for each: the piece's
   height on screen in CSS pixels, then a picture at a phone's real size drawn at two pixels a point:
     from his place behind the counter (the spawn), from the shop's middle, from two steps before the shelf, and from
     arm's length. Day and night (the red glow and its smoke).
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [VIEWS=door,switch] sh tools/bslot.sh node tools/probes/phrshelf.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/phrshelf'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
/* (v29.1, R116) W, H: a low phone (360 x 780, the house's VIEW=low) or any other size; two pixels a point */
const ctx = await b.newContext({ viewport: { width: +(process.env.W || 390), height: +(process.env.H || 844) }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /failed to load|threw/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(4000);
/* the views, as eyes in the shop's frame (x across, z toward the shutter; the shelf at x -2.27, z 2.36, 1.48 high) */
const VIEWS = [['counter', [-0.25, 1.62, -2.3]], ['middle', [-0.6, 1.62, 0.2]], ['twosteps', [-1.25, 1.62, 1.55]], ['arm', [-1.75, 1.6, 2.2]],
  /* (R113) where the night takes him: inside the shutter, and at the light switch under the shelf */
  ['door', [-1.0, 1.62, 2.75]], ['switch', [-1.85, 1.62, 2.85]]];
const ONLYV = (process.env.VIEWS || '').split(',').filter(Boolean);
for (const ph of ['shop', 'night']) {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
  await wall(3000);
  for (const [name, eye] of VIEWS) {
    if (ONLYV.length && !ONLYV.includes(name)) continue;
    let m = null;
    for (let k = 0; k < 3; k++) {
      m = await p.evaluate((eye) => {
        const E = window.__enc, S = E.stage, F = S.film, W = F.worldS, V = W.position.constructor, d = Math.PI / 180;
        /* the piece's group: the one on the shelf that is drawn (its parent the shelf's), found by walking worldS for the
           group a piece's model hangs from, nearest the shelf's spot */
        const at = W.localToWorld(new V(F.SHELF.x, F.SHELF.y, F.SHELF.z));
        /* the piece's own group on the shelf (b_build2: props.pieces[id], its fit in userData.fit, the Phra Ngan's key
           e4phrangan), measured over every point of every mesh it holds that is drawn (the first run of this probe took
           the nearest big mesh, which was the shelf's own model, 14 cm of board and brackets) */
        let grp = null;
        W.updateWorldMatrix(true, true);
        W.traverse(o => { if (!grp && o.userData && o.userData.fit && o.userData.fit.key === 'e4phrangan') grp = o; });
        let best = null, box = null, mid = at.clone(), n = 0;
        if (grp && grp.visible) {
          let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; const v = new V();
          grp.traverse(o => { if (!o.isMesh || !o.visible) return; best = o; const pos = o.geometry.attributes.position; o.updateWorldMatrix(true, false);
            for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); n++;
              lo = [Math.min(lo[0], v.x), Math.min(lo[1], v.y), Math.min(lo[2], v.z)]; hi = [Math.max(hi[0], v.x), Math.max(hi[1], v.y), Math.max(hi[2], v.z)]; } });
          if (n) { box = { lo, hi }; mid = new V((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2); }
        }
        const e = W.localToWorld(new V(eye[0], eye[1], eye[2]));
        E.yaw.position.copy(e);
        const dx = mid.x - e.x, dz = mid.z - e.z, dh = Math.hypot(dx, dz);
        E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.atan2(mid.y - e.y, dh);
        const cam = E.camera; E.yaw.updateMatrixWorld(true); cam.updateMatrixWorld(true);
        let px = null;
        if (box) { const t = new V(mid.x, box.hi[1], mid.z).project(cam), u = new V(mid.x, box.lo[1], mid.z).project(cam);
          px = { tall: +((t.y - u.y) / 2 * innerHeight).toFixed(1), x: +((t.x * 0.5 + 0.5) * innerWidth).toFixed(0), y: +((-t.y * 0.5 + 0.5) * innerHeight).toFixed(0) }; }
        return { piece: grp ? (grp.visible ? 'shown' : 'HIDDEN') : 'NOT FOUND', points: n,
                 h: box ? +(box.hi[1] - box.lo[1]).toFixed(3) : null, dist: +Math.hypot(dx, mid.y - e.y, dz).toFixed(2), px };
      }, eye);
      await wall(600);
    }
    console.log(el(), ph, name, JSON.stringify(m));
    await p.screenshot({ path: `${OUT}/${ph}-${name}.png`, timeout: 240000 });
  }
}
console.log('errors', errs.length ? errs.slice(0, 8).join('\n') : 'none');
await b.close();
