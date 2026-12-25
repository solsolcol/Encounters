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
import sys; sys.path.insert(0,N); from edgeparts import EDGE
if 'focusEdgeBuild' not in open(N+'main.laid.js',encoding='utf-8').read(): M+=EDGE      # (in the branch since build 231)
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
