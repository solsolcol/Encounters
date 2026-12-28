# edgeparts.py: AN OUTLINE KEPT UNDER THE SOFT FOCUS (25 Dec 2026): the engine's words, laid on src/main.js as it stands on the branch
EDGE_GLSL="""  /* v35.0 · AN OUTLINE KEPT (a judge of the older chapters' films, 25 Dec 2026: "a stair-stepped edge round his hair and shoulders"; the finale had it too: his head against the city). The depth is read at half the picture's size, so where a sharp head stood before a soft room the room's softness began and ended two points at a time, cut into the head on one side and left a dark breath
     of it on the other. Here what is soft is written down first (FOCUS_EDGE, at the depth's own size): how soft each place is, beyond the focus or nearer than it, nothing of it within a texel of anything that is sharp; so nothing sharp is ever gathered into what is soft, and an outline is the picture as it was drawn. The hair's breadth of the room beside an outline is written down
     apart (its third number, its softness in the fourth), and there each point is asked whose it is, by its colour between the sharp thing's beside it and the soft room's behind: the room's is soft up to the very outline (a lit window beside his hair is no spark), the sharp thing's stays, a point of both is both. Asked for by kit.focus's `edge`; a film without it is softened as below, to the last bit */
  if (focusOn > 1.5) {
    vec4 f0 = texture2D(cocTex, uv); float lone = smoothstep(0.35, 0.65, f0.b), rc = max(max(f0.r, f0.g), lone * f0.a / max(f0.b, 0.01)) * fBlur;
    if (rc > 0.5) {
      float L = max(0.0, log2(rc / 3.0)), sp = gh(floor(p), 11.0) * 6.2831853, own = 1.0 - lone, rm = max(rc, 4.0 * lone); bool beyond = f0.r >= f0.g;
      vec3 pic = col, acc = textureLod(map, uv, L).rgb * own; float wsum = own;
      for (int i = 0; i < 12; i++) {
        float fi = float(i), rr = rm * sqrt((fi + 0.5) / 12.0), aa = fi * 2.39996323 + sp;
        vec2 su = clamp(uv + vec2(cos(aa), sin(aa)) * rr / res, lo, hi), s = texture2D(cocTex, su).rg * fBlur;
        float w = smoothstep(0.25, 1.0, max(s.r, s.g)) * (beyond && s.g > s.r ? smoothstep(rr - 1.0, rr + 1.0, s.g) : 1.0);
        acc += textureLod(map, su, L).rgb * w; wsum += w;
      }
      vec3 room = wsum > 0.01 ? acc / wsum : pic; float much = smoothstep(0.5, 2.0, rc);
      if (lone > 0.0) {
        ivec2 m = textureSize(cocTex, 0), q = ivec2(uv * vec2(m)); float a = 0.0, best = 1e3, nr = 9.0; vec3 d = vec3(0.0);
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {      // (the sharp things round about, each by its own colour: the one this point is likest to)
          ivec2 t = clamp(q + ivec2(i, j), ivec2(0), m - 1); vec4 s = texelFetch(cocTex, t, 0); if (s.r + s.g + s.b > 0.0) continue; nr = min(nr, length(max(abs(uv * vec2(m) - vec2(t) - 0.5) - 0.5, 0.0)));
          vec3 e = textureLod(map, (vec2(t) + 0.5) / vec2(m), 0.0).rgb - room; float l2 = dot(e, e), k = mix(1.0, clamp(dot(pic - room, e) / max(l2, 1e-5), 0.0, 1.0), smoothstep(0.0006, 0.003, l2)); vec3 z = pic - room - e * k; float r = dot(z, z);
          if (r < best) { best = r; a = k; d = e; }
        }
        a *= mix(1.0, smoothstep(0.7, 0.95, a), smoothstep(0.35, 0.65, nr));      // (more than a point away from the sharp thing the outline cannot be: only its very colour is let stand there, a hair's tip)
        room = mix(room, mix(room + d * a, pic, smoothstep(0.55, 0.95, a)), lone);
      }
      col = mix(pic, room, much);
    }
  } else """
