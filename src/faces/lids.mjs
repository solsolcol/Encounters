/* lids.mjs · THE LIDS AND THE LASHES OF EVERY FACE, one place for them (24 Dec 2026; made for the finale, episode 5 chapter 5, and moved here whole when its second chapter asked for a face). What each part does and why is said beside it.
     lidU(THREE)              the uniforms of one person's lids: the two sheets (lp, ld), the line into them (lr), their places on the paint (ll), how far down the lid is (b)
     lidLine(geometry, out)   the line from the face's own frame into the lids' sheets, read off the file; false: a face with no lids of this kind
     glintU(THREE), glintHook(sh, U)   the point of light in an eye, for a chapter whose places lay no light of their own on faces (the finale's do)
     lidHook(sh, U)           from the face material's onBeforeCompile;  lashHook(sh, U, half) from the lashes' own */
export const lidU = (THREE) => ({ lp: { value: null }, ld: { value: null }, lr: { value: new THREE.Vector4(0, 0, -9, -9) }, ll: { value: new THREE.Vector4(0.8163, 0.8265, 0.838, 0.0791) }, b: { value: 0 } });
/* THE LIDS ARE PAINT ON THE FACE'S OWN SKIN (22 Dec 2026, R128 to R135; how it is done where an eye is paint, and where that comes from: docs/research/V33.0-EYELIDS.md; the two
   sheets and every number here: tools/face/lidatlas.py, whose `composite` is this shader line for line). Nothing is laid over the face and no skin is pulled: the face's own
   material (`face` in a file made by tools/face) paints the closed lid onto itself, down to the lid's edge for the blink it is told (`b`).
   A place on the skin finds itself in the sheets by where it is, straight on, in the face's own unposed frame AFTER its shapes are laid (`transformed`: so a lid stays where
   it is while the painted eye slides under it for a look aside); `lr` is that frame's line into the sheets, read once from the file (lidLine). All five reads are made
   before any choice is, so no read stands in a branch, and none within half a point of a sheet's edge: a sheet repeats, and the
   first row read with the last gave a place at the top of his brow the lid's own numbers, a row of white dots across it whenever the eye was not open (R165, seen in the game from the side). The shade painted on his open lid's skin comes down with the lid's edge (R165): taken off where the sheet has it, laid on over the
   edge where it now is, narrower and fainter as the eye shuts; with none painted, both are 1. What it covers takes none of the eye's spark (fcLidK) */
const LIDGLSL = '{ vec2 qL = vLdO * uLdR.xy + uLdR.zw; vec2 qc = clamp(qL, vec2(0.002, 0.004), vec2(0.998, 0.996)); float inL = step(0.0, qL.x) * step(qL.x, 1.0) * step(0.0, qL.y) * step(qL.y, 1.0) * step(0.004, uLdB); vec4 ptL = texture2D(uLdP, vec2(qc.x, qc.y * uLdL.x)); vec4 dtL = texture2D(uLdD, qc); vec3 tsL = texture2D(uLdP, vec2(qc.x, uLdL.y)).rgb; float vL = dtL.r * 4.0 - 1.0; float hL = dtL.g * 0.016; float wxL = smoothstep(0.02, 0.12, dtL.b) * smoothstep(0.02, 0.12, 1.0 - dtL.b); float dL = (vL - uLdB) * hL; float nrL = smoothstep(0.0, 0.25, vL + 1.0); vec3 s0L = texture2D(uLdP, vec2(qc.x, uLdL.z + clamp(max(-vL, 0.0) * hL / 0.008, 0.0, 1.0) * uLdL.w)).rgb; vec3 s1L = texture2D(uLdP, vec2(qc.x, uLdL.z + clamp(-dL * (1.0 + uLdB) / 0.008, 0.0, 1.0) * uLdL.w)).rgb; s0L = mix(vec3(1.0), s0L, nrL); s1L = pow(mix(vec3(1.0), s1L, nrL), vec3(1.0 - 0.45 * uLdB)); float tL = smoothstep(0.08, 0.70, uLdB); float eL = 0.00014 / max(hL, 0.0006); float revL = 1.0 - smoothstep(uLdB - eL, uLdB + eL, vL); float upL = smoothstep(-0.03, 0.03, -vL); float wcL = smoothstep(0.0, 0.04, dtL.b) * smoothstep(0.0, 0.04, 1.0 - dtL.b); float kUL = ptL.a * mix(smoothstep(0.62, 1.0, uLdB), mix(tL, smoothstep(0.02, 0.30, uLdB), smoothstep(-0.30, -0.02, vL)), wcL); float kDL = ptL.a * revL * mix(wcL, 1.0, smoothstep(0.80, 1.0, uLdB)); vec3 ovL = mix(diffuseColor.rgb / max(s0L, vec3(0.01)), ptL.rgb, kUL) * s1L; vec3 ldL = mix(diffuseColor.rgb, mix(tsL, ptL.rgb, tL) * s1L, kDL); diffuseColor.rgb = mix(diffuseColor.rgb, mix(ldL, ovL, upL), inL); diffuseColor.rgb *= 1.0 - (0.20 * wcL * exp(-max(dL, 0.0) / 0.0009) + 0.38 * wxL * exp(-(dL * dL) / 2.5e-7)) * step(0.0, dL) * step(vL, 1.0) * (1.0 - smoothstep(0.75, 1.0, uLdB)) * smoothstep(0.0, 0.06, uLdB) * ptL.a * inL; fcLidK = mix(kDL, kUL, upL) * inL; }';
/* A LID THAT COMES DOWN OVER THE EYE (23 Dec 2026, R165). The blink shape brings the whole eye forward to the shut lid's surface, all at once: half shut, eye and lid stood together half way,
   with the open lid's edge a notch over them. So each point takes its own share of it: the shut lid's height once the lid's edge has passed it (`v` of the lids' numbers: how far down the
   eye a place lies), the eye's own until then, over a rounded edge a millimetre deep; what lies over the open edge goes with the edge; at the corners, where the lid travels no more than
   a few millimetres and lies close on the eye, all of it comes together and late (coming early it stood there in teeth, pale at both ends of a lid half way down); shut, all of it is the shape as the file has it. Its normals the same. (lidW: the share at a place; getMorph 0 is the blink shape, tools/face/facerig.py MORPHS) */
