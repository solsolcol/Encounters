# lidsA.py <game folder> : THE SHUT LIDS' MEND, laid once on a clean tree (each change on a string that stands there exactly once; written beside and renamed over, the folder's files are linked with others')
import os, sys
R = sys.argv[1].rstrip('/') + '/'
def ed(f, *pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('src/faces/lids.mjs',
 ("     lidHook(sh, U)           from the face material's onBeforeCompile;  lashHook(sh, U, half) from the lashes' own */",
  "     lidHook(sh, U)           from the face material's onBeforeCompile;  lashHook(sh, U, half, px) from the lashes' own;  lashWide(THREE, geometry, sheet's width) before it: how wide each hair is, a point */"),
 ("""down: a soft dark line where the two meet, two thirds of a millimetre into the lid and four tenths below it, gone at both corners; shut, the fold, a quarter of the way down the lid from where the eye's own upper edge was, with a little shade over it; and the lid's skin, thinner than a cheek's, a touch darker and redder.
""",
  """down: a soft dark line where the two meet, two thirds of a millimetre into the lid and four tenths below it, gone at both corners; shut, the fold, a tenth of the lid over where the eye's own upper edge was, with a little shade over it; and the lid's skin, thinner than a cheek's, a touch darker (its sheet is redder than the skin over it already: no more red is laid on it).
"""),
 ("""they were: 0 */
const SHUTGLSL""",
  """they were: 0 */
/* A SHUT LID IS SKIN LIKE THE SKIN ROUND IT (25 Dec 2026: a judge who had seen fourteen pairs, of her asleep in the lobby's chair: "pale ovals laid on the eyes, with a comb of lashes under them ... the first thing I would stop believing"; and in every blink "a second, inner outline runs round the lid like a coin laid on it"). The lid is paint
   over the eye's own points, and those points kept what an EYE is: the shade traced for the open eye (dark in the crevice under its lid: a dark line round the whole shut lid, and a dark corner by the nose), no skin's shine, a flat face to the light; the fold ran across the lid's middle; and the lid coming down stopped short of
   both corners, upright, with the eye's dark on one side of it and its white on the other. So what is lid is told to whoever lights a face: `fcLidS`, how much of this place is lid (the finale's own shade a point and the skin's shine take a lid's there: b_worldz_people.js PLLID, surface.mjs), and `fcShut`, how far down it is. The lid is a
   little rounder to the light (skin.mjs), its fold lies over it, and the corners close with it, from three tenths of the way down. All of it as much as is this person's (`uLdS`): none of it is Zavier's or the clerk's, whose lines stand as they were, to the point */
const SHUTGLSL"""),
 ("foL = (vL - 0.25) * hL,", "foL = (vL + 0.10) * hL,"), ("vec3(0.97, 0.90, 0.88)", "vec3(0.92, 0.925, 0.91)"),
 ("(0.17 * exp(-(foL * foL) / 5.0e-7) + 0.07 * exp(-max(-foL, 0.0) / 0.0016) * step(foL, 0.0))", "(0.13 * exp(-(foL * foL) / 7.0e-7) + 0.05 * exp(-max(-foL, 0.0) / 0.0022) * step(foL, 0.0))"),
 ("ptL.a * mix(smoothstep(0.62, 1.0, uLdB), mix(tL,", "ptL.a * mix(uLdS > 0.0 ? smoothstep(0.30, 0.75, uLdB) : smoothstep(0.62, 1.0, uLdB), mix(tL,"),
 ("mix(wcL, 1.0, smoothstep(0.80, 1.0, uLdB))", "mix(wcL, 1.0, uLdS > 0.0 ? smoothstep(0.40, 0.75, uLdB) : smoothstep(0.80, 1.0, uLdB))"),
 ("'fcLidK = mix(kDL, kUL, upL) * inL; }';", "'fcLidK = mix(kDL, kUL, upL) * inL; fcLidS = fcLidK * uLdS; fcShut = uLdS * smoothstep(0.10, 0.60, uLdB); }';"),
 ("uniform float uLdB;\\nuniform float uLdS;\\nvarying vec2 vLdO;')\n    .replace('#include <map_fragment>', '#include <map_fragment>\\n' + LIDGLSL);", "uniform float uLdB;\\nuniform float uLdS;\\nvarying vec2 vLdO;\\n#define FC_LIDS\\nfloat fcLidS = 0.0;\\nfloat fcShut = 0.0;')\n    .replace('#include <map_fragment>', '#include <map_fragment>\\n' + LIDGLSL);"),
 ("""open and shut, nothing */
export const lashHook = function (sh, U, half = 4) {
  sh.uniforms.uLdB = U.b; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nuniform float uLdB;\\nvarying vec2 vLdO;')""",
  """open and shut, nothing.
   A HAIR IS NEVER THINNER THAN A POINT (25 Dec 2026, "a comb of lashes": a lash is a tenth of a millimetre wide, a third of a point of the picture two metres off, and of such a card a point here and a point there was drawn, each from wherever on its soft edge the point's middle fell, or past it, from the next thing painted on the sheet: a grid of
   dots that crawls as a head moves). So each hair is drawn at least a point to either side of its middle and paler by as much as it was widened, read inside its own card (`centroid`): a soft hair at any distance, and near, where it is wider than that, the same to the point. As much ink as before: weighed. `uLdS` again: his are as they were */
export function lashWide(THREE, g, wide = 1024) {
  if (g.attributes.aLw || !g.index || !g.attributes.uv) return; const uv = g.attributes.uv, p = g.attributes.position, ix = g.index, a = new Float32Array(p.count * 3), line = 64 / wide;      // (each hair is a strip of pairs, and so is the line of their roots, laid the other way: the two ends of a pair lie level on the sheet)
  for (let t = 0; t < ix.count; t += 3) for (let e = 0; e < 3; e++) { const i = ix.getX(t + e), j = ix.getX(t + (e + 1) % 3); if (Math.abs(uv.getX(i) > line ? uv.getX(i) - uv.getX(j) : uv.getY(i) - uv.getY(j)) < 1e-4) for (let q = 0; q < 3; q++) { const h = (p.getComponent(i, q) - p.getComponent(j, q)) / 2; a[i * 3 + q] = h; a[j * 3 + q] = -h; } }
  g.setAttribute('aLw', new THREE.BufferAttribute(a, 3));
}
export const lashHook = function (sh, U, half = 4, px = null) {
  sh.uniforms.uLdB = U.b; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr; sh.uniforms.uLdS = U.s; sh.uniforms.uLwP = px || { value: { x: 390, y: 844 } };
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nuniform float uLdB;\\nuniform float uLdS;\\nuniform vec2 uLwP;\\nattribute vec3 aLw;\\nvarying float vLwA;\\ncentroid varying vec2 vLwU;\\nvarying vec2 vLdO;')
    .replace('#include <project_vertex>', '#include <project_vertex>\\nvLwA = 1.0; vLwU = uv;\\n#ifdef USE_SKINNING\\nif (uLdS > 0.0) { vec3 oW = mat3(modelViewMatrix) * (mat3(skinMatrix) * aLw); vec4 cW = projectionMatrix * vec4(mvPosition.xyz - oW, 1.0); float hW = length((gl_Position.xy / gl_Position.w - cW.xy / cW.w) * uLwP), sW = clamp(1.0 / max(hW, 0.02), 1.0, 12.0); mvPosition.xyz += oW * (sW - 1.0); gl_Position = projectionMatrix * mvPosition; vLwA = 1.0 / sW; }\\n#endif')"""),
 (""".replace('#include <common>', '#include <common>\\nuniform highp sampler2D uLdD;\\nuniform vec4 uLdR;\\nuniform float uLdB;\\nvarying vec2 vLdO;')
    .replace('#include <map_fragment>', '#include <map_fragment>\\n{ vec4 dH""",
  """.replace('#include <common>', '#include <common>\\nuniform highp sampler2D uLdD;\\nuniform vec4 uLdR;\\nuniform float uLdB;\\nuniform float uLdS;\\nvarying float vLwA;\\ncentroid varying vec2 vLwU;\\nvarying vec2 vLdO;')
    .replace('#include <map_fragment>', '#include <map_fragment>\\nif (uLdS > 0.0) diffuseColor = vec4(diffuse, opacity) * texture2D(map, vLwU);\\n{ vec4 dH"""),
 ("diffuseColor.rgb = min(diffuseColor.rgb, vec3(0.205, 0.086, 0.053)); }');", "diffuseColor.rgb = min(diffuseColor.rgb, vec3(0.205, 0.086, 0.053)); if (uLdS > 0.0) diffuseColor.a = min(1.0, diffuseColor.a * vLwA * 1.15); }');"),
)
ed('src/faces/skin.mjs', ("vec3(0.0, 0.0, length(objectNormal)), 0.7 * wN); }'", "vec3(0.0, 0.0, length(objectNormal)), 0.4 * wN); }'"))
ed('src/faces/surface.mjs',
 ("roughnessFactor = mix(roughnessFactor, 0.46, clamp(vSkW.z * uSkS, 0.0, 1.0));", "float skZ = ${lids ? 'mix(vSkW.z, 0.28, fcLidS)' : 'vSkW.z'}; roughnessFactor = mix(roughnessFactor, 0.46, clamp(skZ * uSkS, 0.0, 1.0));      /* (a lid over the eye shines as the skin round the eye does: the ball's own points have none) */"),
 ("vSkW.w) * vSkW.z * uSkS);`)", "vSkW.w) * skZ * uSkS);`)"))
ed('src/faces/cast.mjs',
 ("import { lidU, lidLine, lidHook, lashHook, glintU, glintHook } from './lids.mjs';", "import { lidU, lidLine, lidHook, lashHook, lashWide, glintU, glintHook } from './lids.mjs';"),
 ("m.aoMap = null; if (m.userData && Array.isArray(m.userData.lid))", "m.aoMap = null; lashWide(THREE, o.geometry, m.map && m.map.image ? m.map.image.width : 1024); if (m.userData && Array.isArray(m.userData.lid))"),
 ("if (lid) lashHook.call(this, sh, fu, half);", "if (lid) lashHook.call(this, sh, fu, half, PXU);"),
 ("  const _skM = new THREE.Matrix4(), skinSheet", "  const PXU = { value: new THREE.Vector2(390, 844) };      // (half the picture's width and height, in points: how wide a hair is drawn, lids.mjs lashHook)\n  const _skM = new THREE.Matrix4(), skinSheet"),
 ("  function write(P, F, o, key, taken) {\n    eleven(o, FE);", "  function write(P, F, o, key, taken) {\n    if (K.px) K.px(PXU.value); eleven(o, FE);"))
ed('src/main.js',
 ("    cast: (T, K) => FACES.cast(T, { voiceAt: (name) =>", "    cast: (T, K) => FACES.cast(T, { px: (v) => { renderer.getDrawingBufferSize(v).multiplyScalar(0.5); }, voiceAt: (name) =>"))
ed('masters/v33.0/parts/b_worldz_people.js',
 ("    const PLNOSE = 'float plNose(vec3 d)", """    /* A SHUT LID HAS A LID'S SHADE (25 Dec 2026, src/faces/lids.mjs: "pale ovals laid on the eyes"): each point's own shade was traced with the eyes open, and the eye's points lie in the crevice under the open lid. Where there is lid now, the shade of the skin over it and the way it faces; round a shut eye, no deep crevice left; only whoever's lids are of that kind */
    const PLLID = '\\n#ifdef FC_LIDS\\nif (fcLidS > 0.0) { plO = mix(plO, 0.90, fcLidS); plD = normalize(mix(plD, plN, fcLidS) + 1e-4); } if (fcShut > 0.0) plO = max(plO, 0.92 * fcShut * (1.0 - smoothstep(0.0190, 0.0300, min(distance(vPlW, uPlEb[0].xyz), distance(vPlW, uPlEb[1].xyz)))));\\n#endif\\n';
    const PLNOSE = 'float plNose(vec3 d)"""),
 ("(wet ? PLEYE + 'diffuseColor.rgb *= mix(vec3(1.0), uPlLp,", "(wet ? PLEYE + PLLID + 'diffuseColor.rgb *= mix(vec3(1.0), uPlLp,"))
ed('tools/face/lidatlas.py',
 ("* wc + smo((b - 0.62) / 0.38) * (1 - wc)", "* wc + smo((b - 0.30) / 0.45) * (1 - wc)"),
 ("(wc + (1 - wc) * smo((b - 0.80) / 0.20))", "(wc + (1 - wc) * smo((b - 0.40) / 0.35))"),
 ("fo = (v - 0.25) * hm;", "fo = (v + 0.10) * hm;"), ("np.array([0.97, 0.90, 0.88], np.float32)", "np.array([0.92, 0.925, 0.91], np.float32)"),
 ("(0.17 * np.exp(-(fo * fo) / 5.0e-7) + 0.07 * np.exp(-np.maximum(-fo, 0) / 0.0016) * (fo <= 0))", "(0.13 * np.exp(-(fo * fo) / 7.0e-7) + 0.05 * np.exp(-np.maximum(-fo, 0) / 0.0022) * (fo <= 0))"))
