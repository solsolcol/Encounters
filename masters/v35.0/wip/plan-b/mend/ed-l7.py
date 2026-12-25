P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'
s=open(P+'edits/e4c5-room.py',encoding='utf-8').read()
i=s.index("      /* (`cols` and `rows` give what a place"); j=s.index("        x.putImageData(I, 0, 0); const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, cv, false))",i)
s=s[:i]+"""      /* (`T`: what darkens a place of the wall, each a pair, how it goes along it (0 to 1) and how it goes up it, worked out once a column and once a row and multiplied; `o.row` has the last word on a row. Laid as a picture of a shade's own colour, its last step broken up by chance so that no band is seen on a white wall.
         Asked dot by dot it was a third of a second of the wait before the chapter begins, and more than one on a phone) */
      let ch = 35040;      // (rng's own row of chances, by whole numbers)
      const lay = (w, h, col, T, a, b, c, d, o = {}) => { const [cv, x] = canvas(w, h), I = x.createImageData(w, h), D = new Uint32Array(I.data.buffer), C = (col[0] | (col[1] << 8) | (col[2] << 16)) >>> 0, R1 = new Float64Array(w), add = o.add,
          A = T.map(q => Float64Array.from({ length: w }, (_, i) => q[0]((i + 0.5) / w))), B = T.map(q => Float64Array.from({ length: h }, (_, j) => q[1](1 - (j + 0.5) / h)));
        for (let j = 0, n = 0; j < h; j++) { R1.fill(0); for (let m = 0; m < T.length; m++) { const p = A[m], q = B[m][j]; for (let i = 0; i < w; i++) R1[i] += p[i] * q; }
          if (o.row) o.row(R1, w, 1 - (j + 0.5) / h);
          for (let i = 0; i < w; i++) { ch = (Math.imul(ch, 1664525) + 1013904223) >>> 0; const k = Math.round(R1[i] * 255 + ch / 4294967296 - 0.5); D[n++] = (C | ((k < 0 ? 0 : k > 255 ? 255 : k) << 24)) >>> 0; } }
"""+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:160]); s=s.replace(a,b)
rep(", sum = (a, b) => a + b;",", one = () => 1, high = [one, (v) => up(v * H)];")
rep("lay(256, 144, SH, (u) => { const z = R.z0 + u * L; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + 0.10 * (1 - g2(z - at[2], 1.7)); }, (v) => up(v * H), sum,",
    "lay(256, 144, SH, [[(u) => { const z = R.z0 + u * L; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + 0.10 * (1 - g2(z - at[2], 1.7)); }, one], high],")
rep("lay(256, 144, SH, (u) => { const x = R.x1 - u * X, dx = Math.abs(x - R.cx) - 0.46; return [side(x), dx < 0 ? 1 : ex(dx, 0.07), g2(x - (R.cx - 0.52), 0.42)]; }, (v) => { const y = v * H; return [up(y), y < 1.56 ? ex(1.56 - y, 0.16) : 0, g2(Math.max(0, Math.abs(y - 0.86) - 0.22), 0.42)]; }, (a, b) => a[0] + b[0] + 0.24 * a[1] * b[1] + 0.15 * a[2] * b[2],",
    "lay(256, 144, SH, [[(u) => side(R.x1 - u * X), one], high, [(u) => { const dx = Math.abs(R.x1 - u * X - R.cx) - 0.46; return 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)); }, (v) => (v * H < 1.56 ? ex(1.56 - v * H, 0.16) : 0)], [(u) => 0.15 * g2(R.x1 - u * X - (R.cx - 0.52), 0.42), (v) => g2(Math.max(0, Math.abs(v * H - 0.86) - 0.22), 0.42)]],")
rep("lay(256, 144, SH, (u) => side(R.x0 + u * X), (v) => up(v * H), sum,","lay(256, 144, SH, [[(u) => side(R.x0 + u * X), one], high],")
rep("lay(256, 144, SH, (u) => { const z = R.z1 - u * L; return [0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5), z > 238.94 && z < 241.06]; }, (v) => { const y = v * H; return [up(y), y > 0.86 && y < 2.18]; }, (a, b) => a[1] && b[1] ? 0 : a[0] + b[0],",
    "lay(256, 144, SH, [[(u) => { const z = R.z1 - u * L; return 0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5); }, one], high],")
rep("[R.x1 - K, H, R.z0], [R.x1 - K, H, R.z1]);","[R.x1 - K, H, R.z0], [R.x1 - K, H, R.z1],\n        { row: (r, w, v) => { if (v * H > 0.86 && v * H < 2.18) for (let i = 0; i < w; i++) { const z = R.z1 - (i + 0.5) / w * L; if (z > 238.94 && z < 241.06) r[i] = 0; } } });      // (the window itself)")
rep("lay(160, 200, SH, (u) => { const x = R.x0 + u * X; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3)); }, (v) => { const z = R.z0 + v * L; return 0.12 * (ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); }, sum,",
    "lay(160, 200, SH, [[(u) => { const x = R.x0 + u * X; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3)); }, one], [one, (v) => { const z = R.z0 + v * L; return 0.12 * (ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); }]],")
i=s.index("      lay(256, 320, SH, (u) =>"); j=s.index(" [R.x0, 0.002, R.z1], [R.x1, 0.002, R.z1]",i)
s=s[:i]+"""      lay(256, 320, SH, [[(u) => { const x = R.x0 + u * X; return 0.05 + 0.12 * (R.x1 - x) / X + 0.13 * (ex(x - R.x0, 0.3) + ex(R.x1 - x, 0.3)); }, one], [one, (v) => { const z = R.z1 - v * L; return 0.13 * (ex(z - R.z0, 0.3) + ex(R.z1 - z, 0.3)); }]]
        .concat(ON.map(q => [(u) => q[4] * box2(R.x0 + u * X, q[0] - q[2], q[0] + q[2], 0.05), (v) => box2(R.z1 - v * L, q[1] - q[3], q[1] + q[3], 0.05)])),"""+s[j:]
rep("[R.x1, 0.002, R.z0], [R.x0, 0.002, R.z0]);","[R.x1, 0.002, R.z0], [R.x0, 0.002, R.z0], { row: (r, w) => { for (let i = 0; i < w; i++) if (r[i] > 0.72) r[i] = 0.72; } });")
i=s.index("      lay(256, 160, [255, 232, 196],"); j=s.index(" [R.x0 + K * 1.6, 0.55, 239.9]",i)
s=s[:i]+"      lay(256, 160, [255, 232, 196], [],"+s[j:]
rep("[R.x0 + K * 1.6, 2.25, 239.9], true);","[R.x0 + K * 1.6, 2.25, 239.9],\n        { add: true, row: (r, w, v) => { const y = 0.55 + v * 1.7, b = 0.34 * box2(y, 0.84, 1.86, 0.0264) * (1 - 0.35 * v), o = 239.9 - 0.30 * (y - 1.2); if (b > 0.0005) for (let i = 0; i < w; i++) { const z = o + (i + 0.5) / w * 2; if (z > 240.1 && z < 241.9) r[i] = b * (box2(z, 240.42, 240.96, 0.022) + box2(z, 241.03, 241.50, 0.0286)); } } });")
open(P+'edits/e4c5-room.py','w',encoding='utf-8').write(s); print('laid')
s=open(P+'final.py',encoding='utf-8').read(); a="f'{S}/accepted/{move}'"; assert s.count(a)==1
s=s.replace(a,"next(p for p in (f'{S}/accepted/{move}', f'{S}/accepted/old/{move}') if os.path.exists(p))"); open(P+'final.py','w',encoding='utf-8').write(s)