const LIDVERT = '\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform float uLdB;\nfloat lidW(vec2 p) { vec2 q = p * uLdR.xy + uLdR.zw; if (uLdB < 0.004 || uLdB > 0.996 || q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return uLdB; vec4 d = texture2D(uLdD, clamp(q, vec2(0.002, 0.004), vec2(0.998, 0.996))); float v = d.r * 4.0 - 1.0, e = 0.00045 / max(d.g * 0.016, 0.0006), on = smoothstep(0.0, 0.08, uLdB), end = smoothstep(0.84, 1.0, uLdB); float lid = max(smoothstep(v - e, v + e, uLdB) * on, end), over = mix(uLdB, on, smoothstep(-0.35, 0.0, v)); return mix(smoothstep(0.45, 1.0, uLdB), mix(over, lid, smoothstep(-0.02, 0.02, v)), smoothstep(0.0030, 0.0062, d.g * 0.016)); }';
export const lidHook = function (sh, U) {
  sh.uniforms.uLdP = U.lp; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr; sh.uniforms.uLdL = U.ll; sh.uniforms.uLdB = U.b;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLdO;' + LIDVERT)
    .replace('#include <morphnormal_vertex>', '#include <morphnormal_vertex>\n#ifdef USE_MORPHNORMALS\nobjectNormal += getMorph(gl_VertexID, 0, 1).xyz * (lidW(position.xy) - morphTargetInfluences[0]);\n#endif')
    .replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\nvLdO = transformed.xy;\n#ifdef USE_MORPHTARGETS\ntransformed += getMorph(gl_VertexID, 0, 0).xyz * (lidW(transformed.xy) - morphTargetInfluences[0]);\n#endif');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uLdP;\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform vec4 uLdL;\nuniform float uLdB;\nvarying vec2 vLdO;')
    .replace('#include <map_fragment>', '#include <map_fragment>\n' + LIDGLSL);
};
/* THE LASHES (the cards of the file's `lid` piece) ARE ONE SET, FROM OPEN TO SHUT (R165: "Why as he blinks the lashes go missing?"): their blink shape carries them down with the lid's edge,
   and what a turn needs half way over a straight line lies in the slot of the lips' `press` shape, which is nothing to a lid: laid here by 4 b (1 - b) (tools/face/facerig.py lashes).
   A hair is soft, and what is behind it shows through: over skin it is brown, over the white of the eye, half shut, it came out grey. So where the eye is still open behind it the
   same hair covers a little more and is a step browner, by as much as makes it the brown it is over skin (what lies behind is read by place, from the lids' numbers); open and shut, nothing */
