    /* ================================================================ HIS FLAT AS A LIVED-IN ROOM (v35.0, the sets; docs/V35.0-SETS.md: counted over its two chapters, episode 5 chapter 1's dawn and
       night and chapter 4's next morning, the plainest place of the older chapters: up to 54 % of the picture lit and with nothing in it; his R53 of chapter 4: "why is it so empty"). THE SAME PIECE IN BOTH
       (masters/up/sets/flat.js, copied by tools/sets.mjs, never edited here). ADDED, NOTHING MOVED (R241): the walls, ceilings and floors keep their colours and get their grain, joints and true size; the
       shade where they meet and under what stands on them; the switches, sockets and the door's intercom every flat has; the kitchen's tiled splashback, its cupboards' joints and pulls, a few things on
       its counter; a print over the sofa; the day curtains drawn aside at the glass; the balcony's drips, its drain. No light, no download */
    const FLAT_SET = (() => {
      const S = SETK, H = FLAT.ceil, g = hisG, over = (m, map, hex = 0xffffff, rough = null) => { m.map = map; m.color.set(hex); if (rough != null) m.roughness = rough; m.needsUpdate = true; };
      /* 1 · THE SURFACES at their true size, each its own colour still */
      const plaster = S.wall({ base: '#ecebe6', seed: 51021, m: 1.6, px: 512, tone: 0.016, relief: 0.011 });
      over(mHisWall, plaster); over(mHisCeil, plaster, 0xffffff);
      over(mPorcelain, S.tiles({ base: [196, 190, 180], grout: '#8a847a', nu: 4, nv: 4, tu: 0.6, tv: 0.6, px: 1024, gw: 0.0034, vary: 0.055, vein: 0.02, speck: 0.003, seed: 51020 }));
      over(mCorrWall, S.wall({ base: '#d8cdb8', seed: 51023, m: 1.6, px: 512, tone: 0.02, relief: 0.012 }));
      over(mStoneTop, S.wall({ base: '#3a3a3c', seed: 51026, m: 0.7, px: 256, tone: 0.05, grain: 0.3, relief: 0.05, holes: 0, warm: 0 }));
      over(mSlab, S.wall({ base: '#9a9890', seed: 51027, m: 2.4, px: 512, tone: 0.045, grain: 0.035, relief: 0.03, laps: 0.006, holes: 5 }));
      over(mVeneer, S.wood({ base: '#6a4a34', seed: 51028, m: 0.5, mv: 1.4, px: 256, k: 0.16 }));

      /* 2 · THE SHADE where they meet, and under what stands there */
      const sh = S.shades(g, 'the shade of his rooms');
      sh.room({ x0: LIV.x0, x1: LIV.x1, z0: LIV.z0, z1: LIV.z1, y1: H, walls: 'nwe', doors: [['n', HX - 4.25, HX - 3.35], ['n', HX - 0.5, HX + 2.95], ['e', PASS.z0, PASS.z1]] });
      sh.line([LIV.x0, H, LIV.z1 - 0.06], [LIV.x1, H, LIV.z1 - 0.06], [0, 0, -1], [0, -1, 0], 0.3, 0.12);
      sh.room({ x0: CORR.x0, x1: CORR.x1, z0: CORR.z0, z1: LIV.z0 - 0.15, y1: 2.6, walls: 'nse', doors: [['n', HX - 7.7, HX - 5.9], ['n', HX - 3.15, HX - 1.85], ['n', HX + 0.9, HX + 2.7], ['s', HX - 4.64, HX - 2.92], ['s', HX - 9.08, HX - 7.92]] });
      sh.room({ x0: BALC.x0 + 0.125, x1: BALC.x1 - 0.125, z0: LIV.z1 + 0.06, z1: BALC.z1, y0: -0.05, y1: H, walls: 'we', top: 0.24 });
      sh.line([BALC.x0, H, LIV.z1 + 0.06], [BALC.x1, H, LIV.z1 + 0.06], [0, 0, 1], [0, -1, 0], 0.5, 0.2);
      const A = HIS.altar, SF = HIS.sofa, DN = HIS.dining; sh.foot(A.x, 0, A.z, 0.46, 0.94, 0.46, 0.13); sh.foot(SF.x, 0, SF.z, 2.02, 0.84, 0.42, 0.2); sh.foot(DN.x, 0, DN.z, DN.w * 0.9, DN.d * 0.86, 0.2, 0.3);
      for (const c of [HIS.chair1, HIS.chair2]) sh.foot(c.x, 0, c.z, 0.4, 0.4, 0.24, 0.14); sh.foot(HIS.bag.x, 0, HIS.bag.z, 0.36, 0.22, 0.4, 0.09, HIS.bag.ry);
      sh.foot(HX - 3.4, -0.05, 3.3, 0.46, 0.46, 0.26, 0.14, 0.3); sh.foot(HX - 2.6, -0.05, 3.4, 0.46, 0.46, 0.26, 0.14, -0.2); sh.foot(HX - 1.6, -0.05, 3.6, 0.3, 0.3, 0.5, 0.12, 1.2); sh.foot(HX + 1.9, -0.05, 3.35, 1.0, 0.46, 0.14, 0.24);
      /* the altar cabinet's and the sofa's back on their walls */
      sh.line([LIV.x0, 0, A.z + 0.425], [LIV.x0, 1.0, A.z + 0.425], [0, 0, 1], [1, 0, 0], 0.14, 0.3); sh.line([LIV.x0, 0, A.z - 0.425], [LIV.x0, 1.0, A.z - 0.425], [0, 0, -1], [1, 0, 0], 0.14, 0.3); sh.line([LIV.x0, 1.03, A.z - 0.45], [LIV.x0, 1.03, A.z + 0.45], [0, 1, 0], [1, 0, 0], 0.16, 0.26);

      /* 3 · THE KITCHEN: tiles between the counter and the cupboards, the cupboards' own doors, pulls and the shade under them */
      const KX0 = HX - 0.5, KX1 = HX + 2.3, KF = LIV.z0 + 0.35, mSplash = M({ map: S.tiles({ base: [231, 227, 217], grout: '#bdb6a8', nu: 6, nv: 12, tu: 0.2, tv: 0.1, px: 512, bond: 0.5, gw: 0.0026, vary: 0.045, vein: 0.006, gloss: 0.05, seed: 51029 }), roughness: 0.32 });
      { const q = new THREE.Mesh(new THREE.PlaneGeometry(KX1 - KX0, 0.68), mSplash); q.name = 'the tiles over his counter'; owned.push(q.geometry); q.position.set((KX0 + KX1) / 2, 1.26, LIV.z0 + 0.0035); const u = q.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (KX1 - KX0), 0.92 + u.getY(i) * 0.68); g.add(q); }
      sh.line([KX0, 1.6, LIV.z0 + 0.004], [KX1, 1.6, LIV.z0 + 0.004], [0, -1, 0], [0, 0, 1], 0.34, 0.34); sh.line([KX0, 0.92, LIV.z0 + 0.004], [KX1, 0.92, LIV.z0 + 0.004], [0, 1, 0], [0, 0, 1], 0.07, 0.3); sh.line([KX0, 0.9201, LIV.z0 + 0.006], [KX1, 0.9201, LIV.z0 + 0.006], [0, 0, 1], [0, 1, 0], 0.2, 0.3);
      sh.line([KX0, 0, LIV.z0 + 0.612], [HX + 2.95, 0, LIV.z0 + 0.612], [0, 0, 1], [0, 1, 0], 0.26, 0.4); sh.line([KX0, 0.88, LIV.z0 + 0.6115], [KX1, 0.88, LIV.z0 + 0.6115], [0, -1, 0], [0, 0, 1], 0.05, 0.4); sh.line([KX0, 2.3, LIV.z0], [KX1, 2.3, LIV.z0], [0, 1, 0], [0, 0, 1], 0.16, 0.22);
      const bt = S.bits(g, 'the small things of his walls', { rough: 0.45 }); bt.at(HX, 0, KF, 0);
      for (const x of [0.2, 0.9, 1.6]) bt.box('#8f8b82', x, 1.95, 0.0002, 0.0035, 0.698, 0.0012, 0.0002);
      for (const x of [-0.15, 0.55, 1.25, 1.95]) bt.box('#a9adb0', x, 1.612, 0.004, 0.22, 0.012, 0.009, 0.002);
      bt.at(HX, 0, LIV.z0 + 0.61, 0); for (const [x, w] of [[-0.35, 0.16], [0.7, 0.22], [1.22, 0.22]]) bt.box('#a9adb0', x, 0.78, 0.008, w, 0.012, 0.012, 0.003);
      bt.box('#3c3a37', 0.9, 0.045, -0.0015, 2.8, 0.09, 0.004, 0.0005); bt.box('#a9adb0', 1.75, 0.735, 0.026, 0.46, 0.014, 0.014, 0.004); for (const s of [-0.2, 0.2]) bt.box('#a9adb0', 1.75 + s, 0.735, 0.012, 0.012, 0.012, 0.024, 0.002);

      /* 4 · WHAT EVERY FLAT'S WALLS HAVE: switches and the door's intercom beside it, sockets low down, the ceiling's lamps (off by day) and its smoke alarm */
      bt.at(HX, 0, LIV.z0, 0); bt.switches(-3.16, 1.2, 3).box('#f1f0ec', -3.16, 1.5, 0.012, 0.15, 0.21, 0.024, 0.005).box('#12161a', -3.16, 1.535, 0.0245, 0.116, 0.076, 0.002, 0.0006); for (const s of [-0.036, 0, 0.036]) bt.disc('#d9d7d0', -3.16 + s, 1.448, 0.0255, 0.0095, 0.004, 14); for (let i = 0; i < 5; i++) bt.box('#8d8b85', -3.16, 1.414 + i * 0.0052, 0.0243, 0.05, 0.0018, 0.0008, 0.0001);
      bt.socket(-0.86, 0.3, 2).socket(-3.0, 0.3, 2).socket(1.62, 1.16, 2); bt.at(LIV.x0, 0, 0, Math.PI / 2).socket(-1.35, 0.3, 2).socket(1.25, 0.3, 2);
      bt.at(LIV.x1, 0, 0, -Math.PI / 2).switches(-0.02, 1.2, 2);
      for (const x of [-3.5, -1.6, 0.4, 2.1]) for (const z of [-1.15, 1.15]) { bt.lie(HX + x, H, z, -1).disc('#f3f2ee', 0, 0, 0.004, 0.056, 0.008, 28).disc('#d8d5cc', 0, 0, 0.0086, 0.043, 0.0016, 28); } bt.lie(HX - 0.6, H, 0, -1).disc('#f1f0ec', 0, 0, 0.014, 0.058, 0.028, 28).disc('#e2e0d9', 0, 0, 0.031, 0.03, 0.007, 20);
      bt.at(HX, 0, LIV.z1 - 0.11, 0).box('#c9c6bd', -0.8, H - 0.075, 0, 7.5, 0.022, 0.03, 0.004);
      bt.done();

      /* 5 · A PRINT OVER THE SOFA: hills in mist, his own two prints' kin (nobody in it) */
      { const W = 768, Hh = 320, [c, x] = S.pic(W, Hh), r = S.chance(5113), sky = x.createLinearGradient(0, 0, 0, Hh); sky.addColorStop(0, '#c4d2d6'); sky.addColorStop(0.5, '#e6e6de'); sky.addColorStop(1, '#efece2'); x.fillStyle = sky; x.fillRect(0, 0, W, Hh);
        const L = 7; for (let k = 0; k < L; k++) { const t = k / (L - 1), n = 7 + k * 3, h = Array.from({ length: n + 2 }, () => r()), fine = Array.from({ length: 130 }, () => r()), base = Hh * (0.3 + 0.62 * t), amp = Hh * (0.2 - 0.06 * t), col = [172 - 128 * t, 188 - 122 * t, 190 - 134 * t].map(v => v | 0), top = [];
          for (let i = 0; i <= W; i += 2) { const f = i / W * n, a = f | 0, u = f - a, s = u * u * (3 - 2 * u), q = i / W * 128, b = q | 0; top.push(base - amp * (h[a] + (h[a + 1] - h[a]) * s) - (2 + 5 * t) * (fine[b] + (fine[b + 1] - fine[b]) * (q - b)) - (t > 0.5 ? r() * 3 * t : 0)); }
          const gr = x.createLinearGradient(0, base - amp, 0, base + Hh * 0.16); gr.addColorStop(0, `rgba(${col.join(',')},${0.55 + 0.4 * t})`); gr.addColorStop(1, `rgba(${col.map(v => v + (232 - v) * (0.75 - 0.6 * t) | 0).join(',')},${0.5 + 0.45 * t})`); x.fillStyle = gr; x.beginPath(); x.moveTo(0, Hh); top.forEach((y, i) => x.lineTo(i * 2, y)); x.lineTo(W, Hh); x.fill(); }
        const im = x.getImageData(0, 0, W, Hh); for (let i = 0; i < im.data.length; i += 4) { const v = (r() - 0.5) * 9; im.data[i] += v; im.data[i + 1] += v; im.data[i + 2] += v; } x.putImageData(im, 0, 0);
        const G = new THREE.Group(); G.name = 'the print over his sofa'; G.position.set(SF.x, 1.62, LIV.z0); g.add(G); const fr = S.bits(G, 'its frame', { rough: 0.55 }), fw = 1.24, fh = 0.62, b = 0.022, o = '#8a6a48'; fr.at(0, 0, 0, 0).box('#f4f2ec', 0, 0, 0.009, fw - b, fh - b, 0.012, 0.001);
        fr.box(o, 0, fh / 2 - b / 2, 0.015, fw, b, 0.03, 0.003).box(o, 0, -fh / 2 + b / 2, 0.015, fw, b, 0.03, 0.003).box(o, -fw / 2 + b / 2, 0, 0.0149, b, fh - 2 * b, 0.0298, 0.003).box(o, fw / 2 - b / 2, 0, 0.0149, b, fh - 2 * b, 0.0298, 0.003).done();
        const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.4167), M({ map: S.texture(c, 0), roughness: 0.55 })); owned.push(p.geometry); p.position.z = 0.0158; G.add(p);
        const X0 = SF.x - fw / 2, X1 = SF.x + fw / 2, Y0 = 1.62 - fh / 2, Y1 = 1.62 + fh / 2; sh.line([X0, Y0, LIV.z0], [X1, Y0, LIV.z0], [0, -1, 0], [0, 0, 1], 0.075, 0.42); sh.line([X0, Y0, LIV.z0], [X0, Y1, LIV.z0], [-1, 0, 0], [0, 0, 1], 0.035, 0.3, 0.16); sh.line([X1, Y0, LIV.z0], [X1, Y1, LIV.z0], [1, 0, 0], [0, 0, 1], 0.035, 0.3, 0.16); }
      sh.done();

      /* 6 · THE DAY CURTAINS, drawn aside at both ends of his glass */
      { const mC = M({ map: S.wall({ base: '#d9d3c6', seed: 51033, m: 0.5, px: 256, tone: 0.012, grain: 0.05, relief: 0.03, laps: 0, holes: 0 }), roughness: 0.95, side: THREE.DoubleSide, emissive: 0x141310 });
        S.curtain(g, 'his curtain, the altar side', mC, { x: LIV.x0 + 0.26, z: LIV.z1 - 0.12, w: 0.4, y0: 0.02, y1: H - 0.09, folds: 7, deep: 0.04, seed: 3 }); S.curtain(g, 'his curtain, the passage side', mC, { x: LIV.x1 - 0.26, z: LIV.z1 - 0.12, w: 0.4, y0: 0.02, y1: H - 0.09, folds: 7, deep: 0.04, seed: 8 }); }

      /* 7 · WHAT HANDS, SHOES, WATER AND THE CANDLE HAVE LEFT */
      const mk = S.marks(g, 'the marks on his walls');
      mk.on('z', LIV.z0, 1, HX - 3.13, 1.24, 'mHand', 0.34, 0.36, 0.2).on('z', LIV.z0, 1, HX - 2.86, 0.24, 'mScuff', 0.62, 0.26, 0.5).on('z', LIV.z0, 1, HX - 0.72, 0.3, 'mScuff', 0.42, 0.22, 0.35, { flip: true }).on('z', LIV.z0, 1, HX - 3.18, 2.28, 'mCrack', 0.4, 0.4, 0.12)
        .on('x', LIV.x0, 1, A.z - 0.24, 2.0, 'mSoot', 0.62, 1.25, 0.1).on('x', LIV.x0, 1, -1.5, 0.22, 'mScuff', 0.6, 0.24, 0.35)
        .on('z', CORR.z0, 1, HX - 4.9, 0.42, 'mScuff', 0.9, 0.34, 0.7).on('z', CORR.z0, 1, HX - 1.0, 0.46, 'mScuff', 0.8, 0.3, 0.55, { flip: true }).on('z', CORR.z0, 1, HX - 4.2, 1.3, 'mHand', 0.5, 0.34, 0.4).on('z', CORR.z0, 1, HX - 4.75, 2.36, 'mDrips', 0.5, 0.46, 0.32);
      for (const [X, f] of [[BALC.x0 + 0.125, 1], [BALC.x1 - 0.125, -1]]) mk.on('x', X, f, 3.75, 2.2, 'mDrips', 0.7, 1.2, 0.6).on('x', X, f, 3.1, 2.35, 'mDrip', 0.5, 0.9, 0.5).on('x', X, f, 3.3, 0.12, 'mDamp', 1.5, 0.34, 0.5);
      mk.on('y', -0.05, 1, HX - 1.6, 3.62, 'mRing', 0.52, 0.52, 0.5).done();
      return { sh };
    })();
