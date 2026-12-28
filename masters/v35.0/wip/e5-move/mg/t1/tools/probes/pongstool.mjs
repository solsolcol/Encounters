/* v29.1 (R112): PONG STANDING BESIDE THE STOOL HE ONCE SAT ON, in episode 4 chapter 2. After the clearing he stands where
   he sat on the floor (PFLOOR), the customers' right stool behind him. This probe: the chapter booted, the clearing's
   bookmark applied, every person waited for; Pong stood on his spot; then in the shop's frame
     1. which of his skin's points stand inside the stool's collider column (0.4 m square, 0.72 m tall): their box and the
        bones they ride (each point's heaviest bone);
     2. the stool's DRAWN meshes near it (by their boxes) and the nearest his skin comes to their vertices, and where;
   and photographs from a free eye at his side and from behind the stool (phone size, two pixels a point). He is stood on
   PSTAND where the chapter has one (v29.1: a step toward the room from PFLOOR), else on PFLOOR. PICS=0: the measure only.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [SWAPJS=e4c2=src/chapters/e4/e4c2.js] sh tools/bslot.sh node tools/probes/pongstool.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/pongstool'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const wall = (ms) => p.evaluate((ms) => new Promise(r => { const t0 = performance.now(); const f = () => (performance.now() - t0 >= ms ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), ms);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wall(3000);
/* the free eye: the bookmark without his kneeling, so the lens stands where each view puts it */
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:tA,x'));
await p.waitForFunction(() => { const S = window.__enc.stage; return window.__enc.getState() === 'play' && S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
await wall(2000);
const stand = () => p.evaluate(() => { const S = window.__enc.stage, P = S.cast.pong, at = S.film.PSTAND || S.film.PFLOOR; P.seated = false; P.sitW = 0; P.sitOff = null; P.walk = null; P.group.position.x = at.x; P.group.position.z = at.z; });
await stand(); await wall(600); await stand(); await wall(300);
const m = await p.evaluate(() => {
  const S = window.__enc.stage, W = S.film.worldS, PS = S.film.PSTOOL, P = S.cast.pong;
  P.group.updateWorldMatrix(true, true); W.updateWorldMatrix(true, true);
  const inBox = [], bones = {}, pts = [];
  P.model.traverse(o => { if (!o.isSkinnedMesh) return; o.skeleton.update();
    const g = o.geometry, n = g.attributes.position.count, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    for (let i = 0; i < n; i++) { const v = o.getVertexPosition(i, o.position.clone()); v.applyMatrix4(o.matrixWorld); W.worldToLocal(v);
      pts.push([v.x, v.y, v.z]);
      if (Math.abs(v.x - PS.x) < 0.2 && Math.abs(v.z - PS.z) < 0.2 && v.y < 0.72) {
        let bw = -1, bi = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; bi = si.getComponent(i, k); } }
        const nm = o.skeleton.bones[bi].name.replace(/^.*:/, ''); bones[nm] = (bones[nm] || 0) + 1; inBox.push([v.x, v.y, v.z]); } } });
  const box = (a) => { if (!a.length) return null; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const v of a) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } return { lo: lo.map(x => +x.toFixed(3)), hi: hi.map(x => +x.toFixed(3)) }; };
  /* the stool's drawn meshes: every mesh of the shop whose box (in the shop's frame) lies within 0.35 m of the stool's centre, under 0.9 m */
  const T = P.group.position.constructor, near = [], sv = [];
  W.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || !o.visible) return; let vis = true; for (let q = o; q; q = q.parent) if (!q.visible) vis = false; if (!vis) return;
    const g = o.geometry; if (!g || !g.attributes || !g.attributes.position) return; const n = g.attributes.position.count; if (n > 200000) return;
    const loc = []; for (let i = 0; i < n; i++) { const v = new T().fromBufferAttribute(g.attributes.position, i); if (o.isInstancedMesh) continue; v.applyMatrix4(o.matrixWorld); W.worldToLocal(v); loc.push([v.x, v.y, v.z]); }
    const bx = box(loc); if (!bx) return; const cx = (bx.lo[0] + bx.hi[0]) / 2, cz = (bx.lo[2] + bx.hi[2]) / 2;
    if (Math.hypot(cx - PS.x, cz - PS.z) < 0.35 && bx.hi[1] < 0.95 && bx.hi[0] - bx.lo[0] < 0.8) { near.push({ name: o.name || o.parent && o.parent.name || '?', n, box: bx }); for (let i = 0; i < loc.length; i += Math.max(1, Math.floor(loc.length / 4000))) sv.push(loc[i]); } });
  let best = 1e9, at = null; for (let i = 0; i < pts.length; i += 3) { const a = pts[i]; if (Math.abs(a[0] - PS.x) > 0.6 || Math.abs(a[2] - PS.z) > 0.6) continue; for (const c of sv) { const d = Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]); if (d < best) { best = d; at = [a.map(x => +x.toFixed(3)), c.map(x => +x.toFixed(3))]; } } }
  return { PS, pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(3)), inBox: inBox.length, inBoxBox: box(inBox), bones, stoolMeshes: near, nearestStool: +best.toFixed(3), at };
});
console.log(JSON.stringify(m, null, 1));
const shots = [
  ['2-behind-stool', [1.3, 1.1, -1.9], 180, -14],
  ['3-from-kneel', [0, 0.88, 0.78], -40, -6],
  ['4-closer-hand', [1.9, 0.9, 0.3], 60, -18]
];
for (const [name, e, yawD, pitD] of (process.env.PICS === '0' ? [] : shots)) {
  for (let k = 0; k < 2; k++) {
    await stand();
    await p.evaluate(([e, yawD, pitD]) => { const E = window.__enc, d = Math.PI / 180;
      E.yaw.position.set(e[0], e[1], e[2]); E.yaw.rotation.y = yawD * d; E.pitch.rotation.x = pitD * d; }, [e, yawD, pitD]);
    await wall(700);
  }
  await p.screenshot({ path: `${OUT}/${name}.png`, timeout: 240000 }); console.log('PIC', name);
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
