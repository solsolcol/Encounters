# what the flat's two parts need in the parts beside them: laid on any copy of the chapter (DIR's or the tree's). python3 flatedit.py <parts dir>
import sys, os
D = sys.argv[1]
def edit(f, pairs):
    p = os.path.join(D, f); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        if b in s: continue
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s); print(f, 'ok')
edit('c_ymorning.js', [
 ("""      const wM = M({ color: 0x232a31, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0, depthWrite: false });
      const wet = new THREE.Mesh(own(new THREE.CircleGeometry(0.62, 40)), wM);""",
  """      /* (28 Dec 2026: it was a dark disc with an edge like a compass's, "a hole in the floor". Water on tiles: a shape of its own, thin at its rim, drops thrown off it, one finger of it going to the drain by the rail) */
      const wetT = (() => { const W = 512, H = 400, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), q = rng(54930), blob = (cx, cy, r, k) => { x.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.2832, e = r * (1 + k * (0.52 * Math.sin(a * 2 + 0.9) + 0.30 * Math.sin(a * 3 + 2.2) + 0.20 * Math.sin(a * 5 + 4.0) + 0.10 * Math.sin(a * 9 + 1.1))); x.lineTo(cx + Math.cos(a) * e, cy + Math.sin(a) * e * 0.86); } x.fill(); };
        x.filter = 'blur(3px)'; x.fillStyle = 'rgba(255,255,255,0.92)'; blob(W * 0.47, H * 0.46, 118, 0.26); blob(W * 0.36, H * 0.60, 56, 0.3); blob(W * 0.60, H * 0.36, 48, 0.3); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = 'rgba(255,255,255,0.86)'; for (const [w, o] of [[24, 0], [13, 5]]) { x.lineWidth = w; x.beginPath(); x.moveTo(W * 0.55, H * 0.58); x.bezierCurveTo(W * 0.66, H * (0.66 + o / 400), W * 0.72, H * 0.70, W * 0.872, H * 0.814); x.stroke(); }
        x.filter = 'blur(1.2px)'; for (let i = 0; i < 70; i++) { const a = q() * 6.2832, d = 118 + Math.pow(q(), 1.6) * 118, r = 1.2 + q() * 4.6 * (1 - (d - 118) / 160); x.globalAlpha = 0.55 + 0.4 * q(); x.beginPath(); x.ellipse(W * 0.47 + Math.cos(a) * d, H * 0.46 + Math.sin(a) * d * 0.84, r * 1.3, r, a, 0, 6.2832); x.fill(); } x.globalAlpha = 1; x.filter = 'none';
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t; })();
      const wM = M({ color: 0x14171a, roughness: 0.06, metalness: 0, transparent: true, opacity: 0, depthWrite: false, alphaMap: wetT }); wM.name = 'the wet floor';
      const wet = new THREE.Mesh(own(new THREE.PlaneGeometry(1.8, 1.4)), wM);"""),
 ("""const TO = 14 * Math.PI / 180, ends = new Float32Array((N + 1) * 8);
        for (let i = 0; i <= N; i++) { const th = A - 2 * A * i / N - TO, x = C[0] + R * Math.sin(th), z = C[1] + R * Math.cos(th);
          pos.set([x, top, z, x, bot, z], i * 6); { const a = smo(c01(Math.min(i, N - i) / 2)); ends.set([1, 1, 1, a, 1, 1, 1, a], i * 8); } uv.set([i / N, 0, i / N, 1], i * 4); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }""",
  """const TO = 14 * Math.PI / 180, ends = new Float32Array((N + 1) * 8);
        /* (28 Dec 2026, two strangers of the shot along his balcony: "the block outside dissolves into a blue smear": there the picture still ended. It goes on past both its ends as far as the balcony's own walls let anybody see, turned back on itself: the near block's front goes on as the same front) */
        for (let i = 0; i <= N; i++) { const s = i + S0, th = A - 2 * A * s / N0 - TO, x = C[0] + R * Math.sin(th), z = C[1] + R * Math.cos(th), u = s / N0, w = u < 0 ? -u : u > 1 ? 2 - u : u;
          pos.set([x, top, z, x, bot, z], i * 6); { const a = smo(c01(Math.min(i, N - i) / 2)); ends.set([1, 1, 1, a, 1, 1, 1, a], i * 8); } uv.set([w, 0, w, 1], i * 4); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }"""),
 ("const view = (() => { const R = 60, A = 65 * Math.PI / 180, N = 48, C = [HX, 0.5],", "const view = (() => { const R = 60, A = 65 * Math.PI / 180, N0 = 48, S0 = -15, N = N0 - S0 + 10, C = [HX, 0.5],"),
])
edit('b_world.js', [("      if (at === 'R') roadCull(_camW);                              // the road's far trees left undrawn (b_xroad.js)", "      if (at === 'D') roomTick54(cam, r);                           // his fan, his morning's light (c_ymornroom.js, c_ymornsun.js)\n      if (at === 'R') roadCull(_camW);                              // the road's far trees left undrawn (b_xroad.js)"),
 ("    function worldTick(cam) {", "    function worldTick(cam, r) {"), ("try { worldTick(cam); }", "try { worldTick(cam, r); }")])
edit('c_cast.js', [("    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }", "    function worldReady() { if (parsePend !== 0 || !people.every(P => P.ready || !have(P.key))) return false; sunDress54(); return true; }      // (his flat's morning is laid on its things once all of them stand: c_ymornsun.js)")])
edit('c_castlight.js', [("hook: (n, sh) => { ", "hook: (n, sh) => { sunOnPeople54(sh); ")])
edit('a_head.js', [("'w54poster', 'w54view',", "'w54poster', 'w54view', 'w54fl', 'w54flm',")])
