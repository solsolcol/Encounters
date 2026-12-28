# cutD.py <tree> : THE PRE-ROLL DRAWS ONLY WHAT IT HAS NOT DRAWN
from cutlib import *
s=get('src/main.js')
s=rep(s,"const pre = { on: false, n: 0, all: 0, ms: 0, capped: false, runs: 0, intro: false };\n","const pre = { on: false, n: 0, all: 0, same: 0, ms: 0, capped: false, runs: 0, intro: false };\n")
s=rep(s,"""const _prScis = new THREE.Vector4();
function prerollDraw(all) {
  scene.updateMatrixWorld();
""","""/* AN `'all'` STEP DRAWS WHAT IS NEW IN IT, AND NOTHING ELSE (24 Dec 2026, the wait before the finale's opening measured: 122 steps, 3 s on a fast machine, and stopped at its 12 s on a mid phone's speed with the last shots never reached). Such a step is there for
   what it draws for the FIRST time: a thing not drawn before, or drawn in another state (another geometry, material, picture, blend, depth, side, layer), or in another staging (other lights, another mirror or screen drawing a picture of its own, the soft focus
   on or off). So what each step has staged is read first. What has been drawn already in the same staging is taken off every lens for the one draw (its layers, as the engine's own culling does it: the world's lens, a mirror's and the focus's depth pass alike
   pass it by), and what draws a picture of its own, a mirror, is always drawn, so what is new reaches that picture too. A step with nothing new is not drawn at all. The whole pictures at the cuts are all drawn whole, as ever. Held by tools/probes/glstate.mjs:
   the film still draws nothing for the first time. `?opt=preSkip:0` draws every step whole */
const prSeen = new Map(), _prSee = [], _prNew = [], _prOld = [], _prMask = [];
/* (one thing in one paint, as a number: whatever of it is part of how the graphics chip draws it. A see-through paint with two sides is drawn twice by three, back and front, and marked changed at each: its version says nothing) */
function prerollLook(o, m) {
  let h = 7; const t = (v) => v && v.isTexture ? v.id : 0, g = o.geometry;
  h = Math.imul(h ^ (g ? g.id : 0), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ m.id, 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ (m.transparent && m.side === THREE.DoubleSide && !m.forceSinglePass ? 0 : m.version), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ o.layers.mask, 0x9E3779B1); h ^= h >>> 15;
  h = Math.imul(h ^ ((m.transparent ? 1 : 0) | (m.depthTest ? 2 : 0) | (m.depthWrite ? 4 : 0) | (m.colorWrite ? 8 : 0) | (m.alphaToCoverage ? 16 : 0) | (m.polygonOffset ? 32 : 0) | (m.stencilWrite ? 64 : 0) | (m.premultipliedAlpha ? 128 : 0) | (m.wireframe ? 256 : 0) | (m.fog ? 512 : 0) | (m.alphaTest > 0 ? 1024 : 0) | (m.side << 11) | (m.blending << 13) | (m.depthFunc << 16) | (o.castShadow ? 1 << 20 : 0) | (o.receiveShadow ? 1 << 21 : 0)), 0x9E3779B1); h ^= h >>> 15;
  if (m.blending === THREE.CustomBlending) { h = Math.imul(h ^ (m.blendSrc * 7 + m.blendDst * 131 + m.blendEquation * 17), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ ((m.blendSrcAlpha || 0) * 7 + (m.blendDstAlpha || 0) * 131 + (m.blendEquationAlpha || 0) * 17), 0x9E3779B1); h ^= h >>> 15; }
  h = Math.imul(h ^ t(m.map), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.alphaMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.normalMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.emissiveMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.roughnessMap), 0x9E3779B1); h ^= h >>> 15;
  h = Math.imul(h ^ t(m.metalnessMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.aoMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.lightMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.bumpMap), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h ^ t(m.envMap), 0x9E3779B1); h ^= h >>> 15;
  if (m.isShaderMaterial) for (const k in m.uniforms) { const u = m.uniforms[k], v = u && u.value; if (v && v.isTexture) { h = Math.imul(h ^ v.id, 0x9E3779B1); h ^= h >>> 15; } }
  return h;
}
function prerollFresh() {
  const see = _prSee; see.length = 0; _prNew.length = 0; _prOld.length = 0; let own = 0, li = 0;
  scene.traverseVisible(o => { if (o.isLight) { if (!o.isAmbientLight) li = Math.imul(li ^ (o.isDirectionalLight ? 1 : o.isPointLight ? 2 : o.isSpotLight ? 3 : 4) ^ (o.castShadow ? 8 : 0), 0x9E3779B1) + 1 | 0; return; }
    if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return; see.push(o); if (hasOwn(o, 'onBeforeRender')) { own = Math.imul(own ^ o.id, 0x9E3779B1); own ^= own >>> 15; } });
  const S = own + '|' + li + '|' + (grade.decl && focusLive() ? 1 : 0) + (visionActive() ? 1 : 0) + '|' + (scene.fog ? (scene.fog.isFogExp2 ? 2 : 1) : 0) + '|' + (scene.environment ? scene.environment.id : 0) + '|' + (scene.background && scene.background.isTexture ? scene.background.id : 0) + '|' + camera.layers.mask;
  let row = prSeen.get(S); if (!row) prSeen.set(S, row = new Map());
  for (let i = 0; i < see.length; i++) { const o = see[i], a = Array.isArray(o.material) ? o.material : null; let fresh = false;
    for (let j = 0, n = a ? a.length : 1; j < n; j++) { const m = a ? a[j] : o.material; if (!m || !m.visible) continue; const h = prerollLook(o, m), k = o.id * 16 + j, was = row.get(k);
      if (was === undefined) { row.set(k, h); fresh = true; } else if (was !== h) { if (typeof was === 'number') row.set(k, [was, h]); else if (was.includes(h)) continue; else was.push(h); fresh = true; } }
    if (fresh) _prNew.push(o); else if (!hasOwn(o, 'onBeforeRender')) _prOld.push(o); }
  see.length = 0; return _prNew.length > 0;
}
const _prScis = new THREE.Vector4();
/* (answers whether anything was drawn) */
function prerollDraw(all) {
  scene.updateMatrixWorld();
""")
s=rep(s,"""      OPT.instCull = false; OPT.sphereCull = false;
      scene.traverseVisible(o => { if (o.frustumCulled && (o.isMesh || o.isPoints || o.isLine || o.isSprite)) { o.frustumCulled = false; un.push(o); } });
      cullInstances(camera, false);
""","""      OPT.instCull = false; OPT.sphereCull = false;
      cullInstances(camera, false);
      if (OPT.preSkip) { if (!prerollFresh()) return false; for (const o of _prOld) { _prMask.push(o.layers.mask); o.layers.mask = 0; } }
      scene.traverseVisible(o => { if (o.frustumCulled && (o.isMesh || o.isPoints || o.isLine || o.isSprite)) { o.frustumCulled = false; un.push(o); } });
""")
s=rep(s,"""  } finally {
    for (const o of un) o.frustumCulled = true;
    OPT.instCull = oi; OPT.sphereCull = os;
    renderer.setScissor(_prScis); renderer.setScissorTest(sc);
  }
}
async function prerollRun() {
""","""  } finally {
    for (const o of un) o.frustumCulled = true;
    if (_prMask.length) { _prOld.forEach((o, i) => { o.layers.mask = _prMask[i]; }); _prMask.length = 0; }
    _prNew.length = 0; _prOld.length = 0;
    OPT.instCull = oi; OPT.sphereCull = os;
    renderer.setScissor(_prScis); renderer.setScissorTest(sc);
  }
  return true;
}
async function prerollRun() {
""")
s=rep(s,"""  pre.n = 0; pre.all = 0; pre.ms = 0; pre.capped = false;
""","""  pre.n = 0; pre.all = 0; pre.same = 0; pre.ms = 0; pre.capped = false; prSeen.clear();
""")
s=rep(s,"""  const t0 = performance.now();
  pre.on = true; pre.runs++;
  try {
    for (;;) {
""","""  const t0 = performance.now(); let tB = t0;      // (tB: the last time the page was given back: left out one after another, the steps would hold it)
  pre.on = true; pre.runs++;
  try {
    for (;;) {
""")
s=rep(s,"""      try { prerollDraw(r.value === 'all'); } catch (err) { console.warn('preroll: a shot could not be drawn', err); }
      pre.n++; if (r.value === 'all') pre.all++;
      await prerollSettle();
      if (performance.now() - t0 > PREROLL_CAP) { pre.capped = true; break; }
    }
  } finally {
""","""      let drawn = true; try { drawn = prerollDraw(r.value === 'all'); } catch (err) { console.warn('preroll: a shot could not be drawn', err); }
      pre.n++; if (r.value === 'all') { pre.all++; if (!drawn) pre.same++; }
      if (drawn) { await prerollSettle(); tB = performance.now(); }
      else if (performance.now() - tB > 50) { await new Promise(res => setTimeout(res, 0)); tB = performance.now(); }
      if (performance.now() - t0 > PREROLL_CAP) { pre.capped = true; break; }
    }
  } finally {
    prSeen.clear();
""")
s=opt(s,'preSkip')
s=rep(s,"preroll: () => ({ n: pre.n, all: pre.all, ms: Math.round(pre.ms),","preroll: () => ({ n: pre.n, all: pre.all, same: pre.same, ms: Math.round(pre.ms),")
s=rep(s,"""  const gap = state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;
""","""  const gap = pre.on && OPT.preSkip ? 240 : state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;      // (v34.0: under the curtain, while a film's shots are drawn one after another, the frame between two of them has nobody to see it: an eighth of that wait at a mid phone's speed)
""")
# ---- a shot drawn whole has drawn what its lens saw: the one-pixel draw after it takes the rest. And the world's places are worked out once a step, not once for every pass of it
s=rep(s,"""function prerollFresh() {
  const see = _prSee;""","""const _prFr = new THREE.Frustum(), _prPV = new THREE.Matrix4();
/* (`whole`: a shot has just been drawn whole, and what its lens saw is written down as drawn in this staging: nothing is, where something draws a picture of its own, a mirror, for that picture sees other things) */
function prerollFresh(whole = false) {
  if (whole) _prFr.setFromProjectionMatrix(_prPV.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const see = _prSee;""")
