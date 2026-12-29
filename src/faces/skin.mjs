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
     fxDepth(THREE, mesh)                              a material that asks only how far off the face is, with the same movements in it (the film's soft focus: main.js focusDepthPass)
   Two of Apple's own faults are kept clear of: no gl_VertexID in a texture read (WebKit bug 244152), no whole number taken from a whole-number vector (283576). */
/* THE SUMS OF A LANDING FACE, IN A PIECE OF THEIR OWN (25 Dec 2026, R268, the wait after Start: the three heads of the finale were two thirds of a second of it on a quick machine, three on a phone, all in one go at the very end). Whatever stands between these braces asks for nothing outside them, so a second
   core can be given the very same words to run (ahead.mjs) while the page goes on with the rest; the page's own are these too */
export function fxSums() {
const FXV = 40, FXWIDE = 1024;
const q = (v, s, b) => { const m = (1 << (b - 1)) - 1, x = Math.round(v / s * m); return (x > m ? m : x < -m ? -m : x) & (b === 32 ? -1 : (1 << b) - 1); };
/* AN ATTRIBUTE'S NUMBERS, ALL AT ONCE, just as three.js's getX, getY and getZ say them one by one (the whole numbers of a pressed file read back by three's own rule; laid in rows with others or alone). (24 Dec 2026, R222: the loading measured. Asked one by
   one, through a call and a rule looked up each time, the shapes of the finale's three heads were a tenth of the whole of it, and left 200 MB behind them to be cleared away)
     raw(a, s)            where its numbers lie: A, one point every `st` of them from `at` on, each to be divided by `m` (0: as it is), and then times `s`
     flat(a, n, w, T)     `w` numbers for each of `n` points, in an array of their own */
function raw(a, s = 1) { if (!a.isBufferAttribute && !a.isInterleavedBufferAttribute) return { A: a, st: 3, at: 0, m: 0, s }; const D = a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a.array, m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1;
  return m < 0 ? { A: flat(a, a.count), st: 3, at: 0, m: 0, s } : { A, st: D ? D.stride : a.itemSize, at: D ? a.offset : 0, m, s }; }
function flat(a, n, w = 3, T = Float32Array) {
  const o = new T(n * w), D = a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a.array, st = D ? D.stride : a.itemSize, at = D ? a.offset : 0, m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1;
  if (m < 0) for (let i = 0, k = 0; i < n; i++) for (let j = 0; j < w; j++) o[k++] = a.getComponent(i, j); else if (!m) for (let i = 0, k = 0; i < n; i++) for (let j = 0, e = at + i * st; j < w; j++) o[k++] = A[e + j]; else for (let i = 0, k = 0; i < n; i++) for (let j = 0, e = at + i * st; j < w; j++) { const v = A[e + j] / m; o[k++] = v < -1 ? -1 : v; }
  return o;
}
/* the list itself: `P` and `N` each shape's own [x, y, z] a point (three.js's own attributes, a `raw` one or a plain row of numbers; N may be missing: the light then does not turn, as three.js has it), `n` points. A point is let go of a shape that moves it less than `still` (a unit of the file: metres) and turns its light less than `turn` (a sine) */
function fxList(P, N, n, still = 4e-5, turn = 0.03) {
  const M = P.length, cnt = new Uint32Array(n + 1), sc = new Float32Array(M * 2), on = [], F = Math.fround, s2 = still * still, t2 = turn * turn, V = new Float32Array(n * 6), I = new Uint32Array(n); if (M > FXV * 2) throw new Error(`${M} shapes, room for ${FXV * 2}`);
  const of = (a) => a.A ? a : raw(a), num = (v, m) => { if (!m) return v; v /= m; return v < -1 ? -1 : F(v); };
  for (let k = 0; k < M; k++) { if (!P[k]) { on.push([new Uint32Array(0), new Float32Array(0), false]); sc[k * 2] = sc[k * 2 + 1] = 1e-9; continue; }      // (one this chapter's story never asks of this face: fxAsk `without`)
    const a = of(P[k]), b = N && N[k] ? of(N[k]) : null, A = a.A, m = a.m, s = a.s, B = b && b.A, bm = b && b.m, bs = b && b.s; let mx = 1e-9, nm = 1e-9, c = 0;      // (first what each shape moves, and the most it moves anything: two points in three it does not touch at all, and those are passed by as they lie)
    for (let i = 0, e = a.at, f = b ? b.at : 0; i < n; i++, e += a.st, f += b ? b.st : 0) { let x = A[e], y = A[e + 1], z = A[e + 2], u = 0, v = 0, w = 0; if (b) { u = B[f]; v = B[f + 1]; w = B[f + 2]; } if (x === 0 && y === 0 && z === 0 && u === 0 && v === 0 && w === 0) continue;
      x = num(x, m); y = num(y, m); z = num(z, m); if (s !== 1) { x = F(x * s); y = F(y * s); z = F(z * s); } if (b) { u = num(u, bm); v = num(v, bm); w = num(w, bm); if (bs !== 1) { u = F(u * bs); v = F(v * bs); w = F(w * bs); } } if (x * x + y * y + z * z < s2 && !(u * u + v * v + w * w > t2)) continue;
      const q6 = c * 6; I[c++] = i; V[q6] = x; V[q6 + 1] = y; V[q6 + 2] = z; V[q6 + 3] = u; V[q6 + 4] = v; V[q6 + 5] = w; cnt[i + 1]++;
      if (x < 0) x = -x; if (y < 0) y = -y; if (z < 0) z = -z; if (x > mx) mx = x; if (y > mx) mx = y; if (z > mx) mx = z; if (u < 0) u = -u; if (v < 0) v = -v; if (w < 0) w = -w; if (u > nm) nm = u; if (v > nm) nm = v; if (w > nm) nm = w; }
    on.push([I.slice(0, c), V.slice(0, c * 6), !!b]); sc[k * 2] = mx; sc[k * 2 + 1] = nm; }
  let most = 0; for (let i = 0; i < n; i++) { most = Math.max(most, cnt[i + 1]); cnt[i + 1] += cnt[i]; } if (most > 255) throw new Error('a point moved by ' + most + ' shapes'); const tot = cnt[n], H = Math.max(1, Math.ceil(tot / FXWIDE)), data = new Uint32Array(FXWIDE * H * 2), at = cnt.slice(0, n), off = new Uint32Array(n);
  for (let i = 0; i < n; i++) off[i] = ((cnt[i] << 8) | (cnt[i + 1] - cnt[i])) >>> 0;
  for (let k = 0; k < M; k++) { const [id, v, b] = on[k], mx = sc[k * 2], nm = sc[k * 2 + 1]; for (let l = 0, j = 0; l < id.length; l++, j += 6) { const e = at[id[l]]++ * 2; data[e] = (q(v[j], mx, 11) | (q(v[j + 1], mx, 11) << 11) | (q(v[j + 2], mx, 10) << 22)) >>> 0; data[e + 1] = ((b ? q(v[j + 3], nm, 8) | (q(v[j + 4], nm, 8) << 8) | (q(v[j + 5], nm, 8) << 16) : 0) | (k << 24)) >>> 0; } }
  for (let k = 0; k < M; k++) { sc[k * 2] /= 1023; sc[k * 2 + 1] /= 127; } return { n, M, H, tot, most, data, off, sc };
}
/* what some of its movements do to every point, laid out whole: [x, y, z] a point for each asked for (cast.mjs finds an iris by them) */
function fxShapes(L, ks) { const O = ks.map(() => new Float32Array(L.n * 3)); for (let i = 0; i < L.n; i++) for (let e = L.off[i] >>> 8, z = e + (L.off[i] & 255); e < z; e++) { const j = ks.indexOf(L.data[e * 2 + 1] >>> 24); if (j < 0) continue; const a = L.data[e * 2] | 0, s = L.sc[ks[j] * 2]; O[j][i * 3] = ((a << 21) >> 21) * s; O[j][i * 3 + 1] = ((a << 10) >> 21) * s; O[j][i * 3 + 2] = (a >> 22) * (1023 / 511) * s; } return O; }
/* where the eyes stand in a face at rest: their middle, the point of the skin nearest the middle of each iris, and what the look does to those two. The irises are what the look moves most (cast.mjs `of` asks the same of a face with ordinary shapes, in the same words). `P` its points where they lie (raw), `X` and `Y` the look's two shapes laid out whole */
function fxIris(n, P, X, Y) {
  const v = (i, j) => { const q = P.A[P.at + i * P.st + j]; return P.m ? Math.max(q / P.m, -1) : q; }, on = [], c = [0, 0, 0]; let top = 0; for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(X[i * 3])); for (let i = 0; i < n; i++) if (Math.abs(X[i * 3]) > top * 0.92) on.push(i); for (const i of on) for (let j = 0; j < 3; j++) c[j] += v(i, j);
  const eye = c.map(q => q / on.length), ir = [-1, 1].map((sd) => { const m = [0, 0, 0]; let k = 0, b = -1, bd = 1e9; for (const i of on) if ((v(i, 0) - eye[0]) * sd > 0) { for (let j = 0; j < 3; j++) m[j] += v(i, j); k++; } if (k) for (const i of on) { const d = (v(i, 0) - m[0] / k) ** 2 + (v(i, 1) - m[1] / k) ** 2 + (v(i, 2) - m[2] / k) ** 2; if (d < bd) { bd = d; b = i; } } return b; });
  return { eye, ir, mv: ir.map(j => j < 0 ? [0, 0, 0, 0, 0, 0] : [X[j * 3], X[j * 3 + 1], X[j * 3 + 2], Y[j * 3], Y[j * 3 + 1], Y[j * 3 + 2]]) };
}
/* A LIST KEPT IN THE HEAD'S OWN FILE (28 Dec 2026, tools/face/listpack.mjs, which says why), opened: `A` for every entry, movement after movement, [x, y, z, which point] and `B` [its light's three]; `K` its measures. The very list fxList makes, to the last bit (the tool holds the two together before it writes a file).
   `far` { over, blink }: WHAT THE SOFT FOCUS ASKS OF A FACE LIES FIRST IN EACH POINT'S ROW (28 Dec 2026, the wait and a phone's memory): it draws the outline alone, and what moves a point by less than `over`, and the blink, move none (fxDepth, below). That was a second list of its own, summed again on the page and laid beside the first: 0.4 s of nine heads' wait at a slow phone's speed and 14 MB of its
   graphics memory. In a row a sum may stand in any order: what counts for the outline is laid from the row's front, the rest from its end, and `front` says how many of them an outline reads. */
function fxOpen(K, A, B, far = null) {
  const { n, M, tot } = K, H = Math.max(1, Math.ceil(tot / FXWIDE)), data = new Uint32Array(FXWIDE * H * 2), off = new Uint32Array(n), at = new Uint32Array(n + 1);
  for (let e = 3, z = tot * 4; e < z; e += 4) at[(A[e] & 65535) + 1]++; for (let i = 0; i < n; i++) { const c = at[i + 1]; at[i + 1] += at[i]; off[i] = ((at[i] << 8) | c) >>> 0; }
  const end = far ? at.slice(1) : null, W2 = (1023 / 511) ** 2;
  for (let k = 0, e = 0; k < M; k++) { const top = k << 24, least = !far ? -1 : far.blink.includes(k) ? Infinity : far.over * far.over / (K.sc[k * 2] * K.sc[k * 2]);
    for (let z = e + K.cnt[k] * 4; e < z; e += 4) { const i = A[e + 3] & 65535, x = A[e], y = A[e + 1], w = A[e + 2], p = (far && x * x + y * y + w * w * W2 < least ? --end[i] : at[i]++) * 2; data[p] = ((x & 2047) | ((y & 2047) << 11) | (w << 22)) >>> 0; data[p + 1] = ((B[e] & 255) | ((B[e + 1] & 255) << 8) | ((B[e + 2] & 255) << 16) | top) >>> 0; } }
  const L = { n, M, H, tot, most: K.most, data, off, sc: Float32Array.from(K.sc), area: !!K.area }; if (far) { L.front = new Uint32Array(n); for (let i = 0; i < n; i++) { const s = off[i] >>> 8; L.front[i] = ((s << 8) | (at[i] - s)) >>> 0; } } return L;
}
/* all of a kept list's opening in one: the list, what an outline reads of it, and the irises (`look`: which two movements are the look's) */
function fxOpenAll(q) { const L = fxOpen(q.K, q.A, q.B, q.far); if (q.P && q.look[0] >= 0 && q.look[1] >= 0) { const [X, Y] = fxShapes(L, q.look); L.iris = fxIris(L.n, q.P, X, Y); } return L; }
return { FXV, FXWIDE, raw, flat, fxList, fxOpen, fxShapes, fxOpenAll };
}
export const { FXV, FXWIDE, raw, flat, fxList, fxOpen, fxShapes, fxOpenAll } = fxSums();
/* a landed file's own list: found in it, and taken out of the scene (it is nothing to be drawn): what `fxOpenAll` asks for, or null where a file has none. `fxMade`: what came of it, as a chapter takes it: { names, L } */
export function fxTake(src) {
  const o = src && src.getObjectByName && src.getObjectByName('fxd'), E = o && o.userData, g = o && o.geometry; if (!E || !E.fx || !g || !g.attributes._a) return null; const of = (a, T) => { if (a.isInterleavedBufferAttribute || !(a.array instanceof T)) throw new Error("a head's list laid another way"); return a.array; }, A = of(g.attributes._a, Int16Array), B = of(g.attributes._b, Int8Array);
  if (o.parent) o.parent.remove(o); g.deleteAttribute('_a'); g.deleteAttribute('_b'); g.dispose(); if (o.material && o.material.dispose) o.material.dispose(); let f = null; src.traverse(q => { if (q.isMesh && !Array.isArray(q.material) && q.material && q.material.name === 'face') f = q; }); const at = (k) => E.names.indexOf(k), p = f && f.geometry.attributes.position; if (p && p.count !== E.fx.n) throw new Error('a list for another face');
  return { names: E.names, q: { K: E.fx, A, B, far: { over: FAROVER, blink: ['eyeBlinkLeft', 'blink', 'eyeBlinkRight'].map(at).filter(k => k >= 0) }, P: p ? raw(p) : null, look: [at('lookX'), at('lookY')] } }; }
