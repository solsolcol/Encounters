/* surface.mjs · WHAT LIVES ON A FACE BESIDES ITS SHAPE (R180, 24 Dec 2026: "the facial expressions are still not polished enough and not expressive enough or nuanced enough"; the study: docs/research/V34.0-FACES-SURFACE.md).
   Four things, all of them nothing at rest but the last:
     LINES that come and go with the muscles under them: between the brows, across the forehead, from nose to mouth, under the lower lip, the chin's dimpling, a touch beside the eyes. Drawn once from the head's own landmarks
       (masters/v34.0/faces/surface/skinsheet.py: 512 x 512, how the skin leans and how deep it lies), one read a pixel; a line's place is read BEFORE the shapes move the skin, so it goes with the skin and never slides over it.
     COLOUR: a flush, a pallor, lips drained where they are pressed. Only the blood changes (Jimenez 2010); it comes over some seconds and goes slower.
     THE EYES' rims and whites reddened, and a thin wet line standing on the lower lid: for tears near or shed. By the lids' own numbers (lids.mjs), read once more and only while there is something to draw.
     THE INSIDE OF THE MOUTH is lit through the lips and nowhere else (24 Dec 2026, her teeth on the lamp's side burning gold beside a black hole: nothing here shades them, so a molar took the lamp as a cheek does): what a tooth, the tongue or a gum
       sees of the light is how open the lips stand against how far behind them it lies. The front teeth keep most of it, the side ones a third, the back is dark; by the point, so softly; whatever the lamp.
     SHEEN: skin is not clay. A little broad shine where a face has it (forehead, bridge and tip of the nose, cheekbones, eyelids, lower lip), so the light moves over a face as it moves. `sheen` is one number: 0 is the face as it was.
   Opt-in, a face at a time (cast.mjs `skin`): a face that asks for none has not a letter of its shader changed, and nothing here runs.
     skinU(THREE, S)          one person's numbers: S as skinsheet.py prints them, with { sheen (0.45 where nothing is said: at 1 a cheek in a close shot is wet plastic; 0: as it was), lines, colour (1: whole) } if wanted; U.t.value takes the sheet when it lands (until then a sheet that says nothing)
     skinLay(THREE, mesh, S)  once, before the shapes are taken over (skin.mjs fxLay): what each point of the skin has of shine, blood and skin at all (none on the balls of the eyes, none at the piece's own border)
     skinHook(sh, U, { lids, lights })   from the material's onBeforeCompile, once every other hook of it but the shapes' has been laid; `lights`: the chapter's own painted lights on a face, [where from (a unit vector of the world), its colour here]
     skinTurn(U, head, inv, bind)   which way the sheet's two sides look in the world now: from the head's bone, for each drawing
     skinSet(U, o, c)         the face of the moment (mix.mjs's fifty-seven) and its colour (tintAt), every frame
     skMouthU(THREE, mesh, S), skMouthHook(sh, U), skMouthSet(U, H)   the light in the mouth: its piece's own place, once; its material's hook; how far the lips stand apart now (head.mjs's own numbers), every frame
     tintAt(q, t, feel)       [flush, pallor, red, wet] of a person's script at a moment: by the clock alone, like the face itself */
