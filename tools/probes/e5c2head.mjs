/* v30.0 (E5C2, build 7, 4 Dec 2026): WHERE DARREN'S FOREHEAD IS AS HE LIES, MEASURED. The tug of war's line ends at SPOT.head
   (c_play.js headSpot: his Head bone, 9 cm up, 4 cm along -z); on a phone it was drawn on his neck below his chin. This reads,
   in the tug phase, his head's own bones (Head, head_end at its crown, headfront at its face) where his lying take lays them,
   his head's skin (the points weighted most to Head): its extent along the crown and the face, the point of it furthest out
   on the face side two thirds of the way to the crown (the forehead); and each projected through the tug's own lens.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... sh tools/bslot.sh node tools/probes/e5c2head.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
await p.evaluate(() => window.__enc.stage.setPhase('tug'));
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 600000, polling: 300 });
await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 8 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
const out = await p.evaluate(() => {
  const E = window.__enc, S = E.stage, P = S.dbg.cast.darren, cam = E.camera, V3 = cam.position.constructor;
  P.group.updateMatrixWorld(true); cam.updateMatrixWorld();
  const at = (b) => { if (!b) return null; const v = new V3(); b.getWorldPosition(v); return v; };
  const pr = (v) => { if (!v) return null; const n = v.clone().project(cam); return [Math.round((n.x * 0.5 + 0.5) * innerWidth), Math.round((-n.y * 0.5 + 0.5) * innerHeight), +n.z.toFixed(3)]; };
  const bone = (re) => { for (const k in P.bone) if (re.test(k)) return P.bone[k]; return null; };
  const H = at(bone(/^(mixamorig:?)?Head$/)), HE = at(bone(/head_?end/i)), HF = at(bone(/headfront/i)), N = at(bone(/^(mixamorig:?)?[Nn]eck$/));
  /* the head's skin: every shown point weighted most to Head (or its end bones) */
  const pts = []; const v = new V3();
  for (const q of [].concat(...P.lv.map(l => l || []))) { if (!q.visible || !q.isSkinnedMesh) continue; const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight;
    const names = q.skeleton.bones.map(b => b.name); q.skeleton.update();
    for (let i = 0; i < pos.count; i += 3) { let best = -1, bw = -1; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > bw) { bw = w; best = si.getComponent(i, c); } }
      if (!/^(mixamorig:?)?Head$|head_?end|headfront/i.test(names[best] || '')) continue; q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); pts.push(v.clone()); } }
  let fore = null, info = null;
  if (H && HE && HF && pts.length) {
    const crown = HE.clone().sub(H).normalize(), face = HF.clone().sub(H); face.addScaledVector(crown, -face.dot(crown)); face.normalize();
    let c0 = 1e9, c1 = -1e9; for (const q of pts) { const c = q.clone().sub(H).dot(crown); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
    const band = c0 + (c1 - c0) * 0.68; let bestF = -1e9;
    for (const q of pts) { const d = q.clone().sub(H); const c = d.dot(crown); if (Math.abs(c - band) > 0.012) continue; const f = d.dot(face); if (f > bestF) { bestF = f; fore = q.clone(); } }
    info = { crown: crown.toArray().map(x => +x.toFixed(3)), face: face.toArray().map(x => +x.toFixed(3)), crownSpan: [+c0.toFixed(3), +c1.toFixed(3)], foreOut: +bestF.toFixed(3), n: pts.length };
  }
  const f3 = (x) => x ? x.toArray().map(y => +y.toFixed(3)) : null;
  const spot = window.__enc.stage.plan ? null : null;
  return { Head: f3(H), head_end: f3(HE), headfront: f3(HF), neck: f3(N), forehead: f3(fore), info, scr: { Head: pr(H), head_end: pr(HE), headfront: pr(HF), forehead: pr(fore) }, cam: f3(cam.getWorldPosition(new V3())) };
});
console.log(JSON.stringify(out, null, 1));
console.log('page errors', errs.length);
await b.close();