export function fxMade(t, L) { const E = t.q.K; L.asked = { still: E.still, turn: E.turn, without: E.without || [] }; return { names: t.names, L }; }
const FAROVER = 4e-4;      // (metres: half a point of the soft focus' picture at arm's length)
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
/* `ledge` (28 Dec 2026, Ryan of episode 5 chapter 4: "his eyelids are strips of pale plaster"): a generated head may have the fold over an eye made as a shelf, three to four millimetres deep, its top looking straight up: its paint is the skin's own, and every lamp overhead lit it twice as bright as the brow and
   the cheek it lies between. { value: 0..1 }, a person's own (mix.mjs `ledge`): over the open eye's edge, where the lid's own sheet covers the skin, what looks up is lit as if it looked out of the face. No point is moved and no paint touched. Absent: the program is what it was, letter for letter */
const LEDGE = '{ vec2 qG = position.xy * uLdR.xy + uLdR.zw; float inG = step(0.0, qG.x) * step(qG.x, 1.0) * step(0.0, qG.y) * step(qG.y, 1.0), aG = texture2D(uLdP, vec2(clamp(qG.x, 0.002, 0.998), clamp(qG.y, 0.004, 0.996) * uLdL.x)).a, vG = texture2D(uLdD, clamp(qG, vec2(0.002, 0.004), vec2(0.998, 0.996))).r * 4.0 - 1.0; float uG = max(objectNormal.y + 0.10, 0.0) * uLdG * inG * smoothstep(0.30, 0.75, aG) * (1.0 - smoothstep(-0.06, 0.02, vG)); objectNormal += vec3(0.0, -uG, uG); }';
export function fxHook(sh, X, { lids = false, ledge = null } = {}) {
  sh.uniforms.uFxT = X.U.t; sh.uniforms.uFxW = X.U.w; sh.uniforms.uFxB = X.U.b; const rep = (a, b) => { if (!sh.vertexShader.includes(a)) throw new Error('fxHook: no ' + a); sh.vertexShader = sh.vertexShader.replace(a, a + '\n' + b); };
  rep('#include <common>', DECL(lids, X.area));                       // (a hook laid before this one put its own words after the same line: they now stand after these, and lidW with them)
  /* (A SHUT LID IS LESS ROUND THAN THE BALL UNDER IT. Its paint is even, but the light on its own roundness made a pale bead of it in a dark ring: the lid's middle as bright as her cheek, the crease over it a third of that (ending C, second 144.8 to 149.7: asleep, her head down). On
     the lid's own skin alone, by the lids' numbers, and only as far as the lid has come down, its roundness is turned seven tenths of the way to straight out of the face, by as much as is this person's (`uLdS`); open, nothing) */
  rep('#include <morphnormal_vertex>', lids ? 'fxSum(); objectNormal += fxN + fxBN * lidW(position.xy); { vec2 qN = position.xy * uLdR.xy + uLdR.zw; vec4 dN = texture2D(uLdD, clamp(qN, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vN = dN.r * 4.0 - 1.0, wN = uLdB * uLdS * step(0.0, qN.x) * step(qN.x, 1.0) * step(0.0, qN.y) * step(qN.y, 1.0) * smoothstep(-1.0, -0.35, vN) * smoothstep(vN - 0.05, vN + 0.05, uLdB) * smoothstep(0.0, 0.18, dN.b) * smoothstep(0.0, 0.18, 1.0 - dN.b) * smoothstep(0.003, 0.0062, dN.g * 0.016); objectNormal = mix(objectNormal, vec3(0.0, 0.0, length(objectNormal)), 0.4 * wN); }' : 'fxSum(); objectNormal += fxN + fxBN;');
  if (lids && ledge) { sh.uniforms.uLdG = ledge; rep('#include <common>', 'uniform float uLdG;\nuniform sampler2D uLdP;\nuniform vec4 uLdL;'); rep('#include <morphnormal_vertex>', LEDGE); }
  rep('#include <morphtarget_vertex>', lids ? 'transformed += fxP + fxBP * uLdB; transformed += fxBP * (lidW(transformed.xy) - uLdB);' : 'transformed += fxP + fxBP;');
}
/* HOW FAR OFF A MOVING FACE IS (25 Dec 2026; a judge who did not know the build: "tiny white flecks at his lips", the city between his open lips "like a piece of glass"). The film's soft focus draws the world a second time in one plain material, only to read how far off each
   point is, and that material knew nothing of the list: every face stood in it at rest. With the jaw down, the shut mouth's chin and lip stood 3 millimetres outside the ones in the picture, and what lay between the two outlines, the city behind him, was taken for his face and left sharp. So a
   face goes into that drawing by a material of its own that has its movements. IT IS ASKED FOR THE OUTLINE ALONE, AT HALF THE PICTURE'S SIZE, so it reads a shorter list, made once from the face's own: only what moves a point by more than `over` (four tenths of a millimetre: half such a pixel at arm's
   length), nothing of the blink, which moves no outline, and nothing of the light; one whole number an entry (8, 8 and 8 bits of the way, the shape's number). With the whole list the pass cost two and a half times what it had. One program for every face; `allowOverride` false is three.js's own word for
   "not by the one material laid over all" */