EDGE_GLSL=EDGE_GLSL.replace("`edge`",'"edge"')
EDGE_JS="""/* (v35.0: what is soft, and how much, written down at the depth's own size for an outline kept: red beyond the focus, green nearer than it, in parts of the largest circle; nothing within a texel of what is sharp: the room's own places there are named in blue, their softness in the fourth) */
const FOCUS_EDGE = `
uniform sampler2D depthTex; uniform float fDist; uniform float fRange; uniform float fBlur; uniform float cNear; uniform float cFar;
#include <packing>
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), m = textureSize(depthTex, 0) - 1; vec2 own = vec2(0.0); bool sharp = false;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    float z = -perspectiveDepthToViewZ(unpackRGBAToDepth(texelFetch(depthTex, clamp(p + ivec2(i, j), ivec2(0), m), 0)), cNear, cFar), d = 1.0 / fDist - 1.0 / max(z, 0.05), c = clamp(abs(d) - fRange / (fDist * fDist), 0.0, 1.0);
    if (c * fBlur < 0.5) sharp = true; if (i == 0 && j == 0) own = d > 0.0 ? vec2(c, 0.0) : vec2(0.0, c);
  }
  gl_FragColor = sharp ? vec4(0.0, 0.0, own.x * fBlur < 0.5 ? vec2(0.0) : vec2(1.0, own.x)) : vec4(own, 0.0, 0.0);
}`;
function focusEdgeBuild() {
  if (focus.em) return; gradeBuild(); const mat = new THREE.ShaderMaterial({ uniforms: { depthTex: { value: null }, fDist: { value: 2 }, fRange: { value: 0.4 }, fBlur: { value: 3 }, cNear: { value: 0.08 }, cFar: { value: 160 } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FOCUS_EDGE, depthTest: false, depthWrite: false, toneMapped: false });
  focus.em = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); focus.em.frustumCulled = false; focus.es = new THREE.Scene(); focus.es.add(focus.em);
}
function focusEdgeDraw(rt) {
  const prevT = renderer.getRenderTarget(), sc = renderer.getScissorTest(), ac = renderer.autoClear; try { renderer.setScissorTest(false); renderer.setRenderTarget(rt); renderer.autoClear = true; renderer.render(focus.es, grade.cam); } finally { renderer.autoClear = ac; renderer.setRenderTarget(prevT); renderer.setScissorTest(sc); }
}
/* its one small program, made under the cover by drawing it once into a picture of its own (a program made for the screen is not the one made for a picture) */
function focusEdgeWarm() { const t = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false }); try { focusEdgeBuild(); focusEdgeDraw(t); } catch { /* it costs a hitch later, never the chapter */ } finally { t.dispose(); } }
function focusEdgePass(U) {
  focusEdgeBuild(); if (!focus.er || focus.er.width !== focus.w || focus.er.height !== focus.h) { if (focus.er) focus.er.dispose(); focus.er = new THREE.WebGLRenderTarget(focus.w, focus.h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); }
  const E = focus.em.material.uniforms; for (const k of ['depthTex', 'fDist', 'fRange', 'fBlur', 'cNear', 'cFar']) E[k].value = U[k].value;
  focusEdgeDraw(focus.er); focus.edges++; U.cocTex.value = focus.er.texture;
}
"""
EDGE=[
("uniform sampler2D depthTex; uniform float focusOn; uniform float fDist;","uniform sampler2D depthTex; uniform sampler2D cocTex; uniform float focusOn; uniform float fDist;"),
("  if (focusOn > 0.5) {\n",EDGE_GLSL+"if (focusOn > 0.5) {\n"),
("depthTex: { value: null }, focusOn: { value: 0 },","depthTex: { value: null }, cocTex: { value: null }, focusOn: { value: 0 },"),
("  if (Number.isFinite(+o.blur)) focus.blur = Math.max(0, Math.min(6, +o.blur));\n","  if (Number.isFinite(+o.blur)) focus.blur = Math.max(0, Math.min(6, +o.blur));\n  focus.edge = !!o.edge;\n"),
("function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } focus.w = focus.h = 0;","function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } if (focus.er) { focus.er.dispose(); focus.er = null; } focus.w = focus.h = 0;"),
("function focusLive() { return focus.on","@@EDGEJS@@function focusLive() { return focus.on"),
("U.cNear.value = camera.near; U.cFar.value = camera.far;\n    }\n    U.focusOn.value = fl ? 1 : 0;\n","U.cNear.value = camera.near; U.cFar.value = camera.far;\n      if (focus.edge) focusEdgePass(U);\n    }\n    U.focusOn.value = fl ? (focus.edge ? 2 : 1) : 0;\n"),
("  if (!gradeDeclOf(CH) && !(CH.filmLife && LIFE.asksFocus(CH.filmLife))) return;\n  if (!focus.mat)","  if (!gradeDeclOf(CH) && !(CH.filmLife && LIFE.asksFocus(CH.filmLife))) return;\n  focusEdgeWarm();\n  if (!focus.mat)"),
("dist: +focus.cur.toFixed(3), range: focus.range, blur: focus.blur,","dist: +focus.cur.toFixed(3), range: focus.range, blur: focus.blur, edge: focus.edge, edges: focus.edges,"),
("hide: null, hideN: -1, turn: -1, drawn: 0, calls: 0,","hide: null, hideN: -1, turn: -1, drawn: 0, edge: false, edges: 0, calls: 0,"),
]
EDGE=[(a,b.replace('@@EDGEJS@@',EDGE_JS)) for a,b in EDGE]

