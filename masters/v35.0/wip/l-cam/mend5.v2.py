# mend5.py: the judge of e5c3 and e5c4 (25 Dec 2026, 02:05): a face keeps its own colour under a film's look; the soft focus leaves an outline as the picture drew it. The engine's own file (src/main.js as it stands on the branch) and looks.mjs
N='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'
def edit(src,dst,E):
    s=open(src,encoding='utf-8').read()
    for a,b in E: assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
    open(dst,'w',encoding='utf-8').write(s)
SKIN_GLSL='''  /* v35.0 (R240, a judge of an older chapter's films, 25 Dec 2026: "her skin is a shade too orange", "his face a shade darker and redder than it should be"): A FACE KEEPS ITS OWN COLOUR UNDER A FILM'S LOOK. The look bends each colour by itself, and skin, red first and blue last, comes out of it redder and stronger (a tan face: a degree and a
     twentieth of its strength). Where a point has skin's colour, its own three colours stay in the measure they stood in, so its hue and its strength are to the last bit what the game drew, and only its light follows the look, half the way. "skin" 0 (every look that does not name it: the finale's own): not a word of this is run */
  if (skin > 0.0) { float hi = own.r, lo = own.b, ch = hi - lo, tn = (own.g - lo) / max(ch, 1e-4), st = ch / max(hi, 1e-4), is = step(lo, own.g) * step(own.g, hi) * smoothstep(0.0, 0.08, tn) * (1.0 - smoothstep(0.55, 0.72, tn)) * smoothstep(0.06, 0.18, st) * (1.0 - smoothstep(0.72, 0.86, st));
    float l0 = dot(own, vec3(0.2126, 0.7152, 0.0722)), l1 = 0.5 * (l0 + dot(col, vec3(0.2126, 0.7152, 0.0722))); col = mix(col, own * min(l1 / max(l0, 1e-4), 1.0 / max(hi, 1e-4)), skin * is); }
'''
M=[
("const GRADE_NUM = ['black', 'contrast', 'sat', 'glow', 'knee', 'grain', 'vignette', 'split', 'foot'];","const GRADE_NUM = ['black', 'contrast', 'sat', 'glow', 'knee', 'grain', 'vignette', 'split', 'foot', 'skin'];"),
("const GRADE_NONE = { black: 0, contrast: 0, sat: 1, glow: 0, knee: 0.7, grain: 0, vignette: 0, split: 0, foot: 0, shadow: [1, 1, 1], high: [1, 1, 1] };","const GRADE_NONE = { black: 0, contrast: 0, sat: 1, glow: 0, knee: 0.7, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] };"),
("g.split = Math.max(0, Math.min(12, g.split)); g.foot = Math.max(0, Math.min(4, g.foot));","g.split = Math.max(0, Math.min(12, g.split)); g.foot = Math.max(0, Math.min(4, g.foot)); g.skin = Math.max(0, Math.min(1, g.skin));"),
("uniform float glow; uniform float knee; uniform float grain; uniform float vig; uniform float split; uniform float lod; uniform float seed;","uniform float glow; uniform float knee; uniform float grain; uniform float vig; uniform float split; uniform float lod; uniform float seed; uniform float skin;"),
("  if (glow > 0.0) {\n    vec3 g = 0.5 * textureLod(map, uv, lod).rgb","  vec3 own = col;\n  if (glow > 0.0) {\n    vec3 g = 0.5 * textureLod(map, uv, lod).rgb"),
("  col = mix(vec3(lum), col, sat);\n","  col = mix(vec3(lum), col, sat);\n"+SKIN_GLSL),
("lod: { value: 3 }, seed: { value: 0 },","lod: { value: 3 }, seed: { value: 0 }, skin: { value: 0 },"),
("U.split.value = G.split * pr; U.foot.value = G.foot;","U.split.value = G.split * pr; U.foot.value = G.foot; U.skin.value = G.skin || 0;"),
]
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
        ivec2 m = textureSize(cocTex, 0), q = ivec2(uv * vec2(m)); float a = 0.0, best = 1e3; vec3 d = vec3(0.0);
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {      // (the sharp things round about, each by its own colour: the one this point is likest to)
          ivec2 t = clamp(q + ivec2(i, j), ivec2(0), m - 1); vec4 s = texelFetch(cocTex, t, 0); if (s.r + s.g + s.b > 0.0) continue;
          vec3 e = textureLod(map, (vec2(t) + 0.5) / vec2(m), 0.0).rgb - room; float l2 = dot(e, e), k = mix(1.0, clamp(dot(pic - room, e) / max(l2, 1e-5), 0.0, 1.0), smoothstep(0.0006, 0.003, l2)); vec3 z = pic - room - e * k; float r = dot(z, z);
          if (r < best) { best = r; a = k; d = e; }
        }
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
  if (focus.em) return; const mat = new THREE.ShaderMaterial({ uniforms: { depthTex: { value: null }, fDist: { value: 2 }, fRange: { value: 0.4 }, fBlur: { value: 3 }, cNear: { value: 0.08 }, cFar: { value: 160 } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FOCUS_EDGE, depthTest: false, depthWrite: false, toneMapped: false });
  focus.em = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); focus.em.frustumCulled = false; focus.es = new THREE.Scene(); focus.es.add(focus.em); try { renderer.compile(focus.es, grade.cam); } catch (err) { console.warn('focus edge: compile', err); }
}
function focusEdgePass(U) {
  focusEdgeBuild(); if (!focus.er || focus.er.width !== focus.w || focus.er.height !== focus.h) { if (focus.er) focus.er.dispose(); focus.er = new THREE.WebGLRenderTarget(focus.w, focus.h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); }
  const E = focus.em.material.uniforms, prevT = renderer.getRenderTarget(), sc = renderer.getScissorTest(); for (const k of ['depthTex', 'fDist', 'fRange', 'fBlur', 'cNear', 'cFar']) E[k].value = U[k].value;
  try { renderer.setScissorTest(false); renderer.setRenderTarget(focus.er); renderer.autoClear = false; renderer.render(focus.es, grade.cam); } finally { renderer.autoClear = true; renderer.setRenderTarget(prevT); renderer.setScissorTest(sc); }
  U.cocTex.value = focus.er.texture;
}
"""
M+=[
("uniform sampler2D depthTex; uniform float focusOn; uniform float fDist;","uniform sampler2D depthTex; uniform sampler2D cocTex; uniform float focusOn; uniform float fDist;"),
("  if (focusOn > 0.5) {\n",EDGE_GLSL+"if (focusOn > 0.5) {\n"),
("depthTex: { value: null }, focusOn: { value: 0 },","depthTex: { value: null }, cocTex: { value: null }, focusOn: { value: 0 },"),
("  if (Number.isFinite(+o.blur)) focus.blur = Math.max(0, Math.min(6, +o.blur));\n","  if (Number.isFinite(+o.blur)) focus.blur = Math.max(0, Math.min(6, +o.blur));\n  focus.edge = !!o.edge;\n"),
("function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } focus.w = focus.h = 0;","function focusFree() { focusOff(); if (focus.rt) { focus.rt.dispose(); focus.rt = null; } if (focus.er) { focus.er.dispose(); focus.er = null; } focus.w = focus.h = 0;"),
("function focusLive() { return focus.on","@@EDGEJS@@function focusLive() { return focus.on"),
("U.cNear.value = camera.near; U.cFar.value = camera.far;\n    }\n    U.focusOn.value = fl ? 1 : 0;\n","U.cNear.value = camera.near; U.cFar.value = camera.far;\n      if (focus.edge) focusEdgePass(U);\n    }\n    U.focusOn.value = fl ? (focus.edge ? 2 : 1) : 0;\n"),
("if (LIFE.asksLook(CH.filmLife)) gradeBuild(); }","if (LIFE.asksLook(CH.filmLife)) { gradeBuild(); if (LIFE.asksFocus(CH.filmLife)) focusEdgeBuild(); } }"),
]
M=[(a,b.replace('@@EDGEJS@@',EDGE_JS)) for a,b in M]
edit(N+'main.laid.js',N+'t2/src/main.js',M)
s=open(N+'t2/src/films/over.mjs',encoding='utf-8').read(); a="K.focus(f ? { dist: S.d1, range: f.range, blur: f.blur } : null);"
if s.count(a)==1: open(N+'t2/src/films/over.mjs','w',encoding='utf-8').write(s.replace(a,"K.focus(f ? { dist: S.d1, range: f.range, blur: f.blur, edge: true } : null);"))
else: assert s.count('blur: f.blur, edge: true }')==1
s=open(N+'t2/src/films/over.mjs',encoding='utf-8').read(); a="keep: S.keep, laid: S.laid }) };"
if s.count(a)==1: open(N+'t2/src/films/over.mjs','w',encoding='utf-8').write(s.replace(a,"keep: S.keep, laid: S.laid, faces: S.D ? S.heads.filter(h => HD.seen(h)).map(h => { const e = HD.eyes(h, h._r || (h._r = {})); return [h.bone.id, ...[e.p.x, e.p.y, e.p.z, h.tall, e.f.x, e.f.y, e.f.z].map(v => +v.toFixed(4))]; }) : [] }) };"))
else: assert s.count('faces: S.D ? S.heads')==1
L=[
("grain: 0, vignette: 0, split: 0, foot: 0, shadow: [1, 1, 1], high: [1, 1, 1] };\n","grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] };\n"),
("vignette: 0.38, split: 0.7, foot: 0, shadow:","vignette: 0.38, split: 0.7, foot: 0, skin: 1, shadow:"),
("any number named beside them stands as given. Asked for by a film's `look` (over.mjs) */","any number named beside them stands as given. Asked for by a film's `look` (over.mjs).\n   `skin` 1 in every one of them: A FACE KEEPS ITS OWN COLOUR (its hue and its strength to the last bit; its light goes half the way), whatever the look does to the room: the people of these chapters were painted and lit without a look, and a blind judge called them orange and red under one (25 Dec 2026). The finale's faces were made under theirs, and it declares none */"),
("Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : n === 'knee' ? b : a + (b - a) * k; }","Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : n === 'knee' || n === 'skin' ? b : a + (b - a) * k; }"),
]
edit(N+'looks.laid.mjs',N+'t2/src/films/looks.mjs',L); print('mended 5')
