    /* ================================================================ THE STREET AND THE CITY, SEEN FROM THE ROOMS' WINDOWS (23 Dec 2026, R153: "The streets is still too empty
       looking, both on ground and the top down view, the buildings are too basic looking, come on do better?"; R156: "You didnt even improve the buildings itself."; R137).
       READ FIRST in full-size pictures from both floors: from the ninth floor the two rows were lines of parapets with a black hole behind each (they are fronts only: the street never
       sees a roof), and what lay between the blocks was a brown empty plain; from the twelfth the hotel's own back yard was bare ground with lamps in it. What is here is drawn from a
       room only (all of it in one group, in UPONLY), so the street's films pay nothing for it:
         aboveRoofs: every house of the two rows its own flat roof, its parapets, the bare side wall of a house taller than its neighbour, and what stands on a real one: the stair
                     head and its lamp, steel and plastic tanks, a room somebody built up there with its window lit, a lean-to under tin, compressors, a dish, washing on a line
         aboveCity:  the ground between the blocks filled as a Bangkok block is: rows of small houses back to back along lanes, tin and tile roofs, a lamp over each lane and its pool,
                     cars left for the night, a big rain tree here and there (episode 5 chapter 4's far one: a real model)
         aboveYard:  the hotel's own yard under the twelfth floor: its wall and gate, the staff's cars, the kitchen's lit door and its vents, the condensers, sheets on the lines
         aboveRoad:  a bus and two tuk-tuks among the cars, the noodle carts and the parked motorbikes (light bodies: the street's own are drawn from the street only) */
    function aboveMats() {
      if (ABOVE55.m) return ABOVE55.m;
      /* a flat concrete roof, 9 m of it: screed in bays, tar patches, water stains, the damp left in its low places */
      const roofPic = () => { const R = rng(55710), W = 512, [c, x] = wCanvas(W, W); x.fillStyle = '#7d7a74'; x.fillRect(0, 0, W, W);
        for (let i = 0; i < 2600; i++) { const g = 96 + R() * 60; x.fillStyle = `rgba(${g | 0},${(g - 3) | 0},${(g - 9) | 0},0.16)`; x.fillRect(R() * W, R() * W, 2 + R() * 9, 2 + R() * 9); }
        const wrap = (f) => { for (const ox of [0, W, -W]) for (const oy of [0, W, -W]) { x.save(); x.translate(ox, oy); f(); x.restore(); } };
        for (let i = 0; i < 15; i++) { const px = R() * W, py = R() * W, r = 26 + R() * 90, k = 0.16 + R() * 0.26; wrap(() => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(28,28,30,${k})`); g.addColorStop(0.7, `rgba(28,28,30,${k * 0.7})`); g.addColorStop(1, 'rgba(28,28,30,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }); }
        for (let i = 0; i < 7; i++) { const px = R() * W, py = R() * W, w = 40 + R() * 120, h = 30 + R() * 80; x.fillStyle = `rgba(${R() < 0.5 ? '34,34,37' : '150,146,138'},${0.3 + R() * 0.3})`; wrap(() => x.fillRect(px, py, w, h)); }
        x.strokeStyle = 'rgba(40,38,35,0.5)'; x.lineWidth = 3; for (const k of [0.33, 0.67, 0.998]) { x.beginPath(); x.moveTo(k * W, 0); x.lineTo(k * W, W); x.moveTo(0, k * W); x.lineTo(W, k * W); x.stroke(); }
        return c; };
      /* corrugated sheets, 4.8 m by 4.8: ribs every 24 cm, each sheet its own age (grey, faded blue or green, rust), the laps, the rust run down from the nails */
      const tinPic = () => { const R = rng(55711), W = 512, [c, x] = wCanvas(W, W), n = 6, sw = W / n;
        for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const q = R(), col = q < 0.36 ? [150, 152, 154] : q < 0.56 ? [104, 128, 146] : q < 0.7 ? [104, 134, 116] : [140, 92, 64], k = 0.7 + R() * 0.4;
          x.fillStyle = `rgb(${col.map(v => Math.min(255, v * k) | 0).join(',')})`; x.fillRect(i * sw, j * W / 2, sw + 1, W / 2 + 1);
          for (let r = 0; r < 14; r++) { x.fillStyle = `rgba(110,58,30,${0.08 + R() * 0.22})`; x.fillRect(i * sw + R() * sw, j * W / 2 + R() * 120, 3 + R() * 9, 40 + R() * 170); }
          x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(i * sw, j * W / 2 + W / 2 - 5, sw, 5); }
        for (let px = 0; px < W; px += W / 20) { const g = x.createLinearGradient(px, 0, px + W / 20, 0); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.45, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.42)'); x.fillStyle = g; x.fillRect(px, 0, W / 20 + 1, W); }
        return c; };
      /* a lane by night, 30 m of it: worn asphalt under two lamps, their pools, the dark between, a gutter either side */
      const lanePic = () => { const R = rng(55712), W = 1024, H = 128, [c, x] = wCanvas(W, H); x.fillStyle = '#0d0c0c'; x.fillRect(0, 0, W, H);
        for (let i = 0; i < 1600; i++) { const g = 14 + R() * 22; x.fillStyle = `rgba(${g | 0},${g | 0},${g | 0},0.4)`; x.fillRect(R() * W, R() * H, 2 + R() * 10, 1 + R() * 4); }
        x.globalCompositeOperation = 'lighter';
        for (const [px, col] of [[W * 0.25, '255,150,70'], [W * 0.75, '255,150,70']]) for (const ox of [0, W, -W]) { const g = x.createRadialGradient(px + ox, H / 2, 0, px + ox, H / 2, 210); g.addColorStop(0, `rgba(${col},0.62)`); g.addColorStop(0.35, `rgba(${col},0.26)`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(px + ox - 210, 0, 420, H); }
        x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, W, 6); x.fillRect(0, H - 6, W, 6); return c; };
      const roofT = roofPic();
      return ABOVE55.m = { roof: M({ map: wPic(roofT, 9, 9), roughness: 0.96, emissive: 0x050505 }), tin: M({ map: wPic(tinPic(), 4.8, 4.8), roughness: 0.6, metalness: 0.25, emissive: 0x060606, side: THREE.DoubleSide }),
        yard: M({ map: wPic(roofT, 9, 9), color: 0x8d8b8a, roughness: 0.95, emissive: 0x060505 }), lane: B({ map: wPic(lanePic(), 30, 4.4) }) };
    }
    /* THE TWO ROWS' ROOFS */
    function aboveRoofs(parent) {
      const A = aboveMats(), gf = SHOPH.gf, st = SHOPH.st, REACH = 172, FULL = 112;
      (SHOPH.rows || []).forEach(({ units, zf, f, base }, ri) => {
        const topOf = (o) => base + gf + (o.storeys - 1) * st, R = rng(55720 + ri), dpOf = () => 12.0;                                        // (as deep as the rows' own side walls: b_worldr_rows.js sideWall)
        units.forEach(([u0, u1, o], i) => {
          const r = []; for (let k = 0; k < 26; k++) r.push(R());                                                     // (always as many a house, so a change to one never deals the others again)
          const cx = (u0 + u1) / 2, w = u1 - u0, far = Math.abs(cx - LOB.x); if (far > REACH || o.noRoof) return;
          const P = PAINTS[o.paint], top = o.roofTop || topOf(o), par = o.par || 0.95, dp = dpOf(i), bk = zf - f * dp, za = Math.min(zf, bk), zb = Math.max(zf, bk), mz = (za + zb) / 2, Z = (d) => zf - f * d;      // Z(d): d metres back from the front
          floor(A.roof, u0, za, u1, zb, top + 0.015);
          boxW(P, cx, top + 0.34, Z(dp - 0.08), w, 0.68, 0.16, 63 & ~32);                                               // the back one
          /* between two houses of a height the low wall between their roofs (a taller one's bare side, and the parapets' backs, are the rows' own: b_worldr_rows.js, seen from the street too) */
          const L = units[i - 1], N = units[i + 1], lt = L ? (L[2].roofTop || topOf(L[2])) : base, nt = N ? (N[2].roofTop || topOf(N[2])) : base;
          if (N && Math.abs(nt - top) <= 0.5) boxW(P, u1, top + 0.26, mz, 0.14, 0.52, dp, 63 & ~32);
          /* EACH ROOF IN ONE ORDER FROM ITS FRONT, so nothing stands in anything (measured 23 Dec 2026: the first cut had 42 of the 99 near roofs with a sheet of tin through a stair head,
             washing through a wall, or a thing of these in the street's own tank): the first 4.3 m are the street's own (shopUnit's tank on its stand, aerial and shed), then the washing, then
             the stair head or the room, then the lean-to against the back wall. What stands beside a taller house keeps to the other side: that wall has windows and machines of its own */
          const y = top + 0.015, room = r[0] < 0.24 && far < FULL, head = !room && r[0] < 0.88, lean = !room && r[11] < 0.30 && far <= FULL, tl = lt > top + 0.5, tn = nt > top + 0.5, both = tl && tn, side = tl !== tn ? (tl ? 1 : -1) : r[1] < 0.5 ? -1 : 1;
          let from = dp - 0.6, to = 4.4;                                                                            // (where the stair head or the room begins and ends, back from the front)
          if (room) {                                                                                             // a room somebody built up there: brick and board, its window lit, tin over it
            const rw = w * (0.62 + 0.2 * r[2]), rd = 3.6 + 1.8 * r[3], rh = 2.45, rx = both ? cx : cx + side * (w - rw) * 0.42, d0 = 4.9 + 1.2 * r[4], rz = Z(d0 + rd / 2);
            boxW(P, rx, y + rh / 2, rz, rw, rh, rd, 63 & ~48);
            const zF = Z(d0) + f * 0.012, wx = rx - rw * 0.16, ww = 1.0 + 0.5 * r[5];
            if (r[6] < 0.62) fq(mRoom, wx - ww / 2, wx + ww / 2, y + 0.95, y + 1.95, zF, f, roomCell(wx - ww / 2, wx + ww / 2, 1.0, y)); else fq(mWinDark, wx - ww / 2, wx + ww / 2, y + 0.95, y + 1.95, zF, f, WINCELL(0));
            fq(mShopDark, rx + rw * 0.22, rx + rw * 0.22 + 0.8, y, y + 1.95, zF, f);
            const zq = [Z(d0 - 0.5), Z(d0 + rd + 0.35)].sort((a, b) => a - b), yh = y + rh + 0.42, yl = y + rh + 0.06, hiF = f > 0;
            quad(A.tin, [rx - rw / 2 - 0.25, hiF ? yl : yh, zq[1]], [rx + rw / 2 + 0.25, hiF ? yl : yh, zq[1]], [rx + rw / 2 + 0.25, hiF ? yh : yl, zq[0]], [rx - rw / 2 - 0.25, hiF ? yh : yl, zq[0]], rx * 0.7, 0);
          } else if (head) {                                                                                // the stair head, its door, a lamp over some
            const lng = r[20] < 0.34, sw = Math.min(lng ? 3.0 + 0.7 * r[2] : 1.9 + 0.7 * r[2], w - (both ? 1.2 : 0.7)), sd = lng ? 1.9 + 0.5 * r[3] : 2.6 + 1.4 * r[3], sh = 2.3 + 0.75 * r[4], sx = both || r[21] < 0.2 ? cx : cx + side * (w / 2 - sw / 2 - 0.12); from = 5.0 + r[5] * (lean ? 0.3 : dp - 5.4 - sd); to = from + sd; const sz = Z(from + sd / 2);
            boxW(P, sx, y + sh / 2, sz, sw, sh, sd, 63 & ~48);
            if (r[23] < 0.3) { const hq = r[24] < 0.5 ? 0.42 : 0.06, lq = r[24] < 0.5 ? 0.06 : 0.42; quad(A.tin, [sx - sw / 2 - 0.2, y + sh + lq, sz + sd / 2 + 0.3], [sx + sw / 2 + 0.2, y + sh + lq, sz + sd / 2 + 0.3], [sx + sw / 2 + 0.2, y + sh + hq, sz - sd / 2 - 0.3], [sx - sw / 2 - 0.2, y + sh + hq, sz - sd / 2 - 0.3], sx * 0.7, 0); }
            else boxW(A.roof, sx, y + sh + 0.06, sz, sw + 0.36, 0.12, sd + 0.36, 63 & ~32);
            fq(mShopDark, sx - 0.42, sx + 0.42, y, y + 1.98, sz + f * (sd / 2 + 0.012), f);
            if (r[6] < 0.42 && far < FULL) { const lz = sz + f * (sd / 2 + 0.16); ABOVE55.lamps.push([sx, y + 2.2, lz, 0.2, r[7] < 0.6 ? 1.0 : 0.8, r[7] < 0.6 ? 0.72 : 0.94, r[7] < 0.6 ? 0.42 : 1.0, 0, 0]);
              ABOVE55.pools.push([sx, y + 0.02, lz + f * 0.9, 1.9]); }
            const nt2 = r[23] >= 0.3 && r[8] < 0.62 ? 1 + (r[9] < 0.36 && sw > 2.3 ? 1 : 0) : 0;                     // (tanks on a flat cap only)
            for (let k = 0; k < nt2; k++) lathe(r[10] < 0.32 ? mTankBlue : mTank, [[0.53, 0], [0.53, 1.1], [0.44, 1.26], [0.0, 1.32]], sx + (nt2 > 1 ? (k - 0.5) * 1.14 : 0), y + sh + 0.12, sz, 9);
            if (!nt2 && r[23] >= 0.3 && r[15] < 0.8 && far < FULL) { const hx = sx + (r[16] - 0.5) * (sw - 1.3), hy = y + sh + 0.12;                    // a dish on its post on a cap with no tank, turned up to the south
              bar(mSteelDark, [hx, hy, sz], [hx, hy + 0.5, sz], 0.025, 4); const dg = new THREE.SphereGeometry(0.62, 10, 3, 0, Math.PI * 2, 0, 0.75); _rm.makeRotationX(-2.2).setPosition(hx, hy + 0.95, sz - 0.28); geo(mACBody, dg, _rm); }
          }
          if (far > FULL) return;
          if (lean) {                                                                                     // a lean-to: tin on four posts across the back, things under it in the dark
            const d1 = Math.min(2.2 + 1.9 * r[12], dp - 0.8 - (head ? to : 6.0)), hw = r[25] < 0.45, zq = [Z(dp - 0.3), Z(dp - 0.3 - d1)].sort((a, b) => a - b), xa = hw && side < 0 ? cx : u0 + 0.3, xb = hw && side > 0 ? cx : u1 - 0.3, hB = f > 0 ? 2.15 : 2.55, hF = f > 0 ? 2.55 : 2.15;
            for (const px of [xa + 0.1, xb - 0.1]) { bar(mSteelDark, [px, y, zq[0] + 0.1], [px, y + hB, zq[0] + 0.1], 0.03, 4); bar(mSteelDark, [px, y, zq[1] - 0.1], [px, y + hF, zq[1] - 0.1], 0.03, 4); }
            quad(A.tin, [xa - 0.15, y + hF + 0.03, zq[1] + 0.2], [xb + 0.15, y + hF + 0.03, zq[1] + 0.2], [xb + 0.15, y + hB + 0.03, zq[0] - 0.2], [xa - 0.15, y + hB + 0.03, zq[0] - 0.2], xa * 0.7, 0); }
          { const n = r[13] < 0.5 && !both ? 1 + ((r[14] * 3) | 0) : 0;                                                        // compressors along the side wall
            for (let k = 0; k < n; k++) { const ax = cx - side * (w / 2 - 0.36), az = Z(4.95 + k * 1.05); boxW(mACBody, ax, y + 0.38, az, 0.34, 0.56, 0.84, 63 & ~32); } }
          if (r[18] < 0.4 && !room) { const lz = Z(4.5 + r[19] * Math.max(0, (head ? from - 0.9 : lean ? 6.4 : 8.6) - 4.5)), ly = y + 1.72, x0 = u0 + 0.35, x1 = u1 - 0.35;              // washing on a line from side to side
            for (const px of [x0, x1]) bar(mSteelDark, [px, y, lz], [px, ly + 0.05, lz], 0.022, 4); bar(mCable, [x0, ly, lz], [x1, ly, lz], 0.008, 3);
            for (let q = 0, px = x0 + 0.25; px < x1 - 0.5 && q < 6; q++) { const v = wlh(px * 7.7 + lz), sheet = v > 0.72, cw = sheet ? 1.25 : 0.42 + 0.2 * v, ch = sheet ? 1.05 : 0.6 + 0.2 * v; if (px + cw > x1 - 0.15) break;
              quadUV(mCloth[sheet ? 2 : [0, 4, 6, 3][(v * 5.5) | 0 & 3]], [px, ly - ch, lz], [px + cw, ly - ch, lz], [px + cw, ly, lz], [px, ly, lz]); px += cw + 0.16; } }
        });
      });
    }
    /* THE BLOCKS' OWN INSIDES (fitted on a map of what stands before it was drawn: masters/v33.0, the ABOVE fork's map): lanes on every line of the city's 30 m grid that nothing stands
       on, the small houses that face them side by side, the back houses and sheds in what is left, one place in six a yard, a big tree in a few. Pure: `taken` the rectangles that
       stand already ([x, z, half width, half depth]), `R` a seeded stream; so it can be run and drawn outside the game */
    function abovePack(taken, R, o) {
      const T = taken.map(q => q.slice()), out = { houses: [], lanes: [], trees: [], spots: [] };
      /* a coarse hash of what stands, 12 m a cell, so a try costs a few looks */
      const H = new Map(), C = 12, put = (q) => { for (let i = Math.floor((q[0] - q[2]) / C); i <= Math.floor((q[0] + q[2]) / C); i++) for (let j = Math.floor((q[1] - q[3]) / C); j <= Math.floor((q[1] + q[3]) / C); j++) { const k = i * 4096 + j; let L = H.get(k); if (!L) H.set(k, L = []); L.push(q); } };
      T.forEach(put);
      const hit = (x, z, hw, hd, m) => { for (let i = Math.floor((x - hw - m) / C); i <= Math.floor((x + hw + m) / C); i++) for (let j = Math.floor((z - hd - m) / C); j <= Math.floor((z + hd + m) / C); j++) { const L = H.get(i * 4096 + j); if (L) for (const q of L) if (Math.abs(q[0] - x) < q[2] + hw + m && Math.abs(q[1] - z) < q[3] + hd + m) return true; } return false; };
      /* the lanes: each line cut where a block stands on it, kept where it runs eight metres and more */
      const run = (along, at, a, b) => { let s = null; for (let t = a; t <= b + 1; t += 1) { const ok = t <= b && !(along ? hit(t, at, 0.5, 2.1, 0.15) : hit(at, t, 2.1, 0.5, 0.15)); if (ok && s == null) s = t; if (!ok && s != null) { if (t - 1 - s >= 8) out.lanes.push(along ? [true, at, s - 0.5, t - 0.5] : [false, at, s - 0.5, t - 0.5]); s = null; } } };
      for (const z of o.laneZ) run(true, z, o.x0, o.x1); for (const x of o.laneX) for (const [a, b] of o.zones) run(false, x, a, b);
      const laneRects = out.lanes.map(([al, at, a, b]) => al ? [(a + b) / 2, at, (b - a) / 2, 2.1] : [at, (a + b) / 2, 2.1, (b - a) / 2]); laneRects.forEach(put);
      /* the big trees, each in a yard */
      for (let k = 0; k < 120 && out.trees.length < o.trees; k++) { const Z = o.zones[k % 2], x = o.cx + (R() - 0.5) * 210, z = Z[k % 2 ? 0 : 1] + (k % 2 ? 1 : -1) * (6 + R() * 78), h = 8.5 + R() * 3.5; if (hit(x, z, 3.0, 3.0, 0.2)) continue; put([x, z, 2.7, 2.7]); out.trees.push([x, z, h, R() * 6.28]); }
      const add = (x, z, w, d, front) => { put([x, z, w / 2, d / 2]); out.houses.push([x, z, w, d, front]); };
      /* first the houses that face a lane, side by side along it, as deep as the block allows */
      for (const [al, at, a, b] of out.lanes) for (const sd of [-1, 1]) for (let t = a; t < b - 3; ) {
        const w0 = 4.2 + R() * 3.4, d0 = 6.4 + R() * 4.2, gap = R(); let done = 0;
        for (const w of [w0, 4.0]) { for (let d = d0; d >= 4.2; d -= 0.7) { const u = t + w / 2, v = at + sd * (2.15 + d / 2); if (u + w / 2 > b) break; const x = al ? u : v, z = al ? v : u, W = al ? w : d, D = al ? d : w; if (!hit(x, z, W / 2, D / 2, 0.02)) { add(x, z, W, D, al ? (sd > 0 ? 4 : 3) : (sd > 0 ? 2 : 1)); done = w; break; } } if (done) break; }
        t += done ? done + (gap < 0.14 ? 0.9 + gap * 9 : 0.05) : 0.8; }
      /* then what is left between them: sheds and back houses wherever one fits, one place in six left as a yard */
      for (const [z0, z1] of o.zones) for (let z = z0; z < z1; z += 2.4) for (let x = o.x0; x < o.x1; x += 2.4) { const w0 = 4.0 + R() * 3.4, d0 = 4.0 + R() * 3.4, k = R(); if (k < 0.16) { if (k < 0.012) out.spots.push([x, z]); continue; }
        for (const s of [1, 0.78, 0.6]) { const w = w0 * s, d = d0 * s; if (w < 2.6 || d < 2.6) break; if (!hit(x, z, w / 2, d / 2, 0.3)) { add(x, z, w, d, 0); break; } } }
      return out;
    }
    function aboveCity(parent, taken) {
      const A = aboveMats(), X0 = LOB.x, CZ = ST.rail, R = rng(55730), houses = [], tins = [], tanks = [], cars = [], y = GY_DRIVE + 0.03;
      const laneZ = [YARD55.z0 - 2.6], laneX = []; for (let k = 0; k < 15; k++) { const z = CZ - 210 + 30 * k; if (z < SHOPH.near - 19 && Math.abs(z - YARD55.z0) > 8 || z > SHOPH.far + 16 && z < CZ + 187) laneZ.push(z); } for (let x = -150; x <= 150; x += 30) laneX.push(X0 + x);
      const Pk = abovePack(taken, R, { x0: X0 - 166, x1: X0 + 166, cx: X0, laneZ, laneX, zones: [[CZ - 207, SHOPH.near - 15.5], [SHOPH.far + 15.5, CZ + 183]], trees: 5 }), R2 = rng(55733);
      /* (its seed one that reads as an old plain house in the city's shader: no office's glass, no gallery up its back) */
      const oldSeed = () => { for (let k = 0; k < 60; k++) { const s = Math.round(R2() * 4096) / 4096; if ((s * 17.31) % 1 > 0.94) return s; } return 0.5; };
      for (const [x, z, w, d, front] of Pk.houses) { const k = R2(), r1 = R2(), r2 = R2(), r3 = R2(), h = front ? (k < 0.24 ? 3.4 + r1 * 0.5 : k < 0.80 ? 6.2 + r1 * 0.9 : 9.3 + r1 * 1.4) : (k < 0.6 ? 2.7 + r1 * 0.7 : 5.6 + r1 * 0.8), seed = oldSeed(), fr = front || (r2 < 0.5 ? 3 : 4);
        houses.push({ x, z, w, d, h, y: GY_DRIVE, ry: 0, seed, lit: 0.08 + 0.24 * r2, tone: r3 * 0.6, crown: 0, front: fr, back: fr < 3 ? 3 - fr : 7 - fr });
        if (h < 8.4 && r3 < 0.76) { const tile = r3 < 0.27, acr = w >= d ? r1 < 0.75 : r1 < 0.25, span = acr ? d : w, rh = Math.min(tile ? 0.34 * span : 0.2 * span, tile ? 2.4 : 1.5);       // its ridge along its longer side, mostly
          tins.push({ x, z, y: GY_DRIVE + h, w: (acr ? w : d) + 0.5, d: span + 0.5, h: rh, ry: acr ? 0 : Math.PI / 2, seed, lit: 0, tone: 0, crown: tile ? 10 : 9 }); }
        else if (r1 < 0.5 && w > 3.4) tanks.push({ x: x + (r2 - 0.5) * (w - 1.8), z: z + (r3 - 0.5) * (d - 1.8), y: GY_DRIVE + h, w: 1.1, d: 1.1, h: 1.35, ry: 0, seed: r2, lit: 0, tone: 0, crown: 7 }); }
      /* the lanes: their asphalt under their lamps (the picture's two pools a 30 m), a lamp's point over each, a car left here and there */
      for (const [al, at, a, b] of Pk.lanes) { quadPart(A.lane, ...(al ? [[a, y, at + 2.1], [b, y, at + 2.1], [b, y, at - 2.1], [a, y, at - 2.1]] : [[at + 2.1, y - 0.004, b], [at + 2.1, y - 0.004, a], [at - 2.1, y - 0.004, a], [at - 2.1, y - 0.004, b]]), al ? [a, 0, b, 4.4] : [b, 0, a, 4.4]);
        for (let u = Math.ceil((a - 7.5) / 15) * 15 + 7.5; u <= b; u += 15) ABOVE55.lamps.push(al ? [u, GY_DRIVE + 5.0, at - 1.9, 0.34, 1.0, 0.55, 0.22, 0, 0] : [at - 1.9, GY_DRIVE + 5.0, u, 0.34, 1.0, 0.55, 0.22, 0, 0]);
        if (cars.length < 16 && b - a > 14 && R2() < 0.34) { const u = a + 4 + R2() * (b - a - 8), s = R2() < 0.5 ? 1 : -1; cars.push(al ? { x: u, y: GY_DRIVE + 0.04, z: at + s * 1.15, ry: Math.PI / 2 + (s > 0 ? 0 : Math.PI), suv: R2() < 0.3, c: (R2() * 8) | 0 } : { x: at + s * 1.15, y: GY_DRIVE + 0.04, z: u, ry: s > 0 ? 0 : Math.PI, suv: R2() < 0.3, c: (R2() * 8) | 0 }); } }
      if (houses.length) cityBlocks(parent, houses, "the small houses along the lanes, seen from a room");
      if (tins.length) cityBlocks(parent, tins, "their tin and tile roofs, seen from a room", cityRoofGeo());
      if (tanks.length) cityBlocks(parent, tanks, "their water tanks, seen from a room", cityTankGeo());
      const trees = Pk.trees.map(([x, z, h, ry]) => ({ x, y: GY_DRIVE, z, s: h, ry }));
      if (have('w54rainfar') && trees.length) many('w54rainfar', trees, parent, 0.3, (made) => { for (const im of made) { im.name = 'the rain trees among the houses, seen from a room'; im.frustumCulled = false; im.receiveShadow = false; } }); else if (trees.length) waiting.add('w54rainfar');
      ABOVE55.houses = houses.length; return cars;
    }
    /* cars left for the night, seen from a room (the road's own light bodies): `cars` [{ x, y, z, ry, suv, c }] */
    const PARKC55 = [[0.74, 0.75, 0.77], [0.10, 0.10, 0.11], [0.42, 0.44, 0.47], [0.36, 0.06, 0.05], [0.08, 0.13, 0.26], [0.60, 0.58, 0.52], [0.20, 0.21, 0.23], [0.55, 0.56, 0.60]];
    function aboveParked(parent, cars) {
      for (const [key, suv] of [['w55carup', false], ['w55suvup', true]]) { const L = cars.filter(c => !!c.suv === suv); if (!L.length) continue;
        many(key, L, parent, 0.3, (made) => { for (const im of made) { im.name = 'cars parked for the night, seen from a room'; im.frustumCulled = false; im.receiveShadow = false;
          L.forEach((c, i) => im.setColorAt(i, CARS55.c.setRGB(...PARKC55[c.c % PARKC55.length]))); if (im.instanceColor) im.instanceColor.needsUpdate = true; } }); }
    }
    /* THE HOTEL'S OWN YARD, under the twelfth floor's windows. From that window the sill hides everything nearer than 13 m from the wall, so what is to be seen stands along the lane:
       the wall and its gate, the guard's hut with its light on, the staff's motorbikes under a tin roof, their cars in the bays, the laundry's low wing with its ducts on the roof, its lit
       door and the hotel's sheets on the lines */
    function aboveYard(parent) {
      const A = aboveMats(), { x0, x1, z0, z1 } = YARD55, y = GY_DRIVE, cars = [], bikes = [], G = 63 & ~32, W0 = x1 - 7.6;
      floor(A.yard, x0, z0, x1, z1, y + 0.01);
      for (const [xa, xb] of [[x0, LOB.x - 9.5], [LOB.x - 3.5, x1]]) boxW(mConcrete, (xa + xb) / 2, y + 1.1, z0, xb - xa, 2.2, 0.18, G);
      for (const px of [x0, x1]) boxW(mConcrete, px, y + 1.1, (z0 + z1) / 2, 0.18, 2.2, z1 - z0, G);
      for (const px of [LOB.x - 9.5, LOB.x - 3.5]) { boxW(mConcrete, px, y + 1.3, z0, 0.36, 2.6, 0.36, G); ABOVE55.lamps.push([px, y + 2.85, z0, 0.26, 1.0, 0.85, 0.6, 0, 0]); }
      for (let k = 0; k <= 7; k++) floor(mLine, LOB.x - 1.4 + k * 2.6 - 0.05, z0 + 0.5, LOB.x - 1.4 + k * 2.6 + 0.05, z0 + 5.2, y + 0.022);
      [[0, 1, false], [1, 0, true], [3, 6, false], [4, 3, false], [6, 7, true]].forEach(([k, c, suv]) => cars.push({ x: LOB.x - 0.1 + k * 2.6, y: y + 0.02, z: z0 + 2.9, ry: k % 2 ? 0 : Math.PI, suv, c }));
      cars.push({ x: LOB.x - 14.2, y: y + 0.02, z: z0 + 8.0, ry: Math.PI / 2 + 0.05, suv: true, c: 0 });                                                          // the hotel's own car
      /* the laundry's wing: a low block from the building to the lane's wall, its ducts and hoods on the roof, its door open on the yard, the sheets on lines over it */
      { const kh = 3.4, wz = (z0 + 0.2 + z1) / 2, wd = z1 - z0 - 0.2; boxW(mStonePale, (W0 + x1) / 2, y + kh / 2, wz, x1 - W0, kh, wd, 63 & ~48); floor(A.roof, W0, z0 + 0.2, x1, z1, y + kh);
        for (const px of [W0 + 0.08, x1 - 0.08]) boxW(mStonePale, px, y + kh + 0.16, wz, 0.16, 0.32, wd, G); boxW(mStonePale, (W0 + x1) / 2, y + kh + 0.16, z0 + 0.28, x1 - W0, 0.32, 0.16, G);
        for (const [vx, vz] of [[W0 + 1.5, z0 + 6.4], [W0 + 1.5, z0 + 9.0]]) { boxW(mGalv, vx, y + kh + 0.3, vz, 0.9, 0.6, 0.9, G); lathe(mGalv, [[0.0, 0], [0.26, 0], [0.26, 1.05], [0.46, 1.1], [0.46, 1.26], [0.0, 1.4]], vx, y + kh + 0.6, vz, 10); }
        boxW(mGalv, W0 + 1.5, y + kh + 0.55, z0 + 7.7, 0.42, 0.42, 1.9, G);
        for (let k = 0; k < 3; k++) { boxW(mACBody, W0 + 6.4, y + kh + 0.55, z0 + 5.8 + k * 1.6, 1.0, 1.1, 1.3, G); lathe(mShopDark, [[0.0, 0], [0.4, 0], [0.4, 0.02], [0.0, 0.021]], W0 + 6.4, y + kh + 1.11, z0 + 5.8 + k * 1.6, 10); }
        const dz = z0 + 4.4, X = W0 - 0.012; quadPart(mRoom, [X, y + 0.02, dz - 0.6], [X, y + 0.02, dz + 0.6], [X, y + 2.15, dz + 0.6], [X, y + 2.15, dz - 0.6], roomCell(dz - 0.6, dz + 0.6, 2.13, 3.3)); quadPart(mRoom, [X, y + 1.2, dz + 2.2], [X, y + 1.2, dz + 4.6], [X, y + 2.1, dz + 4.6], [X, y + 2.1, dz + 2.2], roomCell(dz + 2.2, dz + 4.6, 0.9, 5.1));
        ABOVE55.pools.push([W0 - 1.7, y + 0.03, dz, 5.0]); ABOVE55.lamps.push([W0 - 0.25, y + 2.6, dz, 0.34, 0.85, 0.95, 1.0, 0, 0]);
        for (let q = 0; q < 3; q++) { const lz = z0 + 1.2 + q * 1.35, xa = W0 + 0.6, xb = x1 - 0.5, ly = y + kh + 1.95; for (const px of [xa, xb]) bar(mGalv, [px, y + kh, lz], [px, ly + 0.08, lz], 0.03, 4); bar(mCable, [xa, ly, lz], [xb, ly, lz], 0.01, 3);
          for (let k = 0; k < 3; k++) { if (q === 1 && k === 2) continue; const px = xa + 0.25 + k * 2.05, h = 1.3 + 0.25 * wlh(k + q * 5.0); quadUV(mCloth[2], [px, ly - h, lz], [px + 1.75, ly - h, lz], [px + 1.75, ly, lz], [px, ly, lz]); } } }
      /* the staff's motorbikes, half of them under a tin roof; the guard's hut by the gate */
      { const sx0 = x0 + 0.5, sx1 = x0 + 6.4, sz0 = z0 + 0.4, sz1 = z0 + 3.0; for (const px of [sx0 + 0.1, sx1 - 0.1]) for (const pz of [sz0 + 0.1, sz1 - 0.1]) bar(mGalv, [px, y, pz], [px, y + 2.3, pz], 0.035, 4);
        quad(A.tin, [sx0 - 0.2, y + 2.24, sz1 + 0.35], [sx1 + 0.2, y + 2.24, sz1 + 0.35], [sx1 + 0.2, y + 2.6, sz0 - 0.2], [sx0 - 0.2, y + 2.6, sz0 - 0.2], 0, 0); for (let k = 0; k < 6; k++) bikes.push({ x: sx1 + 0.7 + k * 0.74, y, z: z0 + 1.7, ry: 0.12 * (wlh(k * 3.1) - 0.5), s: 0.84 }); }
      { const hx = LOB.x - 11.2, hz = z0 + 1.35; boxW(mStonePale, hx, y + 1.2, hz, 1.7, 2.4, 1.9, 63 & ~48); boxW(A.roof, hx, y + 2.46, hz, 2.1, 0.12, 2.3, G); quadPart(mRoom, [hx + 0.862, y + 0.95, hz + 0.6], [hx + 0.862, y + 0.95, hz - 0.6], [hx + 0.862, y + 1.95, hz - 0.6], [hx + 0.862, y + 1.95, hz + 0.6], roomCell(hz - 0.6, hz + 0.6, 1.0, 9.7)); ABOVE55.pools.push([hx + 2.2, y + 0.03, hz + 0.4, 4.2]); }
      for (const [lx, lz] of [[LOB.x + 6.4, z0 + 7.2], [LOB.x - 14.0, z0 + 5.4]]) { lathe(mGalv, [[0.0, 0], [0.1, 0], [0.09, 0.5], [0.055, 5.6], [0.0, 5.65]], lx, y, lz, 6); bar(mGalv, [lx, 5.4, lz], [lx, 5.62, lz - 1.0], 0.035, 4); boxW(mSodium, lx, 5.58, lz - 1.1, 0.2, 0.05, 0.42, 63); ABOVE55.lamps.push([lx, 5.55, lz - 1.1, 0.6, 1.0, 0.62, 0.28, 0, 0]); ABOVE55.pools.push([lx, y + 0.03, lz - 1.1, 15.0]); }
      return { cars, bikes };
    }
    /* the carts and the kerb's motorbikes seen from a room (light bodies; the street's own are drawn from the street only): placed by the street's own places */
    function aboveKerb(parent, bikes) {
      const z0 = ST.drive[1] - 1.05, carts = [];
      for (const px of [-109.5, -71, -47.5, -20.4, 19.6]) { carts.push({ x: LOB.x + px, y: GY_DRIVE, z: z0, ry: Math.PI }); if (px < -21) { ABOVE55.lamps.push([LOB.x + px - 0.1, GY_DRIVE + 1.66, z0 + 0.1, 0.32, 1.0, 0.8, 0.5, 0, 0]); ABOVE55.pools.push([LOB.x + px, GY_DRIVE + 0.03, z0, 4.4]); } }
      for (const [px, a] of [[-93.0, 0.33], [-92.1, 0.24], [-60.0, 0.4], [-59.0, 0.31], [16.2, -0.4], [17.45, -0.36], [18.7, -0.42], [20.0, -0.38], [28.6, -0.42], [29.5, -0.35], [33.4, -0.46]]) bikes.push({ x: LOB.x + px, y: GY_DRIVE, z: z0, ry: a, s: 0.84 });      // (the street's own places)
      const kit = (key, L, name) => { if (!L.length) return; if (!have(key)) { waiting.add(key); return; } many(key, L, parent, 0.3, (made) => { for (const im of made) { im.name = name; im.frustumCulled = false; im.receiveShadow = false; } }); };
      kit('w55cartup', carts, "the noodle carts, seen from a room"); kit('w55motoup', bikes, 'the parked motorbikes, seen from a room');
    }
    /* the bus and the tuk-tuks among the cars: their files' far bodies alone, one instanced mesh a kind, moved by the city's clock with the cars (cityTick, CARS55) */
    function aboveRoad(parent, list) {
      const by = {}; for (const c of list) (by[c.key] = by[c.key] || []).push(c);
      for (const key in by) { const L = by[key]; if (!have(key)) { waiting.add(key); continue; }
        parseOnce(key).then(({ scene: src }) => { if (!alive) return; src.updateMatrixWorld(true); let far = null; src.traverse(o => { if (o.isMesh && /_far$/.test(o.name)) far = o; }); if (!far) return;
          const mat = far.material.clone(); mats.push(mat); bronzeLift({ material: mat }); const im = new THREE.InstancedMesh(far.geometry, mat, L.length); im.name = "the traffic's " + key.slice(3) + ', seen from a room'; im.visible = upW != null; im.frustumCulled = false; im.castShadow = im.receiveShadow = false;
          im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); parent.add(im); owned.push(im); UPONLY.push(im); CARS55.sets.push({ im, cars: L, base: far.matrixWorld.clone() }); }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); }); }
    }
    /* THE LOT: called once by the city's block (b_world.js), after the blocks stand; `standing` the lists of what stands already */
    function aboveBuild(standing) {
      const g = new THREE.Group(); g.name = "the roofs, the lanes and the yards, seen from a room"; g.visible = false; gLs.add(g); ABOVE55.g = g; ABOVE55.lamps = []; ABOVE55.pools = []; UPONLY.push(g);
      const taken = []; for (const L of standing) for (const b of L) if ((b.y || 0) <= GY_DRIVE + 0.5 && Math.abs(b.x - LOB.x) < 200 && Math.abs(b.z - ST.rail) < 260) { const c = Math.abs(Math.cos(b.ry || 0)), s = Math.abs(Math.sin(b.ry || 0)); taken.push([b.x, b.z, (b.w * c + b.d * s) / 2, (b.w * s + b.d * c) / 2]); }
      { const n0 = SHOPH.near - 14.8, f1 = SHOPH.far + 14.8; taken.push([LOB.x, (n0 + f1) / 2, 230, (f1 - n0) / 2]); }                                                // the street itself and its two rows, to the backs of their houses
      taken.push([(YARD55.x0 + YARD55.x1) / 2, (YARD55.z0 + ST.porch + 1) / 2, (YARD55.x1 - YARD55.x0) / 2 + 0.3, (ST.porch + 1 - YARD55.z0) / 2 + 0.3]);                       // the hotel and its yard
      aboveRoofs(g); const cars = aboveCity(g, taken), Y = aboveYard(g); for (const c of Y.cars) cars.push(c); aboveKerb(g, Y.bikes); aboveParked(g, cars);
      flush(g);
      /* the lamps as one set of points, the pools as one mesh */
      if (ABOVE55.lamps.length) cityLamps(g, ABOVE55.lamps, "the roofs' and the lanes' lamps, seen from a room");
      if (ABOVE55.pools.length) { const p = [], u = [], ix = []; ABOVE55.pools.forEach(([x, y, z, s], i) => { const h = s / 2, k = i * 4; p.push(x - h, y, z + h, x + h, y, z + h, x + h, y, z - h, x - h, y, z - h); u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); });
        const q = new THREE.BufferGeometry(); owned.push(q); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); q.setIndex(ix);
        const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffb070, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m); const o = new THREE.Mesh(q, m); o.name = "the roofs' and the yard's pools of light, seen from a room"; o.renderOrder = 2; g.add(o); }
      return g;
    }
