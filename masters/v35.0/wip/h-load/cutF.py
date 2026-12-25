# cutF.py <tree> : A FACE'S LIST MADE FROM ITS OWN WHOLE NUMBERS, the same list byte for byte
from cutlib import *
s=get('src/faces/skin.mjs')
a="export function fxList(P, N, n, still = 4e-5, turn = 0.03) {\n"
s=rep(s,a,"""/* (24 Dec 2026, the wait before an opening measured: three heads' lists were a second and a half of it at a mid phone's speed) HOW OUR OWN FILES LIE: a shape's way as four 16-bit whole numbers a point, its turn as four 8-bit ones, each with a buffer to itself. Read as they lie:
   two points in three a shape does not touch, and those are passed by in two looks, not six; what it does touch is carried as the whole numbers it is, not as floats made of them; and a turn, which has 256 values and no more, is looked up. The same list as the way below makes of any
   other file, byte for byte (tools/probes/fxsame.mjs) */
function fxOurs(P, N, n, still, turn) {
  const M = P.length, F = Math.fround, s2 = still * still, t2 = turn * turn, ok = (r, T) => r.A instanceof T && r.st === 4 && r.at === 0 && r.A.byteOffset % 4 === 0 && r.A.length >= n * 4 && r.m;
  for (let k = 0; k < M; k++) if (!ok(P[k], Int16Array) || P[k].s !== 1 || !N || !N[k] || !ok(N[k], Int8Array)) return null;
  const cnt = new Uint32Array(n + 1), sc = new Float32Array(M * 2), I = new Uint32Array(n), W = new Int32Array(n * 2), J = new Int32Array(n), on = [], U = new Float32Array(256);
  for (let k = 0; k < M; k++) { const A = P[k].A, B = N[k].A, bs = N[k].s, A4 = new Int32Array(A.buffer, A.byteOffset, n * 2), B4 = new Int32Array(B.buffer, B.byteOffset, n); let c = 0, mx = 0, nm = 0;
    for (let i = 0; i < 256; i++) { const b = i - 128, v = b / 127; U[i] = bs !== 1 ? F(F(v < -1 ? -1 : v) * bs) : F(v < -1 ? -1 : v); }
    for (let i = 0; i < n; i++) { const a0 = A4[i * 2], a1 = A4[i * 2 + 1] << 16 >> 16, b0 = B4[i] & 0xFFFFFF; if (a0 === 0 && a1 === 0 && b0 === 0) continue;
      let X = a0 << 16 >> 16, Y = a0 >> 16, Z = a1; if (X === -32768) X = -32767; if (Y === -32768) Y = -32767; if (Z === -32768) Z = -32767; const x = F(X / 32767), y = F(Y / 32767), z = F(Z / 32767);
      if (x * x + y * y + z * z < s2) { const u = U[(b0 << 24 >> 24) + 128], v = U[(b0 << 16 >> 24) + 128], w = U[(b0 << 8 >> 24) + 128]; if (!(u * u + v * v + w * w > t2)) continue; }
      I[c] = i; W[c * 2] = X << 16 | Y & 0xFFFF; W[c * 2 + 1] = Z; J[c] = b0; c++; cnt[i + 1]++; if (X < 0) X = -X; if (Y < 0) Y = -Y; if (Z < 0) Z = -Z; if (X > mx) mx = X; if (Y > mx) mx = Y; if (Z > mx) mx = Z;
      let q = b0 << 24 >> 24; if (q < 0) q = -q; if (q > nm) nm = q; q = b0 << 16 >> 24; if (q < 0) q = -q; if (q > nm) nm = q; q = b0 << 8 >> 24; if (q < 0) q = -q; if (q > nm) nm = q; }
    on.push([I.slice(0, c), W.slice(0, c * 2), J.slice(0, c), U.slice()]); const a = F(mx / 32767), b = Math.abs(U[Math.min(127, nm) + 128]); sc[k * 2] = a > 1e-9 ? a : 1e-9; sc[k * 2 + 1] = b > 1e-9 ? b : 1e-9; }
  let most = 0; for (let i = 0; i < n; i++) { most = Math.max(most, cnt[i + 1]); cnt[i + 1] += cnt[i]; } if (most > 255) throw new Error('a point moved by ' + most + ' shapes'); const tot = cnt[n], H = Math.max(1, Math.ceil(tot / FXWIDE)), data = new Uint32Array(FXWIDE * H * 2), at = cnt.slice(0, n), off = new Uint32Array(n), R = new Uint8Array(256);
  for (let i = 0; i < n; i++) off[i] = ((cnt[i] << 8) | (cnt[i + 1] - cnt[i])) >>> 0;
  for (let k = 0; k < M; k++) { const [id, w, j, u] = on[k], mx = sc[k * 2], nm = sc[k * 2 + 1], K = k << 24, L = id.length; for (let i = 0; i < 256; i++) R[i] = q(u[i], nm, 8);
    for (let l = 0; l < L; l++) { const e = at[id[l]]++ * 2, a = w[l * 2], b = j[l], x = Math.round(F((a >> 16) / 32767) / mx * 1023), y = Math.round(F((a << 16 >> 16) / 32767) / mx * 1023), z = Math.round(F(w[l * 2 + 1] / 32767) / mx * 511);
      data[e] = (x > 1023 ? 1023 : x < -1023 ? -1023 : x) & 2047 | ((y > 1023 ? 1023 : y < -1023 ? -1023 : y) & 2047) << 11 | (z > 511 ? 511 : z < -511 ? -511 : z) << 22; data[e + 1] = R[(b << 24 >> 24) + 128] | R[(b << 16 >> 24) + 128] << 8 | R[(b << 8 >> 24) + 128] << 16 | K; } }
  for (let k = 0; k < M; k++) { sc[k * 2] /= 1023; sc[k * 2 + 1] /= 127; } return { n, M, H, tot, most, data, off, sc };
}
"""+a)
s=rep(s,"  const of = (a) => a.A ? a : raw(a), num =","  { const p = P.map(a => a.A ? a : raw(a)), b = N && N.map(a => a ? a.A ? a : raw(a) : null), L = fxOurs(p, b, n, still, turn); if (L) return L; }\n  const of = (a) => a.A ? a : raw(a), num =")
put('src/faces/skin.mjs',s); print('F laid')
