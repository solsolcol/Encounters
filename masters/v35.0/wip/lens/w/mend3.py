p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/b_worldv_village.js'; s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
# the hedge's ends: rounded over in two rings, each corner leaning outward, both ways round (never seen from inside)
a=s.index("        /* its two ends closed */"); b=s.index("        /* what stands up out of it: short shoots",a)
s=s[:a]+"""        /* its two ends rounded over: the last section drawn in twice, a little further out each time, to a middle */
        for (const i of [0, N]) { const g = G[i], n = g.length, cx = g.reduce((s, p) => s + p[0], 0) / n, cz = g.reduce((s, p) => s + p[2], 0) / n, cy = 0.44 * tall, o = G[i ? N - 1 : 1], ex = cx - o.reduce((s, p) => s + p[0], 0) / n, ez = cz - o.reduce((s, p) => s + p[2], 0) / n, l = Math.hypot(ex, ez) || 1, nx = ex / l, nz = ez / l;
          const R0 = g.map(p => [p[0], p[1], p[2]]), at = (f, out) => g.map((p, k) => { const j = 1 + 0.10 * n1(k * 1.3 + i, 2.1, 0.4); return [cx + (p[0] - cx) * f * j + nx * out, cy + (p[1] - cy) * f * j, cz + (p[2] - cz) * f * j + nz * out]; }), R1 = at(0.80, 0.15), R2 = at(0.42, 0.24), C = [cx + nx * 0.27, cy, cz + nz * 0.27];
          const pt = (p, f) => { const vx = (p[0] - cx) * f + nx * (1.15 - f), vy = (p[1] - cy) * f, vz = (p[2] - cz) * f + nz * (1.15 - f), q1 = Math.hypot(vx, vy, vz) || 1; Bt.p.push(p[0], p[1], p[2]); Bt.n.push(vx / q1, vy / q1, vz / q1); Bt.u.push(p[2] + p[0] * 0.7, p[1]); }, T3 = (a, b, c, fa, fb, fc) => { for (const L of [[a, b, c], [a, c, b]]) { const F = L[1] === b ? [fa, fb, fc] : [fa, fc, fb]; L.forEach((p, j) => pt(p, F[j])); } };
          for (let k = 0; k < n - 1; k++) { T3(R0[k], R0[k + 1], R1[k + 1], 1, 1, 0.8); T3(R0[k], R1[k + 1], R1[k], 1, 0.8, 0.8); T3(R1[k], R1[k + 1], R2[k + 1], 0.8, 0.8, 0.4); T3(R1[k], R2[k + 1], R2[k], 0.8, 0.4, 0.4); T3(R2[k], R2[k + 1], C, 0.4, 0.4, 0); } }
"""+s[b:]
one("mS.color.multiplyScalar(0.62);","mS.color.multiplyScalar(0.95);")
# inland: the open ground floor warmer, brighter
one("lob ? '#8d8a70' : `rgb(${40 + 48 * k | 0},${44 + 50 * k | 0},${38 + 40 * k | 0})`","lob ? '#b9ab7e' : `rgb(${62 + 74 * k | 0},${64 + 72 * k | 0},${50 + 52 * k | 0})`")
open(p,'w',encoding='utf-8').write(s); print('mended')
