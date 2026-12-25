    /* ================================================================ THE MIDDLE DISTANCE (24 Dec 2026, CITY; R125 "the horizon is empty beyond a certain point. It needs to look full", R137, R153 "still too empty looking, both on
       ground and the top down view", R156). From the ninth floor the city stopped twice: its blocks went into the haze between 100 and 165 m, and the far picture's houses end three degrees under the eye, so a bare band of haze ran between
       them right across the window, and the far houses' feet hung over it on one level line. A mist over the feet was tried and refused (it ate lit houses): what was missing is houses. So from the ninth floor the haze goes on slowly
       (cityMid) instead of closing at 165 m, and every lot that stands empty from there to MIDR metres before the window has a real block on it: three to twelve floors, flats, an office, an old house under tin; a floor set back, a lower wing; stair heads with a lamp
       over the door, tanks, aerials, a yard's lamp, a lit sign here and there; the streets between them kept open where the city's own lamps run. The nearest of them end where the near roofs do and the last stand over the far houses' feet.
       What a real one has was read from photographs of Bangkok at night: low dark houses strewn with small bright points, streets as warm gaps, windows far brighter than their walls.
       Only from the ninth floor (its own group, g9), so the street's films and the twelfth floor's river pay nothing and show what they showed; four drawings, none of them in the soft focus's depth; by day its lights go out with the city's (CITYK.k, CITYK.g) */
    function midAt() { return { R: 440, C: [LOB.x + 6, ST.porch] }; }                                       // (how far it goes, from the middle of the two rooms' windows)
    /* how much of a block the haze has at most, seen from the ninth floor: what the far picture's own nearest houses have */
    function midGLSL() { return 'float cityMid(float d) { return 0.38 + 0.22 * (1.0 - exp(-max(d - 120.0, 0.0) / 170.0)); }'; }
    /* and a block past the last row left out whole, never cut through (measured from the windows' middle, so nothing comes or goes as the eye moves) */
    function midCull() { const { R, C } = midAt(); return '\n#ifdef USE_INSTANCING\n if (uCityHaze.a * uCityG.z > 0.5 && distance(instanceMatrix[3].xz, vec2(' + C.map(v => v.toFixed(1)).join(', ') + ')) > ' + R.toFixed(1) + ') gl_Position = vec4(2.0, 2.0, 2.0, 1.0);\n#endif'; }
    function middleCity() {
      const U = UP55[9], { R: MIDR, C: MIDC } = midAt(), g = new THREE.Group(), R = rng(55810), CZ = ST.rail, y = GY_DRIVE, list = [], tanks = [], tins = [], lamps = [];
      g.name = 'the middle distance, seen from the ninth floor'; g.position.set(U.x, U.y, U.z); g.rotation.y = U.ry; g9.add(g);
      const taken = []; for (const L of ABOVE55.standing) for (const b of L) if ((b.y || 0) <= y + 0.5) taken.push([b.x, b.z, b.w / 2 + 1.5, b.d / 2 + 1.5]);
      const free = (x, z, w, d) => { for (const q of taken) if (Math.abs(q[0] - x) < q[2] + w / 2 && Math.abs(q[1] - z) < q[3] + d / 2) return false; return true; };
      const near = (v, step, at) => { const u = ((v - at) % step + step) % step; return Math.min(u, step - u); };
      const CELL = 30, x0 = LOB.x - 450, x1 = LOB.x + 450;
      for (let gx = x0; gx < x1; gx += CELL) for (let gz = CZ + 60; gz < CZ + 450; gz += CELL) {
        const r = []; for (let k = 0; k < 16; k++) r.push(R());
        const w = CELL * (0.56 + 0.34 * r[0]), d = CELL * (0.52 + 0.34 * r[1]); let x = gx + CELL * (0.5 + (r[2] - 0.5) * 0.22), z = gz + CELL * (0.5 + (r[3] - 0.5) * 0.22);
        const far = Math.hypot(x - MIDC[0], z - MIDC[1]); if (far > MIDR - 6 || far < 150 || Math.abs(x - MIDC[0]) > (z - MIDC[1]) * 3.2 + 40) continue;
        if (near(x - LOB.x, 118, 59) < w / 2 + 6 && r[4] < 0.9) { const s = ((x - LOB.x - 59) % 118 + 118) % 118 < 59 ? 1 : -1; x += s * (w / 2 + 6 - near(x - LOB.x, 118, 59)); }          // (the streets that run away from the window: kept open)
        if (near(z - CZ, 92, 46) < d / 2 + 5 && r[15] < 0.8) { const s = ((z - CZ - 46) % 92 + 92) % 92 < 46 ? 1 : -1; z += s * (d / 2 + 5 - near(z - CZ, 92, 46)); }                  // (and those that run across)
        if (!free(x, z, w, d)) continue;
        const q = r[5], fl = 3.1 + 0.5 * r[6], n = (q < 0.34 ? 3 : q < 0.62 ? 4 : q < 0.82 ? 5 : q < 0.93 ? 6 + ((r[7] * 2) | 0) : q < 0.985 ? 8 + ((r[7] * 2) | 0) : 10 + ((r[7] * 3) | 0)) + (far > 330 && q < 0.93 ? 1 : 0), h = Math.min(n, far < 235 ? 5 : 99) * fl + 0.9;          // (within 235 m none is drawn over five floors: a tall plain box so near hid the far picture's best houses; what stands on its roof is dealt as if it had them)
        let seed = Math.round(r[8] * 4096) / 4096, lit = 0.20 + 0.30 * r[9] * (0.6 + 0.4 * r[10]); const office = () => { const ty = (seed * 17.31 % 1) * 0.92; return ty >= 0.44 && ty < 0.67; };
        if (office()) { if (r[10] < 0.3) lit = 0.95; else for (let k = 0; k < 40 && office(); k++) seed = (seed + 57 / 4096) % 1; }          // (an office's floors are lit whole or not at all, and one with none lit is a blank slab from here: few of them, and those at work)
        const b = { x, z, y, w, d, h, ry: 0, seed, lit, tone: r[11] * 0.8, crown: 0, front: r[12] < 0.5 ? 4 : 3 }; b.back = 7 - b.front; list.push(b); taken.push([x, z, w / 2 + 0.5, d / 2 + 0.5]);
        const top = y + h;
        if (n <= 4 && r[13] < 0.5) { const long = w >= d; tins.push({ x, z, y: top, w: (long ? w : d) + 0.8, d: (long ? d : w) + 0.8, h: 1.6 + 1.2 * r[14], ry: long ? 0 : Math.PI / 2, seed, lit: 0, tone: 0, crown: 9 }); continue; }
        const mx = Math.max(0, w / 2 - 3.4), mz = Math.max(0, d / 2 - 3.6), sw = 3.4 + 1.4 * R(), sd = 4.2 + 1.8 * R(), sh = 2.8 + 0.7 * R(), lx = (R() - 0.5) * 2 * mx, lz = (R() - 0.5) * 2 * mz, thing = (ox, oz, tw, td, th, o) => list.push(Object.assign({ x: x + ox, z: z + oz, y: top, w: tw, d: td, h: th, ry: 0, seed, lit: 0, tone: 0, crown: 6, front: b.front }, o));
        thing(lx, lz, sw, sd, sh); if (R() < 0.42) { const wm = R() < 0.4; lamps.push([x + lx + (R() - 0.5) * sw * 0.6, top + 2.3, z + lz - sd / 2 - 0.25, 0.42, ...(wm ? [1.0, 0.62, 0.30] : [0.78, 0.98, 0.92]), 0, 0]); }          // (the lamp over the door on to the roof)
        const nt = 1 + ((R() * 2.4) | 0); for (let i = 0; i < nt; i++) tanks.push({ x: x + lx - sw / 2 + 0.75 + i * 1.5, z: z + lz + (R() - 0.5) * 1.6, y: top + sh, w: 1.35, d: 1.35, h: 1.6 + 0.7 * R(), ry: 0, seed: R(), lit: 0, tone: 0, crown: 7 });
        if (n >= 6 && r[15] < 0.55) thing(-lx * 0.7, -lz * 0.6, 4.2, 4.4, 3.8 + 1.2 * R());
        { const a = R(), c = R(), e = R(), sg = R() < 0.5 ? -1 : 1;                      // (no plain boxes: a floor set back on the roof, a lower wing beside)
          if (n > 3 && a < 0.34) list.push({ x: x - sg * w * 0.18, z: z + d * 0.12, y: top, w: w * (0.42 + 0.2 * c), d: d * 0.6, h: fl * (e < 0.3 ? 2 : 1) + 0.5, ry: 0, seed, lit: Math.min(0.9, lit * 1.6), tone: b.tone, crown: 0, front: b.front, back: b.back });
          const ww = 6 + 5 * c, wd = d * (0.55 + 0.3 * e), wx = x + sg * (w / 2 + ww / 2), wz = z - (d - wd) / 2; if (n > 4 && a > 0.5 && near(wx - LOB.x, 118, 59) > ww / 2 + 5 && free(wx + sg * 0.6, wz, ww, wd)) { list.push({ x: wx, z: wz, y, w: ww, d: wd, h: h * (0.42 + 0.25 * e), ry: 0, seed, lit, tone: b.tone, crown: 0, front: b.front, back: b.back }); taken.push([wx, wz, ww / 2 + 0.5, wd / 2 + 0.5]); } }
        if (r[14] < 0.4 && far < 250) { const mh = 4.5 + 3.5 * R(); thing(-lx, lz * 0.5, 0.32, 0.32, mh); if (n >= 6 && R() < 0.35) lamps.push([x - lx, top + mh, z + lz * 0.5, 0.5, 1.0, 0.10, 0.06, 2.4, R()]); }                         // an aerial's mast, on a few a red lamp
        if (R() < 0.5) { const sx = R() < 0.5 ? -1 : 1; lamps.push([x + sx * (w / 2 + 0.6), y + 3.6 + 1.6 * R(), z - d / 2 - 0.8, 0.5, ...(R() < 0.55 ? [0.72, 0.98, 0.84] : [1.0, 0.66, 0.34]), 0, 0]); }          // (a yard's lamp at its corner)
      }
      /* the streets' lamps, one a side in turn, and over every second one the light a lit street lifts into the haze (soft and low: at three times this it read as small fires between the roofs; the last of it lies on the far picture's own
         feet, as their streets' would); then six lit signs on the taller roofs, with no name on any */
      for (const sx of [-295, -177, -59, 59, 177, 295]) for (let z = CZ + 95, i = 0; z < CZ + 440; z += 27, i++) { const x = LOB.x + sx + (i % 2 ? 4.2 : -4.2); if (Math.hypot(x - MIDC[0], z - MIDC[1]) < MIDR && free(x, z, 0.4, 0.4)) lamps.push([x, y + 7.6, z, 0.62, 1.0, 0.50, 0.16, 0, 0]); if (i % 2) lamps.push([LOB.x + sx, y + 11, z, 9, 0.042, 0.026, 0.013, 0, 0]); }
      for (let k = 1; k < 5; k++) for (let x = LOB.x - 330, i = 0; x < LOB.x + 331; x += 27, i++) { const z = CZ + 46 + 92 * k + (i % 2 ? 3.6 : -3.6); if (Math.hypot(x - MIDC[0], z - MIDC[1]) < MIDR && free(x, z, 0.4, 0.4)) { lamps.push([x, y + 7.6, z, 0.62, 1.0, 0.50, 0.16, 0, 0]); if (i % 2) lamps.push([x, y + 11, CZ + 46 + 92 * k, 9, 0.042, 0.026, 0.013, 0, 0]); } }
      { const S = list.filter(b => b.crown === 0 && b.h > 16 && Math.abs(b.x - MIDC[0]) < 230 && Math.hypot(b.x - MIDC[0], b.z - MIDC[1]) > 175); for (let k = 0; k < 6 && S.length; k++) { const b = S.splice((R() * S.length) | 0, 1)[0], up = R() < 0.5, w = up ? 1.7 : Math.min(b.w * 0.7, 7 + 3 * R()), hh = up ? Math.min(b.h * 0.5, 7 + 3 * R()) : 2.1;
        list.push(Object.assign({}, b, { x: b.x + (up ? (R() < 0.5 ? -1 : 1) * (b.w / 2 - 1.4) : 0), z: b.z - b.d / 2 - (up ? 0.2 : -0.6), y: up ? y + b.h - hh - 1.2 : y + b.h + 0.5, w, h: hh, d: 0.3, crown: 5, seed: [0.12, 0.62, 0.86, 0.9, 0.3, 0.95][k] })); } }
      const off = (b) => (b.x - MIDC[0]) ** 2 + (b.z - MIDC[1]) ** 2; list.sort((a, b) => off(a) - off(b));                                         // (the nearest drawn first: what it hides is not painted for nothing)
      ABOVE55.mid = { g, blocks: list.length, tanks: tanks.length, tins: tins.length, lamps: lamps.length };
      const M = []; if (list.length) M.push(cityBlocks(g, list, 'the middle distance: its blocks')); if (tanks.length) M.push(cityBlocks(g, tanks, 'the middle distance: its tanks', cityTankGeo())); if (tins.length) M.push(cityBlocks(g, tins, 'the middle distance: its tin roofs', cityRoofGeo()));
      for (const m of M) m.onBeforeRender = () => {};                       // (left out of the soft focus's own drawing of the depth, by its rule for a thing that draws itself: past three metres its softness no longer grows, and these stand at 165 and more)
      if (lamps.length) cityLamps(g, lamps, 'the middle distance: its lamps');
    }