s=rep(s,"""  let row = prSeen.get(S); if (!row) prSeen.set(S, row = new Map());
""","""  if (whole && own) { see.length = 0; return false; }
  let row = prSeen.get(S); if (!row) prSeen.set(S, row = new Map());
""")
s=rep(s,"  for (let i = 0; i < see.length; i++) { const o = see[i], a = Array.isArray(o.material) ? o.material : null; let fresh = false;\n","  for (let i = 0; i < see.length; i++) { const o = see[i], a = Array.isArray(o.material) ? o.material : null; let fresh = false;\n    if (whole && !(o.layers.test(camera.layers) && (!o.frustumCulled || (o.isSprite ? _prFr.intersectsSprite(o) : _prFr.intersectsObject(o))))) continue;\n")
s=rep(s,"""  const sc = renderer.getScissorTest(), un = [], oi = OPT.instCull, os = OPT.sphereCull;
  renderer.getScissor(_prScis);
""","""  const sc = renderer.getScissorTest(), un = [], oi = OPT.instCull, os = OPT.sphereCull, au = scene.matrixWorldAutoUpdate;
  renderer.getScissor(_prScis); if (OPT.preWhole) scene.matrixWorldAutoUpdate = false;      // (just worked out, two lines up)
""")
s=rep(s,"""      renderer.render(scene, camera);
      if (grade.decl) gradePass(null);
    }
  } finally {
    for (const o of un) o.frustumCulled = true;
""","""      renderer.render(scene, camera);
      if (grade.decl) gradePass(null);
      if (OPT.preSkip && OPT.preWhole) prerollFresh(true);
    }
  } finally {
    scene.matrixWorldAutoUpdate = au;
    for (const o of un) o.frustumCulled = true;
""")
s=opt(s,'preWhole')
put('src/main.js',s); print('D laid')
