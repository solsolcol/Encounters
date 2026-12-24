/* facetrack.mjs · A VOICE LINE'S FACE WRITTEN AS TEXT (R170; an offline tool's: the phone only reads it, src/faces/track.mjs, which says how the text is made) */
import { STEPS, RATE, QUICK, put, weights } from '../../../../src/faces/track.mjs'; export * from '../../../../src/faces/track.mjs';

/* THE WRITER (an offline tool's; never shipped): `rows` samples at `rate` a second, each an array a muscle, 0 to 1. The spline is fitted, not laid through:
   least squares over the samples, so a quick lip keeps its height */
function fit(ys, rate, R, n) {
  const N = Array.from({ length: n }, () => new Float64Array(7)), r = new Float64Array(n), b = [0, 0, 0, 0];
  ys.forEach((y, s) => { const i = weights(s / rate * R, n, b); for (let a = 0; a < 4; a++) { r[i + a] += b[a] * y; for (let c = 0; c < 4; c++) N[i + a][3 + c - a] += b[a] * b[c]; } });
  for (let i = 0; i < n; i++) N[i][3] += 1e-4;
  const x = Float64Array.from({ length: n }, (_, i) => r[i] / N[i][3]);    // (Gauss and Seidel: the matrix is narrow and well behaved)
  for (let it = 0; it < 400; it++) { let d = 0; for (let i = 0; i < n; i++) { let s = r[i]; for (let c = -3; c <= 3; c++) if (c && i + c >= 0 && i + c < n) s -= N[i][3 + c] * x[i + c]; const v = s / N[i][3]; d = Math.max(d, Math.abs(v - x[i])); x[i] = v; } if (d < 1e-7) break; }
  return x;
}
export function write(rows, rate, names, { quiet = 0.012, edge = 0.16, pre = 0, even = false } = {}) {
  const dur = (rows.length - 1) / rate, n = Math.ceil(dur * RATE) + 3, m = Math.ceil((n - 3) / 2) + 3, M = names.length, use = []; let mask = '', body = '';
  for (let c = 0; c < M; c++) if (rows.some(r => r[c] > quiet)) use.push(c);
  for (let g = 0; g < Math.ceil(M / 6); g++) { let v = 0; for (let j = 0; j < 6; j++) if (use.includes(g * 6 + j)) v |= 1 << j; mask += put(v); }
  for (const c of use) { const fast = !even && QUICK.test(names[c]), k = fast ? n : m, R = fast ? RATE : RATE / 2, ys = rows.map((r, s) => { const t = s / rate, e = Math.min(1, t / edge, (dur - t) / edge), w = even ? 1 : e < 0 ? 0 : e * e * (3 - 2 * e); return r[c] * w; }); const x = fit(ys, rate, R, k); for (let i = 0; i < k; i++) body += put(!even && (i < 3 || i > k - 4) ? 0 : Math.max(0, Math.min(STEPS, Math.round(x[i] * STEPS)))); }
  return put(Math.floor(n / 91)) + put(n % 91) + put(Math.min(STEPS, Math.round(pre * 25))) + mask + body;
}
