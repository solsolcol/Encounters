/* smooth.mjs (v33.0, 23 Dec 2026) · the tracer's grain taken out of bake.cpp's answer before it is packed. Its first pictures in the game were judged on a phone: clouds half a metre wide on every wall and ceiling
   away from a lamp. They were not light, they were grain: each point of the 20 cm grid has its own error, and drawn between two points an error is a cloud. Light falls off slowly across a room, so each value
   is the mean of its neighbours over about SIG points each way, those that lie in open air alone (a point inside a thing has no light of its own). node smooth.mjs <in.out> <out.out> [SIG 1.4] */
import fs from 'node:fs';
const [, , IN, OUT, SG] = process.argv, SIG = +(SG || 1.4), b = fs.readFileSync(IN), hd = new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + 16)), [nx, ny, nz, G] = hd, NC = nx * ny * nz, N = G * 6 * NC * 3;
const F = new Float32Array(b.buffer.slice(b.byteOffset + 16, b.byteOffset + 16 + N * 4)), bad = b.subarray(16 + N * 4, 16 + N * 4 + NC), R = Math.ceil(SIG * 2.6), W = []; for (let i = -R; i <= R; i++) W.push(Math.exp(-i * i / (2 * SIG * SIG)));
const DIM = [[1, nx], [nx, ny], [nx * ny, nz]], at = (c, a) => a === 0 ? c % nx : a === 1 ? Math.floor(c / nx) % ny : Math.floor(c / (nx * ny));
const w0 = new Float32Array(NC); for (let c = 0; c < NC; c++) w0[c] = bad[c] ? 0.02 : 1;
const pass = (V, a) => { const [st, n] = DIM[a], o = new Float32Array(NC); for (let c = 0; c < NC; c++) { const i = at(c, a); let s = 0; for (let j = -R; j <= R; j++) { const q = i + j; if (q < 0 || q >= n) continue; s += V[c + j * st] * W[j + R]; } o[c] = s; } return o; };
let d = w0; for (const a of [0, 1, 2]) d = pass(d, a);
for (let g = 0; g < G * 6; g++) for (let w = 0; w < 3; w++) { let V = new Float32Array(NC); for (let c = 0; c < NC; c++) V[c] = F[(g * NC + c) * 3 + w] * w0[c]; for (const a of [0, 1, 2]) V = pass(V, a); for (let c = 0; c < NC; c++) F[(g * NC + c) * 3 + w] = V[c] / d[c]; }
fs.writeFileSync(OUT, Buffer.concat([Buffer.from(hd.buffer), Buffer.from(F.buffer), bad])); console.log(OUT, nx + 'x' + ny + 'x' + nz, G + ' groups, SIG ' + SIG);
