/* facetrack.mjs · A VOICE LINE'S FACE AS TEXT, AND BACK (a study piece for R170, not part of the game).
   A line's track is one short string of plain letters, so it can lie in a chapter's text file and be squeezed by the web server
   like any words. Each muscle has its own curve: a row of points, 30 a second for what the lips do and 15 for what the brows and
   cheeks do (999 parts in 1,000 of the lips' movement in our own lines is slower than ten times a second), each point one letter of 91; the curve through them is the uniform cubic spline the lips already use (its speed and its
   change of speed are both unbroken). A muscle that never moves in the line is not written at all.
     "<number of points at 30 a second, two letters><how long before the voice it begins, in 25ths, one letter><which muscles, a letter for each six><their points, muscle after muscle>"
   A face is ahead of its voice: a breath is taken, the lips part, a brow goes up before the word. So a track may begin before the sound does (`pre`), and it begins and ends at rest exactly. */
const A0 = 35;                                                             // the first letter used: # ; the quote and the backslash are never used
const put = (v) => { const c = A0 + v; return String.fromCharCode(c >= 92 ? c + 1 : c); }, get = (s, i) => { const c = s.charCodeAt(i); return c - A0 - (c > 92 ? 1 : 0); };
export const STEPS = 90;
/* which muscles are quick (30 points a second) and which are slow (15): by their names, as the engine's list has them */
export const RATE = 30;
export const QUICK = /^(jaw|mouth|tongue|lip)/;

/* one curve's value at `x` points from its start (b: the four weights of the spline there, worked out once for all quick, once for all slow) */
function weights(x, n, b) { let i = Math.floor(x); if (i < 0) i = 0; if (i > n - 4) i = n - 4; const k = x - i < 0 ? 0 : x - i > 1 ? 1 : x - i, k2 = k * k, k3 = k2 * k; b[0] = (1 - 3 * k + 3 * k2 - k3) / 6; b[1] = (4 - 6 * k2 + 3 * k3) / 6; b[2] = (1 + 3 * k + 3 * k2 - 3 * k3) / 6; b[3] = k3 / 6; return i; }

/* THE DECODER: a string once into bytes (at load, under the curtain), then a face at any moment: 4 numbers a muscle */
export function open(str, names) {
  const n = get(str, 0) * 91 + get(str, 1), pre = get(str, 2) / 25, M = names.length, G = Math.ceil(M / 6), use = []; let p = 3;
  for (let g = 0; g < G; g++) { const v = get(str, p++); for (let j = 0; j < 6; j++) if (v & (1 << j) && g * 6 + j < M) use.push(g * 6 + j); }
  const m = Math.ceil((n - 3) / 2) + 3, q = new Uint8Array(str.length - p), at = []; for (let i = 0; i < q.length; i++) q[i] = get(str, p + i);
  let o = 0; for (const c of use) { const fast = QUICK.test(names[c]); at.push(o); o += fast ? n : m; }
  if (o !== q.length) throw new Error(`a track of ${q.length} points where ${o} are written`);
  return { n, m, pre, secs: (n - 3) / RATE, use: Uint8Array.from(use), fast: Uint8Array.from(use, c => QUICK.test(names[c]) ? 1 : 0), at: Uint32Array.from(at), q };
}
const _a = [0, 0, 0, 0], _b = [0, 0, 0, 0];
export function read(T, u, out) {                                          // adds nothing outside the line: before 0 and after its end the curves stand at their ends, which are written as rest
  const i = weights(u * RATE, T.n, _a), j = weights(u * RATE / 2, T.m, _b);
  for (let k = 0; k < T.use.length; k++) { const o = T.at[k], q = T.q; let v; if (T.fast[k]) { const e = o + i; v = _a[0] * q[e] + _a[1] * q[e + 1] + _a[2] * q[e + 2] + _a[3] * q[e + 3]; } else { const e = o + j; v = _b[0] * q[e] + _b[1] * q[e + 1] + _b[2] * q[e + 2] + _b[3] * q[e + 3]; } out[T.use[k]] = v / STEPS; }
  return out;
}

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
export function write(rows, rate, names, { quiet = 0.012, edge = 0.16, pre = 0 } = {}) {
  const dur = (rows.length - 1) / rate, n = Math.ceil(dur * RATE) + 3, m = Math.ceil((n - 3) / 2) + 3, M = names.length, use = []; let mask = '', body = '';
  for (let c = 0; c < M; c++) if (rows.some(r => r[c] > quiet)) use.push(c);
  for (let g = 0; g < Math.ceil(M / 6); g++) { let v = 0; for (let j = 0; j < 6; j++) if (use.includes(g * 6 + j)) v |= 1 << j; mask += put(v); }
  for (const c of use) { const fast = QUICK.test(names[c]), k = fast ? n : m, R = fast ? RATE : RATE / 2, ys = rows.map((r, s) => { const t = s / rate, e = Math.min(1, t / edge, (dur - t) / edge), w = e < 0 ? 0 : e * e * (3 - 2 * e); return r[c] * w; }); const x = fit(ys, rate, R, k); for (let i = 0; i < k; i++) body += put(i < 3 || i > k - 4 ? 0 : Math.max(0, Math.min(STEPS, Math.round(x[i] * STEPS)))); }
  return put(Math.floor(n / 91)) + put(n % 91) + put(Math.min(STEPS, Math.round(pre * 25))) + mask + body;
}
