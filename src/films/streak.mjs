/* streak.mjs · MOTION BLUR ON WHOEVER IS THROWN (the hundred-and-twenty-fifth seam; Chad's R299, 28 Dec 2026: "For the scenes where zavier is thrown back or anyone is thrown back, you should apply motion blur for cinematic effect").
   What a film camera writes down while its shutter stands open, and nothing else: every point of the picture is drawn out along the way IT has gone since the picture before. Two things go:
     THE LENS: thrown, it is his own eyes that fly: the place runs out from where he is going, its edges the longest, worked out from the lens's own movement between two pictures (and, where the film's soft focus has drawn how far everything stands, from that);
     SOMEBODY (`who`): their body, each limb along its own way (their bones now and one picture ago: a small picture of how each point of them moved), soft at its two ends, over a place that stays as sharp as it was.
   Not the finale's long exposure (kit.smear: the pictures before laid over this one, for a fall in slow motion): a throw is over in half a second, and at a phone's thirty pictures a second old pictures laid over one another are three men standing in a row.
   HOW LONG: the shutter of a film camera at 24 pictures a second, open for the whole of one (1/24 s; a camera's usual is half of it, and a throw asks for the more), times `k`; no streak longer than nine hundredths of the picture's height. On the film's own clock, so a picture sought is the picture played (the one before it drawn first); nothing across a cut.
   Declared by film, `filmLife: { <film>: { blur: [[from, to, k or { k, who: ['zavier'], far }], ...] } }` (`far`: how far off the place is taken to stand, metres, 2.6), or asked for in play, kit.streak({ on, k, secs, far }). ABSENT: nothing is made, read or drawn, bit for bit as before (the fixture: streakAbsent) */
const OPEN = 1 / 24, MOST = 0.09, FAR = 2.6, STEPS = 14, SOON = 0.2, JUMP = 26, WHIP = 28;      // (JUMP metres, WHIP radians a second: further than anybody is thrown: a cut)