import { I, step } from './mix.mjs';
import { flat } from './skin.mjs';
const c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, smo = (a, b, x) => { const u = c01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
let NONE = null;      // (no lean, no depth: what is read until a sheet lands, and where one never does)
export function skinU(THREE, S) {
  if (!NONE) { NONE = new THREE.DataTexture(new Uint8Array([128, 128, 0, 255]), 1, 1, THREE.RGBAFormat); NONE.needsUpdate = true; }
  const V4 = (...a) => ({ value: new THREE.Vector4(...a) }), V3 = (...a) => ({ value: new THREE.Vector3(...a) });
  return { S, t: { value: NONE }, a: V3(S.at[0], S.at[1], S.at[2]), b: V3(S.at[3], S.at[4], S.at[5]), g: V4(S.mm[0], S.mm[1], S.x0, S.y1), y: V4(S.k, S.y[0], S.y[1], S.y[2]), ax: V3(1, 0, 0), ay: V3(0, 1, 0), wa: V4(0, 0, 0, 0), wb: V4(0, 0, 0, 0), wc: V4(0, 0, 0, 0), c: V4(0, 0, 0, 0), e: V4(0, 0, 0, 0), s: { value: S.sheen === undefined ? 0.45 : S.sheen } };
}
/* THE SKIN'S OWN NUMBERS, IN A PIECE OF THEIR OWN (25 Dec 2026, with skin.mjs fxSums): nothing between these braces is asked of anything outside them, so a second core may be given the same words (ahead.mjs). `P3` the points, three numbers each, `lx` how far the look moves each, `ix` the triangles' points, the first `IN` of them the model's own */
export function skSums() {
const c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, smo = (a, b, x) => { const u = c01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
return function ({ P3, lx, ix, IN, n, S }) {
  const out = new Uint8Array(n * 4), mx = new Float32Array(n), my = new Float32Array(n), k = S.k; let top = 0;
  for (let i = 0; i < n; i++) { const x = P3[i * 3], y = P3[i * 3 + 1]; mx[i] = S.x0 + (S.at[0] * x + S.at[1] * y + S.at[2]) * S.mm[0]; my[i] = S.y1 - (S.at[3] * x + S.at[4] * y + S.at[5]) * S.mm[1]; if (lx) { const v = lx[i] < 0 ? -lx[i] : lx[i]; if (v > top) top = v; } }
  /* the piece's own border (the edges only one triangle has, two points at one place being one), its holes left out: whatever colours the whole skin is gone over the last 16 mm before it, as the head beyond is another piece */
  /* (24 Dec 2026, H-SPEED: of the triangles only the MODEL'S OWN: lighter lists of it may lie behind them in the same index (b_world.js CUT55), and counted too, each of their edges had another like it and half the border was lost: the skin over the neck changed by a few levels the day the lists fitted the face again) */
  const key = new Map(), id = new Int32Array(n); for (let i = 0; i < n; i++) { const q = Math.round((P3[i * 3] + 1) * 32767) + Math.round((P3[i * 3 + 1] + 1) * 32767) * 65536 + Math.round((P3[i * 3 + 2] + 1) * 32767) * 4294967296; let j = key.get(q); if (j === undefined) key.set(q, j = i); id[i] = j; }
  const E = new Float64Array(IN); for (let t = 0; t < IN; t += 3) { const v0 = id[ix[t]], v1 = id[ix[t + 1]], v2 = id[ix[t + 2]]; E[t] = v0 < v1 ? v0 * n + v1 : v1 * n + v0; E[t + 1] = v1 < v2 ? v1 * n + v2 : v2 * n + v1; E[t + 2] = v2 < v0 ? v2 * n + v0 : v0 * n + v2; } E.sort();      // (one after another by their own number: an edge with no other like it beside it is one triangle's alone)
  const mm = S.mm[0] * Math.hypot(S.at[0], S.at[1]), C = 16 * k, grid = new Map(), cell = (a, b, c) => ((a + 32768) * 65536 + (b + 32768)) * 65536 + (c + 32768), seen = new Uint8Array(n);
  const edge = (i) => { if (seen[i] || (Math.abs(mx[i]) < 38 * k && my[i] < 8 * k && my[i] > S.y[2] - 30 * k)) return; seen[i] = 1; const z = P3[i * 3 + 2] * mm, w = cell(Math.floor(mx[i] / C), Math.floor(my[i] / C), Math.floor(z / C)); let G = grid.get(w); if (!G) grid.set(w, G = []); G.push(mx[i], my[i], z); };
  for (let e = 0; e < E.length; e++) { const q = E[e]; if ((e && E[e - 1] === q) || (e + 1 < E.length && E[e + 1] === q)) continue; edge(Math.floor(q / n)); edge(q % n); }
  const near = (x, y, z) => { let d = 1e9; const a = Math.floor(x / C), b = Math.floor(y / C), c = Math.floor(z / C); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let l = -1; l < 2; l++) { const G = grid.get(cell(a + i, b + j, c + l)); if (G) for (let e = 0; e < G.length; e += 3) { const u = G[e] - x, v = G[e + 1] - y, w = G[e + 2] - z, q = u * u + v * v + w * w; if (q < d) d = q; } } return Math.sqrt(d); };
  /* how far inside the lips' outline a place is, mm (minus: outside); how near a brow: both the nearest of a row of pieces of line, [from x, y, to x, y] */
  const LP = [], BR = [], EL = new Float64Array(S.e.length * 6); for (let i = 0, j = S.lips.length - 1; i < S.lips.length; j = i++) LP.push(S.lips[j][0], S.lips[j][1], S.lips[i][0], S.lips[i][1]); for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) BR.push(S.brows[s * 5 + i][0], S.brows[s * 5 + i][1], S.brows[s * 5 + i + 1][0], S.brows[s * 5 + i + 1][1]); S.e.forEach((e, i) => { for (let j = 0; j < 6; j++) EL[i * 6 + j] = e[j]; });
  const lips = (x, y) => { let inn = false, d = Infinity, U = 0, V = 0; for (let i = 0; i < LP.length; i += 4) { const ax = LP[i], ay = LP[i + 1], bx = LP[i + 2], by = LP[i + 3], ex = bx - ax, ey = by - ay; if ((ay > y) !== (by > y) && x < ex * (y - ay) / ey + ax) inn = !inn; const u = c01(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)), p = x - ax - u * ex, r = y - ay - u * ey, q = p * p + r * r; if (q < d) { d = q; U = p; V = r; } } const h = Math.min(1e9, Math.hypot(U, V)); return inn ? h : -h; };
  const brow = (x, y) => { let d = Infinity, U = 0, V = 0; for (let i = 0; i < BR.length; i += 4) { const ax = BR[i], ay = BR[i + 1], ex = BR[i + 2] - ax, ey = BR[i + 3] - ay, u = c01(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)), p = x - ax - u * ex, r = y + 2.5 * k - ay - u * ey, q = p * p + r * r; if (q < d) { d = q; U = p; V = r; } } return Math.min(1e9, Math.hypot(U, V)); };
  for (let i = 0; i < n; i++) {
    const x = mx[i], y = my[i], z = P3[i * 3 + 2] * mm; if (lx && Math.abs(lx[i]) > top * 0.12) continue;      // (the balls of the eyes: nothing of this is theirs)
    const skin = seen[id[i]] ? 0 : smo(2 * k, 16 * k, near(x, y, z)), lp = Math.abs(x) < 36 * k && y < S.y[1] && y > S.y[2] - 26 * k ? smo(-0.6 * k, 0.9 * k, lips(x, y)) : 0; let sh = 0.24, bl = 0;
    for (let e = 0; e < EL.length; e += 6) { const u = (x - EL[e]) / EL[e + 2], v = (y - EL[e + 1]) / EL[e + 3], g1 = Math.exp(-(u * u + v * v) / 2); sh = Math.max(sh, 0.24 + (EL[e + 4] - 0.24) * g1); bl += EL[e + 5] * g1; }
    sh *= 1 - 0.75 * (1 - smo(3.5 * k, 7 * k, brow(x, y))); sh = sh * (1 - lp) + lp * (y < S.y[2] ? 0.75 : 0.40);
    out[i * 4] = Math.round(255 * c01(sh) * skin); out[i * 4 + 1] = Math.round(255 * c01(bl) * (1 - lp) * skin); out[i * 4 + 2] = Math.round(255 * skin); out[i * 4 + 3] = Math.round(255 * lp);
  }
  return out;
};
}
const skinNums = skSums();
/* what they are made from: a landed face's own numbers */
export function skinAsk(mesh, S) {
  const g = mesh.geometry, p = g.attributes.position, n = p.count, A = g.morphAttributes.position, D = mesh.morphTargetDictionary || {}, la = A && A['lookX' in D ? D.lookX : 8], ix = g.index;
  return { P3: flat(p, n, 3, Float64Array), lx: la ? flat(la, n, 1, Float64Array) : null, ix: ix.array, IN: Math.min(ix.count, (g.userData && g.userData.own) || ix.count), n, S };
}
export function skinLay(THREE, mesh, S, made = null) { const out = made || skinNums(skinAsk(mesh, S)); mesh.geometry.setAttribute('aSk', new THREE.BufferAttribute(out, 4, true)); return out; }
/* a line shows once its muscle is well at work, and then quickly: at half a feeling a face reads the same without it (measured), and a crease at every small lift is an old face */
const BL = 'vec3(0.0175, 0.150, 0.115)';      // (what one unit of blood takes from red, green and blue: haemoglobin's own)
export function skinHook(sh, U, { lids = false, lights = [] } = {}) {
  const u = sh.uniforms; u.uSkT = U.t; u.uSkA = U.a; u.uSkB = U.b; u.uSkG = U.g; u.uSkY = U.y; u.uSkX = U.ax; u.uSkZ = U.ay; u.uSkWa = U.wa; u.uSkWb = U.wb; u.uSkWc = U.wc; u.uSkC = U.c; u.uSkE = U.e; u.uSkS = U.s;
  const put = (s, a, b) => { if (!s.includes(a)) throw new Error('skinHook: no ' + a); return s.replace(a, b); };
  sh.vertexShader = put(put(sh.vertexShader, '#include <common>', `#include <common>
attribute vec4 aSk; uniform vec3 uSkA, uSkB; uniform vec4 uSkG, uSkY, uSkWa, uSkWb, uSkWc, uSkC; varying vec2 vSkP; varying vec4 vSkW;`), '#include <begin_vertex>', `#include <begin_vertex>
{ vSkP = vec2(dot(uSkA, vec3(position.xy, 1.0)), dot(uSkB, vec3(position.xy, 1.0))); vec2 m = vec2(uSkG.z + vSkP.x * uSkG.x, uSkG.w - vSkP.y * uSkG.y); float k = uSkY.x, ax = abs(m.x), rt = smoothstep(-3.0 * k, 3.0 * k, m.x), ot = smoothstep(9.0 * k, 24.0 * k, ax);
  float fh = mix(mix(uSkWa.x, uSkWa.y, ot), mix(uSkWa.z, uSkWa.w, ot), rt), gl = mix(uSkWb.x, uSkWb.y, rt), up = mix(gl, fh, smoothstep(uSkY.y + 5.0 * k, uSkY.y + 9.0 * k, m.y));
  float eye = clamp(smoothstep(17.0 * k, 21.0 * k, ax) * (1.0 - smoothstep(uSkY.y * 0.30, uSkY.y * 0.75, m.y)) + smoothstep(35.0 * k, 39.0 * k, ax) * (1.0 - smoothstep(uSkY.y + 1.0 * k, uSkY.y + 6.0 * k, m.y)), 0.0, 1.0), cr = mix(uSkWc.w, mix(uSkWb.z, uSkWb.w, rt), smoothstep(33.0 * k, 38.0 * k, ax));
  float chin = (1.0 - smoothstep(17.0 * k, 20.0 * k, ax)) * (1.0 - smoothstep(uSkY.w - 9.0 * k, uSkY.w - 4.0 * k, m.y)), dim = 1.0 - smoothstep(uSkY.w - 22.0 * k, uSkY.w - 19.0 * k, m.y), low = mix(mix(uSkWc.x, uSkWc.y, rt), uSkC.w * mix(1.0, 0.0, dim) + uSkWc.z * dim, chin);
  vSkW = vec4(mix(low, mix(up, cr, eye), smoothstep(uSkY.z * 0.45 - 3.0 * k, uSkY.z * 0.45 + 3.0 * k, m.y)) * aSk.z, aSk.y * uSkC.x - aSk.z * uSkC.y - aSk.w * uSkC.z, aSk.x, aSk.w); }`);
  sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', `#include <common>
uniform sampler2D uSkT; uniform vec4 uSkG, uSkE; uniform vec3 uSkX, uSkZ; uniform float uSkS; varying vec2 vSkP; varying vec4 vSkW;
vec3 skPale(vec3 c) { return mix(c, vec3(dot(c, vec3(0.30, 0.55, 0.15))), 0.80); }      /* (a shine is the lamp's own light, not the skin's: paler than what the skin gives back, or an orange lamp's comes out yellow) */
float skShine(vec3 n, vec3 v, vec3 l, float wet) { vec3 h = normalize(v + l); float nh = max(dot(n, h), 0.0), f = 0.028 + 0.972 * pow(1.0 - max(dot(v, h), 0.0), 5.0); return f * smoothstep(-0.05, 0.35, dot(n, l)) * (mix(0.85, 0.60, wet) * 2.6 * pow(nh, 13.0) + mix(0.15, 0.28, wet) * 8.5 * pow(nh, 60.0)); }`), '#include <emissivemap_fragment>', `{ vec3 sL = texture2D(uSkT, clamp(vSkP, vec2(0.002), vec2(0.998))).rgb; vec2 pX = dFdx(vSkP) * uSkG.xy, pY = dFdy(vSkP) * uSkG.xy; float far = 1.0 - smoothstep(0.62, 0.95, sqrt(max(dot(pX, pX), dot(pY, pY))));      /* (gone where a millimetre is less than about a pixel: nothing crawls at a distance) */
  float wL = vSkW.x * far; vec2 gL = (sL.rg * 255.0 - 128.0) / 127.0 * 0.9 * wL; vec3 gV = (viewMatrix * vec4(uSkX * gL.x + uSkZ * gL.y, 0.0)).xyz; normal = normalize(normal - (gV - dot(gV, normal) * normal));
  diffuseColor.rgb *= (1.0 - 0.26 * sL.b * clamp(wL * 1.3, 0.0, 1.0) * vec3(1.04, 1.0, 0.94)) * exp(-vSkW.y * ${BL}); float skZ = ${lids ? 'mix(vSkW.z, 0.28, fcLidS)' : 'vSkW.z'}; roughnessFactor = mix(roughnessFactor, 0.46, clamp(skZ * uSkS, 0.0, 1.0));      /* (a lid over the eye shines as the skin round the eye does: the ball's own points have none) */
  vec3 nS = inverseTransformDirection(normal, viewMatrix), vS = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
${lights.map(([d, c]) => `  totalEmissiveRadiance += skPale(${c}) * (skShine(nS, vS, ${d}, vSkW.w) * skZ * uSkS);`).join('\n')}
${lids ? `  if (uSkE.x + uSkE.y > 0.002) { vec2 qE = vLdO * uLdR.xy + uLdR.zw; vec4 dE = texture2D(uLdD, clamp(qE, vec2(0.002, 0.004), vec2(0.998, 0.996))); float inE = step(0.0, qE.x) * step(qE.x, 1.0) * step(0.0, qE.y) * step(qE.y, 1.0), vE = dE.r * 4.0 - 1.0, hE = max(dE.g * 0.016, 0.001) * uSkE.w, uE = dE.b, bE = 4.0 * uE * (1.0 - uE);
    float dl = (1.0 - vE) * hE - uSkE.z * bE, du = vE * hE, endE = smoothstep(0.08, 0.22, uE) * smoothstep(0.08, 0.22, 1.0 - uE) * inE * smoothstep(3.0, 4.0, hE), openE = 1.0 - smoothstep(0.70, 0.96, uLdB), lu = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
    float inside = step(0.0, vE) * step(0.0, dl), white = smoothstep(0.10, 0.24, lu) * inside * smoothstep(0.03, 0.10, uE) * smoothstep(0.03, 0.10, 1.0 - uE), a = min(dl, 0.0) / 1.5, b = min(du, 0.0) / 1.6, rim = endE * (step(dl, 0.0) * step(-6.0, dl) * exp(-a * a) + 0.6 * step(du, 0.0) * step(-6.0, du) * exp(-b * b));
    diffuseColor.rgb *= exp(-uSkE.x * openE * (0.70 * white * inE + 1.15 * rim) * ${BL});
    float wd = 0.13 + 0.12 * uSkE.y, w = (dl - 0.17 - 0.09 * uSkE.y) / wd, ln = exp(-w * w) * step(-0.25, dl) * step(0.4, vE) * endE * (0.62 + 0.38 * sin(uE * 19.0 + 1.0) * sin(uE * 7.3)) * openE * uSkE.y; diffuseColor.rgb *= 1.0 - 0.25 * ln;
${lights.map(([d, c]) => `    totalEmissiveRadiance += skPale(${c}) * ln * (0.05 + 0.42 * max(dot(nS, ${d}), 0.0));`).join('\n')} }` : ''}
}
#include <emissivemap_fragment>`);
}
export function skinTurn(U, head, inv, bind, M) { M.multiplyMatrices(head.matrixWorld, inv).multiply(bind); const [x, y] = U.S.ex, e = M.elements; U.ax.value.set(e[0] * x + e[4] * y, e[1] * x + e[5] * y, e[2] * x + e[6] * y).normalize(); U.ay.value.set(e[4] * x - e[0] * y, e[5] * x - e[1] * y, e[6] * x - e[2] * y).normalize(); }
/* THE STRENGTHS. Every line by the muscles that squeeze the skin there (measured on the heads: docs/research/V34.0-FACES-SURFACE.md section 1), the most any goes to from the study (the folds 0.6, under the lip 0.6, the lips 0.45, beside the
   eyes 0.2) and from the game's own pictures (between the brows 0.95 for its 0.75, the forehead 0.85 for 0.65: under the films' soft light the study's own were hardly there at a phone's size). What pulls the forehead's skin down takes its lines away */
