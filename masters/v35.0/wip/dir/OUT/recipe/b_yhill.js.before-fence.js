    /* ================================================================ SET C, THE HILL'S FOOT (the tracker's CP5.2), built for real
       FROM THE PHOTOGRAPHS (docs/research/V32.0-CHANGI.md 2: looked at full size, never committed, nothing of them in
       the game): a steep grass slope; one long narrow concrete stair up it between chunky side kerbs, with landings; one
       rusted pipe rail on its left, broken in places; across the slope's TOP an old chain-link fence on posts with
       cranked heads, a gate at the stair's head and a blue board beside it; behind, the white three-storey block end-on,
       a dark hipped roof with wide eaves, CHANGI HOSPITAL in black on its end wall beside a plain round plaque (the
       real one carries a badge: no organisation's device is drawn, v9.3), louvred windows black; a lower two-storey
       wing to its left; a tall later slab behind; big trees round them.
       AT NIGHT, with no light on the site (the note's own account): the slope is black, the stair's edges and the rail
       catch his torch, the fence's mesh glints, THE BOARD ANSWERS A TORCH (it is reflective: `hillTick`), the block is a
       pale mass against a sky lit from below, its windows black.
       THE GROUND: the hill is a mound behind the road's bank. Its slope comes down to the footway only between about
       s 195 and 218 of the road before it grew (HE(): b_world.js; 279 and 302 now); before and after, its foot stands 14 m back behind the bank and the two walls of forest (b_xroad.js
       stops them for it), and its top is flat for the blocks. One function gives its height anywhere (`hillAt`), so the
       stair, the fence, the trees and the blocks stand on it.
       Nobody walks here (the walls of the road keep him on it), so nothing of it is solid. */
    const HILL54 = { board: null, at: null, k: 0, t: 0, far: [] };

    /* THE BLOCK'S END WALL, 15 m by 11.2 m: white render gone grey in streaks under every sill and down from the eaves;
       three floors of louvred windows, black; the place's name in black capitals beside a plain round plaque; a
       rainwater pipe; a door at the ground. Painted pale: the night and its haze darken it */
    function wHospEnd54(seed) {
      const W = 1024, H = 768, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 15.0;
      x.fillStyle = '#d9d4c6'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 260, 0.03, 14, 90);
      for (let i = 0; i < 90; i++) { const sx = r() * W, w = 2 + r() * 12, L = 60 + r() * 420, a = 0.04 + r() * 0.1, y0 = r() < 0.5 ? 0 : r() * H * 0.6;
        const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, y0, w, L); }
      /* moss low down and at the corners */
      for (let i = 0; i < 160; i++) { const px = r() * W, py = H - r() * r() * 190, q = 6 + r() * 26; x.fillStyle = `rgba(${52 + r() * 20},${70 + r() * 24},${44 + r() * 14},${0.05 + r() * 0.09})`; x.beginPath(); x.ellipse(px, py, q, q * 0.6, 0, 0, 6.2832); x.fill(); }
      /* the floors' string courses (R7, 15 Dec 2026: the upper one between the vents and the name, as the photograph from the
         stair's foot has it) */
      for (const y of [3.75, 8.25]) { const py = H - y / 11.2 * H; x.fillStyle = 'rgba(70,66,58,0.35)'; x.fillRect(0, py - 3, W, 6); x.fillStyle = 'rgba(255,255,250,0.18)'; x.fillRect(0, py - 6, W, 3); }
      const win = (u, y, w, h, lou) => { const px = (u + 7.5) * pm, py = H - (y + h) / 11.2 * H, pw = w * pm, ph = h / 11.2 * H;
        x.fillStyle = '#0a0b0c'; x.fillRect(px, py, pw, ph);
        if (lou) { x.fillStyle = 'rgba(86,84,78,0.55)'; for (let k = 0; k < Math.floor(ph / 9); k++) x.fillRect(px + 2, py + 3 + k * 9, pw - 4, 3); }
        x.strokeStyle = 'rgba(120,116,104,0.8)'; x.lineWidth = 3; x.strokeRect(px, py, pw, ph);
        const g = x.createLinearGradient(0, py + ph, 0, py + ph + 90); g.addColorStop(0, 'rgba(48,46,40,0.3)'); g.addColorStop(1, 'rgba(48,46,40,0)'); x.fillStyle = g; x.fillRect(px - 2, py + ph, pw + 4, 90); };
      /* (R7, 15 Dec 2026: laid out again from the photograph taken from the stair's foot, measured across the wall: the name
         and its plaque at the TOP floor under the eave, a dark window at the top left; two wide vents of white upright bars
         in a row below the string course; the tall narrow windows in pairs under them; the ground floor's small windows and
         its door behind the fence and the slope's top) */
      const vent = (u, y, w, h) => { const px = (u + 7.5) * pm, py = H - (y + h) / 11.2 * H, pw = w * pm, ph = h / 11.2 * H;
        x.fillStyle = '#0c0d0e'; x.fillRect(px, py, pw, ph);
        x.fillStyle = '#ddd8ca'; const n = Math.round(w / 0.19); for (let k = 0; k <= n; k++) x.fillRect(px + k * pw / n - 3, py, 6, ph);
        x.fillStyle = '#e2ddcf'; x.fillRect(px - 8, py - 9, pw + 16, 10); x.fillRect(px - 6, py + ph - 1, pw + 12, 8);
        x.strokeStyle = 'rgba(120,116,104,0.7)'; x.lineWidth = 2; x.strokeRect(px - 8, py - 9, pw + 16, ph + 17);
        const g = x.createLinearGradient(0, py + ph, 0, py + ph + 80); g.addColorStop(0, 'rgba(48,46,40,0.28)'); g.addColorStop(1, 'rgba(48,46,40,0)'); x.fillStyle = g; x.fillRect(px - 2, py + ph + 7, pw + 4, 80); };
      /* (the steps' own photograph, build 83 beside it: a row of five small windows right under the eave, across the wall) */
      for (const u of [-5.55, -3.1, -0.65, 3.7, 5.65]) win(u, 10.3, 0.9, 0.7, false);
      vent(-5.55, 6.55, 4.2, 0.95); vent(0.9, 6.55, 4.2, 0.95);
      for (const u of [-4.42, -2.43, 0.21, 4.17]) win(u, 4.2, 0.88, 1.8, false);
      for (const u of [-5.8, -3.6, 3.4]) win(u, 1.3, 1.0, 1.0, true);
      win(-0.6, 0, 1.2, 2.3, false);
      /* the name, as the wall has it: two lines of black capitals at the top floor; the plaque left of it, plain (the real
         one carries a badge: no organisation's device is drawn, v9.3) */
      x.fillStyle = '#14130f'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = 'bold 68px Arial, Helvetica, sans-serif';
      const nx = (-1.35 + 7.5) * pm, yA = H - 9.7 / 11.2 * H, yB = H - 8.85 / 11.2 * H;
      x.fillText('CHANGI', nx, yA); x.fillText('HOSPITAL', nx, yB);
      { const cx = (-3.4 + 7.5) * pm, cy = H - 9.27 / 11.2 * H; x.fillStyle = 'rgba(178,186,192,0.6)'; x.beginPath(); x.arc(cx, cy, 40, 0, 6.2832); x.fill();
        x.strokeStyle = 'rgba(120,128,136,0.55)'; x.lineWidth = 3; x.stroke(); }
      /* a rainwater pipe down the right, its stain */
      { const px = (6.6 + 7.5) * pm; x.fillStyle = 'rgba(60,58,52,0.9)'; x.fillRect(px, 0, 7, H); x.fillStyle = 'rgba(40,38,34,0.16)'; x.fillRect(px - 10, 0, 28, H); }
      return c;
    }
    /* A LONG SIDE of it, 34 m by 11.2 m, drawn on clear glass: the ground floor's square openings, two floors of arches
       above with their lattice rails; every opening is a HOLE in the picture, the dark of the verandah behind it built */
    function wHospSide54(seed) {
      const W = 2048, H = 512, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 34.0, py = (y) => H - y / 11.2 * H;
      x.fillStyle = '#d6d1c3'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 300, 0.03, 12, 80);
      for (let i = 0; i < 150; i++) { const sx = r() * W, w = 2 + r() * 10, L = 40 + r() * 260, a = 0.04 + r() * 0.1, y0 = [0, py(7.45), py(3.75)][Math.floor(r() * 3)];
        const g = x.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, y0, w, L); }
      for (const y of [3.75, 7.45]) { x.fillStyle = 'rgba(70,66,58,0.4)'; x.fillRect(0, py(y) - 2, W, 5); }
      x.globalCompositeOperation = 'destination-out';
      const BAY = 34 / 10;
      for (let b = 0; b < 10; b++) { const u0 = b * BAY + 0.45, u1 = (b + 1) * BAY - 0.45, w = (u1 - u0) * pm;
        x.fillRect(u0 * pm, py(3.05), w, py(0.25) - py(3.05));                                               // the ground floor's square opening
        for (const y0 of [4.85, 8.5]) { const top = y0 + 1.55, rad = w / 2;                                  // an arch a floor: straight sides, a round head
          x.beginPath(); x.moveTo(u0 * pm, py(y0)); x.lineTo(u0 * pm, py(top)); x.arc(u0 * pm + rad, py(top), rad, Math.PI, 0); x.lineTo(u1 * pm, py(y0)); x.closePath(); x.fill(); } }
      x.globalCompositeOperation = 'source-over';
      /* the lattice rails under each arch: a band of crossed bars, pale */
      for (let b = 0; b < 10; b++) { const u0 = b * BAY + 0.45, u1 = (b + 1) * BAY - 0.45;
        for (const y0 of [3.95, 7.6]) { const a = u0 * pm, e = u1 * pm, t = py(y0 + 0.9), bt = py(y0);
          x.fillStyle = '#cfcabc'; x.fillRect(a, t, e - a, 5); x.fillRect(a, bt - 5, e - a, 5);
          x.strokeStyle = '#c9c4b6'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { const q0 = a + (e - a) * k / 4, q1 = a + (e - a) * (k + 1) / 4; x.beginPath(); x.moveTo(q0, t); x.lineTo(q1, bt); x.moveTo(q1, t); x.lineTo(q0, bt); x.stroke(); } } }
      return c;
    }
    /* THE LOWER WING'S FRONT, 22.5 m by 7.6 m: two floors, nine windows a floor, black; the same tired white */
    function wHospWing54(seed) {
      const W = 1024, H = 384, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 22.5, py = (y) => H - y / 7.6 * H;
      x.fillStyle = '#d2cdbf'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 200, 0.03, 12, 70);
      for (let i = 0; i < 80; i++) { const sx = r() * W, w = 2 + r() * 10, L = 40 + r() * 200, a = 0.04 + r() * 0.1; const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(52,50,42,${a})`); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, r() < 0.6 ? 0 : py(3.7), w, L); }
      x.fillStyle = 'rgba(70,66,58,0.4)'; x.fillRect(0, py(3.7) - 2, W, 5);
      for (let f = 0; f < 2; f++) for (let k = 0; k < 9; k++) { const u = 0.7 + k * 2.4, y = 0.95 + f * 3.7; x.fillStyle = '#090a0b'; x.fillRect(u * pm, py(y + 1.7), 1.6 * pm, py(y) - py(y + 1.7)); x.strokeStyle = 'rgba(120,116,104,0.75)'; x.lineWidth = 2; x.strokeRect(u * pm, py(y + 1.7), 1.6 * pm, py(y) - py(y + 1.7));
        x.beginPath(); x.moveTo((u + 0.8) * pm, py(y + 1.7)); x.lineTo((u + 0.8) * pm, py(y)); x.stroke(); }
      return c;
    }
    /* THE TALL LATER SLAB, seen far behind: bands of dark windows between pale spandrels */
    function wHospSlab54(seed) {
      const W = 512, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#c9c5b9'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 120, 0.035, 12, 70);
      for (let f = 0; f < 7; f++) { const y = 22 + f * 70; x.fillStyle = '#0b0c0d'; x.fillRect(14, y, W - 28, 34); x.fillStyle = 'rgba(120,116,104,0.7)'; for (let k = 1; k < 10; k++) x.fillRect(14 + (W - 28) * k / 10 - 1, y, 3, 34); }
      for (let i = 0; i < 40; i++) { const sx = r() * W, L = 60 + r() * 300; const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, 'rgba(52,50,42,0.12)'); g.addColorStop(1, 'rgba(52,50,42,0)'); x.fillStyle = g; x.fillRect(sx, 0, 3 + r() * 8, L); }
      return c;
    }
    /* THE BOARD on the fence: blue, white words. The place's real boards carry an authority's mark, a telephone number and
       a code; this one carries the words alone (v9.3) */
    function wBoard54() {
      const W = 512, H = 352, [c, x] = wCanvas(W, H), r = rng(54290);
      x.fillStyle = '#1b4a9a'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 40, 0.05, 6, 40);
      x.strokeStyle = '#eef2f6'; x.lineWidth = 6; x.strokeRect(12, 12, W - 24, H - 24);
      x.fillStyle = '#f2f5f8'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = 'bold 62px Arial, Helvetica, sans-serif'; x.fillText('STATE', W / 2, 78); x.fillText('PROPERTY', W / 2, 146);
      x.fillRect(60, 188, W - 120, 5);
      x.font = 'bold 44px Arial, Helvetica, sans-serif'; x.fillText('NO TRESPASSING', W / 2, 238);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.fillText('Trespassers will be prosecuted', W / 2, 296);
      /* rust at two of its bolts, a scrape */
      for (const [bx, by] of [[30, 30], [W - 30, H - 30]]) { const g = x.createRadialGradient(bx, by, 2, bx, by, 30); g.addColorStop(0, 'rgba(110,60,30,0.7)'); g.addColorStop(1, 'rgba(110,60,30,0)'); x.fillStyle = g; x.fillRect(bx - 30, by - 30, 60, 60); }
      return c;
    }

    /* ONE TREAD of the stair, seen from above (its nosing along the picture's foot): old concrete, its front edge worn pale
       by feet, the back of it dark and green where nobody steps and the wet stays, a few fallen leaves */
    function wTread54(seed) {
      const W = 256, H = 128, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#77746c'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 2600; i++) { const v = 70 + r() * 80; x.fillStyle = `rgba(${v},${v - 2},${v - 8},${0.15 + r() * 0.25})`; x.fillRect(r() * W, r() * H, 1 + r() * 1.5, 1 + r() * 1.5); }
      { const g = x.createLinearGradient(0, 0, 0, H * 0.5); g.addColorStop(0, 'rgba(22,30,18,0.78)'); g.addColorStop(1, 'rgba(22,30,18,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H * 0.5); }
      for (let i = 0; i < 40; i++) { const px = r() * W, py = r() * r() * H * 0.6, q2 = 4 + r() * 14; x.fillStyle = `rgba(${40 + r() * 20},${62 + r() * 26},${34 + r() * 14},${0.18 + r() * 0.3})`; x.beginPath(); x.ellipse(px, py, q2, q2 * 0.5, 0, 0, 6.2832); x.fill(); }
      { const g = x.createLinearGradient(0, H * 0.78, 0, H); g.addColorStop(0, 'rgba(200,196,184,0)'); g.addColorStop(1, 'rgba(200,196,184,0.5)'); x.fillStyle = g; x.fillRect(0, H * 0.78, W, H * 0.22); }
      x.fillStyle = 'rgba(20,20,18,0.55)'; x.fillRect(0, H - 3, W, 3);
      for (let i = 0; i < 9; i++) { const px = r() * W, py = 10 + r() * (H - 26), a = r() * 3.14; x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = `rgba(${96 + r() * 50},${70 + r() * 30},${30 + r() * 16},0.85)`; x.beginPath(); x.ellipse(0, 0, 7 + r() * 4, 2.6 + r() * 1.4, 0, 0, 6.2832); x.fill(); x.restore(); }
      return c;
    }

    function hillBuild() {
      const q = rng(54200), H = HILLTOP.rise, RUN = HILLTOP.run, dA = XS.left - 0.4, ST = RS.stair;
      const S0 = HE(166), S1 = HE(232), OPEN0 = HE(184), OPEN1 = HE(232);     // the mound; where its mesh comes forward of the bank's line
      const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
      const wAt = (s) => sm(HE(184), HE(195), s) * (1 - sm(HE(218), HE(230), s));   // 1 where the slope comes down to the footway
      const footAt = (s) => dA - 14 * (1 - wAt(s));                           // the slope's foot: at the verge, or 14 m back behind the bank
      const bankAt = (d) => d > -6.1 ? 0 : Math.min(2.4, 2.4 * (-6.1 - d) / 5.9);
      /* (the slope is all but straight from foot to crest, so the stair, which is straight, lies IN it: with a rounder
         foot the stair's lower flight stood a third of a metre proud of the grass on its kerbs, like a new ramp: seen in
         the hill's first pictures, 14 Dec 2026) */
      const ease = (t) => { const e = 0.02; t = Math.min(1, Math.max(0, t)); return (t < e ? t * t / (2 * e) : t <= 1 - e ? t - e / 2 : (1 - e) - (1 - t) * (1 - t) / (2 * e)) / (1 - e); };
      const hillAt = (s, d) => Math.max(bankAt(d), H * ease((footAt(s) - d) / RUN));
      const P3h = (s, d, up = 0) => { const p = roadPos(s, d); return [p[0], hillAt(s, d) + up, p[1]]; };
      const night = (m, k) => { m.color.multiplyScalar(k); return m; };
      /* (v35.0: a reader of its first wide picture: "a smooth green dome lit from nowhere": it has half the sky's light it had, and the last lamp's, falling off up the slope from where that lamp stands) */
      const mSlope = lampLit(night(M({ map: wPic(wGrass54(54201, 150), 4.0, 4.0), roughness: 1 }), 0.62), { k: 1.0, night: 0.5 });
      const mConc = night(M({ map: wPic(wConcrete(54202), 1.4, 1.4), roughness: 0.94 }), 0.4);
      const mConcDark = night(M({ map: wPic(wConcrete(54203), 1.4, 1.4), roughness: 0.96 }), 0.26);
      const mTread = night(M({ map: wPic(wTread54(54212), 1, 1), roughness: 0.95 }), 0.5);
      /* (the rail's rust: brown and dull. Its first colour came up orange-red under the torch, the brightest thing on the
         hill after the board, and as thick as a wrist) */
      const mRustH = M({ color: 0x3a2318, roughness: 0.95, metalness: 0.1 });
      const mPostH = M({ color: 0x5c605e, roughness: 0.55, metalness: 0.5 });
      const mMeshH = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.45 }), 0.85);
      const mEnd = night(M({ map: wPic(wHospEnd54(54204), 1, 1), roughness: 0.9 }), 0.62);
      const mSide = night(M({ map: wPic(wHospSide54(54205), 1, 1), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 }), 0.6);
      const mWing = night(M({ map: wPic(wHospWing54(54206), 1, 1), roughness: 0.9 }), 0.55);
      const mSlab = night(M({ map: wPic(wHospSlab54(54207), 1, 1), roughness: 0.9 }), 0.42);
      const mWhite = night(M({ map: wPic(wWeather('#d2cdbf', 54208), 3.0, 3.0), roughness: 0.9 }), 0.55);
      const mDark = B({ color: 0x050607 });                                    // the dark behind an opening: nothing is lit in there
      const mRoofH = night(M({ map: wPic(wTile54(54209), 2.0, 2.0), roughness: 0.9, side: THREE.DoubleSide }), 0.34);
      const mSoffit = night(M({ map: wPic(wBoards(54210, '#8a8478', 40), 2.4, 2.4), roughness: 0.95, side: THREE.DoubleSide }), 0.36);
      const mBoard = M({ map: wPic(wBoard54(), 1, 1), roughness: 0.45, metalness: 0.1, emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0 });
      mBoard.emissiveMap = mBoard.map; mBoard.color.multiplyScalar(0.7);
      /* (R6's sweep of build 114: round the road's last point this wall stood as flat crowns on posts against the sky: solid under
         its crowns now, as the road's own walls: b_xroad.js wTreeWall54 `solid`) */
      const wallH = B({ map: wPic(wTreeWall54(54211, 70, true), 60, 26), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xaab0aa });

      /* ---- THE GROUND: one surface, smooth across its folds (each point's normal from the height's own slope) */
      { const Bt = batchOf(mSlope), DS = [dA, -4.8, -6.1, -9, -12, -15.4, -19.4, -23.4, -27.4, -32, -38, -44, -56, -76];
        const N = (s, d) => { const a = P3h(s - 0.5, d), b = P3h(s + 0.5, d), c = P3h(s, d - 0.5), e = P3h(s, d + 0.5);
          const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - c[0], vy = e[1] - c[1], vz = e[2] - c[2];
          let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
          const l = Math.hypot(nx, ny, nz) || 1; return [nx / l, ny / l, nz / l]; };
        for (let s = S0; s < S1 - 1e-6; s += 2) { const e = Math.min(S1, s + 2), fore = s >= OPEN0 && e <= OPEN1;
          for (let i = fore ? 0 : 4; i < DS.length - 1; i++) { const d0 = DS[i], d1 = DS[i + 1];
            const V = [[s, d0], [e, d0], [e, d1], [s, d1]].map(([a, b]) => ({ p: P3h(a, b), n: N(a, b), u: [-b, a] }));
            const ax = V[1].p[0] - V[0].p[0], az = V[1].p[2] - V[0].p[2], bx = V[2].p[0] - V[0].p[0], bz = V[2].p[2] - V[0].p[2];
            const upw = (az * bx - ax * bz) > 0;                                // does (0, 1, 2) face up?
            for (const k of (upw ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2])) { const v = V[k]; Bt.p.push(v.p[0], v.p[1], v.p[2]); Bt.n.push(v.n[0], v.n[1], v.n[2]); Bt.u.push(v.u[0], v.u[1]); } } }
        /* (its two ends, behind the forest's walls: closed, so no lens ever looks under it) */
        for (const se of [S0, S1]) for (let i = 4; i < DS.length - 1; i++) { const a = P3h(se, DS[i]), b = P3h(se, DS[i + 1]); quad(mConcDark, [a[0], 0, a[2]], [b[0], 0, b[2]], b, a); quad(mConcDark, [b[0], 0, b[2]], [a[0], 0, a[2]], a, b); } }

      /* ---- THE STAIR: 56 risers of 19.6 cm in seven flights of eight, a landing between; its foot on the verge at the
         footway's edge, its head at the fence's gate. Two chunky side kerbs follow it up, as the photographs have them.
         (His R7, laid beside the real stair's photograph by day, build 81: its landings come every eight or nine steps, and
         at each one a squared block of concrete stands up on either side of the stair; the build's four long flights ran
         up as one ramp of steps between smooth sloped copings) */
      const NST = 56, PER = 8, NLAND = Math.floor((NST - 1) / PER), RISE = H / NST, LAND = 1.05, TREAD = (RUN - 0.5 - NLAND * LAND) / NST, HALF = 0.62;
      const stairPts = [], landAt = [];                                        // [d, y] at each nosing, from the foot; each landing's outer edge
      { let d = dA - 0.25, y = 0; stairPts.push([d, y]);
        for (let i = 0; i < NST; i++) { y += RISE; const isLand = (i + 1) % PER === 0 && i < NST - 1, run = TREAD + (isLand ? LAND : 0); if (isLand) landAt.push([d, y]);
          const a0 = at3(ST - HALF, d, y - RISE), a1 = at3(ST + HALF, d, y - RISE), b0 = at3(ST - HALF, d, y), b1 = at3(ST + HALF, d, y);
          quad(mConcDark, a0, a1, b1, b0, 0, i * 0.37);                          // the riser, facing down the slope, in its tread's shade
          const c0 = at3(ST - HALF, d - run, y), c1 = at3(ST + HALF, d - run, y);
          quadUV(mTread, b0, b1, c1, c0);                                        // the tread, its nosing at the picture's foot
          d -= run; stairPts.push([d, y]); }
        /* the side kerbs: the steps' own ends, dark and mossy, 10 cm wide and 4 cm proud of the nosings, their faces down into
           the grass (R7, build 83's picture laid beside the real stair's: it has no raised pale kerb up its sides, the grass
           comes to the steps' ends; a pale coping 14 cm proud read as a wall up either side) */
        for (const sd of [-1, 1]) for (let i = 0; i < stairPts.length - 1; i++) { const [d0, y0] = stairPts[i], [d1, y1] = stairPts[i + 1], u0 = ST + sd * HALF, u1 = ST + sd * (HALF + 0.10);
          const a = at3(u0, d0, y0 + 0.04), b = at3(u1, d0, y0 + 0.04), c = at3(u1, d1, y1 + 0.04), e = at3(u0, d1, y1 + 0.04);
          if (sd > 0) { quad(mConcDark, a, b, c, e); quad(mConcDark, b, at3(u1, d0, y0 - 0.5), at3(u1, d1, y1 - 0.5), c); quad(mConcDark, at3(u0, d0, y0 - 0.5), a, e, at3(u0, d1, y1 - 0.5)); }
          else { quad(mConcDark, b, a, e, c); quad(mConcDark, at3(u1, d0, y0 - 0.5), b, c, at3(u1, d1, y1 - 0.5)); quad(mConcDark, a, at3(u0, d0, y0 - 0.5), at3(u0, d1, y1 - 0.5), e); } }
        /* the squared posts at each landing, either side: 30 cm square and 50 cm over the landing, a hand outside the steps,
           their foot in the grass (drawn both ways round, so no face is lost to its winding). (Build 83's were long blocks
           22 cm by 70 laid along the landing: the photograph's are small square posts) */
        const quad2 = (m, a, b, c, e) => { quad(m, a, b, c, e); quad(m, e, c, b, a); };
        for (const [d0, y0] of landAt) for (const sd of [-1, 1]) {
          const u0 = ST + sd * (HALF + 0.06), u1 = ST + sd * (HALF + 0.36), da = d0 - 0.2, db = d0 - 0.5, yt = y0 + 0.5, yb = y0 - 0.35;
          quad2(mConc, at3(u0, da, yt), at3(u1, da, yt), at3(u1, db, yt), at3(u0, db, yt));
          quad2(mConcDark, at3(u0, da, yb), at3(u1, da, yb), at3(u1, da, yt), at3(u0, da, yt));
          quad2(mConcDark, at3(u0, db, yb), at3(u1, db, yb), at3(u1, db, yt), at3(u0, db, yt));
          quad2(mConcDark, at3(u1, da, yb), at3(u1, db, yb), at3(u1, db, yt), at3(u1, da, yt));
          quad2(mConcDark, at3(u0, da, yb), at3(u0, db, yb), at3(u0, db, yt), at3(u0, da, yt)); }
        /* a slab at its foot, across the verge to the footway */
        ribbon(mConc, ST - HALF - 0.16, ST + HALF + 0.16, dA - 0.25, -XS.foot, 0.012, 0.012, { step: 0.8 }); }

      /* ---- ITS ONE RAIL, on the left going up: rusted pipe posts every nine risers, a top pipe and a middle one; two bays
         of it are gone (the top pipe of one hangs from its last post), one post leans */
      { const sR = ST - HALF - 0.08, posts = [];
        for (let i = 0; i < stairPts.length; i += 7) { const [d, y] = stairPts[i], lean = posts.length === 5 ? 0.16 : 0; posts.push({ d, y, lean });
          const a = at3(sR, d, y - 0.3), b = at3(sR - lean, d + lean * 0.4, y + 0.98); bar(mRustH, a, b, 0.019, 6); }
        for (let i = 0; i < posts.length - 1; i++) { const A = posts[i], Bq = posts[i + 1];
          if (i === 3) { const a = at3(sR, A.d, A.y + 0.96), b = at3(sR - 0.05, A.d - 0.9, A.y + 0.2); bar(mRustH, a, b, 0.016, 6); continue; }   // the top pipe, hanging from its post
          if (i === 4) continue;
          for (const h of [0.96, 0.52]) bar(mRustH, at3(sR - A.lean * h, A.d + A.lean * 0.4 * h, A.y + h), at3(sR - Bq.lean * h, Bq.d + Bq.lean * 0.4 * h, Bq.y + h), 0.016, 6); } }

      /* ---- THE FENCE along the slope's top, a metre back from its crest: chain-link 2.1 m on posts every 2.7 m, each with
         a head cranked out toward the road for three strands of wire; a GATE of two framed leaves at the stair's head,
         chained; the board beside it */
      { const crest = (s) => footAt(s) - RUN - 1.0, FS0 = HE(186), FS1 = HE(230); let prev = null;
        for (let s = FS0; s <= FS1 + 1e-6; s += 2.7) { const d = crest(s), p = P3h(s, d), gate = Math.abs(s - ST) < 1.36;
          const top = [p[0], p[1] + 2.1, p[2]], R = roadAt(s), hx = -R.tz * 0.34, hz = R.tx * 0.34, head = [top[0] + hx, top[1] + 0.34, top[2] + hz];
          bar(mPostH, [p[0], p[1] - 0.2, p[2]], top, 0.035, 6); bar(mPostH, top, head, 0.03, 6);
          if (prev && !(gate || prev.gate)) { quad(mMeshH, prev.p, p, top, prev.top, 0, 0);
            bar(mPostH, prev.top, top, 0.018, 5);
            for (const k of [0.3, 0.65, 1]) bar(mPostH, [prev.top[0] + (prev.head[0] - prev.top[0]) * k, prev.top[1] + 0.34 * k, prev.top[2] + (prev.head[2] - prev.top[2]) * k], [top[0] + hx * k, top[1] + 0.34 * k, top[2] + hz * k], 0.006, 4); }
          prev = { p, top, head, gate }; }
        /* the gate: two leaves of tube and mesh between two heavier posts, 2 m high, a chain where they meet */
        { const d = crest(ST), g0 = P3h(ST - 1.3, d), g1 = P3h(ST + 1.3, d), gm = P3h(ST, d), y0 = gm[1] + 0.08, y1 = gm[1] + 2.0;
          for (const g of [g0, g1]) bar(mPostH, [g[0], g[1] - 0.2, g[2]], [g[0], g[1] + 2.25, g[2]], 0.05, 8);
          for (const [a, b] of [[g0, gm], [gm, g1]]) { const A0 = [a[0], y0, a[2]], B0 = [b[0], y0, b[2]], A1 = [a[0], y1, a[2]], B1 = [b[0], y1, b[2]];
            quad(mMeshH, A0, B0, B1, A1, 0, 0); for (const [u, v] of [[A0, B0], [A1, B1], [A0, A1], [B0, B1], [A0, B1]]) bar(mPostH, u, v, 0.02, 6); }
          bar(mRustH, [gm[0] - 0.06, gm[1] + 1.05, gm[2]], [gm[0] + 0.06, gm[1] + 0.95, gm[2]], 0.02, 6);
          /* THE BOARD, a little right of the gate, wired to the mesh: it faces down the stair */
          const b0 = P3h(ST + 1.55, d, 1.0), b1 = P3h(ST + 2.75, d, 1.0), R = roadAt(ST), ox = -R.tz * 0.05, oz = R.tx * 0.05;
          const A = [b0[0] + ox, b0[1], b0[2] + oz], Bq = [b1[0] + ox, b1[1], b1[2] + oz];
          quadUV(mBoard, A, Bq, [Bq[0], Bq[1] + 0.82, Bq[2]], [A[0], A[1] + 0.82, A[2]]);
          HILL54.at = new THREE.Vector3((A[0] + Bq[0]) / 2, A[1] + 0.41, (A[2] + Bq[2]) / 2); HILL54.board = mBoard;
          /* (what it throws on the grass at its feet, a man's length down the slope) */
          { const c = [P3h(ST + 1.0, d, 0.04), P3h(ST + 3.3, d, 0.04), P3h(ST + 3.3, d + 1.9, 0.04), P3h(ST + 1.0, d + 1.9, 0.04)], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c.flat()), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2)); g.setIndex([0, 1, 2, 0, 2, 3, 2, 1, 0, 3, 2, 0]); owned.push(g); HILL54.foot = g; } } }
      /* ---- bushes gone wild by the stair's head and along the fence, as the photographs have them to the stair's right
         (real models: the road's own ixora, declared there), dark */
      /* (beside the real photograph, build 81: six round bushes stood in a row along the crest like a park's, where the real
         slope has one wild mass of shrubs to the right of the stair's head and none to its left: one mass now, crowded,
         sunk into the slope so no single round shape shows) */
      /* (build 83 by day, beside it again: the mass still stood as four round domes on the crest. The real one is a small tree
         over the stair's head with low wild growth under and beside it: eleven shrubs of mixed sizes, each sunk to half its
         height so only broken tops show and they run into one another, and a young angsana among them) */
      /* (build 85 by day: half-sunk, the shrubs still stood as a row of round domes along the crest, the ixora's own shape.
         Most of the growth is young trees now, as the photograph has it: the angsana and a young rain tree over the stair's
         head, five low shrubs sunk to their last third round their feet) */
      { const dB2 = dA - RUN, list = [[ST + 2.0, dB2 + 0.6, 2.2, -1.35], [ST + 3.6, dB2 + 1.9, 2.6, -1.45], [ST + 5.4, dB2 + 0.4, 2.0, -1.3],
                                         [ST + 7.0, dB2 + 2.4, 2.8, -1.5], [ST + 8.6, dB2 + 1.0, 2.1, -1.35]]
          .map(([s, d, size, sink]) => { const p = P3h(s, d, sink); return { x: p[0], y: p[1], z: p[2], ry: q() * 6.2832, s: size }; });
        if (have('w54rain')) { const t = P3h(ST + 7.8, dB2 + 1.6, -0.3); HILL54.far.push(stand('w54rain', t[0], t[1], t[2], q() * 6.2832, { parent: gR, s: 0.4,
          done: (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; } }); leafAll(m, g); } })); }
        if (have('w54ang')) { const t = P3h(ST + 4.4, dB2 + 2.0, -0.3); HILL54.far.push(stand('w54ang', t[0], t[1], t[2], q() * 6.2832, { parent: gR, s: 0.55,
          done: (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; } }); leafAll(m, g); } })); }
        /* (R7, 17 Dec 2026, beside his photograph again: the shrubs at the stair's head still read as smooth round domes on the
           crest, where the real growth is a thicket of young trees. Two of the five are young angsanas now, each its own size
           and turn (the draws of `q` as they were); the other three sunk to their last quarter, broken tops at their feet) */
        const youngAt = [[ST + 3.6, dB2 + 1.9, 0.36], [ST + 7.0, dB2 + 2.4, 0.46]];
        if (have('w54ang')) youngAt.forEach(([s0, d0, sc], i) => { const t = P3h(s0, d0, -0.3), it = list[i === 0 ? 1 : 3];
          HILL54.far.push(stand('w54ang', t[0], t[1], t[2], it.ry, { parent: gR, s: sc,
            done: (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; } }); leafAll(m, g); } })); });
        many('w5shrub', [list[0], list[2], list[4]].map(o => Object.assign({}, o, { y: o.y - 0.3 * o.s })), gR, 1.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.36); mt.roughness = 1; mt.metalness = 0; } }); }
      flush(gR);

      /* ---- THE BLOCKS, on the hill's flat top, in a frame of their own: u along the road at the stair (to the right as he
         looks up the stair), v away from the road, y up from the hilltop */
      { const TB = roadAt(ST - HILLTOP.blk), OB = roadPos(ST - HILLTOP.blk, dA - RUN - 9), L3 = (u, y, v) => [OB[0] + TB.tx * u + TB.tz * v, H + y, OB[1] + TB.tz * u - TB.tx * v];
        const W2 = 7.5, DEP = 34, EV = 11.2, OV = 1.7, RID = 4.2;
        /* the hilltop's own ground under the blocks and the far trees, a hand lower than the mound's top where the two
           overlap (the mound's mesh follows the road's curve and stops 50 m back: further in, on the inside of that
           curve, its lines would cross) */
        quad(mSlope, L3(-92, -0.06, -6), L3(92, -0.06, -6), L3(92, -0.06, 72), L3(-92, -0.06, 72));
        /* the end wall he looks up at; its other three walls; the dark behind the long sides' openings, 2.6 m in */
        quadUV(mEnd, L3(-W2, 0, 0), L3(W2, 0, 0), L3(W2, EV, 0), L3(-W2, EV, 0));
        quadUV(mSide, L3(-W2, 0, DEP), L3(-W2, 0, 0), L3(-W2, EV, 0), L3(-W2, EV, DEP));
        quadUV(mSide, L3(W2, 0, 0), L3(W2, 0, DEP), L3(W2, EV, DEP), L3(W2, EV, 0));
        quad(mWhite, L3(W2, 0, DEP), L3(-W2, 0, DEP), L3(-W2, EV, DEP), L3(W2, EV, DEP));
        quad(mDark, L3(-W2 + 2.6, 0, DEP), L3(-W2 + 2.6, 0, 0.3), L3(-W2 + 2.6, EV, 0.3), L3(-W2 + 2.6, EV, DEP));
        quad(mDark, L3(W2 - 2.6, 0, 0.3), L3(W2 - 2.6, 0, DEP), L3(W2 - 2.6, EV, DEP), L3(W2 - 2.6, EV, 0.3));
        for (const y of [3.75, 7.45]) for (const sd of [-1, 1]) { const a = sd * W2, b = sd * (W2 - 2.6);                    // the verandahs' floors, seen from below through the arches
          quad(mSoffit, L3(Math.min(a, b), y, 0.3), L3(Math.max(a, b), y, 0.3), L3(Math.max(a, b), y, DEP), L3(Math.min(a, b), y, DEP)); }
        /* the roof: a low hip over wide eaves; their boarded underside is what he sees most of, from the stair's foot */
        const e0 = [-W2 - OV, -OV], e1 = [W2 + OV, DEP + OV], r0 = [0, W2 + 0.2], r1 = [0, DEP - W2 - 0.2];
        quad(mSoffit, L3(e0[0], EV, e1[1]), L3(e1[0], EV, e1[1]), L3(e1[0], EV, e0[1]), L3(e0[0], EV, e0[1]));
        tri(mRoofH, L3(e0[0], EV + 0.05, e0[1]), L3(e1[0], EV + 0.05, e0[1]), L3(r0[0], EV + RID, r0[1]));
        tri(mRoofH, L3(e1[0], EV + 0.05, e1[1]), L3(e0[0], EV + 0.05, e1[1]), L3(r1[0], EV + RID, r1[1]));
        planar(mRoofH, [L3(e0[0], EV + 0.05, e1[1]), L3(e0[0], EV + 0.05, e0[1]), L3(r0[0], EV + RID, r0[1]), L3(r1[0], EV + RID, r1[1])]);
        planar(mRoofH, [L3(e1[0], EV + 0.05, e0[1]), L3(e1[0], EV + 0.05, e1[1]), L3(r1[0], EV + RID, r1[1]), L3(r0[0], EV + RID, r0[1])]);
        /* the eaves' edge, a board a hand deep all round */
        { const C = [[e0[0], e0[1]], [e1[0], e0[1]], [e1[0], e1[1]], [e0[0], e1[1]]];
          for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; quad(mSoffit, L3(a[0], EV - 0.16, a[1]), L3(b[0], EV - 0.16, b[1]), L3(b[0], EV + 0.06, b[1]), L3(a[0], EV + 0.06, a[1])); } }
        /* the brackets under the end's eave: eight, each a small timber from the wall out to the edge */
        for (let k = 0; k < 8; k++) { const u = -W2 + 0.9 + k * (2 * W2 - 1.8) / 7; bar(mSoffit, L3(u, EV - 1.0, 0.02), L3(u, EV - 0.12, -OV + 0.2), 0.07, 4); }
        /* THE LOWER WING to the left: two floors, a flat roof behind a low parapet */
        { const u0 = -30, u1 = -W2, v0 = 8, v1 = 19, h = 7.6;
          quadUV(mWing, L3(u0, 0, v0), L3(u1, 0, v0), L3(u1, h, v0), L3(u0, h, v0));
          quad(mWhite, L3(u0, 0, v1), L3(u0, 0, v0), L3(u0, h, v0), L3(u0, h, v1));
          quad(mWhite, L3(u1, 0, v1), L3(u0, 0, v1), L3(u0, h, v1), L3(u1, h, v1));
          quad(mRoofH, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h, v1), L3(u0, h, v1));
          quad(mWhite, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h + 0.5, v0), L3(u0, h + 0.5, v0)); }
        /* THE TALL SLAB far behind to the right: six floors, its lift tower */
        { const u0 = 13, u1 = 33, v0 = 44, v1 = 57, h = 24;
          quadUV(mSlab, L3(u0, 0, v0), L3(u1, 0, v0), L3(u1, h, v0), L3(u0, h, v0));
          quadUV(mSlab, L3(u0, 0, v1), L3(u0, 0, v0), L3(u0, h, v0), L3(u0, h, v1));
          quad(mWhite, L3(u1, 0, v0), L3(u1, 0, v1), L3(u1, h, v1), L3(u1, h, v0));
          quad(mRoofH, L3(u0, h, v0), L3(u1, h, v0), L3(u1, h, v1), L3(u0, h, v1));
          quad(mWhite, L3(u1 - 5, h, v0 + 0.3), L3(u1 - 1, h, v0 + 0.3), L3(u1 - 1, h + 3.2, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 0.3));
          quad(mWhite, L3(u1 - 5, h, v0 + 4.3), L3(u1 - 5, h, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 0.3), L3(u1 - 5, h + 3.2, v0 + 4.3)); }
        /* (R101, 16 Dec 2026) THE BUILDINGS' OUTLINE, for the red smoke his sight shows round all of them as he looks back (c_yfilm.js
           premonition): the main block's eave line and its two long sides, its ridge, the end's two corners; the wing's parapet and
           far corner; the slab's roof line and its corners. World points, in order, nothing drawn here */
        HILL54.sil = [];
        { const add = (u, y, v) => HILL54.sil.push(L3(u, y, v));
          /* (the end's eave line closer set than the rest: it is the edge his eye holds longest) */
          for (let u = -W2 - OV; u <= W2 + OV + 0.01; u += 1.6) add(u, EV + 0.6, -OV);
          /* (the long sides only where they leave the end wall, and no ridge: from the stair's foot the rest of both lies behind
             the end wall and the crest, and the smoke is drawn with no depth (the vision's spirit pass has none), so their wisps
             stood on the wall's face and on the slope below it: build 111's fourth pictures) */
          for (let v = 2; v <= 6; v += 4) { add(-W2 - OV, EV + 0.4, v); add(W2 + OV, EV + 0.4, v); }
          for (let y = 0.8; y <= EV; y += 2.6) { add(-W2 - 0.3, y, -0.5); add(W2 + 0.3, y, -0.5); }
          /* (the main block's points end here; the wing's, below) */
          HILL54.silMain = HILL54.sil.length;
          for (let u = -30; u <= -W2 - 1; u += 3) add(u, 8.6, 8);
          /* (the wing's lower corner is behind the crest from the stair's foot: its top only) */
          for (let y = 6.4; y <= 7.6; y += 2.6) add(-30.3, y, 7.8);
          /* (and the wing's here; the slab's after) */
          HILL54.silWing = HILL54.sil.length;
          for (let u = 13; u <= 33.01; u += 3.3) add(u, 24.8, 44);
          /* (and the slab's upper half only: drawn with no depth, the smoke of its lower corners showed through the hill onto the
             stair, build 111's first pictures) */
          for (let y = 11.1; y <= 24; y += 4.3) { add(12.7, y, 43.8); add(33.3, y, 43.8); } }
        /* the forecourt's far wall of trees, and the big trees round the blocks (the road trees' own far bodies: nobody
           comes within 45 m of the hilltop) */
        quad(wallH, L3(-84, -3, 66), L3(84, -3, 66), L3(84, 23, 66), L3(-84, 23, 66), 0, 0);
        const farDim = (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } }); leafAll(m, g); };          // (leaves that are leaves: b_worldz_light.js)
        /* (build 80's picture by day from the stair's foot, and the fence film's by night: the crowns over the slope's top a
           heap of jagged shards against the sky, their far body seen from twenty to forty metres. A tree within 45 m of the
           stair's foot wears the road's own body; the rest their far one) */
        const [sx0, sz0] = roadPos(RS.stair, XS.left);
        /* (R7, 17 Dec 2026, beside his photograph from the stair's foot: the crown on the right still a heap of flat shards at
           38 m against the sky, by day and by night: it wears the fullest body now (`hd`, the road's nearest trees' own), and
           the big rain tree behind it the road's own (`near`) at 52 m) */
        for (const [u, v, k, size, body] of [[-21, 30, 'r', 22], [21, 16, 'r', 25, 'near'], [-38, 4, 'a', 1.9], [27, -1, 'a', 1.7, 'hd'], [-13, 46, 'r', 27], [9, 56, 'r', 23], [-52, 22, 'r', 24], [44, 30, 'a', 2.0]]) {
          const p = L3(u, 0, v), near = body === 'near' || Math.hypot(p[0] - sx0, p[2] - sz0) < 45, hd = body === 'hd';
          const key = k === 'r' ? (hd ? 'w54rainhd' : near ? 'w54rain' : 'w54rainfar') : (hd ? 'w54anghd' : near ? 'w54ang' : 'w54angfar'); if (!have(key)) continue;
          HILL54.far.push(stand(key, p[0], p[1] - 0.3, p[2], q() * 6.2832, { parent: gR, s: size, done: farDim })); }
        /* (R7: the great tree over the slope's top-left of his photograph, its crown up past the wing's roof, was not here: it
           stands on the crest in front of the wing, its narrow side toward the main block's eave; its fullest body, being
           seen at 40 m; turned by the road's own line, so no draw of `q` moves anything after it) */
        if (have('w54anghd')) { const p = L3(-15, 0, -2); HILL54.far.push(stand('w54anghd', p[0], p[1] - 0.3, p[2], Math.atan2(TB.tx, TB.tz), { parent: gR, s: 1.3, done: farDim })); }
        /* (R7: and on the crest, as the photograph has them, a tall flagpole before the block's end, left of its name, and a
           street lamp by the fence left of the stair's head, its head dark: nobody lights an empty hospital) */
        { const mPole = M({ color: 0xbcbeba, roughness: 0.45, metalness: 0.4 }), mLampG = M({ color: 0x55585a, roughness: 0.5, metalness: 0.5 });
          mPole.color.multiplyScalar(0.6); mLampG.color.multiplyScalar(0.6);
          const fp = L3(-2, 0, -4); post(mPole, fp[0], fp[2], 0.05, fp[1] - 0.2, fp[1] + 15, 8, 0.035); lathe(mPole, [[0.001, 0], [0.07, 0], [0.07, 0.08], [0.001, 0.12]], fp[0], fp[1] + 15, fp[2], 10);
          const lp = L3(4.5, 0, -7.4); post(mLampG, lp[0], lp[2], 0.08, lp[1] - 0.2, lp[1] + 7.2, 10, 0.06);
          const la = L3(5.9, 7.35, -7.4); bar(mLampG, [lp[0], lp[1] + 7.1, lp[2]], la, 0.04, 6); rbox(mLampG, la[0], la[1] - 0.06, la[2], 0.5, 0.14, 0.24, 0.03, Math.atan2(TB.tx, TB.tz)); } }
      /* ---- WHERE THE ROAD GOES OUT OF SIGHT: an arc of far trees round its last point, 58 m out, from behind the chalets'
         own far wall round to behind the hill's. The road's far wall of trees stops where the road's line does, and from
         the stair's foot its end stood against the sky as a block with a straight side (seen in the hill's first pictures:
         the same fault the sea gap's ends had) */
      /* (from the outside round to dead ahead, no further: on the inside the road bends back toward the hill, and an arc
         carried on round came out as a wall 25 m high across the stair itself: the hill's second pictures. The inside of
         the bend is closed by the forest's own two walls and the hilltop's) */
      { const Eh = roadAt(RD.L), R0 = 58, N0 = 8, a0 = 118, a1 = -5; let prev = null, u = 0;
        for (let i = 0; i <= N0; i++) { const a = (a0 + (a1 - a0) * i / N0) * Math.PI / 180, cx = Math.cos(a), sx = Math.sin(a);
          const p = [Eh.x + (Eh.tx * cx - Eh.tz * sx) * R0, Eh.z + (Eh.tz * cx + Eh.tx * sx) * R0];
          if (prev) { quad(wallH, [prev[0], -1, prev[1]], [p[0], -1, p[1]], [p[0], 25, p[1]], [prev[0], 25, prev[1]], u, 0); u += Math.hypot(p[0] - prev[0], p[1] - prev[1]); }
          prev = p; } }
      /* (R101: the hospital's own meshes kept by name for the red glow his sight lays on them in the premonition, c_zsight.js PREM:
         every batch of the blocks' own materials made by this flush, nothing of the slope, the trees or the dark openings) */
      { const n0 = gR.children.length; flush(gR); const own = new Set([mEnd, mSide, mWing, mSlab, mWhite, mRoofH, mSoffit]);
        HILL54.blocks = gR.children.slice(n0).filter(o => o.isMesh && own.has(o.material)); }
    }
    /* THE BOARD ANSWERS HIS TORCH: a reflective sign gives a torch's light back to the one holding it. With the torch on and
       the lens turned toward it, the board's own words glow, more the squarer he faces it and the nearer he stands; with
       the torch off it is a dark panel. Eased, so it comes up as the beam crosses it */
    const _hbd = { f: null, v: null };
    function hillTick(cam) {
      const Bd = HILL54.board; if (!Bd || !HILL54.at) return;
      if (!_hbd.f) { _hbd.f = new THREE.Vector3(); _hbd.v = new THREE.Vector3(); }
      const now = performance.now(), wdt = Math.min(0.1, Math.max(0, (now - (HILL54.t || now)) / 1000)); HILL54.t = now;
      let want = 0;
      if (kit && kit.torchIsOn && kit.torchIsOn()) { cam.getWorldDirection(_hbd.f); _hbd.v.copy(HILL54.at).sub(cam.getWorldPosition(_camW)); const d = _hbd.v.length();
        if (d < 70) { const c = Math.max(0, _hbd.f.dot(_hbd.v) / Math.max(1e-3, d)); want = Math.pow(c, 24) * Math.min(1, 1.25 - d / 70) * 0.9; } }
      want = Math.max(want, HILL54.lit || 0);      // (somebody else's light on it, in the film at the stair's foot)
      HILL54.k += (want - HILL54.k) * Math.min(1, wdt * 9);
      const k = HILL54.k < 0.003 ? 0 : HILL54.k;
      /* (half of what it gave: it was the brightest thing of the whole picture; and the grass before it has a breath of it) */
      if (Math.abs(Bd.emissiveIntensity - 0.5 * k) > 0.002) Bd.emissiveIntensity = 0.5 * k;
      if (HILL54.foot && !HILL54.spill) { const pic = blackPic54(64, 64, (u, v) => Math.pow(Math.max(0, 1 - Math.hypot(u * 0.95, (1 - v) * 0.95)), 1.3)); HILL54.spill = new THREE.Mesh(HILL54.foot, litMat54(pic, 0x000000)); HILL54.spill.name = "the board's light on the grass"; HILL54.spill.renderOrder = 4; HILL54.spill.frustumCulled = false; gR.add(HILL54.spill); }
      if (HILL54.spill) { HILL54.spill.visible = k > 0; HILL54.spill.material.color.setRGB(0.45 * k, 0.62 * k, 1.0 * k); }
    }
    hillBuild();
