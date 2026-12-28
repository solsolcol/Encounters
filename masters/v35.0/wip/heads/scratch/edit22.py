exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/edit14.py').read().split('# 1 ·')[0])
ed('src/faces/head.mjs',[
 ("  for (const k in T) { const a = A[T[k]], id = [], d = []; if (k[0] === '+') {","""  let out = null;      // (28 Dec 2026: `~out`, the teeth coming to the lips as these part: tools/face/mouthnew.mjs. A file without it: nothing)
  for (const k in T) { const a = A[T[k]], id = [], d = []; if (k === '~out') { for (let i = 0; i < n; i++) { const z = a.getZ(i); if (z > 1e-6) { id.push(i); d.push(z); } } if (id.length) out = { H, id: Uint16Array.from(id), d: Float32Array.from(d) }; continue; } if (k[0] === '+') {"""),
 ("const Z = { mesh, n, P0, at, mv, pr, dz:","const Z = { mesh, n, P0, at, mv, pr, out, dz:"),
 ("  for (let i = 0; i < Z.n; i++) a[i * 3 + 2] += dz[i];\n}","""  for (let i = 0; i < Z.n; i++) a[i * 3 + 2] += dz[i];
  if (Z.out) { const { H, id, d } = Z.out; let g = 0; for (let j = 1; j < 4; j++) { g += H.gap0[j]; for (let i = 0; i < H.n; i++) if (w[i]) g += w[i] * H.gap[i * 5 + j]; } const k = hdS(g / 3, 0.8, 3.0); if (k > 1e-3) for (let j = 0; j < id.length; j++) a[id[j] * 3 + 2] += d[j] * k; }      // (by the mean of the three middle places' openings, millimetres)
}"""),
])