# --- the engine test: asked, an outline is what the game drew and the room soft up to it; not asked, not a word of it is run
TEST=[("  /* (seam 108, R109) THE DEPTH PASS'S LIGHTER BODIES: a stage with a depthLod(on)",
"""  /* (25 Dec 2026) AN OUTLINE KEPT (kit.focus's `edge`): not asked, its small pass is never drawn (none in this film so far). Then a white card a metre and a half before the lens, its side leaning, a fine check of grey and black four metres behind it, the focus on the card: along the card's side, how far the picture of it goes
     from the one drawn with no focus at all. As it was, the soft room was cut into the side two points at a time; asked, the side is the side the game drew, the check beside it as soft as before, one small pass a frame; not asked again, no pass more, and the picture is the one before to the byte */
  const ed = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n), n0 = E.focus().edges, own = [], put = (m, x, y, z, r) => { m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(x, y, z).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); if (r) m.rotateZ(r); m.frustumCulled = false; sc.add(m); own.push(m); };
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'); for (let y = 0; y < 1024; y += 4) for (let x = 0; x < 1024; x += 4) { c.fillStyle = (x + y) & 4 ? '#3a3a3a' : '#060606'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv);
    put(new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })), 0, 0, -4); put(new T.Mesh(new T.PlaneGeometry(1.2, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false })), 0.62, 0, -1.5, 0.12);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(W * 240 * 4); gl.readPixels(0, (H >> 1) - 120, W, 240, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(b); }); });
    const at = (b, y) => { for (let x = W >> 2; x < W - 8; x++) { const v = (k) => b[(y * W + x + k) * 4 + 1]; if (v(0) >= 200 && v(3) >= 200) return x - (v(0) - 200) / Math.max(1, v(0) - v(-1)); } return null; }, off = (a, b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const p = at(a, y), q = at(b, y); if (p != null && q != null) { s += Math.abs(p - q); n++; } } return n > 150 ? s / n : 99; };
    const rough = (b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const e = at(b, y); if (e == null) continue; for (let k = 6; k < 40; k++) { const i = (y * W + Math.round(e) - k) * 4; if (i > 8) { s += Math.abs(b[i + 1] - b[i - 3]); n++; } } } return n ? s / n : -1; };
    window.__clk.hold(); K.grade({ grain: 0, vignette: 0, split: 0, glow: 0 }, { secs: 0 }); const ask = async (o) => { K.focus(o, { secs: 0 }); await frs(2); return shot(); }, F = { dist: 1.5, range: 0.3, blur: 4.5 };
    try { const none = await ask(null), was = await ask(F), n1 = E.focus().edges, now = await ask({ ...F, edge: true }), f = E.focus(), n2 = f.edges, again = await ask(F), n3 = E.focus().edges; let same = 0; for (let i = 0; i < was.length; i++) if (was[i] !== again[i]) same++;
      return { never: n0, notAsked: n1 - n0, asked: n2 - n1, on: f.edge, after: n3 - n2, side: [off(none, was), off(none, now)], room: [rough(none), rough(was), rough(now)], same, err: gl.getError() }; }
    finally { K.focus(null, { secs: 0 }); window.__clk.go(); for (const m of own) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); } tx.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.focusEdge = !ed.bad && ed.never === 0 && ed.notAsked === 0 && ed.asked >= 3 && ed.on === true && ed.after === 0 && ed.side[1] < 0.12 && ed.side[1] < 0.6 * ed.side[0] && ed.room[1] < 0.5 * ed.room[0] && ed.room[2] < 1.15 * ed.room[1] + 0.5 && ed.same === 0 && ed.err === 0;
  if (!R.focusEdge) console.log('focusEdge', JSON.stringify(ed));
  await p.evaluate(() => window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 })); await fr(2);
"""+"  /* (seam 108, R109) THE DEPTH PASS'S LIGHTER BODIES: a stage with a depthLod(on)")]
FIN=[("else kit.focus({ at: fat, range: f && f.range != null ? f.range : FOCUSBAND[0] + FOCUSBAND[1] * d, blur: Math.log2(px) }, { secs: 0 });","else kit.focus({ at: fat, range: f && f.range != null ? f.range : FOCUSBAND[0] + FOCUSBAND[1] * d, blur: Math.log2(px), edge: true }, { secs: 0 });      // (25 Dec 2026: an outline kept: his hair, nose and lips before the soft city were cut in steps of two points)")]
SEAMS=[("`kit.focus({ at, range, blur })` a lens focused by distance, films only (95);","`kit.focus({ at, range, blur, edge })` a lens focused by distance, films only (95; `edge: true`, 25 Dec 2026: an outline kept: a sharp head before a soft room keeps the edge the game drew, the room soft up to it, for one small pass at the depth's size; not named, the picture is as it was to the last bit);")]