const rise = (x, a = 0.16, b = 0.95) => { const v = c01((x - a) / (b - a)); return v * v * (3 - 2 * v) * 0.35 + v * 0.65; };
export function skinSet(U, o, c) {
  const L = U.S.lines === undefined ? 1 : U.S.lines, w = (n) => o[I[n]], s = (n) => [w(n + 'Left'), w(n + 'Right')], dn = s('browDown'), iu = s('browInnerUp'), ou = s('browOuterUp'), sm = s('mouthSmile'), ck = s('cheekSquint'), sq = s('eyeSquint'), sn = s('noseSneer'), uu = s('mouthUpperUp'), fr = s('mouthFrown'), pr = s('mouthPress'), st = s('mouthStretch'); const inn = [0, 0], out = [0, 0], gl = [0, 0], cr = [0, 0], fo = [0, 0];
  for (let i = 0; i < 2; i++) { inn[i] = 0.85 * rise(iu[i] - 0.25 * dn[i] * (1 - iu[i])); out[i] = 0.80 * rise(ou[i] - 0.55 * dn[i]); gl[i] = 0.95 * rise(dn[i] * (0.86 + 0.30 * iu[i]) + 0.22 * sn[i], 0.14, 0.92); cr[i] = 0.20 * rise(0.55 * sq[i] + 0.55 * ck[i] + 0.35 * sm[i]); fo[i] = 0.60 * rise(0.95 * sm[i] + 0.45 * ck[i] + 0.85 * sn[i] + 0.50 * uu[i] + 0.25 * st[i], 0.12, 1.0); }
  /* (his left is the lens's right: the sheet's x grows toward it) */
  U.wa.value.set(inn[1], out[1], inn[0], out[0]).multiplyScalar(L); U.wb.value.set(gl[1], gl[0], cr[1], cr[0]).multiplyScalar(L); const sh = w('mouthShrugLower'), p = 0.5 * (pr[0] + pr[1]);
  U.wc.value.set(fo[1], fo[0], 0.60 * rise(sh + 0.35 * p, 0.12, 0.8), 0.45 * rise(0.6 * (sq[0] + sq[1]) * 0.5 + 0.5 * (ck[0] + ck[1]) * 0.5)).multiplyScalar(L);
  const Q = U.S.colour === undefined ? 1 : U.S.colour; U.c.value.set(Q * c[0], Q * c[1], Q * 0.45 * 1.9 * c01(0.9 * p + 0.5 * w('mouthRollLower')), 0.60 * L * rise(sh + 0.3 * p + 0.3 * 0.5 * (fr[0] + fr[1]), 0.12, 0.85)); U.e.value.set(Q * c[2], Q * c[3], 0.65 * (sq[0] + sq[1]) + 0.25 * (ck[0] + ck[1]), U.S.mm[0] * Math.hypot(U.S.at[0], U.S.at[1]));      // (the lower lid comes up 1.3 mm in a full squint: the wet line with it; the last: millimetres to one of the file's own units)
}
/* THE LIGHT IN A MOUTH. The lips stand open by 2a millimetres, 44 wide; a point d behind them sees through that slit the share a / sqrt(a a + d d) of what stands before the face, up and down, and 22 / sqrt(22 22 + d d) across (a slit's own
   form factor, taken as a product). The front teeth stand 2 mm behind
   the lips, and depth is counted from THEM: the piece's own front is the pocket's rim, 6 mm before them (counted from there the whole mouth went black). The lips go back round the teeth
   and close toward their corners: both by the square of how far aside. Wide open the front teeth keep four fifths, a dog tooth two thirds, the lower ones under half, the last ones an eighth; parted a little, the front ones two thirds and a dog tooth a quarter. Lamp, sky and shine alike.
   And WHICH teeth a lamp reaches is the lips' doing too: seen from a tooth, the lamp must stand in the opening. One at the side lights the far teeth through it and never the near ones, behind the cheek (her own back teeth on the lamp's side had burned gold): `skWin`, each of the chapter's
   lights followed from the tooth to the plane of the lips.
   And the light that has been round the mouth already: what comes in at the lips goes from wall to wall, pink from them and from nowhere in particular, more of it the wider they stand (24 Dec 2026: with a floor under the lamp's own light instead, her open mouths were a black hole
   with orange back teeth in it, the lamp's colour and side still on them). By the chapter's own `lights`, their brightness and not their colour */
