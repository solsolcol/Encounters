/* v31.0 (E5C3, R14's debug): DESMOND'S SOLES AS THE GAME DRAWS HIM, against what each take alone gives. feetscan.mjs read his
   soles 1.5 to 1.7 cm under the corridor's floor; tools/probes/e5c3feet.mjs read every take alone, on both bodies, at 3 mm
   (its own grounding). This reads him LIVE in the knock phase, standing at his place and then walking to the lift, every
   0.4 s: the takes' weights, the model's height (the grounding's offset as the frame blends it), the group's height, the
   lowest vertex riding each foot on the body drawn, and what feetscan takes as the floor there (the ground and any flat
   thing laid on it: a light's painted pool on the tiles is one).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c3feetlive.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 400 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('knock'));
const read = () => p.evaluate(() => {
  const E = window.__enc, P = E.stage.dbg.cast.desmond, THREE = E.stage.dbg.THREE, v = new THREE.Vector3(), scene = E.scene;
  scene.updateMatrixWorld(true);
  const vis = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const floors = [];
  scene.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || !vis(o) || !o.geometry) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (bb.max.y - bb.min.y < 0.06 && bb.max.y < 0.3 && bb.max.y > 0.001 && (bb.max.x - bb.min.x) > 0.3) floors.push({ bb, name: o.name || (o.material && o.material.type) || '' }); });
  const floorAt = (x, z) => { let y = 0, by = 'ground'; for (const f of floors) if (x >= f.bb.min.x && x <= f.bb.max.x && z >= f.bb.min.z && z <= f.bb.max.z && f.bb.max.y > y) { y = f.bb.max.y; by = f.name + ' ' + f.bb.max.y.toFixed(4); } return [y, by]; };
  const out = { cur: P.cur, w: Object.fromEntries(Object.entries(P.w || {}).filter(([k, x]) => x > 0.001).map(([k, x]) => [k, +x.toFixed(3)])),
                modelY: +P.model.position.y.toFixed(4), groupY: +P.group.position.y.toFixed(4), at: [+P.group.position.x.toFixed(2), +P.group.position.z.toFixed(2)], skins: [] };
  for (let lv = 0; lv < 4; lv++) for (const m of (P.lv && P.lv[lv]) || []) { if (!vis(m)) continue;
    m.skeleton.update(); const pos = m.geometry.attributes.position, si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight;
    const foot = m.skeleton.bones.map(bn => /(Left|Right)(Foot|Toe\w*)$/.test(bn.name)); let lo = Infinity, lx = 0, lz = 0;
    for (let i = 0; i < pos.count; i++) { let fw = 0; for (let c = 0; c < 4; c++) if (foot[si.getComponent(i, c)]) fw += sw.getComponent(i, c); if (fw < 0.5) continue;
      m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); if (v.y < lo) { lo = v.y; lx = v.x; lz = v.z; } }
    const [fy, by] = floorAt(lx, lz); out.skins.push({ lv, sole: +lo.toFixed(4), floor: by, against: +(lo - fy).toFixed(4) }); }
  return out; });
for (let k = 0; k < 30; k++) { const r = await read(); console.log(JSON.stringify(r)); await p.evaluate(() => new Promise(r => setTimeout(r, 400))); }
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
