/* v30.0 (R52): WHAT IS AT A PIXEL of one of e5c2world.mjs's views: the chapter booted, the lens placed as that probe places it,
   then a ray cast through each named pixel against every mesh and sprite of the world (hidden ones skipped, transparent ones
   kept), each hit named with its parents, its material's kind and blending, its distance and its world point. For a shape
   in a photograph nobody can name.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop PICK="view:x,y;x,y" sh tools/bslot.sh node tools/probes/e5c2pick.mjs
   (x, y in CSS pixels of that view's window) */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'desktop', PHONE = VIEW === 'phone';
const GW = -0.02, GK = -0.30, GR = -0.45;
const ALL = {
  field:  ['safe', 'STREET', 24, GK + 1.6, 40, -16, 9.0, 44, 0],
  street: ['safe', 'STREET', 24, GK + 1.6, 16.2, -14, 4.0, 3.0, 0],
  eisen:  ['safe', 'STREET', -2.5, GR + 1.6, 16.5, -25, 5.5, 1.0, PHONE ? 70 : 58],
  doorout: ['safe', 'CAFE', 1.55, 1.62, 2.2, 0, 3.0, 30, 0]
};
const [vname, pix] = (process.env.PICK || 'field:790,410').split(':');
const pts = pix.split(';').map(s => s.split(',').map(Number));
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
p.on('pageerror', e => console.log('PAGEERROR', e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const [phase, look, x, y, z, tx, ty, tz, fov] = ALL[vname];
await p.evaluate((ph) => window.__enc.stage.setPhase(ph), phase);
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 }); await frames(4);
const yawD = Math.atan2(-(tx - x), -(tz - z)) * 180 / Math.PI, pitchD = Math.atan2(ty - y, Math.hypot(tx - x, tz - z)) * 180 / Math.PI;
await p.evaluate(([look, x, y, z, yawD, pitchD, fov]) => { const E = window.__enc, S = E.stage, d = Math.PI / 180;
  S.blockers.length = 0;
  if (S.presets && S.presets[look]) E.kit.daylight(S.presets[look], 0);
  S.groundAt = () => y - 1.62;
  E.yaw.position.set(x, y, z); E.yaw.rotation.y = yawD * d; E.pitch.rotation.x = pitchD * d;
  const cam = E.pitch.children.find(o => o.isCamera); if (cam) { cam.fov = fov || 72; cam.updateProjectionMatrix(); } }, [look, x, y, z, yawD, pitchD, fov]);
await frames(3); await p.waitForTimeout(1500);
await p.evaluate(([x, y, z]) => { window.__enc.yaw.position.set(x, y, z); }, [x, y, z]); await frames(3);
const out = await p.evaluate((pts) => {
  const E = window.__enc, S = E.stage, cam = E.pitch.children.find(o => o.isCamera), T = cam.constructor;
  cam.updateMatrixWorld(true);
  const THREE = window.__enc.THREE || null;
  const res = [];
  for (const [px, py] of pts) {
    const ndc = { x: px / innerWidth * 2 - 1, y: -(py / innerHeight) * 2 + 1 };
    /* the ray by hand: from the lens through the pixel */
    const o = cam.getWorldPosition(new cam.position.constructor());
    const v = new cam.position.constructor(ndc.x, ndc.y, 0.5).unproject(cam).sub(o).normalize();
    const hits = [];
    S.world.updateMatrixWorld(true);
    const rc = new (window.__enc.Raycaster || Object)();
    S.world.traverse(q => {
      if (!(q.isMesh || q.isSprite)) return; for (let a = q; a; a = a.parent) if (!a.visible) return;
      let d = null, pt = null;
      if (q.isSprite) { const c = q.getWorldPosition(new cam.position.constructor()); const w = c.clone().sub(o); const t = w.dot(v); if (t <= 0) return;
        const perp = w.clone().sub(v.clone().multiplyScalar(t)).length(); const s = Math.max(q.scale.x, q.scale.y) * 0.5; if (perp < s) { d = t; pt = c; } }
      else { const g = q.geometry; if (!g || !g.attributes.position) return; if (!g.boundingSphere) g.computeBoundingSphere();
        const bs = g.boundingSphere.clone().applyMatrix4(q.matrixWorld); const w = bs.center.clone().sub(o); const t = w.dot(v);
        if (w.clone().sub(v.clone().multiplyScalar(t)).length() > bs.radius) return;
        /* triangle by triangle */
        const pa = g.attributes.position, idx = g.index, n = idx ? idx.count : pa.count, A = new cam.position.constructor(), B = A.clone(), C = A.clone(), mw = q.matrixWorld;
        for (let i = 0; i < n; i += 3) {
          const ia = idx ? idx.getX(i) : i, ib = idx ? idx.getX(i + 1) : i + 1, ic = idx ? idx.getX(i + 2) : i + 2;
          A.fromBufferAttribute(pa, ia).applyMatrix4(mw); B.fromBufferAttribute(pa, ib).applyMatrix4(mw); C.fromBufferAttribute(pa, ic).applyMatrix4(mw);
          const e1 = B.clone().sub(A), e2 = C.clone().sub(A), h = v.clone().cross(e2), a = e1.dot(h); if (Math.abs(a) < 1e-9) continue;
          const f = 1 / a, s = o.clone().sub(A), u = f * s.dot(h); if (u < 0 || u > 1) continue; const qq = s.clone().cross(e1), vv = f * v.dot(qq); if (vv < 0 || u + vv > 1) continue;
          const t2 = f * e2.dot(qq); if (t2 > 0.05 && (d == null || t2 < d)) { d = t2; pt = o.clone().add(v.clone().multiplyScalar(t2)); } } }
      if (d == null) return;
      const chain = []; for (let a = q; a && a !== S.world; a = a.parent) chain.push(a.name || a.type);
      const m = [].concat(q.material)[0];
      hits.push({ d: +d.toFixed(2), at: pt ? [+pt.x.toFixed(2), +pt.y.toFixed(2), +pt.z.toFixed(2)] : null, kind: q.type, chain: chain.join(' < '),
        mat: m ? (m.type + (m.blending === 2 ? ' ADD' : '') + (m.transparent ? ' transp' : '') + ' op ' + (m.opacity != null ? m.opacity.toFixed(2) : '?') + ' col ' + (m.color ? m.color.getHexString() : '')) : '',
        pos: [+q.position.x.toFixed(2), +q.position.y.toFixed(2), +q.position.z.toFixed(2)], rot: [+q.rotation.x.toFixed(2), +q.rotation.y.toFixed(2), +q.rotation.z.toFixed(2)],
        geo: q.geometry && q.geometry.parameters ? JSON.stringify(q.geometry.parameters) : '' });
    });
    hits.sort((a, b) => a.d - b.d);
    res.push({ px, py, from: [o.x, o.y, o.z].map(n => +n.toFixed(2)), dir: [v.x, v.y, v.z].map(n => +n.toFixed(3)), hits: hits.slice(0, 12) });
  }
  return res;
}, pts);
for (const r of out) { console.log('PIXEL', r.px, r.py, 'from', JSON.stringify(r.from), 'dir', JSON.stringify(r.dir));
  for (const h of r.hits) console.log('  ', h.d, JSON.stringify(h.at), h.kind, '|', h.chain, '|', h.mat, '| pos', JSON.stringify(h.pos), 'rot', JSON.stringify(h.rot), h.geo); }
await b.close();
