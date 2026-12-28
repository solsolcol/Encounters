/* v29.1 (R112): PONG ON THE FLOOR in episode 4 chapter 2, measured and photographed. Chad, 3 Dec 2026: "ton at the back
   should not be sitting on a high chair, he should be seated on the floor next to or behind lersi chin. Make sure this
   does not break the framing of all relevant cutscenes or gameplay sections". The chapter booted, the clearing's bookmark
   applied (knelt, bowed, told, examined), every person waited for; then IN THE SHOP'S FRAME (worldS):
     - Pong's skin: its lowest point (on the tiles: 0 to 1 cm), its box, how many of its points stand inside the stool
       behind him (buildShop's, boxed 0.4 m square and 0.72 m tall), inside the woven mat's things, under the floor;
     - the nearest his skin comes to Lersi Chin's (every 7th point of each), and where;
   and photographs at a phone's real size drawn at two pixels a point: from where the player kneels turned to him, from
   where the clearing begins, from his side, from before his face, from above; then (RISE=1) the warning, his rising and
   his walk to the shutter, from where the player kneels.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [RISE=1] sh tools/bslot.sh node tools/probes/pongfloor.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/pongfloor'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(3000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x'));
await p.waitForFunction(() => { const S = window.__enc.stage; return window.__enc.getState() === 'play' && S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
await wall(2500);
const m = await p.evaluate(() => {
  const S = window.__enc.stage, W = S.film.worldS, T = window.__enc.THREE || null;
  const pts = (P) => { const out = []; if (!P || !P.model) return out; P.group.updateWorldMatrix(true, true);
    P.model.traverse(o => { if (!o.isSkinnedMesh) return; o.skeleton.update(); const n = o.geometry.attributes.position.count;
      for (let i = 0; i < n; i++) { const v = o.getVertexPosition(i, o.position.clone()); v.applyMatrix4(o.matrixWorld); W.worldToLocal(v); out.push([v.x, v.y, v.z]); } }); return out; };
  const pp = pts(S.cast.pong), lp = pts(S.cast.lersi);
  const box = (a) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const v of a) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } return { lo: lo.map(x => +x.toFixed(3)), hi: hi.map(x => +x.toFixed(3)) }; };
  const PS = S.film.PSTOOL, inStool = pp.filter(v => Math.abs(v[0] - PS.x) < 0.2 && Math.abs(v[2] - PS.z) < 0.2 && v[1] < 0.72).length;
  const under = pp.filter(v => v[1] < -0.002).length;
  let best = 1e9, at = null;
  for (let i = 0; i < pp.length; i += 7) { const a = pp[i]; for (let j = 0; j < lp.length; j += 7) { const c = lp[j];
    const d = Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]); if (d < best) { best = d; at = [a.map(x => +x.toFixed(3)), c.map(x => +x.toFixed(3))]; } } }
  const P = S.cast.pong;
  return { pong: { n: pp.length, box: box(pp), low: +Math.min(...pp.map(v => v[1])).toFixed(4), inStool, under, pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(3)), ry: +P.group.rotation.y.toFixed(3), sitW: P.sitW, diag: P.diag },
           lersi: { box: box(lp) }, nearest: { d: +best.toFixed(3), at }, blockers: S.blockers ? S.blockers.length : null };
});
console.log(JSON.stringify(m));
const shots = [
  ['1-kneel-right', [0, 0.88, 0.78], -40, -10],
  ['2-stand-start', [-0.95, 1.62, 1.25], -40, -20],
  ['3-side', [2.1, 1.1, 0.4], 57, -24],
  ['4-front', [-0.15, 0.85, 0.12], -70, -8],
  ['5-above', [1.0, 2.4, 0.75], 0, -60],
  ['6-kneel-ahead', [0, 0.88, 0.78], 0, -6]
];
/* the views from a free eye: the bookmark applied again without his kneeling (the kneel's pose holds the eye and clamps
   its turn), so the lens stands where each view puts it; the cast as before (clearStage seats both either way) */
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:tA,x'));
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
await wall(2000);
for (const [name, e, yawD, pitD] of shots) {
  for (let k = 0; k < 2; k++) {
    await p.evaluate(([e, yawD, pitD]) => { const E = window.__enc, d = Math.PI / 180;
      E.yaw.position.set(e[0], e[1], e[2]); E.yaw.rotation.y = yawD * d; E.pitch.rotation.x = pitD * d; }, [e, yawD, pitD]);
    await wall(700);
  }
  await p.screenshot({ path: `${OUT}/${name}.png`, timeout: 240000 }); console.log('PIC', name);
}
if (process.env.RISE) {
  await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x,c'));
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
  const t0 = Date.now();
  for (let i = 0; i < 14; i++) {
    await p.evaluate(() => { const E = window.__enc, d = Math.PI / 180; E.yaw.rotation.y = -38 * d; E.pitch.rotation.x = -2 * d; });
    await wall(i ? 900 : 9500);
    const s = await p.evaluate(() => { const P = window.__enc.stage.cast.pong; return { sitW: +P.sitW.toFixed(2), pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)), st: window.__enc.getState() }; });
    await p.screenshot({ path: `${OUT}/7-rise-${String(i).padStart(2, '0')}.png`, timeout: 240000 }); console.log('RISE', i, ((Date.now() - t0) / 1000).toFixed(1), JSON.stringify(s));
  }
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