export function skMouthU(THREE, mesh, S) {
  const p = mesh.geometry.attributes.position, c = mesh.geometry.attributes.color, n = p.count, mm = S.mm[0] * Math.hypot(S.at[0], S.at[1]), tooth = (i) => !c || c.getY(i) > 0.3; let z = -1e9, x = 0, k = 0;      // (the teeth are the pale points of the piece)
  for (let i = 0; i < n; i++) if (tooth(i)) z = Math.max(z, p.getZ(i)); for (let i = 0; i < n; i++) if (tooth(i) && p.getZ(i) > z - 5 / mm) { x += p.getX(i); k++; }
  return { value: new THREE.Vector4(x / k, z, mm, 1) };
}
/* (`matte`: a chapter lit from every side, where the wet shine of the linings behind the teeth read as grey curtains: only what is pale keeps its shine, the teeth and a little of the tongue) */
/* (`face`, 28 Dec 2026, the nine of episode 5 chapter 4 seen near, their faces lit by a torch, a lamp of the film's, the stalls: "dark grey teeth" in a bright face. A list of the place's lights knows nothing of the light somebody carries. So the mouth is lit by whatever lights the skin beside it, every lamp there is, as if it looked the way the face looks: what comes in at the lips; and by how
   far the lips let it, as ever. The front teeth, which stand in the opening itself, are let more of it. The light that has been round the mouth is then the same light's. No list is asked for, `lights` is not read) */
