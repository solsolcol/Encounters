KEY = 'e5c4'
F = 'c_ymorning.js'
E = [
 (F, "drawn as it is (no light, no fog),\n         behind everything of the flat. Unseen until its picture lands (v4.7) */",
     "drawn as it is (no light, no fog),\n         behind everything of the flat. Unseen until its picture lands (v4.7). (v35.0: a lens that stands at the rail and looks down on Ryan looks 63 degrees aside, and a phone's or a desktop's picture\n         reaches past the photograph's end there: a straight edge stood in mid air beside the end wall, the haze behind it. Past each end the picture goes on 38 degrees more, turned back on itself: the towers at its left\n         end stand as a pair, the block at its right end turns a corner to us) */"),
 (F, "const view = (() => { const R = 60, A = 65 * Math.PI / 180, N = 48, C = [HX, 0.5],",
     "const view = (() => { const R = 60, A = 65 * Math.PI / 180, N = 48, PAST = 14, COLS = N + 2 * PAST, C = [HX, 0.5],"),
 (F, "        const pos = new Float32Array((N + 1) * 6), uv = new Float32Array((N + 1) * 4), idx = [];\n        for (let i = 0; i <= N; i++) { const th = A - 2 * A * i / N, x = C[0] + R * Math.sin(th), z = C[1] + R * Math.cos(th);\n          pos.set([x, top, z, x, bot, z], i * 6); uv.set([i / N, 0, i / N, 1], i * 4); if (i < N) {",
     "        const pos = new Float32Array((COLS + 1) * 6), uv = new Float32Array((COLS + 1) * 4), idx = [];\n        for (let i = 0; i <= COLS; i++) { const n = i - PAST, th = A - 2 * A * n / N, x = C[0] + R * Math.sin(th), z = C[1] + R * Math.cos(th), u = n < 0 ? -n / N : n > N ? 2 - n / N : n / N;\n          pos.set([x, top, z, x, bot, z], i * 6); uv.set([u, 0, u, 1], i * 4); if (i < COLS) {"),
]
