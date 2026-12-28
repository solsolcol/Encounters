KEY = 'e5c3'
W = 'b_world.js'
E = [
# the lift's metal: one picture 80 cm wide and 160 high, laid over and over: the same ten finger marks stood side by side along a wall and again up under the ceiling, and a step ran down it at every edge
(W, """    function wBrushed(seed, base = 168) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 900; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * 256, r() * 512, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.06)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 10; i++) { x.fillStyle = `rgba(90,90,90,${0.04 + r() * 0.05})`; x.beginPath(); x.ellipse(r() * 256, 180 + r() * 140, 6 + r() * 8, 9 + r() * 8, r() * 3, 0, Math.PI * 2); x.fill(); }
      return c;
    }
""",
"""    /* (v35.0: 2.4 m of it across and 3.2 m up, floor to over the ceiling, at the same 320 dots a metre. It was 80 cm by 160 laid over and over: the same ten marks stood side by side along a wall and again under the ceiling, where no hand comes, and a step ran down the metal at every edge. The marks are where hands are, each once in a
       wall's width; the sheen comes and goes and ends as it began) */
    function wBrushed(seed, base = 168) {
      const W = 768, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 5400; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * W, r() * (H + 160) - 160, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, W, 0); [[0, 255, 0], [0.16, 255, 0.09], [0.33, 0, 0.05], [0.47, 255, 0.03], [0.62, 255, 0.10], [0.85, 0, 0.06], [1, 255, 0]].forEach(([at, v, a]) => g.addColorStop(at, `rgba(${v},${v},${v},${a})`));
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 17; i++) { const px = (i + 0.15 + 0.7 * r()) / 17 * W, py = 560 + r() * 190;      // (1.45 m down to 0.86 m)
        for (const o of [0, -W, W]) { x.fillStyle = `rgba(90,90,90,${0.035 + ((i * 7) % 5) * 0.011})`; x.beginPath(); x.ellipse(px + o, py, 5 + (i * 5) % 9, 8 + (i * 3) % 9, i * 1.9, 0, Math.PI * 2); x.fill(); } }
      return c;
    }
"""),
(W, "wPic(wBrushed(53007), 0.8, 1.6)", "wPic(wBrushed(53007), 2.4, 3.2)"),
]
