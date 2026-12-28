# focus.py <tree in> <tree out> : the soft focus's mend laid on a tree (src/main.js, src/faces/skin.mjs, src/faces/index.mjs, fixturetest.mjs), exact strings, each once. In and out may be one folder
import sys,os
A,B=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
def edit(f,pairs):
    s=open(A+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.makedirs(os.path.dirname(B+f) or '.',exist_ok=True); open(B+f+'.new','w',encoding='utf-8').write(s); os.replace(B+f+'.new',B+f)
edit('src/faces/skin.mjs',[
("""     fxSet(X, w)                                       the strengths, 0..1, in X.names' order, every frame
""","""     fxSet(X, w)                                       the strengths, 0..1, in X.names' order, every frame
     fxDepth(THREE, X)                                 a material that asks only how far off the face is, with the same movements in it (the film's soft focus: main.js focusDepthPass)
"""),
("""export function fxLay(THREE, mesh, {""","""/* HOW FAR OFF A MOVING FACE IS (25 Dec 2026; a judge who did not know the build: "tiny white flecks at his lips", the city between his open lips "like a piece of glass"). The film's soft focus draws the world a second time in one plain material, only to read how far off each
   point is, and that material knew nothing of the list: every face stood in it at rest. With the jaw down, the shut mouth's chin and lip stood 3 millimetres outside the ones in the picture, and what lay between the two outlines, the city behind him, was taken for his face and left sharp. So a
   face goes into that drawing by a material of its own that has the list: its movements and nothing of its light, and not the blink, which moves no outline. One program for every face; `allowOverride` false is three.js's own word for "not by the one material laid over all" */
export function fxDepth(THREE, X) {
  if (X.far) return X.far; const m = X.far = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.allowOverride = false; m.customProgramCacheKey = () => 'fxDepth';
  m.onBeforeCompile = (sh) => { sh.uniforms.uFxT = X.U.t; sh.uniforms.uFxW = X.U.w; sh.uniforms.uFxB = X.U.b; const rep = (a, b) => { if (!sh.vertexShader.includes(a)) throw new Error('fxDepth: no ' + a); sh.vertexShader = sh.vertexShader.replace(a, a + '\\n' + b); };
    rep('#include <common>', `
attribute uint aFx;
uniform highp usampler2D uFxT;
uniform vec4 uFxW[${FXV}];
uniform ivec2 uFxB;
vec3 fxAt() {
  vec3 q = vec3(0.0); int e = int(aFx >> 8u), n = int(aFx & 255u);
  for (int i = 0; i < n; i++) {
    int at = e + i; uvec2 d = texelFetch(uFxT, ivec2(at & ${FXWIDE - 1}, at >> 10), 0).rg;
    int a = int(d.x), s = int(d.y >> 24u); if (s == uFxB.x || s == uFxB.y) continue;
    vec4 w4 = uFxW[s >> 1];
    q += vec3(float((a << 21) >> 21), float((a << 10) >> 21), float(a >> 22) * 2.0019569) * ((s & 1) == 0 ? w4.x : w4.z);
  }
  return q;
}`); rep('#include <morphtarget_vertex>', 'transformed += fxAt();'); };
  X.U.t.value.addEventListener('dispose', () => m.dispose());          // (let go with the list itself, by whoever lets that go)
  return m;
}
export function fxLay(THREE, mesh, {"""),
])
edit('src/faces/index.mjs',[
("import { fxLay, fxHook, fxSet } from './skin.mjs';","import { fxLay, fxHook, fxSet, fxDepth } from './skin.mjs';"),
("eleven, fxLay, fxHook, fxSet, hdOf,","eleven, fxLay, fxHook, fxSet, fxDepth, hdOf,"),
])
edit('src/main.js',[
("""                hide: null, hideN: -1, turn: -1, drawn: 0, calls: 0, cur: 2, lod: 0 };
const _fov""","""                hide: null, hideN: -1, turn: -1, drawn: 0, calls: 0, cur: 2, lod: 0, skins: [] };
const _fov"""),
("""function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } focus.w = focus.h = 0; }""",
"""function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } focus.w = focus.h = 0; focus.skins = []; }
/* (25 Dec 2026) A FACE THAT MOVES BY ITS OWN LIST (seam 110, src/faces/skin.mjs) STANDS IN THE DEPTH WHERE THE PICTURE HAS IT: the one plain material laid over this drawing knows nothing of the list and drew every talking face with its mouth shut, and the city showed sharp in a strip along
   the chin and between the lips. Such a face is given its own depth material (fxDepth) while the pass draws, and its paint again after it. No such face in the world: nothing is swapped or made. `focusSkins(true)` returns what `focusSkins(false, that)` puts back. Proven by fixturetest (focusFace) */
function focusSkins(on, was) {
  if (!on) { focus.skins.forEach((o, i) => { o.material = was[i]; }); return null; }
  return focus.skins.map(o => { const m = o.material; o.material = FACES.fxDepth(THREE, o.userData.fx); return m; });
}
const focusFace = (o) => o.isMesh && !!o.userData.fx && !!o.userData.fx.U && !Array.isArray(o.material);"""),
("""    focus.hide = []; focus.hideN = n;
""","""    focus.hide = []; focus.skins = []; focus.hideN = n;
"""),
("""ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending))) focus.hide.push(o); });
  }
""","""ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending))) focus.hide.push(o); else if (focusFace(o)) focus.skins.push(o); });
  }
"""),
("""  try {
    renderer.setScissorTest(false);
    renderer.setRenderTarget(focus.rt); renderer.setClearColor(0xffffff, 1); renderer.clear(true, true, false);
    renderer.render(scene, camera);
  } finally {
""","""  let paint = null;
  try {
    paint = focusSkins(true);
    renderer.setScissorTest(false);
    renderer.setRenderTarget(focus.rt); renderer.setClearColor(0xffffff, 1); renderer.clear(true, true, false);
    renderer.render(scene, camera);
  } finally {
    if (paint) focusSkins(false, paint);
"""),
("""      ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending)); };
  const flips = [], culled = [], lods = [];""","""      ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending)); };
  const flips = [], culled = [], lods = [], faces = []; let paint = null;"""),
("""      const want = !left(o);
      if (o.visible !== want)""","""      const want = !left(o); if (want && focusFace(o)) faces.push(o);
      if (o.visible !== want)"""),
("""    walk(scene, false);
    scene.onBeforeRender = () => {}; scene.overrideMaterial = focus.mat; scene.background = null;
    renderer.setScissorTest(false); renderer.setRenderTarget(tgt);""","""    walk(scene, false); focus.skins = faces; focus.hide = null; paint = focusSkins(true);      // (a talking face's own depth, made here too)
    scene.onBeforeRender = () => {}; scene.overrideMaterial = focus.mat; scene.background = null;
    renderer.setScissorTest(false); renderer.setRenderTarget(tgt);"""),
("""  finally {
    renderer.setRenderTarget(prevT); renderer.setScissorTest(sc); renderer.setClearColor(cc, ca);
    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv; scene.background = sBg;
    for (const o of flips) o.visible = !o.visible;""","""  finally {
    if (paint) focusSkins(false, paint); renderer.setRenderTarget(prevT); renderer.setScissorTest(sc); renderer.setClearColor(cc, ca);
    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv; scene.background = sBg;
    for (const o of flips) o.visible = !o.visible;"""),
("""dist: +focus.cur.toFixed(3), range: focus.range, blur: focus.blur }),""","""dist: +focus.cur.toFixed(3), range: focus.range, blur: focus.blur, faces: focus.hide ? focus.skins.length : 0 }),"""),
])
edit('fixturetest.mjs',[
("""    const E = window.__enc, F = E.stage.faces, T = E.stage.three, R = { absent: {}, clock: {}, drawn: {}, light: {} };
""","""    const E = window.__enc, F = E.stage.faces, T = E.stage.three, R = { absent: {}, clock: {}, drawn: {}, light: {} }; window.__fxKit = { F, T };      // (kept for the film's focus, far below, where the world is another chapter's: focusFace)
"""),
("""  if (!(R.depthLodOn && R.depthLodAbsent)) console.log('depthLod', JSON.stringify(dl));
""","""  if (!(R.depthLodOn && R.depthLodAbsent)) console.log('depthLod', JSON.stringify(dl));
  /* (25 Dec 2026) A FACE THAT MOVES BY ITS OWN LIST (seam 110) STANDS IN THE FOCUS'S DEPTH WHERE THE PICTURE HAS IT: a small card before the lens, six metres under its sight at rest, that a shape of its own list lifts into the middle of the picture; the depth's own drawing is read there. Lifted, it stands
     at its metre and a half; let down, what is behind it does; its own paint is given back each time, and no such face is counted once it is gone. (Without the mend it reads what is behind, lifted or not: every talking mouth stood shut in the depth, and the city showed sharp between the lips) */
  const fd = await p.evaluate(async () => { const E = window.__enc, { F, T } = window.__fxKit, r = E.renderer, R0 = r.render, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n); let got = null;
    const g = new T.PlaneGeometry(0.5, 0.5, 2, 2); g.morphAttributes = { position: [new T.BufferAttribute(Float32Array.from({ length: 27 }, (_, i) => i % 3 === 1 ? 6 : 0), 3)] }; g.morphTargetsRelative = true;
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff })); m.updateMorphTargets(); m.morphTargetDictionary = { lift: 0 }; const X = F.fxLay(T, m, { still: 1e-5, blink: ['none', 'none2'] }), own = m.material;
    own.onBeforeCompile = (sh) => F.fxHook(sh, X, { lids: false }); own.customProgramCacheKey = () => 'focus-face'; m.morphTargetInfluences = undefined; m.frustumCulled = false;
    m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, -6, -1.5).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); sc.add(m);
    r.render = function (s) { const t = this.getRenderTarget(), ov = s.overrideMaterial, x = R0.apply(this, arguments); if (t && ov && ov.isMeshDepthMaterial) { got = new Uint8Array(4); this.readRenderTargetPixels(t, t.width >> 1, t.height >> 1, 1, 1, got); } return x; };
    const z = () => got ? cam.near * cam.far / (cam.far - (got[0] + got[1] / 256 + got[2] / 65536) / 256 * (cam.far - cam.near)) : null;
    try { F.fxSet(X, [1]); await frs(3); const on = z(), faces = E.focus().faces, back = m.material === own; F.fxSet(X, [0]); await frs(3); const off = z(); sc.remove(m); await frs(3); return { on, off, faces, back, left: E.focus().faces }; }
    finally { r.render = R0; sc.remove(m); g.dispose(); own.dispose(); X.dispose(); } }).catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  R.focusFace = !fd.err && Math.abs(fd.on - 1.5) < 0.03 && (fd.off > 2 || fd.off < 0) && fd.faces === 1 && fd.back === true && fd.left === 0;
  if (!R.focusFace) console.log('focusFace', JSON.stringify(fd));
"""),
])
print('focus laid')