export const lashHook = function (sh, U, half = 4) {
  sh.uniforms.uLdB = U.b; sh.uniforms.uLdD = U.ld; sh.uniforms.uLdR = U.lr;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uLdB;\nvarying vec2 vLdO;')
    .replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\n#ifdef USE_MORPHTARGETS\ntransformed += getMorph(gl_VertexID, ' + half + ', 0).xyz * (4.0 * uLdB * (1.0 - uLdB) - morphTargetInfluences[' + half + ']);\n#endif\nvLdO = transformed.xy;');
  sh.fragmentShader = sh.fragmentShader.replace('totalEmissiveRadiance += uFlRC * fFl', 'totalEmissiveRadiance += 0.0 * uFlRC * fFl')      // (no light from behind on a hair: a card's edge takes it whole, and from the side his lashes stood blue: seen in the game, 23 Dec 2026)
    .replace('#include <common>', '#include <common>\nuniform highp sampler2D uLdD;\nuniform vec4 uLdR;\nuniform float uLdB;\nvarying vec2 vLdO;')
    .replace('#include <map_fragment>', '#include <map_fragment>\n{ vec4 dH = texture2D(uLdD, clamp(vLdO * uLdR.xy + uLdR.zw, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vH = dH.r * 4.0 - 1.0; float oH = smoothstep(uLdB - 0.02, uLdB + 0.05, vH) * (1.0 - smoothstep(0.95, 1.15, vH)) * smoothstep(0.0, 0.06, dH.b) * smoothstep(0.0, 0.06, 1.0 - dH.b) * smoothstep(0.02, 0.25, uLdB); diffuseColor.a = 1.0 - pow(1.0 - diffuseColor.a, 1.0 + 0.6 * oH); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.90, 0.76, 0.68), oH); }');
};
/* the line from a face's own frame into the lids' sheets: every point of the face carries its place in them (the file's second texture coordinates, held to 0..1), so the
   line through the points inside is the frame's, whatever the file's own units are */
export function lidLine(g, out) {
  const p = g.attributes.position, q = g.attributes.uv1; if (!p || !q) return false; const s = [[0, 0, 0, 0], [0, 0, 0, 0]]; let n = 0;
  for (let i = 0; i < p.count; i++) { const u = q.getX(i), v = q.getY(i); if (u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98) continue; const x = p.getX(i), y = p.getY(i); n++;
    s[0][0] += x; s[0][1] += u; s[0][2] += x * x; s[0][3] += x * u; s[1][0] += y; s[1][1] += v; s[1][2] += y * y; s[1][3] += y * v; }
  if (n < 50) return false; const L = s.map(([a, b, aa, ab]) => { const k = (n * ab - a * b) / (n * aa - a * a); return [k, (b - k * a) / n]; });
  out.set(L[0][0], L[1][0], L[0][1], L[1][1]); return true;
}
/* THE POINT OF LIGHT in each eye (the generator's own is painted out: an eye with none is a doll's). Two places in the world, set for each drawing by cast.mjs `light`: on the front of the ball, a little toward the lamp as the lens sees it, never on the iris (R169: as an
   eye turns, it goes half as far). Soft-edged (R124: "The glitter in the eyes in cheryl and zavier need to be softened instead of having such distinct edges"; its width picked from pictures then), and under a closed lid it is not there (`fcLidK`, what lidHook says of itself) */
export const glintU = (THREE) => ({ e: { value: [new THREE.Vector3(0, -999, 0), new THREE.Vector3(0, -999, 0)] }, k: { value: 0 } });
export const glintHook = function (sh, U) {
  sh.uniforms.uGlE = U.e; sh.uniforms.uGlK = U.k;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGlW;').replace('#include <project_vertex>', '#include <project_vertex>\nvGlW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uGlE[2];\nuniform float uGlK;\nvarying vec3 vGlW;\nfloat fcLidK = 0.0;')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (uGlK > 0.01) { float eGl = min(distance(vGlW, uGlE[0]), distance(vGlW, uGlE[1])) / GLINT.0; if (eGl < 3.2) totalEmissiveRadiance += vec3(1.0, 0.95, 0.88) * uGlK * exp(-eGl * eGl) * (1.0 - fcLidK); }'.replace('GLINT.0', GLINT.toFixed(5)));
};
const GLINT = 0.00105;
