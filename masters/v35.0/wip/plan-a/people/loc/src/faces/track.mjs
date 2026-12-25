/* track.mjs · A VOICE LINE'S FACE AS TEXT, READ (R170; the writing of it is an offline tool's: masters/v34.0/faces/engine/facetrack.mjs).
   A line's track is one short string of plain letters, so it can lie in a chapter's text file and be squeezed by the web server
   like any words. Each muscle has its own curve: a row of points, 30 a second for what the lips do and 15 for what the brows and
   cheeks do (999 parts in 1,000 of the lips' movement in our own lines is slower than ten times a second), each point one letter of 91; the curve through them is the uniform cubic spline the lips already use (its speed and its
   change of speed are both unbroken). A muscle that never moves in the line is not written at all.
     (`even`, R180: every muscle at 15 a second, the lips too: what a face does with nothing to say has nothing quick in it)
     "<number of points at 30 a second, two letters><how long before the voice it begins, in 25ths, one letter><which muscles, a letter for each six><their points, muscle after muscle>"
   A face is ahead of its voice: a breath is taken, the lips part, a brow goes up before the word. So a track may begin before the sound does (`pre`), and it begins and ends at rest exactly. */
const A0 = 35;                                                             // the first letter used: # ; the quote and the backslash are never used
export const put = (v) => { const c = A0 + v; return String.fromCharCode(c >= 92 ? c + 1 : c); }, get = (s, i) => { const c = s.charCodeAt(i); return c - A0 - (c > 92 ? 1 : 0); };
export const STEPS = 90;
/* which muscles are quick (30 points a second) and which are slow (15): by their names, as the engine's list has them */
export const RATE = 30;
export const QUICK = /^(jaw|mouth|tongue|lip)/;

/* one curve's value at `x` points from its start (b: the four weights of the spline there, worked out once for all quick, once for all slow) */
export function weights(x, n, b) { let i = Math.floor(x); if (i < 0) i = 0; if (i > n - 4) i = n - 4; const k = x - i < 0 ? 0 : x - i > 1 ? 1 : x - i, k2 = k * k, k3 = k2 * k; b[0] = (1 - 3 * k + 3 * k2 - k3) / 6; b[1] = (4 - 6 * k2 + 3 * k3) / 6; b[2] = (1 + 3 * k + 3 * k2 - 3 * k3) / 6; b[3] = k3 / 6; return i; }

/* THE DECODER: a string once into bytes (at load, under the curtain), then a face at any moment: 4 numbers a muscle */
export function open(str, names, even = false) {
  const n = get(str, 0) * 91 + get(str, 1), pre = get(str, 2) / 25, M = names.length, G = Math.ceil(M / 6), use = []; let p = 3;
  for (let g = 0; g < G; g++) { const v = get(str, p++); for (let j = 0; j < 6; j++) if (v & (1 << j) && g * 6 + j < M) use.push(g * 6 + j); }
  const m = Math.ceil((n - 3) / 2) + 3, q = new Uint8Array(str.length - p), at = []; for (let i = 0; i < q.length; i++) q[i] = get(str, p + i);
  let o = 0; for (const c of use) { const fast = !even && QUICK.test(names[c]); at.push(o); o += fast ? n : m; }
  if (o !== q.length) throw new Error(`a track of ${q.length} points where ${o} are written`);
  return { n, m, pre, secs: (n - 3) / RATE, use: Uint8Array.from(use), fast: Uint8Array.from(use, c => !even && QUICK.test(names[c]) ? 1 : 0), at: Uint32Array.from(at), q };
}
const _a = [0, 0, 0, 0], _b = [0, 0, 0, 0];
export function read(T, u, out) {                                          // adds nothing outside the line: before 0 and after its end the curves stand at their ends, which are written as rest
  const i = weights(u * RATE, T.n, _a), j = weights(u * RATE / 2, T.m, _b);
  for (let k = 0; k < T.use.length; k++) { const o = T.at[k], q = T.q; let v; if (T.fast[k]) { const e = o + i; v = _a[0] * q[e] + _a[1] * q[e + 1] + _a[2] * q[e + 2] + _a[3] * q[e + 3]; } else { const e = o + j; v = _b[0] * q[e] + _b[1] * q[e + 1] + _b[2] * q[e + 2] + _b[3] * q[e + 3]; } out[T.use[k]] = v / STEPS; }
  return out;
}
