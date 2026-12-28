# THE WATER'S LIGHT, WORKED OUT BY COLUMN AND ROW (25 Dec 2026, the older chapters' wait): episode 3 chapter 4's and chapter 5's caustic pictures, the same numbers, in a hundredth of the time. python3 -I older5.py <tree/>
import sys
R = sys.argv[1]
def ed(ps, pairs):
  for p in ps:      # (the chapter's file, and the part it is made from)
    s = open(R + p, encoding='utf-8').read()
    for a, b in pairs: assert s.count(a) == 1, (p, s.count(a), a[:90]); s = s.replace(a, b)
    open(R + p, 'w', encoding='utf-8').write(s); print(p)
ed(['src/chapters/e3/e3c4.js', 'masters/up/e3c4/parts/world_paint_tray.js'], [("""    const img = x.createImageData(S, S), d = img.data;
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      let f1 = 1e9, f2 = 1e9;
      for (const [qx, qy] of pts) {
        let dx = Math.abs(px - qx), dy = Math.abs(py - qy);
        if (dx > S / 2) dx = S - dx;
        if (dy > S / 2) dy = S - dy;
        const dd = dx * dx + dy * dy;
        if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) f2 = dd;
      }
""", """    const img = x.createImageData(S, S), d = img.data;
    /* (25 Dec 2026, the wait before this chapter: a column's part of the distance to each point and a row's, squared, are worked out once a column and once a row; they had been worked out again at every one of the picture's 65,536 points, up to a second of the wait on a slow machine. The sums are the same, and so is every number) */
    const XX = new Float64Array(S * N), YY = new Float64Array(S * N);
    for (let k = 0; k < S; k++) for (let i = 0; i < N; i++) { let dx = Math.abs(k - pts[i][0]), dy = Math.abs(k - pts[i][1]); if (dx > S / 2) dx = S - dx; if (dy > S / 2) dy = S - dy; XX[k * N + i] = dx * dx; YY[k * N + i] = dy * dy; }
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      let f1 = 1e9, f2 = 1e9;
      for (let i = 0, a = px * N, b = py * N; i < N; i++) { const dd = XX[a + i] + YY[b + i]; if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) f2 = dd; }
""")])
ed(['src/chapters/e3/e3c5.js', 'masters/up/e3c5/parts/world_paint.js'], [("""    const img = x.createImageData(S, S);
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) {
      let d1 = 1e9, d2 = 1e9;
      for (const [px, py] of pts) for (let oy = -S; oy <= S; oy += S) for (let ox = -S; ox <= S; ox += S) {
        const dx = xx - px - ox, dy = y - py - oy, d = dx * dx + dy * dy;
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
      }
""", """    const img = x.createImageData(S, S);
    /* (25 Dec 2026, the wait before this chapter: each column's part of every distance and each row's, squared, worked out once; the same sums at each of the picture's points, so the same numbers) */
    const N = pts.length * 3, XX = new Float64Array(S * N), YY = new Float64Array(S * N); for (let k = 0; k < S; k++) for (let i = 0; i < N; i++) { const o = (i % 3 - 1) * S, p = pts[(i / 3) | 0], dx = k - p[0] - o, dy = k - p[1] - o; XX[k * N + i] = dx * dx; YY[k * N + i] = dy * dy; }
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) {
      let d1 = 1e9, d2 = 1e9;
      for (let i = 0, A = xx * N, B = y * N; i < N; i += 3) for (let j = i; j < i + 3; j++) for (let k = i; k < i + 3; k++) { const d = XX[A + k] + YY[B + j]; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
""")])
