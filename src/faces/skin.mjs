/* skin.mjs · FIFTY SHAPES ON A PHONE'S GRAPHICS CHIP: OUR OWN LIST A POINT (R170; docs/research/V34.0-FACES-ENGINE.md section 1. Not in the game yet).
   three.js keeps every shape for every point of a face in one great texture of 32-bit numbers: 42 to 49 MB a head at fifty shapes, and the same again in the page, most of it noughts (a brow's shape says nothing of the
   chin). Here each point of the skin carries only the shapes that move it: a short list of entries, 8 bytes each (the way it goes in 11, 11 and 10 bits, its light's turn in 8, 8 and 8, the shape's number), read in the
   vertex step from one small whole-number texture. 2.6 to 4.4 MB a head, any number of shapes, ONE program for every face, two shapes' strengths to a uniform vector (a phone gives 256: forty are taken).
   The file stays an ordinary glTF with ordinary shapes: the list is made from it once, under the curtain, and the shapes are let go.
   THE LIGHT'S TURN ADDS UP IN THE SKIN'S OWN AREA: a head whose file says so (`_G0`, the skin's direction at rest, and `turn`, by how much a shape's bytes are to be taken: rig/tables.py) keeps for each movement what it does to the
   area of the skin at a point, which is a plain sum; the sum is put on the direction at rest, made one long, and the rest taken off. Finished directions do not add up: a brow half down with its inner end raised painted a grey band
     const X = fxLay(THREE, mesh, { still: 4e-5 })     the mesh's list made and laid (its shapes gone from three.js's hands); X.names, X.at(name)
     fxHook(sh, X, { lids })                           from the material's onBeforeCompile, AFTER every other hook of it (lids: the face's own lid share, c_cast.js lidW, decides how far each point of the blink has come)
     fxSet(X, w)                                       the strengths, 0..1, in X.names' order, every frame
   Two of Apple's own faults are kept clear of: no gl_VertexID in a texture read (WebKit bug 244152), no whole number taken from a whole-number vector (283576). */