/* (28 Dec 2026: the same list to the last bit in a fifth of the time: a million entries of nine heads went through three small functions each, a second and a half of a slow phone's wait) */
export function fxFar(L, blink, over = 4e-4) {
  const n = L.n, off = new Uint32Array(n), keep = new Uint32Array(L.tot), o2 = over * over, D = L.data, SC = L.sc, b0 = blink[0], b1 = blink[1], W = 1023 / 511, by8 = new Uint8Array(2048), w8 = new Uint8Array(1024), at = (v) => Math.max(-127, Math.min(127, Math.round(v / 8))) & 255; let c = 0;
  for (let v = 0; v < 2048; v++) by8[v] = at((v << 21) >> 21); for (let v = 0; v < 1024; v++) w8[v] = at(((v << 22) >> 22) * W);
  for (let i = 0; i < n; i++) { const o = L.off[i], c0 = c; for (let e = o >>> 8, z = e + (o & 255); e < z; e++) { const t = D[e * 2 + 1], k = t >>> 24; if (k === b0 || k === b1) continue; const a = D[e * 2] | 0, x = (a << 21) >> 21, y = (a << 10) >> 21, w = (a >> 22) * W, q = SC[k * 2];
      if ((x * x + y * y + w * w) * q * q < o2) continue; keep[c++] = (by8[a & 2047] | (by8[(a >>> 11) & 2047] << 8) | (w8[(a >>> 22) & 1023] << 16) | (t & 0xff000000)) >>> 0; } off[i] = ((c0 << 8) | (c - c0)) >>> 0; }
  return { off, keep, c };
}
export function fxDepth(THREE, mesh, over = FAROVER) {
  const X = mesh.userData.fx, L = X.L, g = mesh.geometry; if (X.far) { if (!g.attributes.aFf) g.setAttribute('aFf', X.far.userData.off); return X.far; } if (L.front) return fxFront(THREE, X, L, g);
  const { off, keep, c } = fxFar(L, X.blink, over);
  const H = Math.max(1, Math.ceil(c / FXWIDE)), data = new Uint32Array(FXWIDE * H); data.set(keep.subarray(0, c)); const t = new THREE.DataTexture(data, FXWIDE, H, THREE.RedIntegerFormat, THREE.UnsignedIntType); t.internalFormat = 'R32UI'; t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.unpackAlignment = 4; t.needsUpdate = true;
  const m = X.far = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.allowOverride = false; m.customProgramCacheKey = () => 'fxDepth'; m.userData = { off: new THREE.BufferAttribute(off, 1), entries: c }; g.setAttribute('aFf', m.userData.off);
  m.onBeforeCompile = (sh) => { sh.uniforms.uFfT = { value: t }; sh.uniforms.uFxW = X.U.w; const rep = (a, b) => { if (!sh.vertexShader.includes(a)) throw new Error('fxDepth: no ' + a); sh.vertexShader = sh.vertexShader.replace(a, a + '\n' + b); };
    rep('#include <common>', `
attribute uint aFf;
uniform highp usampler2D uFfT;
uniform vec4 uFxW[${FXV}];
vec3 fxAt() {
  vec3 q = vec3(0.0); int e = int(aFf >> 8u), n = int(aFf & 255u);
  for (int i = 0; i < n; i++) {
    int at = e + i; uint d = texelFetch(uFfT, ivec2(at & ${FXWIDE - 1}, at >> 10), 0).r;
    int a = int(d), s = int(d >> 24u); vec4 w4 = uFxW[s >> 1];
    q += vec3(float((a << 24) >> 24), float((a << 16) >> 24), float((a << 8) >> 24)) * (8.0 * ((s & 1) == 0 ? w4.x : w4.z));
  }
  return q;
}`); rep('#include <morphtarget_vertex>', 'transformed += fxAt();'); };
  X.U.t.value.addEventListener('dispose', () => { t.dispose(); m.dispose(); });          // (let go with the list itself, by whoever lets that go)
  return m;
}
/* the same material for a list that keeps what an outline reads first in each row (fxOpen `far`): it reads the face's own list, and there is no second one */
function fxFront(THREE, X, L, g) {
  const m = X.far = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.allowOverride = false; m.customProgramCacheKey = () => 'fxFront'; let c = 0; for (let i = 0; i < L.n; i++) c += L.front[i] & 255; m.userData = { off: new THREE.BufferAttribute(L.front, 1), entries: c }; g.setAttribute('aFf', m.userData.off);
  m.onBeforeCompile = (sh) => { sh.uniforms.uFxT = X.U.t; sh.uniforms.uFxW = X.U.w; const rep = (a, b) => { if (!sh.vertexShader.includes(a)) throw new Error('fxFront: no ' + a); sh.vertexShader = sh.vertexShader.replace(a, a + '\n' + b); };
    rep('#include <common>', `
attribute uint aFf;
uniform highp usampler2D uFxT;
uniform vec4 uFxW[${FXV}];
vec3 fxAt() {
  vec3 q = vec3(0.0); int e = int(aFf >> 8u), n = int(aFf & 255u);
  for (int i = 0; i < n; i++) {
    int at = e + i; uvec2 d = texelFetch(uFxT, ivec2(at & ${FXWIDE - 1}, at >> 10), 0).rg;
    int a = int(d.x), s = int(d.y >> 24u); vec4 w4 = uFxW[s >> 1];
    q += vec3(float((a << 21) >> 21), float((a << 10) >> 21), float(a >> 22) * 2.0019569) * ((s & 1) == 0 ? w4.x : w4.z);
  }
  return q;
}`); rep('#include <morphtarget_vertex>', 'transformed += fxAt();'); };
  X.U.t.value.addEventListener('dispose', () => { m.dispose(); });
  return m;
}
/* what the list is made from: a landed face's own numbers, where they lie (ahead.mjs sends them to the other core). `still`, `turn`: how little a point must be moved (metres) or its light turned (a sine) by a movement at its fullest to be left out of it; `without`: the movements a chapter's story never asks of this face, by their names or their names without the side: not in the list at all */
export function fxAsk(mesh, still = 4e-5, least = 0.03, without = null) {
  const g = mesh.geometry, A = g.morphAttributes.position, B = g.morphAttributes.normal, D = mesh.morphTargetDictionary || {}, names = [], turn = (mesh.userData && mesh.userData.turn) || {}; for (const k in D) names[D[k]] = k;
  const no = (k) => !!without && (without.includes(names[k]) || without.includes(names[k].replace(/(Left|Right)$/, '')));
  return { P: A.map((a, k) => no(k) ? null : raw(a)), N: B ? B.map((b, k) => no(k) ? null : raw(b, turn[names[k]] || 1)) : null, n: g.attributes.position.count, still, turn: least };
}
export function fxLay(THREE, mesh, { still = 4e-5, turn = 0.03, without = null, blink = ['eyeBlinkLeft', 'eyeBlinkRight'], share = false } = {}) {
  const g = mesh.geometry, B = g.morphAttributes.normal, D = mesh.morphTargetDictionary || {}, names = []; for (const k in D) names[D[k]] = k;
  const area = !!((B || (mesh.userData && mesh.userData.fxL && mesh.userData.fxL.area)) && g.attributes._g0), L = (mesh.userData && mesh.userData.fxL) || (() => { const Q = fxAsk(mesh, still, turn, without); return fxList(Q.P, Q.N, Q.n, Q.still, Q.turn); })(), tex = new THREE.DataTexture(L.data, FXWIDE, L.H, THREE.RGIntegerFormat, THREE.UnsignedIntType); tex.internalFormat = 'RG32UI'; tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.unpackAlignment = 4; tex.needsUpdate = true;
  g.setAttribute('aFx', new THREE.BufferAttribute(L.off, 1)); if (area) { g.setAttribute('aFg', g.attributes._g0); g.deleteAttribute('_g0'); } g.morphAttributes = {}; const at = (k) => k in D ? D[k] : -1;
  const X = { L, names, at, share, area, blink: blink.map(at), U: { t: { value: tex }, w: { value: Array.from({ length: FXV }, () => new THREE.Vector4(0, 0, 0, 0)) }, b: { value: new THREE.Vector2(at(blink[0]), at(blink[1])) } }, dispose() { tex.dispose(); } }; mesh.userData.fx = X; delete mesh.userData.fxL; return X;
}
/* NO DOTS ON THE SKIN (R180, 24 Dec 2026: rows of black pinholes above her lip and along her jaw). A graphics chip works out a pixel's paint and light once, at its middle, even where only a corner of it is covered: at the rim of a triangle
   as thin as a hair that middle lies far outside it, and the paint read there is another island's, hair or darkness (four dots in five: masters/v34.0/faces/rig/dots.py). `centroid` has both read where the skin really is. And a sliver that
   a movement turns over showed its back, lit from behind (the fifth): the face's own skin has one light, whichever way a sliver lies. From the material's onBeforeCompile, with every other hook; the material's key says so (`edgeKey`) */
