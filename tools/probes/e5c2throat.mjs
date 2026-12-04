/* v30.0 (E5C2, 4 Dec 2026): A CLOSE LOOK AT A BODY'S SKIN, TO TELL PAINT FROM SHAPE. A mark seen in a close-up (Darren's
   throat: a pale two-triangle patch with hard edges) is either in the paint or in the surface's normals. The chapter booted,
   a phase applied (Darren seated where the films seat him), the lens set close before the place asked (in front of him,
   looking at it), and the same picture taken three ways: AS DRAWN; UNLIT (his materials' colour sheets only: what the paint
   holds); NORMALS (his surface's normals as colour: what the shape holds). And the place's pixel at the picture's middle
   cast into his skin: the triangle hit, its corners' places on the paint sheet (u, v), the triangles round it.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHASE=sit] [AT=throat|jaw] [DIST=0.32] [FOV=30] [OUT=dir] sh tools/bslot.sh node tools/probes/e5c2throat.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHASE = process.env.PHASE || 'sit', AT = process.env.AT || 'throat', DIST = +(process.env.DIST || 0.32), FOV = +(process.env.FOV || 30);
const OUT = process.env.OUT || '/tmp/e5c2throat'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate((ph) => window.__enc.stage.setPhase(ph), PHASE);
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const C = window.__enc.stage.dbg.cast; return C && C.darren && C.darren.ready; }, null, { timeout: 600000, polling: 300 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await frames(8);
await p.evaluate(() => { for (const id of ['hud', 'hint', 'objective', 'reticle']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } document.body.classList.add('probeHide'); });
/* the place: the throat (between the chin and the collar, a little in front of the neck bone) or the jaw's line; the lens
   DIST metres in front of it, along the way his face looks */
const info = await p.evaluate(([AT, DIST, FOV]) => {
  const E = window.__enc, S = E.stage, P = S.dbg.cast.darren, cam = E.camera, V3 = cam.position.constructor;
  P.group.updateMatrixWorld(true);
  const hd = new V3(), nk = new V3(), fw = new V3(0, 0, 1);
  P.head.getWorldPosition(hd);
  const neck = P.bone && (P.bone.Neck || P.bone.neck || P.bone['mixamorig:Neck']); if (neck) neck.getWorldPosition(nk); else nk.copy(hd).add(new V3(0, -0.08, 0));
  fw.applyQuaternion(P.group.getWorldQuaternion(new cam.quaternion.constructor())); fw.y = 0; fw.normalize();
  const tgt = AT === 'jaw' ? hd.clone().add(new V3(0, -0.04, 0)).addScaledVector(fw, 0.07) : nk.clone().add(new V3(0, 0.0, 0)).addScaledVector(fw, 0.06);
  const eye = tgt.clone().addScaledVector(fw, DIST).add(new V3(0, 0.03, 0));
  window.__probeCam = { eye: eye.toArray(), tgt: tgt.toArray(), fov: FOV };
  return { head: hd.toArray().map(v => +v.toFixed(3)), neck: nk.toArray().map(v => +v.toFixed(3)), fw: fw.toArray().map(v => +v.toFixed(3)), eye: eye.toArray().map(v => +v.toFixed(3)), tgt: tgt.toArray().map(v => +v.toFixed(3)) };
}, [AT, DIST, FOV]);
console.log('place', JSON.stringify(info));
/* the lens there, as the world probe places it (the play's eye rides the floor: the floor is told to stand under it) */
const placeLens = () => p.evaluate(() => { const E = window.__enc, S = E.stage, C = window.__probeCam, d = Math.PI / 180;
  const [x, y, z] = C.eye, [tx, ty, tz] = C.tgt;
  if (!S.__g0) S.__g0 = S.groundAt; S.groundAt = () => y - 1.62;
  E.yaw.position.set(x, y, z); E.yaw.rotation.y = Math.atan2(-(tx - x), -(tz - z)); E.pitch.rotation.x = Math.atan2(ty - y, Math.hypot(tx - x, tz - z));
  const cam = E.pitch.children.find(o => o.isCamera); if (cam) { cam.fov = C.fov; cam.updateProjectionMatrix(); } });
await placeLens(); await frames(6); await p.waitForTimeout(800); await placeLens(); await frames(3);
const shot = async (name) => { await frames(4); await p.screenshot({ path: OUT + '/' + AT + '-' + name + '.png' }); console.log('picture', OUT + '/' + AT + '-' + name + '.png'); };
await shot('drawn');
/* unlit: each of his meshes drawn with its colour sheet only; normals: with its normals as colour */
for (const mode of ['unlit', 'normals']) {
  await p.evaluate((mode) => {
    const E = window.__enc, P = E.stage.dbg.cast.darren, keep = window.__keepMats = window.__keepMats || new Map();
    P.group.traverse(q => { if (!q.isMesh) return; if (!keep.has(q)) keep.set(q, q.material);
      const m0 = keep.get(q), Ctor = m0.constructor;
      if (mode === 'unlit') { const m = m0.clone(); if (m.emissive) { m.emissive.setRGB(1, 1, 1); m.emissiveMap = m0.map; m.emissiveIntensity = 1; } if (m.color) m.color.setRGB(0, 0, 0); q.material = m; }
      else { const m = m0.clone(); m.map = null; if (m.color) m.color.setRGB(0.75, 0.75, 0.75); m.roughness = 1; m.metalness = 0; q.material = m; } });
  }, mode);
  await placeLens(); await frames(6); await p.waitForTimeout(400); await placeLens(); await frames(2);
  await shot(mode);
}
console.log('page errors', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