const QUAD_V = `uniform mat4 was; uniform vec2 cone; varying vec2 vUv; varying vec4 vWas;
void main() { vUv = uv; vWas = was * vec4(position.xy * cone, -1.0, 0.0); gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const QUAD_F = `#include <packing>
uniform sampler2D map, moved, depthTex; uniform vec2 res; uniform vec4 from; uniform float open, far, most, lod, seed, bodies, deep, cNear, cFar; uniform vec4 box;
varying vec2 vUv; varying vec4 vWas;
const int N = ${STEPS};
vec3 at(vec2 u, float l) { vec3 c = textureLod(map, clamp(u, box.xy, box.zw), l).rgb; return c * c; }      // (light is added as light: a lamp's streak stays a lamp's)
vec3 went(vec2 u) { vec4 t = texture2D(moved, u); return vec3((t.rg - 0.5) * 2.0 * most / max(t.b, 0.02), t.b); }
void main() {
  vec2 sq = vec2(res.y / res.x, 1.0); vec3 c0 = at(vUv, 0.0), place = c0;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + seed, vec2(0.06711056, 0.00583715)))) - 0.5;
  float d = far; if (deep > 0.5) d = min(60.0, -perspectiveDepthToViewZ(unpackRGBAToDepth(texture2D(depthTex, vUv)), cNear, cFar));
  vec4 q = vWas * d + from; q.w = max(q.w, 0.08 * d);
  vec2 v = (vUv - (q.xy / q.w * 0.5 + 0.5)) / sq * open; float l = length(v); if (l > most) { v *= most / l; l = most; }
  if (l * res.y > 0.8) {
    float L = max(0.0, log2(l * res.y / float(N)) - 0.5), n = 0.0; vec3 s = vec3(0.0);
    for (int i = 0; i < N; i++) { vec2 u = vUv + v * sq * ((float(i) + 0.5 + j) / float(N) - 0.5); float w = bodies > 0.5 ? 1.0 - texture2D(moved, u).b : 1.0; s += at(u, L) * w; n += w; }
    if (n > 0.05) place = s / n;
  }
  vec3 o = place;
  if (bodies > 0.5) {
    vec3 me = went(vUv); vec4 nb = textureLod(moved, vUv, lod); vec2 w = me.z > 0.5 ? me.xy : nb.b > 0.004 ? (nb.rg - 0.5) * 2.0 * most / nb.b : vec2(0.0);
    l = length(w); if (l > most) { w *= most / l; l = most; } if (me.z > 0.5) o = c0;
    if (l * res.y > 0.8) {
      float L = max(0.0, log2(l * res.y / float(N)) - 0.5), a = 0.0, h = 0.0; vec3 f = vec3(0.0), g = vec3(0.0);
      for (int i = 0; i < N; i++) {
        float k = (float(i) + 0.5 + j) / float(N) - 0.5; vec2 u = vUv + w * sq * k; vec3 b = went(u), c = at(u, L);
        float on = b.z * clamp((0.5 * length(b.xy) - abs(k) * l) * res.y * 0.5 + 1.0, 0.0, 1.0), off = 1.0 - b.z;      // (is that point of them going fast enough to have been here while the shutter stood open?)
        f += c * on; a += on; g += c * off; h += off;
      }
      vec3 under = me.z > 0.5 ? (h > 0.5 ? g / h : c0) : place; o = mix(under, f / max(a, 1e-3), min(1.0, a / float(N)));
    }
  }
  gl_FragColor = vec4(sqrt(o), 1.0);
}`;
/* how each point of somebody moved since the picture before: across and up, in shares of the picture's height, for as long as the shutter stands open */
const BODY_V = `#include <common>
#include <skinning_pars_vertex>
uniform mat4 wasVP, wasM; varying vec4 vNow, vWas;
#ifdef USE_SKINNING
uniform highp sampler2D wasBones;
mat4 wasBone(const in float i) { int s = textureSize(wasBones, 0).x, j = int(i) * 4, x = j % s, y = j / s; return mat4(texelFetch(wasBones, ivec2(x, y), 0), texelFetch(wasBones, ivec2(x + 1, y), 0), texelFetch(wasBones, ivec2(x + 2, y), 0), texelFetch(wasBones, ivec2(x + 3, y), 0)); }
#endif
void main() {
  vec3 transformed = position; vec4 w0 = vec4(position, 1.0);
  #include <skinbase_vertex>
  #include <skinning_vertex>
  #ifdef USE_SKINNING
  vec4 b0 = bindMatrix * vec4(position, 1.0); w0 = vec4((wasBone(skinIndex.x) * b0 * skinWeight.x + wasBone(skinIndex.y) * b0 * skinWeight.y + wasBone(skinIndex.z) * b0 * skinWeight.z + wasBone(skinIndex.w) * b0 * skinWeight.w).xyz, 1.0);
  #endif
  vNow = projectionMatrix * viewMatrix * modelMatrix * vec4(transformed, 1.0); vWas = wasVP * wasM * w0; gl_Position = vNow;
}`;
const BODY_F = `#include <packing>
uniform float open, asp, most, deep, cNear, cFar; uniform sampler2D depthTex; uniform vec2 size; varying vec4 vNow, vWas;
void main() {
  if (deep > 0.5) { float z = -perspectiveDepthToViewZ(unpackRGBAToDepth(texture2D(depthTex, gl_FragCoord.xy / size)), cNear, cFar); if (vNow.w > z + 0.06 + 0.02 * z) discard; }      // (what stands before them is not streaked with them)
  vec2 v = (vNow.xy / vNow.w - vWas.xy / max(vWas.w, 1e-3)) * 0.5 * vec2(asp, 1.0) * open; float l = length(v); if (l > most) v *= most / l;
  gl_FragColor = vec4(v / (2.0 * most) + 0.5, 1.0, 1.0);
}`;

export function streakOf(THREE, { renderer, camera, head }) {
  const S = { ok: true, err: 0, drawn: 0, moved: 0, on: false, gap: 0.25 },      // (gap: two pictures further apart than this many seconds have nothing to say to one another)
    M = () => new THREE.Matrix4(), D2 = new THREE.Vector2(), C0 = new THREE.Color();
  const lens = [{ vp: M(), p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: 0 }, { vp: M(), p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: 0 }];      // (the picture before, this one)
  let t0 = -1, t1 = -1, cut = true, tex = null, quad = null, vt = null, w = 0, h = 0, check = true; const bones = new Map(), folk = new Map();
  const say = (e, how) => { S.ok = false; S.err = e; free(); console.warn('streak: ' + how + '; off for this session', e); };

  /* what a film's rows say at its second t: { k, who, far }, `k` 0 while it is only coming (somebody's bones are kept from a fifth of a second before) */
  function rowAt(rows, t) {
    if (!Array.isArray(rows)) return null;
    for (const [a, b, o] of rows) if (t >= a - SOON && t < b) { const O = o !== null && typeof o === 'object' ? o : { k: o }; return { k: t < a ? 0 : O.k === undefined ? 1 : +O.k, who: O.who || null, far: O.far || FAR }; }
    return null;
  }

  function quadMade() {
    if (quad) return; const mat = new THREE.ShaderMaterial({ vertexShader: QUAD_V, fragmentShader: QUAD_F, depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { map: { value: null }, moved: { value: null }, depthTex: { value: null }, res: { value: new THREE.Vector2(1, 1) }, box: { value: new THREE.Vector4(0, 0, 1, 1) }, was: { value: M() }, cone: { value: new THREE.Vector2(1, 1) }, from: { value: new THREE.Vector4(0, 0, 0, 1) }, open: { value: 1 }, far: { value: FAR }, most: { value: MOST }, lod: { value: 5 }, seed: { value: 0 }, bodies: { value: 0 }, deep: { value: 0 }, cNear: { value: 0.08 }, cFar: { value: 160 } } });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); mesh.frustumCulled = false; quad = { mesh, U: mat.uniforms, scene: new THREE.Scene(), cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) }; quad.scene.add(mesh); quad.scene.matrixWorldAutoUpdate = false;
  }
  const bodyMat = () => new THREE.ShaderMaterial({ vertexShader: BODY_V, fragmentShader: BODY_F, toneMapped: false, side: THREE.DoubleSide, uniforms: { wasVP: { value: null }, wasM: { value: M() }, wasBones: { value: null }, open: { value: 1 }, asp: { value: 1 }, most: { value: MOST }, deep: { value: 0 }, depthTex: { value: null }, size: { value: new THREE.Vector2(1, 1) }, cNear: { value: 0.08 }, cFar: { value: 160 } } });
  const stage = { scene: new THREE.Scene(), any: 0 }; stage.scene.matrixWorldAutoUpdate = false;

  /* one skeleton's bones, now and a picture ago (twins share theirs) */
  function bonesOf(sk) { let b = bones.get(sk); if (!b) { const n = Math.ceil(Math.sqrt(sk.bones.length * 4) / 4) * 4, size = Math.max(4, n), a = new Float32Array(size * size * 4), tx = new THREE.DataTexture(a, size, size, THREE.RGBAFormat, THREE.FloatType); b = { was: a, tx, now: new Float32Array(sk.bones.length * 16), seen: -1, last: -1, at: new THREE.Vector3(), from: new THREE.Vector3() }; bones.set(sk, b); } return b; }
  /* everything of somebody that is drawn: their skins, and what is solid and hangs on them; never a card of light */
  function each(who, f) { for (const n of who || []) { const g = n && n.isObject3D ? n : head ? head(n) : null; if (!g || !g.isObject3D) continue; let up = true; for (let q = g; q; q = q.parent) if (!q.visible) up = false; if (up) g.traverseVisible(o => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || m.blending === THREE.AdditiveBlending || (!o.isSkinnedMesh && m.transparent)) return; f(o); }); } }
  function twinOf(o) {
    let T = folk.get(o); if (T && T.geo === o.geometry) return T; if (T) { stage.scene.remove(T.mesh); T.mesh.geometry.dispose(); T.mesh.material.dispose(); }
    /* (its own list of the same points: where they are and whose bones carry them, and nothing else, so one small program does for every body) */
    const g = new THREE.BufferGeometry(), A = o.geometry.attributes; g.setIndex(o.geometry.index); for (const k of o.isSkinnedMesh ? ['position', 'skinIndex', 'skinWeight'] : ['position']) g.setAttribute(k, A[k]);
    const mat = bodyMat(), mesh = o.isSkinnedMesh ? new THREE.SkinnedMesh(g, mat) : new THREE.Mesh(g, mat); if (o.isSkinnedMesh) { mesh.bindMode = o.bindMode; mesh.skeleton = o.skeleton; mesh.bindMatrix.copy(o.bindMatrix); }
    mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.matrixWorldAutoUpdate = false; mesh.visible = false; stage.scene.add(mesh); T = { geo: o.geometry, mesh, U: mat.uniforms, was: M(), now: M(), seen: -1, last: -1 }; folk.set(o, T); return T;
  }
  /* what the lens and they are in this picture, and what they were in the one before (`t` the film's clock, or play's) */
  function keep(t, who) {
    const on = t1 >= 0 && t > t1 + 1e-5 && t - t1 < S.gap, again = t1 >= 0 && Math.abs(t - t1) <= 1e-5; if (on) { const a = lens[0]; lens[0] = lens[1]; lens[1] = a; t0 = t1; } else if (!again) t0 = -1;
    const L = lens[1]; L.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); camera.matrixWorld.decompose(L.p, L.q, V3); L.fov = camera.fov;
    each(who, o => { const T = twinOf(o), sk = o.isSkinnedMesh ? o.skeleton : null, b = sk && sk.boneMatrices ? bonesOf(sk) : null;
      if (on) { T.was.copy(T.now); T.last = T.seen; if (b && b.seen !== t) { b.was.set(b.now); b.tx.needsUpdate = true; b.last = b.seen; b.from.copy(b.at); } }
      T.now.copy(o.matrixWorld); if (o.isSkinnedMesh) { T.now.multiply(o.bindMatrixInverse); if (T.mesh.skeleton !== o.skeleton) T.mesh.skeleton = o.skeleton; } T.seen = t; if (b) { if (b.seen !== t || again) { b.now.set(sk.boneMatrices.subarray(0, b.now.length)); b.at.setFromMatrixPosition(sk.bones[0].matrixWorld); } b.seen = t; } });
    t1 = t; const dt = t1 - t0; cut = t0 < 0 || lens[0].p.distanceTo(L.p) > JUMP * dt || lens[0].q.angleTo(L.q) > WHIP * dt || Math.abs(lens[0].fov - L.fov) > 5 + 300 * dt;      // (a lens thrown wide with him opens by a hundred degrees a second and more: that is no cut)
  }
  const V3 = new THREE.Vector3(), V4 = new THREE.Vector4(), VA = new THREE.Vector3(), VB = new THREE.Vector3();

  /* after the world is drawn, before his own hands are. `deep`: how far everything stands (the soft focus's picture of it, drawn in this very frame), or null */
  function draw(t, A, deep) {
    if (!S.ok) return false; S.on = true; keep(t, A.who); const dt = t1 - t0, open = OPEN * A.k / dt;
    renderer.getDrawingBufferSize(D2); const W = D2.x | 0, H = D2.y | 0; if (W < 2 || H < 2) return false;
    const sc = renderer.getScissorTest(), ac = renderer.autoClear, rt = renderer.getRenderTarget(), see = renderer.encSee, seen = camera.encSeen; let n = 0;
    try {
      const gl = renderer.getContext(); quadMade(); const U = quad.U;
      if (!tex || w !== W || h !== H) { if (tex) tex.dispose(); if (vt) vt.dispose(); vt = null; tex = new THREE.FramebufferTexture(W, H); tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; w = W; h = H; check = true; }
      if (cut) return false;
      /* who flies: each of them once more, small, as how they moved */
      stage.any = 0; for (const T of folk.values()) T.mesh.visible = false;
      each(A.who, o => { const T = folk.get(o); if (!T || T.seen !== t || Math.abs(T.last - t0) > 1e-4) return; if (o.isSkinnedMesh) { const b = bones.get(o.skeleton); if (!b || Math.abs(b.last - t0) > 1e-4 || b.at.distanceTo(b.from) > JUMP * dt) return; T.U.wasBones.value = b.tx; } else { VA.setFromMatrixPosition(T.now); VB.setFromMatrixPosition(T.was); if (VA.distanceTo(VB) > JUMP * dt) return; }
        T.mesh.matrixWorld.copy(o.matrixWorld); if (o.isSkinnedMesh) T.mesh.bindMatrixInverse.copy(o.bindMatrixInverse); T.mesh.geometry.drawRange = o.geometry.drawRange; T.U.wasM.value.copy(T.was); T.U.wasVP.value = lens[0].vp; T.U.open.value = open; T.U.asp.value = W / H; T.U.deep.value = deep ? 1 : 0; T.U.depthTex.value = deep; T.U.size.value.set(W >> 1, H >> 1); T.U.cNear.value = camera.near; T.U.cFar.value = camera.far; T.mesh.visible = true; n++; });
      if (n) {
        if (!vt) vt = new THREE.WebGLRenderTarget(W >> 1, H >> 1, { minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true });
        renderer.encSee = null; camera.encSeen = null; const cc = renderer.getClearColor(C0), ca = renderer.getClearAlpha(); renderer.setScissorTest(false); renderer.setRenderTarget(vt); renderer.setClearColor(0x000000, 1); renderer.state.buffers.color.setMask(true); renderer.state.buffers.color.setClear(0.5, 0.5, 0, 1); renderer.clear(true, true, false);
        renderer.autoClear = false; renderer.render(stage.scene, camera); renderer.setRenderTarget(rt); renderer.setClearColor(cc, ca); renderer.setScissorTest(sc); renderer.encSee = see; camera.encSeen = seen; S.moved++;
      }
      if (A.k <= 0) return false;      // (still coming: all of it made and drawn once by now, none of it seen)
      if (check) gl.getError(); renderer.copyFramebufferToTexture(tex); const tp = renderer.properties.get(tex); if (tp && tp.__webglTexture) { renderer.state.bindTexture(gl.TEXTURE_2D, tp.__webglTexture); gl.generateMipmap(gl.TEXTURE_2D); renderer.state.unbindTexture(); }
      if (check) { check = false; const e = gl.getError(); if (e !== gl.NO_ERROR) { say(e, 'this drawing buffer cannot be copied (' + e + ')'); return false; } }
      const m = U.was.value.multiplyMatrices(lens[0].vp, camera.matrixWorld), E = m.elements, tan = Math.tan(camera.fov * Math.PI / 360) / (camera.zoom || 1);
      U.from.value.set(E[12], E[13], E[14], E[15]); U.cone.value.set(tan * camera.aspect, tan); U.map.value = tex; U.moved.value = n ? vt.texture : null; U.bodies.value = n ? 1 : 0; U.res.value.set(W, H); U.box.value.set(0.5 / W, 0.5 / H, 1 - 0.5 / W, 1 - 0.5 / H); U.open.value = open; U.far.value = A.far; U.lod.value = Math.max(1, Math.log2(0.5 * MOST * H / 2) + 0.6); U.seed.value = (U.seed.value + 5.588238) % 64; U.deep.value = deep ? 1 : 0; U.depthTex.value = deep; U.cNear.value = camera.near; U.cFar.value = camera.far;
      if (sc) { const b = renderer.getScissor(V4), s = renderer.getPixelRatio(), hh = H / s; U.box.value.y = Math.max(U.box.value.y, b.y / hh + 1 / H); U.box.value.w = Math.min(U.box.value.w, (b.y + b.w) / hh - 1 / H); }      // (never out from under a film's bars)
      renderer.autoClear = false; renderer.render(quad.scene, quad.cam); S.drawn++; return true;
    } catch (e) { say(e, 'it failed'); return false; }
    finally { renderer.autoClear = ac; renderer.setRenderTarget(rt); renderer.setScissorTest(sc); renderer.encSee = see; camera.encSeen = seen; }
  }
  /* nobody flies any more: what it kept is let go, its two small programs stay */
  function rest() { S.on = false; t0 = t1 = -1; cut = true; if (tex) tex.dispose(); if (vt) vt.dispose(); tex = vt = null; w = h = 0; for (const b of bones.values()) b.tx.dispose(); bones.clear(); for (const T of folk.values()) { stage.scene.remove(T.mesh); T.mesh.geometry.dispose(); T.mesh.material.dispose(); } folk.clear(); }
  function free() { rest(); if (quad) { quad.mesh.geometry.dispose(); quad.mesh.material.dispose(); quad = null; } }
  return { S, rowAt, draw, rest, free, warm };

  /* its two programs, made under the curtain, for a chapter that has a throw */
  function warm(bodies) {
    if (!S.ok) return; const t = new THREE.WebGLRenderTarget(2, 2), rt = renderer.getRenderTarget(), sc = renderer.getScissorTest();
    try {
      quadMade(); quad.U.bodies.value = 0; quad.U.open.value = 0; quad.U.map.value = null; const ac = renderer.autoClear; renderer.setScissor(0, 0, 1, 1); renderer.setScissorTest(true); renderer.autoClear = false; try { renderer.render(quad.scene, quad.cam); } finally { renderer.autoClear = ac; }
      if (bodies) { const b = new THREE.Bone(), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -1, 0.01, 0, -1, 0, 0.01, -1], 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(12), 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
        const m = new THREE.SkinnedMesh(g, bodyMat()), o = new THREE.Mesh(g, bodyMat()), s = new THREE.Scene(); m.add(b); m.bind(new THREE.Skeleton([b])); s.add(m, o); renderer.setScissorTest(false); renderer.setRenderTarget(t); renderer.render(s, camera); renderer.setRenderTarget(rt); m.skeleton.dispose(); g.dispose(); m.material.dispose(); o.material.dispose(); }
    } catch { /* it costs a hitch later, never the chapter */ } finally { renderer.setRenderTarget(rt); renderer.setScissorTest(sc); t.dispose(); }
  }
}