export const FXV = 40, FXWIDE = 1024;
const q = (v, s, b) => { const m = (1 << (b - 1)) - 1, x = Math.round(v / s * m); return (x > m ? m : x < -m ? -m : x) & (b === 32 ? -1 : (1 << b) - 1); };
/* the list itself: `P` and `N` each shape's own [x, y, z] a point (N may be missing: the light then does not turn, as three.js has it), `n` points. A point is let go of a shape that moves it less than `still` (a unit of the file: metres) and turns its light less than `turn` (a sine) */
export function fxList(P, N, n, still = 4e-5, turn = 0.03) {
  const M = P.length, cnt = new Uint32Array(n + 1), sc = new Float32Array(M * 2), on = []; if (M > FXV * 2) throw new Error(`${M} shapes, room for ${FXV * 2}`);
  for (let k = 0; k < M; k++) { const a = P[k], b = N && N[k]; let mx = 1e-9, nm = 1e-9; const o = new Uint8Array(n); for (let i = 0; i < n; i++) { const x = a[i * 3], y = a[i * 3 + 1], z = a[i * 3 + 2]; if (x * x + y * y + z * z < still * still && !(b && b[i * 3] ** 2 + b[i * 3 + 1] ** 2 + b[i * 3 + 2] ** 2 > turn * turn)) continue; o[i] = 1; cnt[i + 1]++; mx = Math.max(mx, Math.abs(x), Math.abs(y), Math.abs(z)); if (b) nm = Math.max(nm, Math.abs(b[i * 3]), Math.abs(b[i * 3 + 1]), Math.abs(b[i * 3 + 2])); } on.push(o); sc[k * 2] = mx; sc[k * 2 + 1] = nm; }
  let most = 0; for (let i = 0; i < n; i++) { most = Math.max(most, cnt[i + 1]); cnt[i + 1] += cnt[i]; } if (most > 255) throw new Error('a point moved by ' + most + ' shapes'); const tot = cnt[n], H = Math.max(1, Math.ceil(tot / FXWIDE)), data = new Uint32Array(FXWIDE * H * 2), at = cnt.slice(0, n), off = new Uint32Array(n);
  for (let i = 0; i < n; i++) off[i] = ((cnt[i] << 8) | (cnt[i + 1] - cnt[i])) >>> 0;
  for (let k = 0; k < M; k++) { const a = P[k], b = N && N[k], o = on[k], mx = sc[k * 2], nm = sc[k * 2 + 1]; for (let i = 0; i < n; i++) if (o[i]) { const e = at[i]++ * 2, j = i * 3; data[e] = (q(a[j], mx, 11) | (q(a[j + 1], mx, 11) << 11) | (q(a[j + 2], mx, 10) << 22)) >>> 0; data[e + 1] = ((b ? q(b[j], nm, 8) | (q(b[j + 1], nm, 8) << 8) | (q(b[j + 2], nm, 8) << 16) : 0) | (k << 24)) >>> 0; } }
  for (let k = 0; k < M; k++) { sc[k * 2] /= 1023; sc[k * 2 + 1] /= 127; } return { n, M, H, tot, most, data, off, sc };
}
/* the same sum the shader makes, for a point, on the processor: what a test holds against the shapes themselves, and what finds an iris for the lamp's spark */
export function fxRead(L, i, w, out) { out.fill(0); const e0 = L.off[i] >>> 8, m = L.off[i] & 255; for (let j = 0; j < m; j++) { const e = (e0 + j) * 2, a = L.data[e] | 0, b = L.data[e + 1] | 0, k = L.data[e + 1] >>> 24, p = w[k] * L.sc[k * 2], u = w[k] * L.sc[k * 2 + 1]; if (!w[k]) continue; out[0] += ((a << 21) >> 21) * p; out[1] += ((a << 10) >> 21) * p; out[2] += (a >> 22) * (1023 / 511) * p; out[3] += ((b << 24) >> 24) * u; out[4] += ((b << 16) >> 24) * u; out[5] += ((b << 8) >> 24) * u; } return out; }
const DECL = (lids, area) => `
#define FX_LIDS ${lids ? 1 : 0}
#define FX_AREA ${area ? 1 : 0}
#if FX_AREA
attribute vec3 aFg;
#endif
attribute uint aFx;
uniform highp usampler2D uFxT;
uniform vec4 uFxW[${FXV}];
uniform ivec2 uFxB;
vec3 fxP, fxN, fxBP, fxBN;
void fxSum() {
  fxP = vec3(0.0); fxN = vec3(0.0); fxBP = vec3(0.0); fxBN = vec3(0.0);
  int e = int(aFx >> 8u), n = int(aFx & 255u);
  for (int i = 0; i < n; i++) {
    int at = e + i; uvec2 d = texelFetch(uFxT, ivec2(at & ${FXWIDE - 1}, at >> 10), 0).rg;
    int a = int(d.x), b = int(d.y), s = int(d.y >> 24u);
    vec4 w4 = uFxW[s >> 1]; vec2 w = (s & 1) == 0 ? w4.xy : w4.zw;
    vec3 p = vec3(float((a << 21) >> 21), float((a << 10) >> 21), float(a >> 22) * 2.0019569) * w.x;
    vec3 v = vec3(float((b << 24) >> 24), float((b << 16) >> 24), float((b << 8) >> 24)) * w.y;
    if (s == uFxB.x || s == uFxB.y) { fxBP += p; fxBN += v; } else { fxP += p; fxN += v; }
  }
#if FX_AREA
  vec3 g = aFg + fxN; fxN = g * inversesqrt(max(dot(g, g), 0.04)) - aFg;
#endif
}`;
export function fxHook(sh, X, { lids = false } = {}) {
  sh.uniforms.uFxT = X.U.t; sh.uniforms.uFxW = X.U.w; sh.uniforms.uFxB = X.U.b; const rep = (a, b) => { if (!sh.vertexShader.includes(a)) throw new Error('fxHook: no ' + a); sh.vertexShader = sh.vertexShader.replace(a, a + '\n' + b); };
  rep('#include <common>', DECL(lids, X.area));                       // (a hook laid before this one put its own words after the same line: they now stand after these, and lidW with them)
  rep('#include <morphnormal_vertex>', lids ? 'fxSum(); objectNormal += fxN + fxBN * lidW(position.xy);' : 'fxSum(); objectNormal += fxN + fxBN;');
  rep('#include <morphtarget_vertex>', lids ? 'transformed += fxP + fxBP * uLdB; transformed += fxBP * (lidW(transformed.xy) - uLdB);' : 'transformed += fxP + fxBP;');
}
export function fxLay(THREE, mesh, { still = 4e-5, blink = ['eyeBlinkLeft', 'eyeBlinkRight'], share = false } = {}) {
  const g = mesh.geometry, A = g.morphAttributes.position, B = g.morphAttributes.normal, D = mesh.morphTargetDictionary || {}, names = []; for (const k in D) names[D[k]] = k; const n = g.attributes.position.count, flat = (a) => { const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) { o[i * 3] = a.getX(i); o[i * 3 + 1] = a.getY(i); o[i * 3 + 2] = a.getZ(i); } return o; };
  const turn = (mesh.userData && mesh.userData.turn) || {}, area = !!(B && g.attributes._g0), L = fxList(A.map(flat), B ? B.map((b, k) => { const o = flat(b), s = turn[names[k]] || 1; if (s !== 1) for (let i = 0; i < o.length; i++) o[i] *= s; return o; }) : null, n, still), tex = new THREE.DataTexture(L.data, FXWIDE, L.H, THREE.RGIntegerFormat, THREE.UnsignedIntType); tex.internalFormat = 'RG32UI'; tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.unpackAlignment = 4; tex.needsUpdate = true;
  g.setAttribute('aFx', new THREE.BufferAttribute(L.off, 1)); if (area) { g.setAttribute('aFg', g.attributes._g0); g.deleteAttribute('_g0'); } g.morphAttributes = {}; const at = (k) => k in D ? D[k] : -1;
  const X = { L, names, at, share, area, blink: blink.map(at), U: { t: { value: tex }, w: { value: Array.from({ length: FXV }, () => new THREE.Vector4()) }, b: { value: new THREE.Vector2(at(blink[0]), at(blink[1])) } }, dispose() { tex.dispose(); } }; mesh.userData.fx = X; return X;
}
/* NO DOTS ON THE SKIN (R180, 24 Dec 2026: rows of black pinholes above her lip and along her jaw). A graphics chip works out a pixel's paint and light once, at its middle, even where only a corner of it is covered: at the rim of a triangle
   as thin as a hair that middle lies far outside it, and the paint read there is another island's, hair or darkness (four dots in five: masters/v34.0/faces/rig/dots.py). `centroid` has both read where the skin really is. And a sliver that
   a movement turns over showed its back, lit from behind (the fifth): the face's own skin has one light, whichever way a sliver lies. From the material's onBeforeCompile, with every other hook; the material's key says so (`edgeKey`) */
