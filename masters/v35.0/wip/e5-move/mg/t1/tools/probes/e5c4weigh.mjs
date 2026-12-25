/* e5c4weigh.mjs (v32.0, CP5.6) · WHAT A FRAME OF EPISODE 5 CHAPTER 4 IS MADE OF: the chapter booted to play, the eye stood
   at a place on the road (as e5c4road.mjs stands it), and every mesh the lens can see listed by what it is: its
   triangles (an instanced one times its count), heaviest first, with the frame's own count from the renderer beside
   the sum. A mesh counts when it and every parent are shown and its bounding sphere meets the lens's frustum, which is
   what the renderer itself tests.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [VIEWS="name:s:d:turn:tip,..."] [HIDE=1] sh tools/bslot.sh node tools/probes/e5c4weigh.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const HIDE = !!process.env.HIDE;
const VIEWS = (process.env.VIEWS || 'start:23:0:0:-4').split(',').map(v => { const [n, s, d, turn, tip] = v.split(':'); return { n, s: +s, d: +d, turn: +(turn || 0), tip: +(tip || 0) }; });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=' + (process.env.CH || 'e5c4'), { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { const S = window.__enc.stage; return !S.ready || (S.ready() && (!S.info || S.info().applied !== false)); } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await sleep(3000);
/* PHASE=fence: the play put where THE FENCE's film leaves it (he at the stair's foot), so a probe standing him past the
   hill's foot does not start that film under its own pictures (it did, 14 Dec 2026: nine people and a film's lens) */
if (process.env.PHASE) { await p.evaluate((ph) => window.__enc.stage.setPhase(ph), process.env.PHASE);
  await p.waitForFunction((ph) => { try { const i = window.__enc.stage.info(); return i.phase === ph && window.__enc.getState() === 'play'; } catch { return false; } }, process.env.PHASE, { timeout: 300000, polling: 300 }); await sleep(1500); }
await p.evaluate((hide) => { const E = window.__enc, D = E.stage.dbg; if (!D) return; if (D.FOL) for (const F of D.FOL) F.held = true; if (D.IN) D.IN.taught = true;
  if (hide && D.cast) for (const n in D.cast) { const Q = D.cast[n]; if (Q && Q.group) Q.group.visible = false; } }, HIDE);
for (const v of VIEWS) {
  if (!Number.isNaN(v.s)) await p.evaluate((v) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(v.s, v.d);
    E.yaw.position.set(q[0], 1.62, q[1]); E.yaw.rotation.y = P.yawIn(v.s) - v.turn * Math.PI / 180; E.pitch.rotation.x = v.tip * Math.PI / 180; }, v);
  await frames(8); await sleep(900); await frames(3);
  const r = await p.evaluate(() => { const E = window.__enc, THREE = E.stage.dbg.THREE, cam = E.camera || E.cam; const R = E.renderer;
    let scene = null; E.yaw.traverseAncestors(o => { scene = o; }); if (!scene) scene = E.scene;
    cam.updateMatrixWorld(true); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const by = {}; let sum = 0; const sp = new THREE.Sphere(), wp = new THREE.Vector3();
    const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    scene.traverse(o => { if (!(o.isMesh || o.isPoints || o.isLine) || !shown(o)) return; const g = o.geometry; if (!g) return;
      if (o.frustumCulled !== false) { if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); sp.copy(o.boundingSphere).applyMatrix4(o.matrixWorld); } else { if (!g.boundingSphere) g.computeBoundingSphere(); sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); } if (!fr.intersectsSphere(sp)) return; }
      const n = (g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0)) / 3 * (o.isInstancedMesh ? o.count : 1);
      /* what it is: its own name, else its nearest named parent's below the chapter's root, else its picture's or its
         material's; a stood model (a group with no name) is told apart by where it stands, to the metre */
      let name = ''; for (let q = o; q && !name; q = q.parent) { if (q.parent && q.parent.parent && q.name && !/^Scene$|^RootNode$|^Sketchfab|^root$|^GLTF/i.test(q.name)) name = q.name; }
      const m0 = [].concat(o.material)[0]; if (!name) name = '(' + (m0 && (m0.name || (m0.map && m0.map.name)) || o.type) + ')';
      o.getWorldPosition(wp); const big = n >= 20000 ? ' @' + Math.round(wp.x) + ',' + Math.round(wp.z) : '';
      by[name + big] = (by[name + big] || 0) + n; sum += n; });
    const rows = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 26).map(([k, n]) => k + ' ' + Math.round(n));
    return { sum: Math.round(sum), frame: R && R.info ? R.info.render.triangles : null, rows }; });
  console.log('== ' + v.n, 'sum of what the lens meets', r.sum, '| the frame', r.frame); for (const row of r.rows) console.log('   ', row);
}
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 10)) console.log(' ', e);
await b.close(); process.exit(errs.length ? 1 : 0);
