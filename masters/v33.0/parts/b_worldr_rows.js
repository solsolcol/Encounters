    /* ================================================================ WHAT ELSE STANDS IN THE TWO ROWS (R156, 23 Dec 2026: "You didnt even improve the buildings itself.")
       The rows were one kind of house for 400 m either way. Here are the others a Bangkok road has among its shophouses (docs/research/V33.0-BUILDINGS.md), each built, none a picture: an apartment
       block with its balconies out over the pavement, an old office with bands of windows and a lit lobby, a pair of two-storey timber houses under one tiled roof, and a lane running back between two
       side walls. Each takes the place of so many houses of the row, so walls meet and floor lines hold; where the opening's lens goes by (x -138 to 0) or looks ahead (docs: SPEC55's places clear of
       the lamps, poles, stalls, bikes and walkers of the street). And every side wall that shows where one house stands taller than the next (they were open holes from the street and from the rooms).
       Everything here is a function: it runs when the rows are built (b_world.js shopRow), after the street's materials stand. */
    function specsOf(f) {                                                 // f: 1 the hotel's side (near), -1 the far side; c its middle from the porch, n how many houses wide
      return [{ f: 1, c: -118, n: 2, k: 'timber', seed: 7101, sign: 2 }, { f: 1, c: -92, n: 4, k: 'apt', st: 7, seed: 7102, paint: 4, bays: ['shut', 'ent', 'noodle', 'gold'] },
              { f: 1, c: 62, n: 3, k: 'office', st: 6, seed: 7103, sign: 9 }, { f: -1, c: -100, n: 2, k: 'timber', seed: 7104, sign: 13 }, { f: -1, c: -70, n: 3, k: 'office', st: 7, seed: 7105, sign: 12 },
              { f: -1, c: -44, n: 1, k: 'lane', seed: 7106 }, { f: -1, c: 40, n: 4, k: 'apt', st: 6, seed: 7107, paint: 0, bays: ['noodle', 'shut', 'ent', 'gate'] }].filter(q => q.f === f); }
    function specBuild(q, u0, u1, zf, f, base) { return (q.k === 'apt' ? aptBlock : q.k === 'office' ? officeBlock : q.k === 'timber' ? timberPair : laneGap)(q, u0, u1, zf, f, base); }
    function rowMats() { if (WALL55.m) return WALL55.m;
      /* old teak boards laid across, silvered and stained; the same stood up as folding doors, their green paint worn; clay tiles in rows, mossed and patched */
      const boards = (seed, up, tone) => { const R = rng(seed), W = 512, [c, x] = wCanvas(W, W); x.fillStyle = `rgb(${tone.join(',')})`; x.fillRect(0, 0, W, W);
        for (let i = 0; i < 8; i++) { const k = 0.72 + R() * 0.5, y = i * 64; x.fillStyle = `rgb(${tone.map(v => Math.round(v * k)).join(',')})`; x.fillRect(0, y, W, 62); x.fillStyle = 'rgba(8,6,4,0.85)'; x.fillRect(0, y + 61, W, 3);
          for (let g = 0; g < 26; g++) { x.fillStyle = `rgba(${R() < 0.55 ? '20,14,8' : '196,186,170'},${0.04 + R() * 0.1})`; x.fillRect(R() * W, y + R() * 60, 40 + R() * 260, 1 + R() * 2); } }
        for (let i = 0; i < 16; i++) { const px = R() * W, w = 8 + R() * 40, g = x.createLinearGradient(0, 0, 0, W); g.addColorStop(0, `rgba(10,8,6,${0.1 + R() * 0.25})`); g.addColorStop(1, 'rgba(10,8,6,0)'); x.fillStyle = g; x.fillRect(px, 0, w, W); }
        if (!up) return c; const [c2, x2] = wCanvas(W, W); x2.translate(W, 0); x2.rotate(Math.PI / 2); x2.drawImage(c, 0, 0); return c2; };
      const tiles = (seed) => { const R = rng(seed), W = 512, [c, x] = wCanvas(W, W); x.fillStyle = '#2c1c16'; x.fillRect(0, 0, W, W);
        for (let j = 0; j < 16; j++) for (let i = -1; i < 17; i++) { const k = 0.7 + R() * 0.5, ox = (j % 2) * 16; x.fillStyle = `rgb(${Math.round(104 * k)},${Math.round(62 * k)},${Math.round(46 * k)})`; x.fillRect(i * 32 + ox + 1, j * 32 + 1, 30, 28);
          x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(i * 32 + ox + 1, j * 32 + 25, 30, 4); }
        for (let i = 0; i < 30; i++) { const px = R() * W, py = R() * W, r = 20 + R() * 70, g = x.createRadialGradient(px, py, 0, px, py, r), a = 0.12 + R() * 0.25; g.addColorStop(0, R() < 0.5 ? `rgba(28,30,20,${a})` : `rgba(12,10,8,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
        return c; };
      const em = (c) => ({ color: c, emissive: new THREE.Color(c).multiplyScalar(0.05) });
      const K = WALL55.m = { tile: wallHook(M({ map: plasterMap, roughness: 0.7, ...em(0xa3b2aa) })), conc: wallHook(M({ map: plasterMap, roughness: 0.93, ...em(0xaaa59a) })),
        roof: wallHook(M({ map: plasterMap, roughness: 0.96, ...em(0x6c6860) }), 1), timber: wallHook(M({ map: wPic(boards(7201, false, [92, 70, 50]), 1.6, 1.6), roughness: 0.88, emissive: 0x070504 }), 1),
        door: wallHook(M({ map: wPic(boards(7202, true, [74, 88, 76]), 1.6, 1.6), roughness: 0.82, emissive: 0x050605 }), 1), tiles: wallHook(M({ map: wPic(tiles(7203), 2.6, 2.6), roughness: 0.9, emissive: 0x060403 }), 1),
        leaf: wallHook(M({ map: winMap, roughness: 0.8, side: THREE.DoubleSide }), 1), warm: B({ map: poolTex, color: 0xffc27a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
        cool: B({ map: poolTex, color: 0xbfe0ff, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }) };
      return K; }
    /* A SIDE WALL that shows (nx: which way it looks): its paint and weather, a drain pipe, a small barred window or two, now and then a machine; `lane`: it is the lane's own wall, from the ground up */
    function sideWall(mat, X, zf, f, y0, y1, nx, lane) {
      const R = rng(((Math.abs(X) * 37 + zf) | 0) + 7300), D = 12, zb = zf - f * D, z0 = Math.min(zf, zb), z1 = Math.max(zf, zb), h = y1 - y0, U = [0, 0, 1, 1];
      vquadX(mat, X, z0, z1, y0, y1, nx); boxW(mat, X - nx * 0.08, y1 + 0.03, (z0 + z1) / 2, 0.24, 0.09, D, 63);
      const face = (m, off, za, zc, ya, yb, r) => nx > 0 ? quadPart(m, [X + off, ya, zc], [X + off, ya, za], [X + off, yb, za], [X + off, yb, zc], r) : quadPart(m, [X - off, ya, za], [X - off, ya, zc], [X - off, yb, zc], [X - off, yb, za], r);
      for (let i = lane ? 4 : 2; i--;) { const zc = zf - f * (0.8 + R() * (D - 2.6)), w = 0.7 + R() * 1.1; face(mStreak, 0.007, zc - w / 2, zc + w / 2, y1 - Math.min(h - 0.05, 1.2 + R() * 2.6), y1 - 0.02, U); }
      if (h > 1.2) { const pz = zf - f * (0.9 + R() * 1.6); bar(mACBody, [X + nx * 0.08, y0 + 0.05, pz], [X + nx * 0.08, y1 - 0.12, pz], 0.045, 7); }
      if (h > 2.4) for (let y = y1 - 2.35; y > y0 + 0.5; y -= SHOPH.st) for (let q = 0; q < (lane ? 2 : 1); q++) if (R() < 0.6) {
        const zc = zf - f * (lane ? 1.8 + q * 4.4 + R() * 3 : 2.6 + R() * 6), on = R() < (lane ? 0.4 : 0.28); if (on) face(mRoom, 0.012, zc - 0.36, zc + 0.36, y, y + 0.8, roomCell(zc, zc + 0.72, 0.8, y)); else face(mWinDark, 0.012, zc - 0.36, zc + 0.36, y, y + 0.8, WINCELL(4));
        face(mGrille, 0.05, zc - 0.39, zc + 0.39, y - 0.03, y + 0.83, GRILLE(4)); boxW(mat, X + nx * 0.05, y - 0.07, zc, 0.12, 0.08, 0.9, 63);
        if (R() < 0.4) { const az = zc + f * 1.15, ay = y + 0.35; rbox(mACBody, X + nx * 0.2, ay, az, 0.28, 0.52, 0.78, 0.02); face(mACFront, 0.341, az - 0.37, az + 0.37, ay - 0.24, ay + 0.24, U); face(mStreak, 0.013, az - 0.14, az + 0.14, Math.max(y0 + 0.05, ay - 1.7), ay - 0.27, U); } } }
    function rowSides(cols, zf, f) { for (let i = 1; i < cols.length; i++) { const a = cols[i - 1], b = cols[i], x = b[0]; if (Math.abs(a[1] - x) > 0.05) continue;
      if (a[2] > b[2] + 0.3) sideWall(a[3], x, zf, f, b[2], a[2] + 0.45, 1, b[4] === 'lane'); else if (b[2] > a[2] + 0.3) sideWall(b[3], x, zf, f, a[2], b[2] + 0.45, -1, a[4] === 'lane'); } }
    /* (a shop's front in the opening a0 to a1 under y sh: shuttered, gated, or open late; as the row's own houses have theirs) */
    function bayFront(kind, a0, a1, base, sh, zf, f, sign) { const Z = (d) => zf + f * d, rec = Z(-0.25), mx = (a0 + a1) / 2, FB = f > 0 ? 61 : 62;
      if (kind === 'gate') { vquadZ(mShopDark, rec, a0, a1, base, sh, f); vquadZ(mGate, Z(-0.08), a0, a1, base, sh - 0.05, f); boxW(mCable, mx, sh - 0.04, Z(-0.08), a1 - a0, 0.08, 0.06, 63); }
      else if (kind === 'noodle') { fq(mShopIn, a0, a1, base, base + 1.7, rec, f, SHOPIN.noodle); vquadZ(mRollGrey, Z(-0.23), a0, a1, base + 1.7, sh - 0.12, f); boxW(mACBody, mx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB); boxW(mCable, mx, base + 1.72, Z(-0.22), a1 - a0, 0.05, 0.04, 63);
        boxW(mTube, mx, base + 1.65, Z(-0.24), a1 - a0 - 0.4, 0.03, 0.01, 63); pool(mx, base + 0.006, Z(1.4), a1 - a0, 2.4, 0xffe2b0, 0.24, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.0, Z(0.3), Math.min(2.0, (a1 - a0) * 0.5), 0xffe2b0, 0.24);
        STREETGLOW.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.80, 0.62, 0.40] }); WALL55.shops.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.80, 0.62, 0.40] }); }
      else { vquadZ(kind === 'gold' ? mRollGold : mRollGrey, rec, a0, a1, base, sh - 0.12, f); boxW(mACBody, mx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB); boxW(mCable, mx, base + 0.04, Z(-0.24), a1 - a0, 0.08, 0.03, FB); }
      if (sign != null) { boxW(mACBody, mx, sh + 0.38, Z(0.016), a1 - a0 - 0.2, 0.64, 0.03, FB); fq(kind === 'noodle' ? mSignLit : mSignDim, a0 + 0.12, a1 - 0.12, sh + 0.08, sh + 0.68, Z(0.035), f, SIGNCELL(sign)); } }
    /* (a flat roof's things: the slab, the stair's head, two tanks on their stand, aerials) */
    function roofKit(mat, u0, u1, zf, f, top, R, out = 0) { const K = rowMats(), Z = (d) => zf + f * d, w = u1 - u0, sx = u0 + w * (0.3 + 0.4 * R()), tx = sx + (sx < (u0 + u1) / 2 ? 1 : -1) * w * 0.32;
      orientQ(K.roof, [u0, top + 0.02, Z(-12)], [u1, top + 0.02, Z(-12)], [u1, top + 0.02, Z(out)], [u0, top + 0.02, Z(out)], true);
      boxW(mat, sx, top + 1.35, Z(-6.2), 3.2, 2.7, 4.2, 31); boxW(K.conc, sx, top + 2.76, Z(-6.2), 3.6, 0.12, 4.6, 63); fq(mWinDark, sx - 0.45, sx + 0.45, top + 0.05, top + 2.05, Z(-4.09), f, WINCELL(1));
      for (const dx of [-0.75, 0.75]) lathe(mTank, [[0.0, 0], [0.62, 0], [0.63, 0.05], [0.63, 1.35], [0.55, 1.5], [0.12, 1.58], [0.0, 1.6]], tx + dx, top + 0.75, Z(-7.0), 16);
      for (const lx of [-1.3, 1.3]) for (const lz of [-0.6, 0.6]) bar(mSteelDark, [tx + lx, top, Z(-7.0) + lz], [tx + lx, top + 0.75, Z(-7.0) + lz], 0.035, 4); boxW(mSteelDark, tx, top + 0.72, Z(-7.0), 2.9, 0.06, 1.4, 63);
      for (let i = 0; i < 2; i++) { const mx = u0 + 0.8 + R() * (w - 1.6), mz = Z(-1.6 - R() * 2); bar(mSteelDark, [mx, top, mz], [mx, top + 3.4, mz], 0.02, 4); for (let q = 0; q < 3; q++) bar(mSteelDark, [mx - 0.5 + q * 0.08, top + 2.3 + q * 0.35, mz], [mx + 0.5 - q * 0.08, top + 2.3 + q * 0.35, mz], 0.008, 4); } }
    /* THE APARTMENT BLOCK: four bays under six or seven storeys; every flat its balcony out over the pavement between two fins, its door and window behind, its machine under the slab above, its washing;
       some caged, a few lit by their own tube; on the ground a lit entrance between shut shops */
    function aptBlock(q, u0, u1, zf, f, base) {
      const K = rowMats(), R = rng(q.seed), P = PAINTS[q.paint], gf = SHOPH.gf, st = SHOPH.st, n = q.st, w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, nb = q.bays.length, bw = w / nb, FB = f > 0 ? 61 : 62;
      const top = base + gf + (n - 1) * st, BD = 1.2, sh = base + 3.0;
      vquadZ(P, Z(0), u0, u1, sh, base + gf, f); vquadZ(P, Z(0), u0, u1, base + gf, top, f);
      for (let b = 0; b <= nb; b++) boxW(P, Math.min(u1 - 0.17, Math.max(u0 + 0.17, u0 + b * bw)), base + 1.5, Z(-0.1), 0.34, 3.0, 0.44, FB);
      q.bays.forEach((kind, b) => { const a0 = u0 + b * bw + (b ? 0.17 : 0.34), a1 = u0 + (b + 1) * bw - (b < nb - 1 ? 0.17 : 0.34), mx = (a0 + a1) / 2;
        if (kind !== 'ent') { bayFront(kind, a0, a1, base, sh, zf, f, kind === 'noodle' ? 14 : kind === 'gold' ? null : kind === 'gate' ? 10 : 5); return; }
        const iz = Z(-1.5), zz = [Math.min(iz, Z(-0.3)), Math.max(iz, Z(-0.3))];
        vquadX(P, a0, zz[0], zz[1], base, sh, 1); vquadX(P, a1, zz[0], zz[1], base, sh, -1); orientQ(P, [a0, sh, iz], [a1, sh, iz], [a1, sh, Z(-0.3)], [a0, sh, Z(-0.3)], false); orientQ(mStonePale, [a0, base + 0.14, iz], [a1, base + 0.14, iz], [a1, base + 0.14, Z(0.1)], [a0, base + 0.14, Z(0.1)], true);
        boxW(K.conc, mx, base + 0.07, Z(0.1), a1 - a0, 0.14, 0.5, FB); fq(mShopIn, a0, a1, base + 0.14, sh, iz, f, SHOPIN.lobby);
        for (const px of [a0 + 0.03, mx - 0.6, mx + 0.6, a1 - 0.03]) boxW(mSteelDark, px, (base + 0.14 + sh) / 2, Z(-1.44), 0.05, sh - base - 0.14, 0.06, 63); boxW(mSteelDark, mx, base + 2.35, Z(-1.44), a1 - a0, 0.05, 0.06, 63);
        boxW(mTube, mx, sh - 0.05, Z(-0.85), 1.2, 0.04, 0.07, 63); fq(K.warm, a0, a1, base + 0.2, sh, Z(-1.43), f, [0, 0, 1, 1]);
        for (const [X, nx] of [[a0, 1], [a1, -1]]) { const o = 0.012 * nx, a = [X + o, base + 0.2, nx > 0 ? zz[1] : zz[0]], c = [X + o, base + 0.2, nx > 0 ? zz[0] : zz[1]]; quadPart(K.warm, a, c, [c[0], sh, c[2]], [a[0], sh, a[2]], [0, 0, 1, 1]); }
        pool(mx, base + 0.008, Z(1.5), a1 - a0, 3.0, 0xffd8a0, 0.32, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.7, Z(0.3), 2.0, 0xffd8a0, 0.34); STREETGLOW.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.75, 0.52, 0.28] }); WALL55.shops.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.75, 0.52, 0.28] }); });
      for (let b = 0; b <= nb; b++) boxW(P, Math.min(u1 - 0.07, Math.max(u0 + 0.07, u0 + b * bw)), (base + gf + top + 0.4) / 2, Z(BD / 2), 0.14, top + 0.4 - base - gf, BD, FB);
      for (let s = 1; s < n; s++) { const y0 = base + gf + (s - 1) * st, y1 = y0 + st;
        for (let b = 0; b < nb; b++) { const xa = u0 + b * bw + 0.07, xb = xa + bw - 0.14, mx = (xa + xb) / 2, tw = R() < 0.24, light = tw ? 1 : R() < 0.22 ? 2 : 0, flip = R() < 0.5;
          boxW(P, mx, y0 + 0.02, Z(BD / 2), xb - xa, 0.16, BD, FB); boxW(P, mx, y0 + 0.34, Z(BD - 0.05), xb - xa, 0.48, 0.1, 63);
          boxW(mSteelDark, mx, y0 + 1.08, Z(BD - 0.05), xb - xa, 0.05, 0.05, 63); fq(mGrille, xa, xb, y0 + 0.58, y0 + 1.06, Z(BD - 0.05), f, GRILLE(5));
          if (R() < 0.3) { fq(mGrille, xa, xb, y0 + 1.1, y1 - 0.08, Z(BD - 0.05), f, GRILLE((R() * 5) | 0)); bar(mSteelDark, [mx, y0 + 1.1, Z(BD - 0.05)], [mx, y1 - 0.06, Z(BD - 0.05)], 0.014, 4); }
          const da = flip ? xb - 2.35 : xa + 0.35, wa = flip ? xa + 0.35 : xb - 1.35;
          if (light) { fq(mRoom, da, da + 2.0, y0 + 0.12, y0 + 2.4, Z(0.012), f, roomCell(da, da + 2.0, 2.28, y0)); if (R() < 0.6) fq(mRoom, wa, wa + 1.0, y0 + 1.1, y0 + 2.3, Z(0.012), f, roomCell(wa, wa + 1.0, 1.2, y0)); else fq(mWinDark, wa, wa + 1.0, y0 + 1.1, y0 + 2.3, Z(0.012), f, WINCELL(4)); }
          else { fq(mWinDark, da, da + 2.0, y0 + 0.12, y0 + 2.4, Z(0.012), f, WINCELL(R() < 0.6 ? 1 : 0)); fq(mWinDark, wa, wa + 1.0, y0 + 1.1, y0 + 2.3, Z(0.012), f, WINCELL(4)); }
          if (tw) { boxW(mTube, mx, y1 - 0.09, Z(0.5), 0.6, 0.03, 0.05, 63); fq(R() < 0.5 ? K.warm : K.cool, xa, xb, y0 + 0.1, y1, Z(0.02), f, [0, 0, 1, 1]); }
          if (R() < 0.75) { const ax = flip ? xa + 0.75 : xb - 0.75, ay = y1 - 0.44; rbox(mACBody, ax, ay, Z(0.2), 0.78, 0.52, 0.28, 0.02); fq(mACFront, ax - 0.37, ax + 0.37, ay - 0.24, ay + 0.24, Z(0.341), f); }
          if (R() < 0.34) { const ly = y0 + 2.45, lz = Z(0.8); bar(mCable, [xa, ly, lz], [xb, ly, lz], 0.006, 4);
            for (let k = 0, px = xa + 0.2; px < xb - 0.55 && k < 6; k++, px += 0.42 + R() * 0.35) { const mi = (R() * mCloth.length) | 0, ch = 0.5 + R() * 0.45, cw = mi % 2 ? ch * 0.8 : 0.3 + R() * 0.3, cz = lz + (k % 2) * 0.012; quadUV(mCloth[mi], [px, ly - ch, cz], [px + cw, ly - ch, cz], [px + cw, ly, cz], [px, ly, cz]); } } } }
      boxW(P, cx, top + 0.02, Z(BD / 2), w, 0.18, BD, FB); boxW(P, cx, top + 0.5, Z(BD - 0.06), w, 0.8, 0.12, 63);
      for (const px of [u0 + 0.06, u1 - 0.06]) boxW(P, px, top + 0.5, Z((BD - 12) / 2), 0.12, 0.8, BD + 12, 63);
      roofKit(P, u0, u1, zf, f, top + 0.1, R, BD); return [u0, u1, top, P, 'apt', zf, f]; }
    /* THE OLD OFFICE: a frame of concrete posts with bands of windows between pale tiled spandrels, floor on floor; two floors still at work, the rest dark but for a lamp left on; a glass lobby lit behind its posts, a
       slab of a canopy over its door; no name on it */
    function officeBlock(q, u0, u1, zf, f, base) {
      const K = rowMats(), R = rng(q.seed), T = K.tile, C = K.conc, gf = SHOPH.gf, st = SHOPH.st, n = q.st, w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, nb = Math.max(2, Math.round(w / 4.25)), bw = w / nb, FB = f > 0 ? 61 : 62;
      const top = base + gf + (n - 1) * st, post = (b) => Math.min(u1 - 0.22, Math.max(u0 + 0.22, u0 + b * bw)), door = nb >> 1;
      for (let b = 0; b < nb; b++) { const a0 = post(b) + 0.22, a1 = post(b + 1) - 0.22, mx = (a0 + a1) / 2, gz = Z(-0.9);
        fq(mRoom, a0, a1, base + 0.12, base + 3.15, gz, f, officeCell(a0, a1, 3.03, base)); orientQ(C, [a0, base + 3.15, gz], [a1, base + 3.15, gz], [a1, base + 3.15, Z(0)], [a0, base + 3.15, Z(0)], false); orientQ(mStonePale, [a0, base + 0.12, gz], [a1, base + 0.12, gz], [a1, base + 0.12, Z(0.1)], [a0, base + 0.12, Z(0.1)], true);
        const V = b === door ? [a0 + 0.03, mx - 0.85, mx, mx + 0.85, a1 - 0.03] : [a0 + 0.03, a0 + (a1 - a0) / 3, a0 + (a1 - a0) * 2 / 3, a1 - 0.03]; for (const px of V) boxW(mSteelDark, px, base + 1.63, Z(-0.86), 0.05, 3.03, 0.06, 63); boxW(mSteelDark, mx, base + 2.4, Z(-0.86), a1 - a0, 0.06, 0.06, 63);
        if (b === door) for (const dx of [-0.09, 0.09]) bar(mGalv, [mx + dx, base + 0.95, Z(-0.8)], [mx + dx, base + 1.6, Z(-0.8)], 0.014, 6);
        pool(mx, base + 0.008, Z(1.2), a1 - a0, 2.8, 0xdcecff, 0.17, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.7, Z(0.2), 2.0, 0xdcecff, 0.17); STREETGLOW.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.62, 0.70, 0.78] }); WALL55.shops.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.62, 0.70, 0.78] }); }
      boxW(C, cx, base + 0.06, Z(0.0), w, 0.12, 0.5, FB); boxW(C, cx, base + 3.5, Z(0.03), w, 0.72, 0.26, FB);
      { const dx = (post(door) + post(door + 1)) / 2; boxW(C, dx, base + 3.24, Z(1.05), bw * 1.15, 0.17, 2.1, FB); boxW(mTube, dx, base + 3.145, Z(1.0), bw * 0.8, 0.02, 0.09, 63); }
      const busy = [1 + ((R() * (n - 2)) | 0), 1 + ((R() * (n - 2)) | 0)];
      for (let s = 1; s < n; s++) { const y0 = base + gf + (s - 1) * st, work = busy.includes(s);
        boxW(T, cx, y0 + 0.31, Z(-0.04), w, 1.36, 0.3, FB); boxW(C, cx, y0 + 1.02, Z(0.1), w, 0.07, 0.34, FB);
        for (let b = 0; b < nb; b++) { const a0 = post(b) + 0.2, a1 = post(b + 1) - 0.2, m = (a0 + a1) / 2;
          for (const [xa, xb] of [[a0, m], [m, a1]]) { const on = work ? R() < 0.86 : R() < 0.07; if (on) fq(mRoom, xa, xb, y0 + 0.99, y0 + 2.87, Z(-0.15), f, officeCell(xa, xb, 1.88, y0)); else fq(mWinDark, xa, xb, y0 + 0.99, y0 + 2.87, Z(-0.15), f, WINCELL(R() < 0.7 ? 0 : 4)); }
          for (let k = 0; k <= 4; k++) boxW(mACBody, a0 + (a1 - a0) * k / 4, y0 + 1.93, Z(-0.1), 0.05, 1.88, 0.09, FB); boxW(mACBody, m, y0 + 2.3, Z(-0.1), a1 - a0, 0.04, 0.07, FB);
          if (R() < 0.3) { const ax = a0 + (a1 - a0) * (0.125 + 0.25 * ((R() * 4) | 0)), ay = y0 + 1.3; rbox(mACBody, ax, ay, Z(0.06), 0.68, 0.42, 0.5, 0.02); fq(mACFront, ax - 0.31, ax + 0.31, ay - 0.19, ay + 0.19, Z(0.312), f); fq(mStreak, ax - 0.2, ax + 0.2, y0 - 0.35, y0 + 0.98, Z(0.112), f); } } }
      for (let b = 0; b <= nb; b++) boxW(C, post(b), (base + top + 1.1) / 2, Z(0.1), 0.44, top + 1.1 - base, 0.62, FB);
      boxW(T, cx, top + 0.2, Z(-0.04), w, 1.6, 0.3, 63); boxW(C, cx, top + 1.1, Z(0.12), w, 0.16, 0.9, 63);
      for (const px of [u0 + 0.08, u1 - 0.08]) boxW(C, px, top + 0.55, Z(-6), 0.16, 1.1, 12, 63);
      hangSign(u0 + 0.75, zf + f * 0.41, f, base + gf + 0.4, q.sign, 1); roofKit(T, u0, u1, zf, f, top, R); return [u0, u1, top, C, 'office', zf, f]; }
    /* THE TIMBER PAIR: two old teak houses under one tiled roof, the eave low over the pavement; louvred shutters above, one or two thrown open on a lamp; folding doors below, one house shut, the other still
       at supper under a bulb; the taller walls either side of it are bare (rowSides) */
    function timberPair(q, u0, u1, zf, f, base) {
      const K = rowMats(), R = rng(q.seed), W = K.timber, w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, FB = f > 0 ? 61 : 62, g1 = base + 3.3, eave = base + 6.0, ridge = base + 8.5, open = R() < 0.5 ? 0 : 1;
      const slope = (m, xa, xb, y0, d0, y1, d1, s = 1) => { const L = (f * s) > 0 ? [xa, xb] : [xb, xa]; quad(m, [L[0], y0, Z(d0)], [L[1], y0, Z(d0)], [L[1], y1, Z(d1)], [L[0], y1, Z(d1)]); };
      vquadZ(W, Z(0), u0, u1, g1, eave + 0.2, f); boxW(W, cx, g1 - 0.05, Z(0.07), w, 0.26, 0.2, FB); boxW(W, cx, eave + 0.06, Z(0.05), w, 0.18, 0.12, FB);
      for (const px of [u0 + 0.11, cx, u1 - 0.11]) boxW(W, px, (base + eave) / 2, Z(0.03), 0.2, eave - base, 0.2, FB);
      for (let h = 0; h < 2; h++) { const a0 = h ? cx + 0.1 : u0 + 0.21, a1 = h ? u1 - 0.21 : cx - 0.1, mx = (a0 + a1) / 2, sw = (a1 - a0) / 3;
        vquadZ(mShopDark, Z(-0.12), a0, a1, base + 2.5, g1, f); fq(mGrille, a0, a1, base + 2.55, base + 3.12, Z(-0.05), f, GRILLE(4)); boxW(W, mx, base + 2.48, Z(-0.03), a1 - a0, 0.1, 0.14, FB);
        if (h === open) { const iz = Z(-0.7), zz = [Math.min(iz, Z(0)), Math.max(iz, Z(0))]; fq(mShopIn, a0, a1, base + 0.1, base + 2.44, iz, f, SHOPIN.noodle); vquadX(W, a0, zz[0], zz[1], base, base + 2.5, 1); vquadX(W, a1, zz[0], zz[1], base, base + 2.5, -1); orientQ(W, [a0, base + 2.43, iz], [a1, base + 2.43, iz], [a1, base + 2.43, Z(0)], [a0, base + 2.43, Z(0)], false);
          for (const [px, sg] of [[a0 + 0.02, 1], [a1 - 0.02, -1]]) for (let k = 0; k < 2; k++) { const x0 = px + sg * k * 0.09; boxW(K.door, x0, base + 1.25, Z(0.16), 0.045, 2.3, 0.46, 63); }      // (the open leaves, folded back)
          glow(mx, base + 2.15, Z(-0.2), 1.5, 0xffc070, 0.5, 'street', gL); lathe(mTube, [[0.0, 0], [0.035, 0.01], [0.045, 0.05], [0.0, 0.09]], mx, base + 2.1, Z(-0.2), 8); bar(mCable, [mx, base + 2.18, Z(-0.2)], [mx, base + 2.43, Z(-0.2)], 0.006, 4);
          fq(K.warm, a0, a1, base + 0.2, base + 2.4, Z(-0.68), f, [0, 0, 1, 1]); pool(mx, base + 0.007, Z(1.3), a1 - a0, 2.8, 0xffc880, 0.3, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.4, Z(0.2), 1.6, 0xffc880, 0.3); STREETGLOW.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.80, 0.56, 0.30] }); WALL55.shops.push({ f, x: mx, w: (a1 - a0) / 2, c: [0.80, 0.56, 0.30] });
          boxW(W, mx, g1 + 0.42, Z(0.05), a1 - a0 - 0.5, 0.62, 0.05, FB); fq(mSignDim, a0 + 0.3, a1 - 0.3, g1 + 0.14, g1 + 0.7, Z(0.078), f, SIGNCELL(q.sign)); }
        else { vquadZ(K.door, Z(-0.08), a0, a1, base + 0.1, base + 2.44, f); for (let k = 1; k < 8; k++) boxW(mCable, a0 + (a1 - a0) * k / 8, base + 1.27, Z(-0.07), 0.018, 2.34, 0.02, FB); boxW(mSteelDark, mx, base + 1.25, Z(-0.03), 0.5, 0.05, 0.05, 63); }
        boxW(K.conc, mx, base + 0.05, Z(0.0), a1 - a0, 0.1, 0.3, FB);
        for (let k = 0; k < 3; k++) { const xa = a0 + sw * k + 0.2, xb = a0 + sw * (k + 1) - 0.2, ya = g1 + (h === open ? 0.98 : 0.7), yb = eave - 0.28, on = R() < 0.42, m = (xa + xb) / 2;
          for (const [ux, uy, uw, uh] of [[xa - 0.05, (ya + yb) / 2, 0.1, yb - ya + 0.2], [xb + 0.05, (ya + yb) / 2, 0.1, yb - ya + 0.2], [m, yb + 0.05, xb - xa + 0.2, 0.1], [m, ya - 0.05, xb - xa + 0.3, 0.1]]) boxW(W, ux, uy, Z(0.05), uw, uh, 0.1, FB);
          if (!on) { fq(K.leaf, xa, xb, ya, yb, Z(0.03), f, WINCELL(7)); continue; }
          fq(mRoom, xa, xb, ya, yb, Z(0.012), f, roomCell(xa, xb, yb - ya, ya));
          for (const [px, sg, c0] of [[xa, -1, 0.5], [xb, 1, 0.75]]) { const ex = px + sg * 0.13, L = [[px, Z(0.06)], [ex, Z(0.06 + (xb - xa) / 2)]], r = [c0, 0.75, c0 + 0.25, 1]; quadPart(K.leaf, [L[0][0], ya, L[0][1]], [L[1][0], ya, L[1][1]], [L[1][0], yb, L[1][1]], [L[0][0], yb, L[0][1]], r); } } }
      // the roof: its front slope out over the pavement, its back slope, the ridge, the eave's board and rafters, its underside
      const out = 1.15, yE = eave - 0.02; slope(K.tiles, u0, u1, yE, out, ridge, -4.2); slope(K.tiles, u0, u1, yE, -9.6, ridge, -4.2, -1);
      orientQ(W, [u0, yE - 0.06, Z(out)], [u1, yE - 0.06, Z(out)], [u1, yE + 0.42, Z(0)], [u0, yE + 0.42, Z(0)], false); boxW(W, cx, yE - 0.03, Z(out + 0.01), w, 0.16, 0.04, 63); boxW(K.conc, cx, ridge + 0.04, Z(-4.2), w, 0.14, 0.3, 63);
      for (let i = 0, k = Math.round(w / 0.6); i <= k; i++) bar(W, [u0 + w * i / k, yE - 0.02, Z(out - 0.02)], [u0 + w * i / k, yE + 0.34, Z(0.02)], 0.035, 4);
      return [u0, u1, eave - 0.1, W, 'timber', zf, f]; }
    /* THE LANE: a gap one house wide running back between two side walls to a house across its end; a tube on a bracket, its light down one wall and over the concrete; cables and washing from wall to wall */
    function laneGap(q, u0, u1, zf, f, base) {
      const K = rowMats(), R = rng(q.seed), P = PAINTS[6], w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, D = 15, U = [0, 0, 1, 1], ly = base + 4.0, lz = Z(-5.2);
      orientQ(K.roof, [u0, base + 0.004, Z(-D)], [u1, base + 0.004, Z(-D)], [u1, base + 0.004, Z(0)], [u0, base + 0.004, Z(0)], true); boxW(mShopDark, cx, base + 0.006, Z(-D / 2), 0.36, 0.006, D, 16);
      for (const X of [u0, u1]) { const nx = X === u0 ? 1 : -1, zz = [Math.min(Z(-12), Z(-D)), Math.max(Z(-12), Z(-D))]; vquadX(P, X, zz[0], zz[1], base, base + 7.2, nx); }
      vquadZ(P, Z(-D), u0, u1, base, base + 7.2, f); boxW(P, cx, base + 7.26, Z(-D), w, 0.12, 0.4, 63); boxW(P, cx, base + 3.7, Z(-D + 0.2), w, 0.12, 0.5, 63);
      vquadZ(mShopDark, Z(-D + 0.02), cx - 1.3, cx + 1.3, base, base + 2.5, f); vquadZ(mGate, Z(-D + 0.08), cx - 1.3, cx + 1.3, base, base + 2.5, f); fq(mRoom, cx - 1.0, cx + 0.8, base + 4.6, base + 5.9, Z(-D + 0.02), f, roomCell(cx - 1.0, cx + 0.8, 1.3, base)); fq(mGrille, cx - 1.05, cx + 0.85, base + 4.55, base + 5.95, Z(-D + 0.1), f, GRILLE(0));
      bar(mSteelDark, [u0, ly + 0.15, lz], [u0 + 0.75, ly + 0.15, lz], 0.02, 5); boxW(mACBody, u0 + 0.75, ly + 0.1, lz, 1.1, 0.07, 0.14, 63); boxW(mTube, u0 + 0.75, ly + 0.05, lz, 1.0, 0.04, 0.06, 63); glow(u0 + 0.75, ly, lz, 3.2, 0xd8f0ff, 0.45, 'street', gL);
      { const s = 4.6; quadPart(K.cool, [u0 + 0.014, base + 0.1, lz + s], [u0 + 0.014, base + 0.1, lz - s], [u0 + 0.014, ly + 2.4, lz - s], [u0 + 0.014, ly + 2.4, lz + s], U); quadPart(K.cool, [u1 - 0.014, base + 0.1, lz - s], [u1 - 0.014, base + 0.1, lz + s], [u1 - 0.014, ly + 1.6, lz + s], [u1 - 0.014, ly + 1.6, lz - s], U); }
      pool(cx, base + 0.012, lz, w * 1.1, 9.0, 0xcfe8ff, 0.34, { parent: gLs, look: 'street' });
      for (let i = 0; i < 4; i++) { const y = base + 4.7 + R() * 2.2, z = Z(-0.6 - R() * 7), z2 = z + (R() - 0.5) * 2; let p = [u0, y, z]; for (let k = 1; k <= 5; k++) { const t = k / 5, e = [u0 + w * t, y - Math.sin(t * Math.PI) * 0.22, z + (z2 - z) * t]; bar(mCable, p, e, 0.011, 4); p = e; } }
      { const y = base + 5.6, z = Z(-3.4); bar(mCable, [u0, y, z], [u1, y, z], 0.007, 4); for (let k = 0, px = u0 + 0.4; px < u1 - 0.6; k++, px += 0.5 + R() * 0.3) { const mi = (R() * mCloth.length) | 0, ch = 0.55 + R() * 0.4, cw = mi % 2 ? ch * 0.8 : 0.35 + R() * 0.25, cz = z + (k % 2) * 0.012; quadUV(mCloth[mi], [px, y - ch, cz], [px + cw, y - ch, cz], [px + cw, y, cz], [px, y, cz]); } }
      if (have('w55trash')) place('laneTrash', 'w55trash', u1 - 0.75, base, Z(-7.6), -Math.PI / 2, { parent: gLs, h: 0.95 });
      wetSrc(cx, base + 3.4, Z(-1.0), 1.2, 0xcfe8ff, 0.24); return [u0, u1, base, P, 'lane', zf, f]; }