export const edgeKey = (face) => face ? 'cF' : 'c';
export function edgeHook(THREE, sh, { face = false } = {}) {
  const C = THREE.ShaderChunk, put = (where, name, f) => { const i = '#include <' + name + '>', t = f(C[name]); if (t === C[name]) throw new Error('edgeHook: nothing to change in ' + name); if (sh[where].includes(i)) sh[where] = sh[where].replace(i, t); };
  const uv = (t) => t.replace('varying vec2 vMapUv;', 'centroid varying vec2 vMapUv;'), no = (t) => t.replace('varying vec3 vNormal;', 'centroid varying vec3 vNormal;');
  put('vertexShader', 'uv_pars_vertex', uv); put('fragmentShader', 'uv_pars_fragment', uv); put('vertexShader', 'normal_pars_vertex', no); put('fragmentShader', 'normal_pars_fragment', no); if (face) put('fragmentShader', 'normal_fragment_begin', (t) => t.replace('normal *= faceDirection;', ''));
}
/* `share`: the blink's own strength is the lids' business (lidW): its shapes go to the shader whole */
export function fxSet(X, w) { const V = X.U.w.value, S = X.L.sc; for (let k = 0; k < X.L.M; k++) { const s = X.share && (k === X.blink[0] || k === X.blink[1]) ? 1 : w[k], v = V[k >> 1]; if (k & 1) { v.z = s * S[k * 2]; v.w = s * S[k * 2 + 1]; } else { v.x = s * S[k * 2]; v.y = s * S[k * 2 + 1]; } } }
