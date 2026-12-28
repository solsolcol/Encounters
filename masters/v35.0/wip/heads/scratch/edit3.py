import sys,re
def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
# ---------- the engine: a ledge of skin over an eye; a face taken near by another lens
ed('src/faces/mix.mjs', [
 ("a face made smiling is brought back to rest by it (head.mjs), and what is felt comes over that. And for everybody, always:",
  "a face made smiling is brought back to rest by it (head.mjs), and what is felt comes over that; `ledge`, 0 to 1: how much of the light a ledge of skin over an open eye, one the maker left there, gives back as the skin round it does and not as a shelf (skin.mjs fxHook; 0: nothing asked, nothing drawn). And for everybody, always:"),
 ("level = {}, lean = 0, made = null } = {}) {", "level = {}, lean = 0, made = null, ledge = 0 } = {}) {"),
 ("level: Object.entries(level), lean, made: made &&", "level: Object.entries(level), lean, ledge, made: made &&"),
])
ed('src/faces/skin.mjs', [
 ("export function fxHook(sh, X, { lids = false } = {}) {",
  """/* `ledge` (28 Dec 2026, Ryan of episode 5 chapter 4: "his eyelids are strips of pale plaster"): a generated head may have the fold over an eye made as a shelf, three to four millimetres deep, its top looking straight up: its paint is the skin's own, and every lamp overhead lit it twice as bright as the brow and
   the cheek it lies between. { value: 0..1 }, a person's own (mix.mjs `ledge`): over the open eye's edge, where the lid's own sheet covers the skin, what looks up is lit as if it looked out of the face. No point is moved and no paint touched. Absent: the program is what it was, letter for letter */
export function fxHook(sh, X, { lids = false, ledge = null } = {}) {"""),
 (" * smoothstep(0.003, 0.0062, dN.g * 0.016); objectNormal = mix(objectNormal, vec3(0.0, 0.0, length(objectNormal)), 0.4 * wN); }' : 'fxSum(); objectNormal += fxN + fxBN;');",
  " * smoothstep(0.003, 0.0062, dN.g * 0.016); objectNormal = mix(objectNormal, vec3(0.0, 0.0, length(objectNormal)), 0.4 * wN); }' : 'fxSum(); objectNormal += fxN + fxBN;');\n  if (lids && ledge) { sh.uniforms.uLdG = ledge; rep('#include <common>', 'uniform float uLdG;\\nuniform sampler2D uLdP;\\nuniform vec4 uLdL;'); rep('#include <morphnormal_vertex>', LEDGE); }"),
 ("export function fxHook(sh, X, { lids = false, ledge = null } = {}) {",
  """const LEDGE = '{ vec2 qG = position.xy * uLdR.xy + uLdR.zw; float inG = step(0.0, qG.x) * step(qG.x, 1.0) * step(0.0, qG.y) * step(qG.y, 1.0), aG = texture2D(uLdP, vec2(clamp(qG.x, 0.002, 0.998), clamp(qG.y, 0.004, 0.996) * uLdL.x)).a, vG = texture2D(uLdD, clamp(qG, vec2(0.002, 0.004), vec2(0.998, 0.996))).r * 4.0 - 1.0; float uG = max(objectNormal.y + 0.10, 0.0) * uLdG * inG * smoothstep(0.30, 0.75, aG) * (1.0 - smoothstep(-0.06, 0.02, vG)); objectNormal += vec3(0.0, -uG, uG); }';
export function fxHook(sh, X, { lids = false, ledge = null } = {}) {"""),
])
ed('src/faces/cast.mjs', [
 ("REACH = { full: 0.34, most: 1.45, tall: 0.23 }, reach = (P) => { const c = K.camera; if (!P.head || !c.fov) return 1;",
  "REACH = { full: 0.34, most: 1.45, tall: 0.23 }, reach = (P) => { const c = K.camera; if (!P.head || !c.fov || P.faceClose) return 1;"),
 ("     P.faceTears = 0..1            tears standing in their eyes,",
  "     P.faceClose = true            a picture is being taken of them from near by another lens than the film's (a close picture laid over its shot: src/films/over.mjs): played as near as that, not as far as the film's own lens stands\n     P.faceTears = 0..1            tears standing in their eyes,"),
 ("    const part = !lid && !mouth, face = part && !!fx;",
  "    const lg = lids && fx ? (WHO[Object.keys(WHO).find(w => WHO[w].P() === P)] || {}).self : null, ledge = lg && lg.ledge ? { value: lg.ledge } : null;      // (a shelf of skin over an open eye: mix.mjs `ledge`, skin.mjs)\n    const part = !lid && !mouth, face = part && !!fx;"),
 ("+ (part ? edgeKey(face) : ''), before(sh) {", "+ (ledge ? 'lg' : '') + (part ? edgeKey(face) : ''), before(sh) {"),
 ("if (fx) fxHook(sh, fx, { lids }); } };", "if (fx) fxHook(sh, fx, ledge ? { lids, ledge } : { lids }); } };"),
])
