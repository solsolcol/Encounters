# ---- THE SLABS THEMSELVES
i = F[W].index("    function wStone(seed) {\n"); j = F[W].index("      return c;\n    }\n", i) + len("      return c;\n    }\n")
F[W] = F[W][:i] + """    /* (25 Dec 2026, a judge of the lobby's mornings: "each slab a little wider than a door leaf", "a thin wandering line that reads as a crack") SLABS OF SIXTY CENTIMETRES, as a small hotel of the 1990s has them, four by four in 2.4 m; a vein is a soft shade laid three times over, never a line; and the stone has its grain */
    function wStone(seed) {
      const N = 1024, S = N / 4, [c, x] = wCanvas(N, N), r = rng(seed);
      x.fillStyle = '#8e806c'; x.fillRect(0, 0, N, N); x.lineJoin = x.lineCap = 'round';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.95 + r() * 0.08, X0 = i * S, Y0 = j * S;
        x.save(); x.beginPath(); x.rect(X0 + 1, Y0 + 1, S - 2, S - 2); x.clip();
        x.fillStyle = `rgb(${(214 * k) | 0},${(202 * k) | 0},${(184 * k) | 0})`; x.fillRect(X0, Y0, S, S);
        for (let v = 0; v < 3; v++) { let px = X0 + r() * S, py = Y0 + r() * S; const a0 = r() * Math.PI, P = [[px, py]]; for (let s = 0; s < 14; s++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 16; py += Math.sin(a) * 16; P.push([px, py]); }
          for (const [w, o] of [[24, 0.022], [13, 0.028], [5, 0.034]]) { x.strokeStyle = `rgba(140,118,96,${o})`; x.lineWidth = w; x.beginPath(); P.forEach(([a, b], n) => (n ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); } }
        for (let g = 0; g < 900; g++) { const z = 1 + r() * 2.2, o = 0.05 + 0.1 * r(); x.fillStyle = r() < 0.55 ? `rgba(120,102,84,${o})` : `rgba(246,238,224,${o})`; x.fillRect(X0 + r() * S, Y0 + r() * S, z, z); }
        x.restore(); }
      wSpots(x, N, N, r, 50, 0.012, 60, 220);
      return c;
    }
""" + F[W][j:]
# ---- THE BALL OF LIGHT UNDER EACH CEILING LAMP: gone, by day and by night
i = F[W].index("        glow(x, y - 0.112, z, 0.21, 0xfff0d8, 0.42, 'lobby', gLin);"); j = F[W].index("\n", i)
F[W] = F[W][:i] + "/* (25 Dec 2026: the card of light that hung 11 cm under each of these lamps is gone, by day and by night: from across the room it was a white ball in the air under every one of them. A lamp's own bloom is the finishing pass's) */" + F[W][j:]
# ---- THE FRONT: a frame round its panes, and what tells a pane from nothing
put(W, "    for (const xx of [LB.x0 + 0.05, LOB.x - 1.0, LOB.x + 1.0, LB.x1 - 0.05]) boxW(mSteelDark, xx, LB.h / 2, LB.z1, 0.08, LB.h, 0.08);\n", """    for (const xx of [LB.x0 + 0.05, LOB.x - 1.0, LOB.x + 1.0, LB.x1 - 0.05]) boxW(mSteelDark, xx, LB.h / 2, LB.z1, 0.08, LB.h, 0.08);
    /* (25 Dec 2026, a judge of the morning's pictures: "the front has no glass": four posts whose tops just ended, brass pulls hanging in the air) ITS FRAME: a head along the ceiling, a sill either side of the doors and never across them, the rail at the doors' height carried on to both walls, a mullion in the middle of each side.
       AND WHAT TELLS A CLEAR PANE FROM NOTHING: a row of small frosted squares at breast height, as on any glass one could walk into, on the doors' leaves too, so their pulls hang on something; the green of its cut edges and the lit lobby given back in it, faintly (FGLASS, below) */
    boxW(mSteelDark, LOB.x, LB.h - 0.045, LB.z1, LB.x1 - LB.x0, 0.09, 0.085);
    for (const sd of [-1, 1]) { const cx = LOB.x + sd * 3.5; boxW(mSteelDark, cx, 0.045, LB.z1, 4.96, 0.09, 0.085); boxW(mSteelDark, cx, 2.42, LB.z1, 4.96, 0.05, 0.07); boxW(mSteelDark, cx, LB.h / 2, LB.z1, 0.05, LB.h, 0.075); }
    const [frostC, frostX] = wCanvas(64, 64); frostX.fillStyle = '#ffffff'; frostX.fillRect(18, 18, 28, 28);
    const mFrost = M({ map: wPic(frostC, 0.12, 0.12), color: 0xd4deda, emissive: 0x9aa6a2, emissiveIntensity: 0.05, roughness: 0.95, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
    vquadZ(mFrost, LB.z1, LB.x0 + 0.09, LOB.x - 1.04, 1.08, 1.20, -1); vquadZ(mFrost, LB.z1, LOB.x + 1.04, LB.x1 - 0.09, 1.08, 1.20, -1);
""")
put(W, "        boxW(mSteelDark, LOB.x + sd * 0.025, 1.2, ST.porch + 0.02, 0.05, 2.4, 0.05, 63);\n        bar(mBrass, [LOB.x + sd * 0.12, 0.8, ST.porch + 0.06], [LOB.x + sd * 0.12, 1.5, ST.porch + 0.06], 0.014, 8);\n",
"""        boxW(mSteelDark, LOB.x + sd * 0.025, 1.2, ST.porch + 0.02, 0.05, 2.4, 0.05, 63);
        /* (25 Dec 2026: a leaf is a frame round its glass: its foot, its head, its other stile; its pull stands on two brackets) */
        boxW(mSteelDark, LOB.x + sd * 0.49, 0.05, ST.porch + 0.02, 0.96, 0.10, 0.045, 63); boxW(mSteelDark, LOB.x + sd * 0.49, 2.375, ST.porch + 0.02, 0.96, 0.05, 0.045, 63); boxW(mSteelDark, LOB.x + sd * 0.955, 1.2, ST.porch + 0.02, 0.045, 2.4, 0.046, 63);
        vquadZ(mFrost, ST.porch + 0.03, LOB.x + Math.min(sd * 0.05, sd * 0.93), LOB.x + Math.max(sd * 0.05, sd * 0.93), 1.08, 1.20, -1); g.add(glassPane([[LOB.x + Math.min(sd * 0.05, sd * 0.93), LOB.x + Math.max(sd * 0.05, sd * 0.93), 0.10, 2.35]], ST.porch + 0.024));
        for (const y of [0.92, 1.38]) bar(mBrass, [LOB.x + sd * 0.12, y, ST.porch + 0.06], [LOB.x + sd * 0.046, y, ST.porch + 0.034], 0.008, 6);
        bar(mBrass, [LOB.x + sd * 0.12, 0.8, ST.porch + 0.06], [LOB.x + sd * 0.12, 1.5, ST.porch + 0.06], 0.014, 8);
""")
# the pane's own shine, made where the street's builders already stand (before the doors' leaves are)
put(W, "    /* the porch: its fascia with a brass line, the soffit's lit discs over the pools, the doors' steel frames, the doorman's\n", """    /* THE FRONT'S OWN SHINE, for whoever looks out through it (25 Dec 2026): a pane gives back the lobby behind the lens, the lit cove round its ceiling, the lamps in it, the walls' sconces over the dark boards, by how much glass gives back at that angle; and its cut edge is green. Light added and nothing else, so it needs no order among what is seen through it; from outside there is none of it */
    const FGLASS = { u: { uR: { value: new THREE.Vector4(LOB.x, LB.z0, (LB.x1 - LB.x0) / 2, LB.h) }, uK: { value: new THREE.Vector2(0.10, 0.30) } }, m: null };
    function glassPane(L, z) {
      if (!FGLASS.m) { FGLASS.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: FGLASS.u,
        vertexShader: 'attribute vec2 aE; varying vec3 vW; varying vec2 vE;\\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vE = aE; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['#include <common>', 'varying vec3 vW; varying vec2 vE; uniform vec4 uR; uniform vec2 uK;',
          'void main() { vec3 v = normalize(vW - cameraPosition); if (v.z < 0.02) discard; float F = 0.05 + 0.95 * pow(1.0 - v.z, 5.0); vec3 r = vec3(v.x, v.y, -v.z), p = vec3(vW.x - uR.x, vW.y, vW.z - uR.y), o;',
          '  float tb = p.z / max(-r.z, 1e-3), ts = ((r.x > 0.0 ? uR.z : -uR.z) - p.x) / (abs(r.x) < 1e-4 ? 1e-4 : r.x), tc = r.y > 1e-3 ? (uR.w - p.y) / r.y : 1e4; vec3 h = p + r * min(tb, min(ts, tc));',
          '  if (tc < tb && tc < ts) { float e = min(uR.z - 0.75 - abs(h.x), h.z - 0.75), l = min(length(vec2(abs(h.x) - 3.0, h.z - 4.0)), min(length(vec2(abs(h.x) - 3.0, h.z - 8.5)), length(vec2(h.x, h.z - 6.0)))); o = e > 0.0 ? vec3(1.0, 0.80, 0.55) * (0.06 + 0.8 * exp(-e / 0.4)) : vec3(0.16, 0.13, 0.10); o += vec3(2.4, 2.1, 1.7) * (1.0 - smoothstep(0.07, 0.12, l)); }',
          '  else { vec2 s = vec2(tb < ts ? abs(h.x) - 2.2 : min(abs(h.z - 3.9), abs(h.z - 7.8)), h.y - 2.12); o = mix(vec3(0.02, 0.008, 0.006), vec3(0.19, 0.15, 0.10), smoothstep(0.93, 0.98, h.y)); if (tb < ts || r.x > 0.0) o += vec3(1.0, 0.78, 0.48) * (0.5 * exp(-dot(s, s) / 0.3) + 1.6 * (1.0 - smoothstep(0.09, 0.14, length(s)))); }',
          '  gl_FragColor = vec4(o * F * uK.x + vec3(0.03, 0.10, 0.07) * uK.y * (1.0 - smoothstep(0.007, 0.014, min(vE.x, vE.y))), 1.0);', '  #include <tonemapping_fragment>', '  #include <colorspace_fragment>', '}'].join('\\n') }); mats.push(FGLASS.m); }
      const P = [], E = [], I = []; for (const [x0, x1, y0, y1] of L) { const n = P.length / 3, w = x1 - x0; P.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z); E.push(0, w, w, 0, w, 0, 0, w); I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aE', new THREE.Float32BufferAttribute(E, 2)); g.setIndex(I); owned.push(g); const q = new THREE.Mesh(g, FGLASS.m); q.name = "the shine of the lobby's front"; q.renderOrder = 3; return q; }
    { const L = [[LOB.x - 0.96, LOB.x + 0.96, 2.445, LB.h - 0.09]]; for (const sd of [-1, 1]) for (const [a, b] of [[1.04, 3.475], [3.525, 5.91]]) for (const [y0, y1] of [[0.09, 2.395], [2.445, LB.h - 0.09]]) L.push([LOB.x + Math.min(sd * a, sd * b), LOB.x + Math.max(sd * a, sd * b), y0, y1]); gLin.add(glassPane(L, LB.z1 - 0.004)); }
    /* the porch: its fascia with a brass line, the soffit's lit discs over the pools, the doors' steel frames, the doorman's
""")
put(W, "MGLASS.mesh.visible = mornNew; if (mornNew) {", "MGLASS.mesh.visible = mornNew; mFrost.emissiveIntensity = mornNew ? 0.6 : 0.05; FGLASS.u.uK.value.set(mornNew ? 0.16 : 0.10, mornNew ? 0.8 : 0.30); if (mornNew) {")
# ---- HER CHAIR IS IN THE PICTURE
Y = 'c_yfilm.js'
put(Y, "creeps(tu0, Math.max(T.end, tu1 + 0.1), 'dawn', [LX + 5.36, 1.40, LZ - 3.80], [TOD[0] - 0.6, 1.10, TOD[2]], [58, 45], [LX + 5.28, 1.38, LZ - 3.66], [TOD[0] - 0.6, 1.16, TOD[2]], [55, 43], { p: [null, [TOD[0] + 0.3, 1.02, TOD[2]], null, [TOD[0] + 0.3, 1.08, TOD[2]]] }); }",
 "creeps(tu0, Math.max(T.end, tu1 + 0.1), 'dawn', [LX + 5.42, 1.42, LZ - 4.20], [TOD[0] - 0.08, 0.45, LZ + 3.86], [58, 49], [LX + 5.37, 1.41, LZ - 4.10], [TOD[0] - 0.08, 0.47, LZ + 3.86], [55.5, 47.5], { p: [null, [TOD[0] + 0.3, 0.90, TOD[2]], null, [TOD[0] + 0.3, 0.94, TOD[2]]] }); }      // (25 Dec 2026, a judge: \"she sits on nothing\": her low chair's back stood just under the picture's foot. The lens four tenths of a metre further back and looking lower, so she sinks into it; on a desktop turned a little to the wall side, the end of the other sofa nearly out of it)")