export const edgeKey = (face) => face ? 'cF' : 'c';
/* `back` (28 Dec 2026: "a white point stands at the corner of his mouth", "a dark red hole behind the lips"): from aside one looks through parted lips past the teeth, and there stood the far cheek seen from behind, lit and painted as skin (3 to 23 square millimetres of it on the nine of episode 5 chapter 4: all their "specks"). What is behind a skin there is the wet inside of a lip: the light that reaches it, on a mouth's own red (black it read as a missing tooth).
   Told by the skin's own light, not by which way a triangle lies: a sliver a movement has turned over still has its light to the lens */
export function edgeHook(THREE, sh, { face = false, back = false } = {}) {
  const C = THREE.ShaderChunk, put = (where, name, f) => { const i = '#include <' + name + '>', t = f(C[name]); if (t === C[name]) throw new Error('edgeHook: nothing to change in ' + name); if (sh[where].includes(i)) sh[where] = sh[where].replace(i, t); };
  const uv = (t) => t.replace('varying vec2 vMapUv;', 'centroid varying vec2 vMapUv;'), no = (t) => t.replace('varying vec3 vNormal;', 'centroid varying vec3 vNormal;');
  /* (25 Dec 2026, a judge of the finished finale: "pinpricks", "a stitched line of dark dots along the jaw", "dotted outlines along arms, sleeves and trouser edges": the same thing again, in the numbers laid on the skin since: its traced shade and what light passes there were read outside it at every outline, and came out dark. So whatever a hook sends across a triangle is read where the skin is:
     every `varying` written out in the program by now. Not the place in view (`vViewPosition`, whose steps from point to point other rules take) nor the pores' own place (`vSkP`, the same, and held inside its sheet anyway). A pixel wholly on the skin is the same to the last bit) */
  const own = (t) => t.replace(/(centroid )?varying (?:float|vec[234]) ([^;]+);/g, (m, c, n) => c || /\b(vViewPosition|vSkP)\b/.test(n) ? m : 'centroid ' + m); sh.vertexShader = own(sh.vertexShader); sh.fragmentShader = own(sh.fragmentShader);
  put('vertexShader', 'uv_pars_vertex', uv); put('fragmentShader', 'uv_pars_fragment', uv); put('vertexShader', 'normal_pars_vertex', no); put('fragmentShader', 'normal_pars_fragment', no); if (face) put('fragmentShader', 'normal_fragment_begin', (t) => t.replace('normal *= faceDirection;', ''));
  if (back) { const i = '#include <opaque_fragment>'; if (!sh.fragmentShader.includes(i)) throw new Error('edgeHook: no ' + i); sh.fragmentShader = sh.fragmentShader.replace(i, 'if (!gl_FrontFacing) outgoingLight = mix(outgoingLight, vec3(0.200, 0.058, 0.051) * dot(outgoingLight, vec3(0.3333)) / max(dot(diffuseColor.rgb, vec3(0.3333)), 0.03), smoothstep(0.02, -0.14, dot(normalize(vNormal), normalize(vViewPosition))));\n' + i); }
}
/* `share`: the blink's own strength is the lids' business (lidW): its shapes go to the shader whole */
export function fxSet(X, w) { const V = X.U.w.value, S = X.L.sc; for (let k = 0; k < X.L.M; k++) { const s = X.share && (k === X.blink[0] || k === X.blink[1]) ? 1 : w[k], v = V[k >> 1]; if (k & 1) { v.z = s * S[k * 2]; v.w = s * S[k * 2 + 1]; } else { v.x = s * S[k * 2]; v.y = s * S[k * 2 + 1]; } } }
