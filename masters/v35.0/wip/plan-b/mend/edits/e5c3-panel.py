KEY = 'e5c3'
W = 'b_world.js'
E = [
# the floor's number knows which way the car goes: the button that was pressed is lit
(W, "      LIFTNUM.tx.needsUpdate = true;\n    }\n    liftNum('3');\n",
"""      LIFTNUM.tx.needsUpdate = true;
      if (LIFTNUM.lit) { LIFTNUM.lit[0].visible = dir > 0; LIFTNUM.lit[1].visible = dir < 0; }      // (v35.0: the pressed floor's button in the car: 5 on the way up, G on the way down)
    }
    liftNum('3');
"""),
(W, "    const mLiftNum = B({ map: LIFTNUM.tx });\n",
"""    const mLiftNum = B({ map: LIFTNUM.tx });
    /* (v35.0, R240 to R242) THE CAR'S PANEL HAS ITS BUTTONS. Its seven were turned pieces standing on their edges in the wall (R50's peephole over again), thin dark lines on a black plate beside Desmond's face: a plate with no buttons. The same seven, at the same heights, face whoever rides: the bell, G and 1 to 5, each a cap in a
       raised ring on brushed steel, the car's load over them; the floor that was pressed glows. The plate itself stands as it stood */
    const PLATE = { w: 0.16, h: 0.5, y0: 0.9, n: ['', 'G', '1', '2', '3', '4', '5'] };
    const mPlate = M({ map: tex(done(THREE, (() => { const W = 256, H = 800, k = W / PLATE.w, [c, x] = wCanvas(W, H), r = rng(53021); x.fillStyle = 'rgb(146,148,152)'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 1500; i++) { const v = 118 + r() * 66; x.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.10 + r() * 0.2})`; x.fillRect(r() * W, r() * H - 80, 1, 40 + r() * 200); }
      x.strokeStyle = 'rgba(30,32,36,0.55)'; x.lineWidth = 2; x.strokeRect(9, 9, W - 18, H - 18); x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 1; x.strokeRect(11.5, 11.5, W - 23, H - 23);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#26282c'; x.font = 'bold 25px Arial, Helvetica, sans-serif'; x.fillText('10 PERSONS', W / 2, 60); x.font = '23px Arial, Helvetica, sans-serif'; x.fillText('750 KG', W / 2, 92);
      PLATE.n.forEach((t, i) => { const cy = H - (0.96 + i * 0.055 - PLATE.y0) * k, cx = W / 2, R = 0.0152 * k; const g = x.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.75); g.addColorStop(0, 'rgba(10,12,16,0.55)'); g.addColorStop(1, 'rgba(10,12,16,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 1.75, 0, 7); x.fill();
        const f = x.createLinearGradient(0, cy - R, 0, cy + R); f.addColorStop(0, i ? '#f4f3ee' : '#f2cf5a'); f.addColorStop(1, i ? '#c9c8c4' : '#c79a2a'); x.fillStyle = f; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
        x.fillStyle = '#17181b'; if (t) { x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText(t, cx, cy + 2); return; }
        x.beginPath(); x.moveTo(cx - 13, cy + 8); x.quadraticCurveTo(cx - 8, cy + 3, cx - 8, cy - 4); x.arc(cx, cy - 4, 8, Math.PI, 0); x.quadraticCurveTo(cx + 8, cy + 3, cx + 13, cy + 8); x.closePath(); x.fill(); x.beginPath(); x.arc(cx, cy + 11, 3.2, 0, 7); x.fill(); });      // (the bell)
      return c; })(), false)), roughness: 0.42, metalness: 0.3, emissive: 0x1a1a1a });
    const litTex = tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), g = x.createRadialGradient(64, 64, 22, 64, 64, 62); g.addColorStop(0, 'rgba(255,150,40,0.10)'); g.addColorStop(0.24, 'rgba(255,168,60,0.35)'); g.addColorStop(0.34, 'rgba(255,196,96,1)'); g.addColorStop(0.44, 'rgba(255,196,96,1)'); g.addColorStop(0.56, 'rgba(255,140,40,0.30)'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })(), false));
    LIFTNUM.lit = [0, 1].map(() => { const m = B({ map: litTex, transparent: true, depthWrite: false }); m.visible = false; return m; });
    /* the panel on the car's side wall: `x` its face, `z` its middle, `s` the way it looks (-1: from the +x wall into the car) */
    function carPanel(x, z, s) {
      const q = (mat, d, y0, y1, h) => { const X = x + s * d; quadUV(mat, [X, y0, z + s * h], [X, y0, z - s * h], [X, y1, z - s * h], [X, y1, z + s * h]); };
      q(mPlate, 0.0006, PLATE.y0, PLATE.y0 + PLATE.h, PLATE.w / 2);
      PLATE.n.forEach((t, i) => latheX(mSteel, [[0.0182, 0], [0.0182, 0.0018], [0.0172, 0.0028], [0.0152, 0.0028], [0.0152, 0.0004]], x + s * 0.0008, 0.96 + i * 0.055, z, s, 24));
      q(LIFTNUM.lit[0], 0.0046, 0.96 + 6 * 0.055 - 0.029, 0.96 + 6 * 0.055 + 0.029, 0.029); q(LIFTNUM.lit[1], 0.0046, 0.96 + 0.055 - 0.029, 0.96 + 0.055 + 0.029, 0.029);
    }
    /* THE CAR'S LAMP is a lamp: a pane with its two tubes behind it, brighter along them and dimmer to its frame. It was one flat colour, a white hole in the ceiling */
    const mCarLamp = B({ map: tex(done(THREE, (() => { const N = 256, [c, x] = wCanvas(N, N), d = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, e = Math.min(u, 1 - u, v, 1 - v), tube = Math.exp(-(((u - 0.29) / 0.115) ** 2)) + Math.exp(-(((u - 0.71) / 0.115) ** 2)), end = Math.min(1, Math.min(v, 1 - v) / 0.16), k = Math.min(1, 0.60 + 0.44 * tube * (0.55 + 0.45 * end)) * (0.80 + 0.20 * Math.min(1, e / 0.10)), o = (j * N + i) * 4, fr = e < 0.022; d.data[o] = fr ? 122 : 255 * k; d.data[o + 1] = fr ? 122 : 250 * k; d.data[o + 2] = fr ? 118 : 238 * k; d.data[o + 3] = 255; } x.putImageData(d, 0, 0); return c; })(), false)) });
    const carLamp = (x, y, z) => quadUV(mCarLamp, [x - 0.45, y, z - 0.45], [x + 0.45, y, z - 0.45], [x + 0.45, y, z + 0.45], [x - 0.45, y, z + 0.45]);
"""),
# the corridor's call buttons face the corridor
(W, "      for (const y of [1.06, 1.18]) lathe(btn, [[0.0, 0], [0.018, 0], [0.018, 0.006], [0.0, 0.008]], X + 0.66, y, zl - 0.02, 14);\n",
"""      /* (v35.0: the same two, turned to whoever waits: they lay on their backs in the wall. A ring round each, and which way it calls) */
      for (const y of [1.06, 1.18]) { const face = (mat, prof, n) => { const g = new THREE.LatheGeometry(prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy)), n); _rq.setFromAxisAngle(_rv.set(1, 0, 0), -Math.PI / 2); _rm.compose(_rv.set(X + 0.66, y, zl - 0.0205), _rq, _rs); geo(mat, g, _rm); };
        face(btn, [[0.018, 0], [0.018, 0.003], [0.0, 0.004]], 24); face(mSteelDark, [[0.0225, 0], [0.0225, 0.004], [0.0185, 0.004], [0.0185, 0]], 24);
        const up = y > 1.1 ? 1 : -1, zz = zl - 0.0250, a = [X + 0.66 + up * 0.0085, y - up * 0.0055, zz], b = [X + 0.66 - up * 0.0085, y - up * 0.0055, zz], c = [X + 0.66, y + up * 0.0085, zz]; quadUV(mWhite, a, b, c, c); }
"""),
(W, "      for (let k = 0; k < 7; k++) lathe(btn, [[0.0, 0], [0.012, 0], [0.012, 0.004], [0.0, 0.006]], X + CAR.x1 - 0.016, 0.96 + k * 0.055, cz0 + 0.35, 12);\n",
 "      carPanel(X + CAR.x1 - 0.014, cz0 + 0.35, -1);\n"),
(W, "      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32);\n",
 "      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);\n"),
# the lobby's car: the same car, its panel at his right hand as he looks out
(W, "      boxW(B({ color: 0xfff6e8 }), X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32);\n",
 "      boxW(B({ color: 0xfff6e8 }), X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);\n      rbox(mSteelDark, X + CAR.x0 + 0.008, 1.15, cz1 - 0.35, 0.012, 0.5, 0.16, 0.004); carPanel(X + CAR.x0 + 0.014, cz1 - 0.35, 1);      // (v35.0: the floors' cars have it on this side as he faces their doors)\n"),
]
