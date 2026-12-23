S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
H=S+'parts/b_worldh_hotel.js'; s=open(H,encoding='utf-8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# ---- the lift lobbies: three more windows on the sheet (its fifth row)
one("const [c, x] = wCanvas(1024, 1024), CW = 1024 / 3, CH = 256, Q = rng(55603);","const [c, x] = wCanvas(1024, 1280), CW = 1024 / 3, CH = 256, Q = rng(55603);")
one("function HVCELL(i) { return [(i % 3) / 3, Math.floor(i / 3) / 4, (i % 3 + 1) / 3, (Math.floor(i / 3) + 1) / 4]; }","function HVCELL(i) { return [(i % 3) / 3, Math.floor(i / 3) / 5, (i % 3 + 1) / 3, (Math.floor(i / 3) + 1) / 5]; }")
one("      const winT = flipped(c); winT.anisotropy = 8;\n",'''      /* (three more lobbies, so no two floors one above another are copies: one kept low for the night with a table and its lamp under a mirror, one lit with a seat between the lifts, one
         switched off, the lift's red figure and the green over the stairs left in it) */
      cell(12, () => { glass('#6e5836', '#382818'); x.fillStyle = '#2c1c10'; x.fillRect(0, CH * 0.86, CW, CH * 0.14); for (const px of [0.38, 0.86]) { blaze(CW * px, 8, 60, '255,226,176', 0.4); x.fillStyle = '#f0d8a4'; x.fillRect(CW * px - 5, 4, 10, 5); }
        x.fillStyle = '#3a2616'; x.fillRect(CW * 0.1, CH * 0.3, CW * 0.13, CH * 0.58); x.fillStyle = '#4e4a42'; x.fillRect(CW * 0.115, CH * 0.33, CW * 0.1, CH * 0.53); x.fillStyle = '#23180f'; x.fillRect(CW * 0.5, CH * 0.62, CW * 0.26, CH * 0.05); x.fillRect(CW * 0.52, CH * 0.66, CW * 0.016, CH * 0.2); x.fillRect(CW * 0.724, CH * 0.66, CW * 0.016, CH * 0.2);
        x.fillStyle = '#7d6a48'; x.fillRect(CW * 0.55, CH * 0.24, CW * 0.16, CH * 0.28); x.fillStyle = '#a08a60'; x.fillRect(CW * 0.562, CH * 0.26, CW * 0.136, CH * 0.24); blaze(CW * 0.545, CH * 0.5, 66, '255,214,150', 0.75); x.fillStyle = '#ffeec4'; x.fillRect(CW * 0.528, CH * 0.46, CW * 0.036, CH * 0.09); });
      cell(13, () => { glass('#a08a5e', '#5c4028'); x.fillStyle = '#4a2f1c'; x.fillRect(0, CH * 0.86, CW, CH * 0.14); for (const px of [0.2, 0.5, 0.8]) { blaze(CW * px, 8, 78, '255,238,200', 0.6); x.fillStyle = '#fff4d4'; x.fillRect(CW * px - 5, 4, 10, 5); }
        x.fillStyle = '#4c3020'; x.fillRect(CW * 0.06, CH * 0.3, CW * 0.13, CH * 0.58); x.fillRect(CW * 0.81, CH * 0.3, CW * 0.13, CH * 0.58); x.fillStyle = '#6f695c'; x.fillRect(CW * 0.075, CH * 0.33, CW * 0.1, CH * 0.53); x.fillRect(CW * 0.825, CH * 0.33, CW * 0.1, CH * 0.53);
        x.fillStyle = '#5a2320'; x.fillRect(CW * 0.36, CH * 0.7, CW * 0.28, CH * 0.13); x.fillStyle = '#6d2c27'; x.fillRect(CW * 0.36, CH * 0.6, CW * 0.28, CH * 0.11); for (const q of [0.27, 0.73]) { x.fillStyle = '#c9a86a'; x.fillRect(CW * q - 4, CH * 0.36, 8, 22); blaze(CW * q, CH * 0.36, 46, '255,220,160', 0.5); } });
      cell(14, () => { glass('#17150f', '#0a0a0b'); refl(0.07); blaze(CW * 0.24, CH * 0.27, 22, '255,70,50', 0.7); x.fillStyle = '#ff5a40'; x.fillRect(CW * 0.24 - 3, CH * 0.27 - 4, 6, 8); blaze(CW * 0.84, CH * 0.2, 54, '90,255,150', 0.28); x.fillStyle = '#58d88e'; x.fillRect(CW * 0.84 - 13, CH * 0.2 - 5, 26, 10); });
      const winT = flipped(c); winT.anisotropy = 8;
''')
one("const lb = HVCELL(f === 4 || f === 9 ? 5 : 11); fq(K.win, xa, xb, yb + 0.5, yb + 2.86, zc, 1, (f * 7) % 3 === 1 ? [lb[2], lb[1], lb[0], lb[3]] : lb);",
    "const [ci, fl] = [[11, 0], [12, 0], [13, 0], [14, 0], [11, 1], [12, 1], [13, 0], [11, 0], [14, 1], [12, 0], [11, 1], [13, 0], [12, 1]][f], lb = HVCELL(ci); fq(K.win, xa, xb, yb + 0.5, yb + 2.86, zc, 1, fl ? [lb[2], lb[1], lb[0], lb[3]] : lb);")
# ---- the coffee shop, a room behind its glass
s+=r'''    /* THE COFFEE SHOP beside the lobby, shut for the night (it was one flat painting, its tables a row of letters: 23 Dec 2026): a real room behind the glass, 5.7 m by 4.3 m: boards to the
       waist and a warm wall over them, a tiled floor, the counter at the back with its machine and its shelf of cups under two small lamps left on, a chalk board, four round tables, the
       chairs of two put up on them and two left as the last guests rose. Its light is worked out here once, corner by corner, from those two lamps, the strip under the shelf and the little
       the street sends in, and kept as the mesh's own colours: one drawing, no light added; over it the glass's faint picture of the street, a second */
    function cafeRoom() {
      const X0 = LOB.x - 11.9, X1 = LOB.x - 6.14, Z0 = ST.porch - 4.6, Z1 = ST.porch - 0.21, Y1 = 3.22, p = [], c = [], T = new THREE.Matrix4(), v = new THREE.Vector3(), R = rng(55620);
      const LM = [[LOB.x - 10.75, 1.98, Z0 + 1.0, 0.62], [LOB.x - 9.45, 1.98, Z0 + 1.0, 0.62]], strip = [LOB.x - 10.1, 1.86, Z0 + 0.3];
      /* what reaches a point: the two lamps, the strip under the shelf, the street through the glass, the corners' own dark */
      const lit = (q, n) => { let k = 0.045; for (const [lx, ly, lz, w] of LM) { const dx = lx - q[0], dy = ly - q[1], dz = lz - q[2], d2 = dx * dx + dy * dy + dz * dz, cs = (dx * n[0] + dy * n[1] + dz * n[2]) / Math.sqrt(d2 + 1e-4); k += w * Math.max(0, cs * 0.85 + 0.15) / (d2 + 0.32) * (dy > 0 ? 1 : 0.22); }
        { const dx = Math.max(0, Math.abs(strip[0] - q[0]) - 1.2), dy = strip[1] - q[1], dz = strip[2] - q[2], d2 = dx * dx + dy * dy + dz * dz; k += 0.10 / (d2 + 0.12) * Math.max(0.1, Math.min(1, 0.4 + 0.6 * n[2])); }
        const st = 0.10 * Math.exp(-(Z1 - q[2]) / 1.1) * (n[2] > 0 ? 1 : 0.55), ed = Math.min(q[0] - X0, X1 - q[0], q[1] + 0.02, Y1 - q[1], q[2] - Z0), ao = 0.55 + 0.45 * Math.min(1, Math.max(0, ed) / 0.35); return [(k * 1.0 + st * 0.62) * ao, (k * 0.66 + st * 0.66) * ao, (k * 0.34 + st * 0.86) * ao]; };
      const put = (q, n, a, g = 0) => { const l = g ? [g, g, g] : lit(q, n); p.push(q[0], q[1], q[2]); c.push(a[0] * l[0], a[1] * l[1], a[2] * l[2]); };
      const face = (A, a, g) => { const n = [(A[1][1] - A[0][1]) * (A[2][2] - A[0][2]) - (A[1][2] - A[0][2]) * (A[2][1] - A[0][1]), (A[1][2] - A[0][2]) * (A[2][0] - A[0][0]) - (A[1][0] - A[0][0]) * (A[2][2] - A[0][2]), (A[1][0] - A[0][0]) * (A[2][1] - A[0][1]) - (A[1][1] - A[0][1]) * (A[2][0] - A[0][0])], l = Math.hypot(...n) || 1, m = n.map(e => e / l);
        for (let i = 1; i < A.length - 1; i++) { put(A[0], m, a, g); put(A[i], m, a, g); put(A[i + 1], m, a, g); } };
      const at = (x, y, z) => { v.set(x, y, z).applyMatrix4(T); return [v.x, v.y, v.z]; };
      /* a wall, a floor: cut into cells so the light falls across it; `tint(i, j)` its boards or tiles */
      const sheet = (o, u, w, nu, nv, tint) => { const P = (i, j) => [o[0] + u[0] * i / nu + w[0] * j / nv, o[1] + u[1] * i / nu + w[1] * j / nv, o[2] + u[2] * i / nu + w[2] * j / nv]; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) face([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], tint(i, j)); };
      const box = (x, y, z, w, h, d, a, g) => { const q = (i) => at(x + (i & 1 ? w : -w) / 2, y + (i & 2 ? h : -h) / 2, z + (i & 4 ? d : -d) / 2); for (const F of [[4, 5, 7, 6], [1, 0, 2, 3], [5, 1, 3, 7], [0, 4, 6, 2], [6, 7, 3, 2], [0, 1, 5, 4]]) face(F.map(q), a, g); };
      const rod = (a, b, r, col, n = 5) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, e = d.map(k => k / l), s = Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], f = [e[1] * s[2] - e[2] * s[1], e[2] * s[0] - e[0] * s[2], e[0] * s[1] - e[1] * s[0]], fl = Math.hypot(...f), g = f.map(k => k / fl), h = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
        const P = (o, i) => { const t = i / n * Math.PI * 2; return at(...[0, 1, 2].map(k => o[k] + r * (g[k] * Math.cos(t) + h[k] * Math.sin(t)))); }; for (let i = 0; i < n; i++) face([P(a, i), P(a, i + 1), P(b, i + 1), P(b, i)], col); };
      const disc = (x, y, z, r0, r1, h, a, n = 14, g = 0) => { const P = (r, yy, i) => at(x + r * Math.cos(i / n * Math.PI * 2), yy, z - r * Math.sin(i / n * Math.PI * 2)), up = [], dn = []; for (let i = 0; i < n; i++) { face([P(r0, y, i), P(r0, y, i + 1), P(r1, y + h, i + 1), P(r1, y + h, i)], a, g); up.push(P(r1, y + h, i)); dn.push(P(r0, y, n - i)); } face(up, a, g); face(dn, a, g); };
      T.identity();
      const wood = (k) => [0.42 * k, 0.24 * k, 0.12 * k], pl = [0.86, 0.70, 0.46];
      sheet([X0, 1.12, Z0], [X1 - X0, 0, 0], [0, Y1 - 1.12, 0], 20, 8, () => pl); sheet([X0, 0, Z0], [X1 - X0, 0, 0], [0, 1.08, 0], 38, 3, (i) => wood(0.78 + 0.34 * R())); box((X0 + X1) / 2, 1.1, Z0 + 0.03, X1 - X0, 0.06, 0.06, wood(1.2));
      for (const [xx, f] of [[X0, 1], [X1, -1]]) { sheet([xx, 1.12, f > 0 ? Z1 : Z0], [0, 0, f > 0 ? Z0 - Z1 : Z1 - Z0], [0, Y1 - 1.12, 0], 14, 7, () => pl); sheet([xx, 0, f > 0 ? Z1 : Z0], [0, 0, f > 0 ? Z0 - Z1 : Z1 - Z0], [0, 1.12, 0], 28, 3, () => wood(0.78 + 0.34 * R())); }
      sheet([X0, 0.0, Z1], [X1 - X0, 0, 0], [0, 0, Z0 - Z1], 16, 12, (i, j) => (i + j) % 2 ? [0.52, 0.42, 0.30] : [0.17, 0.10, 0.07]); sheet([X0, Y1, Z0], [X1 - X0, 0, 0], [0, 0, Z1 - Z0], 12, 9, () => [0.46, 0.38, 0.28]);
      /* the counter: its boards, its top, the glass case at one end, the machine, a stack of cups; behind it the shelf with its strip, cups and jars */
      box(LOB.x - 10.1, 0.52, Z0 + 1.12, 3.1, 1.04, 0.5, wood(0.95)); for (let i = 0; i < 9; i++) box(LOB.x - 11.45 + i * 0.34, 0.52, Z0 + 1.385, 0.03, 0.96, 0.03, wood(0.5)); box(LOB.x - 10.1, 1.07, Z0 + 1.14, 3.24, 0.06, 0.66, [0.30, 0.17, 0.09]);
      box(LOB.x - 10.95, 1.30, Z0 + 1.08, 0.66, 0.40, 0.44, [0.50, 0.50, 0.52]); box(LOB.x - 10.95, 1.53, Z0 + 1.08, 0.70, 0.06, 0.46, [0.30, 0.30, 0.32]); box(LOB.x - 10.95, 1.24, Z0 + 1.31, 0.52, 0.16, 0.05, [0.12, 0.12, 0.13]); for (const dx of [-0.16, 0.16]) disc(LOB.x - 10.95 + dx, 1.56, Z0 + 1.1, 0.045, 0.05, 0.09, [0.8, 0.76, 0.68], 8);
      box(LOB.x - 9.05, 1.27, Z0 + 1.12, 0.8, 0.02, 0.42, [0.5, 0.42, 0.3]); for (const dx of [-0.4, 0.4]) box(LOB.x - 9.05 + dx, 1.28, Z0 + 1.12, 0.02, 0.36, 0.42, [0.35, 0.30, 0.24]); box(LOB.x - 9.05, 1.46, Z0 + 1.12, 0.84, 0.025, 0.46, [0.35, 0.30, 0.24]); for (let i = 0; i < 5; i++) disc(LOB.x - 9.36 + i * 0.155, 1.28, Z0 + 1.12, 0.055, 0.045, 0.06, [0.62, 0.36 + 0.1 * R(), 0.16], 7);
      for (const [yy, dp] of [[1.88, 0.24], [2.26, 0.24]]) box(LOB.x - 10.1, yy, Z0 + 0.13, 3.0, 0.035, dp, wood(1.05)); box(LOB.x - 10.1, 1.855, Z0 + 0.22, 2.6, 0.012, 0.03, [1.0, 0.74, 0.40], 1.3);
      for (const yy of [1.9, 2.28]) for (let i = 0; i < 13; i++) { if (R() < 0.18) continue; const q = R(); disc(LOB.x - 11.45 + i * 0.226, yy, Z0 + 0.13, 0.04 + 0.02 * q, 0.045 + 0.02 * q, 0.08 + 0.13 * q, q < 0.45 ? [0.82, 0.78, 0.70] : q < 0.7 ? [0.36, 0.20, 0.10] : [0.24, 0.30, 0.22], 7); }
      /* the two lamps left on: a cord, an enamel shade, the bulb */
      for (const [lx, ly, lz] of LM) { rod([lx, ly + 0.12, lz], [lx, Y1, lz], 0.006, [0.05, 0.05, 0.05], 4); disc(lx, ly + 0.0, lz, 0.17, 0.05, 0.14, [0.10, 0.09, 0.08], 14); disc(lx, ly - 0.012, lz, 0.12, 0.12, 0.012, [1.0, 0.76, 0.42], 12, 1.5); }
      /* the chalk board, its lines */
      box(LOB.x - 7.35, 1.98, Z0 + 0.03, 1.5, 1.0, 0.04, wood(0.7)); box(LOB.x - 7.35, 1.98, Z0 + 0.055, 1.4, 0.9, 0.012, [0.08, 0.09, 0.08]); for (let i = 0; i < 7; i++) { const w = 0.4 + 0.45 * R(); box(LOB.x - 7.94 + w / 2, 2.3 - i * 0.105, Z0 + 0.063, w, 0.022, 0.004, [0.7, 0.68, 0.6]); if (i) box(LOB.x - 6.86, 2.3 - i * 0.105, Z0 + 0.063, 0.14, 0.022, 0.004, [0.7, 0.68, 0.6]); }
      /* tables and chairs */
      const chair = () => { const k = wood(0.62); disc(0, 0.43, 0, 0.2, 0.2, 0.03, wood(0.85), 12); for (const [a, b] of [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]]) rod([a * 1.35, 0, b * 1.35], [a, 0.44, b], 0.014, k);
        let q = [-0.17, 0.44, 0.11]; for (let i = 1; i <= 8; i++) { const t = i / 8 * Math.PI, w = [-0.17 * Math.cos(t), 0.44 + 0.44 * Math.pow(Math.sin(t), 0.62), 0.11 + 0.07 * Math.sin(t)]; rod(q, w, 0.013, k, 4); q = w; } for (const dx of [-0.06, 0.06]) rod([dx, 0.45, 0.13], [dx * 1.1, 0.83, 0.17], 0.009, k, 4);
        for (const [a, b] of [[[-0.15, 0.2, -0.15], [0.15, 0.2, -0.15]], [[-0.15, 0.2, 0.15], [0.15, 0.2, 0.15]]]) rod(a, b, 0.008, k, 4); };
      const stand = (x, y, z, ry, over) => { T.makeRotationY(ry); if (over) T.multiply(new THREE.Matrix4().makeRotationX(Math.PI)); T.setPosition(x, y, z); chair(); T.identity(); };
      for (const [tx, tz, up] of [[-10.35, 1.15, 1], [-8.15, 0.95, 0], [-9.3, 2.15, 0], [-7.25, 2.1, 1]]) { const x = LOB.x + tx, z = Z1 - tz + 0.1; disc(x, 0.71, z, 0.36, 0.37, 0.03, wood(1.05), 18); rod([x, 0.03, z], [x, 0.71, z], 0.028, [0.10, 0.10, 0.10], 6); disc(x, 0, z, 0.22, 0.05, 0.05, [0.09, 0.09, 0.09], 12);
        if (up) { stand(x - 0.13, 1.20, z + 0.04, 0.5, true); stand(x + 0.17, 1.20, z - 0.1, 3.4, true); } else { stand(x - 0.55, 0, z + 0.12, -1.75, false); stand(x + 0.5, 0, z - 0.24, 1.2, false); disc(x + 0.08, 0.74, z, 0.03, 0.035, 0.07, [0.8, 0.76, 0.68], 7); } }
      const g = new THREE.BufferGeometry(); owned.push(g); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeBoundingSphere();
      const q = new THREE.Mesh(g, B({ vertexColors: true })); q.name = "the hotel's coffee shop, shut for the night"; q.matrixAutoUpdate = false; gL.add(q);
      /* the street in its glass: the far side's lights and signs drawn out soft, faint */
      const [gc, gx] = wCanvas(256, 160), Q = rng(55621); gx.fillStyle = '#000'; gx.fillRect(0, 0, 256, 160); const sk = gx.createLinearGradient(0, 0, 0, 160); sk.addColorStop(0, 'rgba(70,58,52,0.55)'); sk.addColorStop(0.5, 'rgba(24,20,20,0.3)'); sk.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = sk; gx.fillRect(0, 0, 256, 160);
      for (const [px, py, r, col] of [[34, 60, 30, '190,120,255'], [74, 96, 26, '255,214,150'], [120, 52, 22, '110,220,255'], [150, 100, 34, '255,196,120'], [196, 64, 26, '255,110,90'], [232, 94, 30, '190,255,220']]) { const k = gx.createRadialGradient(px, py, 1, px, py, r); k.addColorStop(0, 'rgba(' + col + ',0.5)'); k.addColorStop(1, 'rgba(' + col + ',0)'); gx.fillStyle = k; gx.fillRect(px - r * 0.6, py - r, r * 1.2, r * 2); }
      const mr = new THREE.MeshBasicMaterial({ map: flipped(gc), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(mr); const pg = new THREE.PlaneGeometry(CAFEWIN.x1 - CAFEWIN.x0, CAFEWIN.y1 - CAFEWIN.y0); owned.push(pg); { const uv = pg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); }
      const gm = new THREE.Mesh(pg, mr); gm.name = "the street in the coffee shop's glass"; gm.position.set((CAFEWIN.x0 + CAFEWIN.x1) / 2, (CAFEWIN.y0 + CAFEWIN.y1) / 2, ST.porch - 0.185); gm.renderOrder = 2; gL.add(gm); pools.push({ q: gm, m: mr, o0: 0.22, look: 'street' });
      return p.length / 9; }
'''
one("      const K = hvKit(), zf = ST.porch, y0 = GY_DRIVE, L = K.L;\n","      const K = hvKit(), zf = ST.porch, y0 = GY_DRIVE, L = K.L; cafeRoom();\n")
one("sx > 0 ? 0.07 : 0.05, sx > 0 ? 0.045 : 0.04, 0.02]); }","sx > 0 ? 0.07 : 0.03, sx > 0 ? 0.045 : 0.021, sx > 0 ? 0.02 : 0.011]); }")
one("the\n       coffee shop's window set back in its opening between bronze bars under a thin hood;" if "the\n       coffee shop's window set back" in s else "coffee shop's window set back in its opening between bronze bars under a thin hood;","coffee shop's window set back in its opening between bronze bars under a thin hood, a real room behind it (cafeRoom);")
open(H,'w',encoding='utf-8').write(s)
B_=S+'parts/b_world.js'; b=open(B_,encoding='utf-8').read()
def two(a,c):
    global b
    assert b.count(a)==1,(b.count(a),a[:120]); b=b.replace(a,c)
i=b.index("    quadUV(mShopGlow, [CAFEWIN.x0"); j=b.index("\n",i)+1; b=b[:i]+b[j:]
two("ST.porch + 1.4, 4.6, 2.6, 0xffd8a0, 0.16, { parent: gL, look: 'street' });","ST.porch + 1.4, 4.6, 2.6, 0xffd8a0, 0.07, { parent: gL, look: 'street' });      // (the coffee shop is shut: cafeRoom, b_worldh_hotel.js)")
i=b.index("    const mShopGlow = B("); j=b.index("\n",i)+1; print('gone:',b[i:j].strip()[:120]); b=b[:i]+b[j:]
i=b.index("    function wShopGlow("); d=0;k=i
while True:
    ch=b[k]
    if ch=='{': d+=1
    elif ch=='}':
        d-=1
        if d==0: break
    k+=1
print('gone fn lines:', b[i:k].count('\n')+1, '| before:', repr(b[i-330:i][-330:])); b=b[:i]+b[k+2:]
open(B_,'w',encoding='utf-8').write(b); print('left', b.count('mShopGlow'), b.count('wShopGlow'))