/* (`shut`, the same day, Pim of episode 5 chapter 3: she breathes, and her lips part a fifth of a millimetre; the teeth right behind them were lit as in an open mouth, a bright hair laid across shut lips. What lies between lips that hardly part is dark, and comes to its light over the first two millimetres) */
export function skMouthHook(sh, U, { lights = [], matte = false, face = false, shut = false } = {}) { if (face) lights = [];
  const put = (s, a, b) => { if (!s.includes(a)) throw new Error('skMouthHook: no ' + a); return s.replace(a, b); }; sh.uniforms.uMoP = U;
  sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nuniform vec4 uMoP; varying float vMoV, vMoA; varying vec2 vMoP; varying vec3 vMoF, vMoX;'), '#include <begin_vertex>', `#include <begin_vertex>
{ float x = (position.x - uMoP.x) * uMoP.z, d = 2.0 + max((uMoP.y - position.z) * uMoP.z - 0.016 * x * x, 0.0), a = uMoP.w * max(1.0 - x * x / ${face ? '700.0' : '1130.0'}, 0.15); vMoV = 0.05 + 0.80 * a / sqrt(a * a + d * d) * 22.0 / sqrt(484.0 + d * d); vMoA = 0.34 * uMoP.w / (uMoP.w + 4.0) * (1.0 - 0.45 * smoothstep(12.0, 34.0, d)); vMoP = vec2(x, d);${shut ? ' { float o = mix(0.04, 1.0, smoothstep(1.12, 1.85, uMoP.w)); vMoV *= o; vMoA *= o; }' : ''}
#ifdef USE_SKINNING
  vMoF = (modelMatrix * skinMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz; vMoX = (modelMatrix * skinMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
#else
  vMoF = (modelMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz; vMoX = (modelMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
#endif
}`);
  sh.fragmentShader = put(put(put(sh.fragmentShader, '#include <common>', '#include <common>\n' + (face ? 'uniform vec4 uMoP; ' : '') + 'varying float vMoV, vMoA; varying vec2 vMoP; varying vec3 vMoF, vMoX;\nfloat skWin(vec3 l) { float z = dot(l, normalize(vMoF)); return z < 0.03 ? 0.0 : 1.0 - smoothstep(13.0, 25.0, abs(vMoP.x + dot(l, normalize(vMoX)) / z * vMoP.y)); }'), '#include <emissivemap_fragment>', `float skMoL = vMoV;
${lights.length ? `{ float wS = 0.0, wN = 0.0001, cL; ${lights.map(([d, c]) => `cL = dot(${c}, vec3(0.30, 0.55, 0.15)); wN += cL; wS += cL * skWin(${d});`).join(' ')} skMoL *= 0.08 + 0.92 * wS / wN; }
totalEmissiveRadiance += (diffuseColor.rgb * vec3(1.0, 0.80, 0.74) + vec3(0.085, 0.017, 0.013)) * (vMoA * dot(${lights.map(l => '(' + l[1] + ')').join(' + ')}, vec3(0.30, 0.55, 0.15)));\n` : ''}diffuseColor.rgb *= skMoL;\n#include <emissivemap_fragment>`), '#include <aomap_fragment>', '#include <aomap_fragment>\n' + (matte ? 'skMoL *= smoothstep(0.05, 0.24, dot(vColor.rgb, vec3(0.3333))); ' : '') + 'reflectedLight.directSpecular *= skMoL; reflectedLight.indirectSpecular *= skMoL;');
  /* `face`: (28 Dec 2026, a blind judge: "flat, unshaded paper-white strips", "an even denture row from corner to corner"; and lips all but closed on a white line from end to end: over a slit no light goes in; never brighter than the white of an eye beside them) */
  if (face) { sh.fragmentShader = put(put(put(sh.fragmentShader, 'float skMoL = vMoV;', 'vec3 skMoD = diffuseColor.rgb; float skMoO = smoothstep(1.15, 3.4, uMoP.w), skMoL = vMoV * mix(0.86, 0.98, smoothstep(0.25, 0.45, vMoV)) * mix(0.30, 1.0, skMoO);'), '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(vMoF, 0.0)).xyz), 0.60));'),
    'reflectedLight.directSpecular *= skMoL;', '{ vec3 eM = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(1e-3)); reflectedLight.indirectDiffuse += (skMoD * vec3(1.0, 0.76, 0.66) + vec3(0.085, 0.017, 0.013)) * (1.5 * mix(0.25, 1.0, skMoO) * vMoA * dot(eM, vec3(0.30, 0.55, 0.15))); }\nreflectedLight.directSpecular *= 0.5 * skMoL;'); }
}
export function skMouthSet(U, H) { let g = 0; for (let j = 1; j < 4; j++) { g += H.gap0[j]; for (let i = 0; i < H.n; i++) if (H.w[i]) g += H.w[i] * H.gap[i * 5 + j]; } U.value.w = 1 + Math.max(0, g / 6); }      // (half the mean of the three middle places' own openings)
/* THE COLOUR OF A MOMENT: every mood and every feeling a line lays (`tint`: [flush, pallor, red, wet], feelings.json), each coming over its own seconds and leaving slower: blood takes 2 to 6 s to rise in a face and longer to go, tears
   stand a while. Two of them give the more of the two and a fifth of the less, and nothing goes past 0.85 (three lines of tears one on another had stood at the end: whites gone lilac). By the clock alone: a seek lands on the same skin */
const COME = [3.2, 2.2, 2.6, 1.6], GO = [8, 6, 9, 7];
export function tintAt(q, t, feel, out = [0, 0, 0, 0]) {
  out.fill(0); const add = (c, k, t0, t1) => { for (let i = 0; i < 4; i++) { if (!c[i]) continue; const a = c[i] * k * step((t - t0) / COME[i]) * (1 - (t1 === Infinity ? 0 : step((t - t1) / GO[i]))); if (a > 0) out[i] = Math.max(out[i], a) + 0.2 * Math.min(out[i], a); } };
  q.mood.forEach((m, j) => { const F = feel[m.name]; if (F && F.tint) add(F.tint, m.k === undefined ? 1 : m.k, m.t, j + 1 < q.mood.length ? q.mood[j + 1].t : Infinity); });
  for (const l of q.say) if (l.score && l.score.tint) for (const [a, b, ...c] of l.score.tint) add(c, 1, l.t + a, l.t + b); if (q.hear) for (const h of q.hear) if (h.score.tint) for (const [a, b, ...c] of h.score.tint) add(c, 1, h.t + a, h.t + b);
  for (let i = 0; i < 4; i++) out[i] = Math.min(0.85, out[i]); return out;
}
