  function build(ctx) {
//@@COPY 300-442 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    /* ================================================================ THE WORLD (the tracker's M6; the plan's 8.1, 8.2, 9.4)
       docs/V28.0-WORLD.md has every number below written out with its reason. Units metres, y up. THE ORIGIN is the middle
       of the lift's doors on the walkway's floor, where the opening film puts him down: the walkway runs from there along
       -z (a turn of 0 looks down it), turns to -x at its end, and reaches Mr Koh's gate; his court runs from the gate along
       +z to his front doors; his living and dining room is behind them. Case three's room is a pocket world 240 m along
       +z, past the lens's far plane (160 m) from everything of the home, so neither is ever drawn from the other (v8.9).
       Every thing in it is a real model made for this chapter (masters/v28.0/props/RECORD.md), placed by its own size;
       what is painted here is only what a builder pours or paints (floors, walls, slabs, glass, the estate's faces). No
       lamp is added on screen (v15.1): the lamps' light is painted. */
    /* (R46, 23 Nov 2026: his court about twice its floor, Chad's pick "Bigger yard + roomy end": its gate's line 2.6 m further
       out, so the walkway's second run with it (was z0 -15.9, turnZ -14.0) and its west end 0.6 m further west, past the
       court's own west wall (was endX -12.3); the lift's end, the house and its rooms where they were) */
    const WALK = { x0: -0.95, x1: 0.95, z0: -18.5, z1: 1.2, turnZ: -16.6, endX: -12.9, soffit: 2.75, slab: 0.20, edge: 1.0 };
    /* the walkway is a block's third storey (a storey 2.95 m): the estate's ground 5.9 m below its floor */
    const STOREY = 2.95, GROUND_Y = -2 * STOREY;
    /* HIS COURT (the plan's 8.1, open to the sky; the fight's ground, its 5.6): 8.0 m by 11.0 m since R46 (Chad, 23 Nov:
       "Bigger yard + roomy end": 88 square metres, was 5.2 by 8.4, 43.7), round the same middle line (the gate's and the
       door's, x -8.5), out to the gate (z -16.6) from his front wall (z -5.6) */
    const COURT = { x0: -12.5, x1: -4.5, z0: -16.6, z1: -5.6, wallTop: 3.0 * STOREY };
    const GATE = { x: -8.5, w: 1.248, h: 1.40, post: 0.417, frontH: 1.5 };
    /* HIS HOUSE: the front wall on the court's far side; the L-shaped living and dining room behind it (7.2 m across) */
    const HOUSE = { face: -5.6, ceil: 2.70, wall: 0.12 };
    const LIVING = { x0: -12.3, x1: -5.1, z0: -5.5, z1: -1.6 };
    const DINING = { x0: -12.3, x1: -8.5, z0: -1.6, z1: 1.6 };
    const DOOR_FRONT = { x0: -8.9, x1: -8.1, h: 2.10 };
    const WIN_A = { x0: -10.95, x1: -10.0, sill: 0.85, head: 2.10 };    // the front windows on the court, either side of the door
    const WIN_B = { x0: -7.0, x1: -6.05, sill: 0.85, head: 2.10 };      // (narrow, so the shoe cabinet stands between WIN_A and the door)
    const TERRACE = { z0: -4.7, z1: -2.6, h: 2.15, out: -13.8 };         // the terrace doors in the living room's west wall
    /* CASE THREE'S ROOM (the plan's 8.2): about 4 m by 5 m, upstairs, in daylight */
    const ROOM = { x0: -2.0, x1: 2.0, z0: 237.5, z1: 242.5, ceil: 2.80, cx: 0, cz: 240.0 };
    const LIFT = { x0: -0.8, x1: 0.8, z0: 1.35, z1: 2.85, h: 2.35, door: 0.45 };
    const EYE = 1.62;

    const world = new THREE.Group(); world.name = 'e4c5'; scene.add(world);
    const solids = [];
    let LIFT_SHUT5 = null;                    // (the lift's doors as a solid: shut in play, open in the opening's picture: c_nav.js navFilmOpen)
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* a solid by its two corners on the floor */
    const solidXZ = (x0, z0, x1, z1, h = 2.2) => solidBox(Math.abs(x1 - x0), h, Math.abs(z1 - z0), (x0 + x1) / 2, h / 2, (z0 + z1) / 2);

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as chapter 4 copied them), and the merged pieces of what never moves */
//@@COPY 510-888 :: function parseOnce(key) {

    /* ================================================================ THE SURFACES (painted: each at its real size, so a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres) */
    const rep = (t, tu, tv) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / tu, 1 / tv); return t; };
    /* a quad whose picture is laid on it once, whole (a plate, a sign): UVs 0..1 */
    function quadUV(mat, a, b, c, d) { const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1; const P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); } }
    const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const pic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); rep(t, tu, tv); t.anisotropy = aniso; return t; };
    /* square tiles: `n` a side in the picture, their colour varied a little, their grout */
    function tiles(W, n, base, grout, seed, vary = 0.08, speck = 0) {
      const [c, x] = canvas(W, W), r = rng(seed), T = W / n, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, W);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const k = 1 - vary / 2 + r() * vary;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * T + 1.5, j * T + 1.5, T - 3, T - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(60,55,50,0.22)' : 'rgba(255,255,250,0.22)';
          x.fillRect(i * T + 2 + r() * (T - 4), j * T + 2 + r() * (T - 4), 1 + r() * 1.5, 1 + r() * 1.5); }
      }
      return c;
    }
    /* plaster painted: even, a few soft spots under 1 % (chapter 4's R36 measure: more read as damp) */
    function paint(hex, seed) {
      const [c, x] = canvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      /* (each spot drawn again one picture over in each direction, so the picture repeats with no line at its edges) */
      for (let s = 0; s < 110; s++) { const cx0 = r() * 256, cy0 = r() * 256, q = 8 + r() * 26, dark = r() < 0.5;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > 256 || cy + q < 0 || cy - q > 256) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? 'rgba(0,0,0,0.008)' : 'rgba(255,255,255,0.01)'); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
      return c;
    }
    /* the walkway's floor: 300 mm homogeneous tiles, a warm grey, speckled (a 1980s condominium's common corridor) */
    const mWalkFloor = M({ map: pic(tiles(512, 4, [176, 166, 152], '#6e665c', 28501, 0.07, 500), 1.2, 1.2), roughness: 0.55 });
    /* the walkway's slab over it, its edge and the parapets' faces: the block's paint, a warm white with a grey band */
    const mSoffit = M({ color: 0xd9d4c8, roughness: 0.95 });
    const mFace = M({ map: pic(paint('#e7e1d3', 28502), 1.4, 1.4), roughness: 0.92 });
    const mBand = M({ color: 0x8f8a82, roughness: 0.85 });
    /* the court's paving: 400 mm concrete pavers, grey-beige, a darker path of 300 mm pavers down its middle */
    const mPave = M({ map: pic(tiles(512, 4, [168, 160, 146], '#5a554e', 28503, 0.12, 900), 1.6, 1.6), roughness: 0.9 });
    const mPath = M({ map: pic(tiles(512, 4, [138, 128, 116], '#4c463f', 28504, 0.10, 700), 1.2, 1.2), roughness: 0.85 });
    /* the court's walls: his own and his neighbours', the block's paint */
    const mCourtWall = M({ map: pic(paint('#ddd5c4', 28505), 1.4, 1.4), roughness: 0.93 });
    /* inside: 600 mm polished beige marble-look tiles (the period's), walls a pale warm paint, a plaster ceiling */
    const mFloorIn = (() => { const [c, x] = canvas(512, 512), r = rng(28506);
      x.fillStyle = '#6d6052'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const k = 0.95 + r() * 0.08;
        x.fillStyle = `rgb(${(214 * k) | 0},${(200 * k) | 0},${(178 * k) | 0})`; x.fillRect(i * 256 + 1.5, j * 256 + 1.5, 253, 253);
        for (let v = 0; v < 14; v++) { x.strokeStyle = `rgba(${150 + r() * 40},${130 + r() * 30},${110 + r() * 20},${0.10 + r() * 0.12})`; x.lineWidth = 0.6 + r() * 1.6;
          x.beginPath(); let px = i * 256 + r() * 256, py = j * 256 + r() * 256; x.moveTo(px, py);
          for (let s = 0; s < 6; s++) { px += (r() - 0.3) * 60; py += (r() - 0.5) * 50; x.lineTo(Math.max(i * 256 + 2, Math.min(i * 256 + 254, px)), Math.max(j * 256 + 2, Math.min(j * 256 + 254, py))); }
          x.stroke(); } }
      return M({ map: pic(c, 1.2, 1.2), roughness: 0.32 }); })();
    const mWallIn = M({ map: pic(paint('#e3d9c6', 28507), 1.4, 1.4), roughness: 0.92, emissive: 0x2a2014 });   // (lamp-lit: painted light, v9.4)
    const mCeil = M({ color: 0xe8e4da, roughness: 0.95, emissive: 0x262420 });
    const mSkirt = M({ color: 0x5a4636, roughness: 0.6 });
    const mVeneer = (() => { const [c, x] = canvas(128, 256), r = rng(28508);
      x.fillStyle = '#7d5a3e'; x.fillRect(0, 0, 128, 256);
      for (let i = 0; i < 80; i++) { x.strokeStyle = `rgba(${30 + r() * 30},${18 + r() * 14},10,${0.18 + r() * 0.2})`; x.lineWidth = 1 + r() * 2;
        const xx = r() * 128; x.beginPath(); x.moveTo(xx, 0); x.bezierCurveTo(xx + r() * 8 - 4, 80, xx + r() * 8 - 4, 170, xx + r() * 6 - 3, 256); x.stroke(); }
      return M({ map: pic(c, 0.9, 2.1), roughness: 0.55 }); })();
    const mAlu = M({ color: 0xb9bcbd, roughness: 0.4, metalness: 0.5 });
    /* GLASS: see-through, with the sky's faint reflection laid on it (a picture: brighter at its head, a soft diagonal
       sheen, nearly clear at its foot), so a pane reads as glass from any side and what is behind it reads as behind it */
    const reflTex = (() => { const [c, x] = canvas(128, 256);
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(235,240,250,0.95)'); g.addColorStop(0.45, 'rgba(210,220,236,0.42)'); g.addColorStop(1, 'rgba(190,200,215,0.18)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 256);
      x.globalCompositeOperation = 'lighter';
      const s2 = x.createLinearGradient(0, 40, 128, 150); s2.addColorStop(0, 'rgba(255,255,255,0)'); s2.addColorStop(0.5, 'rgba(255,255,255,0.22)'); s2.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = s2; x.beginPath(); x.moveTo(20, 0); x.lineTo(70, 0); x.lineTo(128, 120); x.lineTo(128, 200); x.closePath(); x.fill();
      return tex(done(THREE, c, false)); })();
    const mGlass = M({ color: 0xb4c2d2, map: reflTex, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.30, depthWrite: false });
    const mGlassDay = M({ color: 0xdce8f2, map: reflTex, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false });
    /* the lift: brushed steel, its floor a grey rubber, its ceiling a lit panel (painted light) */
    /* (31 Dec 2026, Chad's R390, these doors ringed, "some glitchy texture": they stood a step before him in broad dark bars, a pencil's width each, across the whole door. Brushed steel is hair lines, up and down as a lift's doors have them, each a hand long and no two alike, half a millimetre apart; the colour he gave it stays) */
    const mSteel = (() => { const [c, x] = canvas(1024, 256), r = rng(28509);
      x.fillStyle = '#9da2a6'; x.fillRect(0, 0, 1024, 256);
      for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,44,48'},${0.012 + r() * 0.02})`; const a = r() * 1024, w = 14 + r() * 80; x.fillRect(a, 0, w, 256); x.fillRect(a - 1024, 0, w, 256); }
      for (let i = 0; i < 5600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,44,48'},${0.02 + r() * 0.05})`; const a = Math.floor(r() * 1024), b = r() * 256, h = 14 + r() * 120; x.fillRect(a, b, 1, h); x.fillRect(a, b - 256, 1, h); }
      return M({ map: pic(c, 0.6, 0.6), roughness: 0.34, metalness: 0.15 }); })();
    const mRubber = M({ map: pic(tiles(128, 8, [70, 72, 74], '#3c3e40', 28510, 0.05), 0.4, 0.4), roughness: 0.9 });
    const mLit = B({ color: 0xf6f3ea });
    /* the receiving room: pale grey vinyl planks, white walls, a white ceiling */
    const mRoomFloor = (() => { const [c, x] = canvas(512, 512), r = rng(28511);
      x.fillStyle = '#7a776f'; x.fillRect(0, 0, 512, 512);
      /* (each row of planks is laid round the picture's width and drawn again one width over, so the picture repeats
         with no seam: the first floor's rows ended at its edge, a line down the room's middle) */
      for (let j = 0; j < 8; j++) { const px0 = -r() * 300; let px = px0; while (px < px0 + 512) { const L = Math.min(180 + r() * 260, px0 + 512 - px), k = 0.93 + r() * 0.1;
        const col = `rgb(${(188 * k) | 0},${(182 * k) | 0},${(170 * k) | 0})`, grain = [];
        for (let s = 0; s < 6; s++) grain.push([`rgba(120,112,100,${0.08 + r() * 0.08})`, j * 64 + 6 + r() * 52, (r() - 0.5) * 4]);
        for (const off of [0, 512, -512]) { const qx = px + off; x.fillStyle = col; x.fillRect(qx + 1, j * 64 + 1, L - 2, 62);
          for (const [st, yy, dy] of grain) { x.strokeStyle = st; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
        px += L; } }
      return M({ map: pic(c, 1.6, 1.6), roughness: 0.6 }); })();
    const mRoomWall = M({ map: pic(paint('#ecebe5', 28512), 1.4, 1.4), roughness: 0.93 });

    /* A WALL'S PIECE with its picture laid by the world's own metres on every face (box() starts each face's picture at
       its own corner, so where two pieces of one wall met round an opening the paint jumped: the thin vertical lines
       up the house's front and the court's walls). u runs along the face as the next piece's does, v is the height */
    /* (`faces`, which of its six to draw: 1 +z, 2 -z, 4 +x, 8 -x, 16 the top, 32 the bottom; all unless said) */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      const P = (x, y, z) => [x, y, z];
      if (faces & 1) quad(mat, P(cx - hw, y0, cz + hd), P(cx + hw, y0, cz + hd), P(cx + hw, y1, cz + hd), P(cx - hw, y1, cz + hd), cx - hw, y0);        // +z face
      if (faces & 2) quad(mat, P(cx + hw, y0, cz - hd), P(cx - hw, y0, cz - hd), P(cx - hw, y1, cz - hd), P(cx + hw, y1, cz - hd), -(cx + hw), y0);     // -z face
      if (faces & 4) quad(mat, P(cx + hw, y0, cz + hd), P(cx + hw, y0, cz - hd), P(cx + hw, y1, cz - hd), P(cx + hw, y1, cz + hd), -(cz + hd), y0);     // +x face
      if (faces & 8) quad(mat, P(cx - hw, y0, cz - hd), P(cx - hw, y0, cz + hd), P(cx - hw, y1, cz + hd), P(cx - hw, y1, cz - hd), cz - hd, y0);        // -x face
      if (faces & 16) quad(mat, P(cx - hw, y1, cz + hd), P(cx + hw, y1, cz + hd), P(cx + hw, y1, cz - hd), P(cx - hw, y1, cz - hd), cx - hw, -(cz + hd)); // top
      if (faces & 32) quad(mat, P(cx - hw, y0, cz - hd), P(cx + hw, y0, cz - hd), P(cx + hw, y0, cz + hd), P(cx - hw, y0, cz + hd), cx - hw, cz - hd);    // bottom
    }
    /* ---------------------------------------------- walls with their openings (chapter 4's wallX / wallZ: a wall's
       thickness drawn, so an opening shows its reveal; each piece a solid where it stands on walkable floor) */
    /* (R75's debug: the films' phone pictures showed hair-thin light lines down the house fronts at every opening's sides:
       the piece over or under an opening met the full-height piece beside it along an edge whose corners were not the
       other's (a T-junction), and the rasteriser left a crack there through which the pieces' own lit sides showed. The
       pieces over and under an opening now reach LAP into their neighbours, their faces the same paint at the same world
       place (a face's texture runs on the world's metres), so nothing can show between; what stops him is as it was) */
    const LAP = 0.004;
    /* (R75's debug, the second look: build 51's pictures still showed them, one pixel wide and 13 % brighter than the wall:
       a full-height piece's END face, drawn its whole height though the pieces under and over the opening cover it below
       the sill and above the head, meets the front face edge-on in the front's own plane, and the depth test drew it
       there. So no piece draws its ends inside the wall: the wall's two true ends are drawn, and each opening's two
       reveals only between its sill and its head, where they are seen) */
    function wallX(mat, zc, d, x0, x1, opens = [], y0 = 0, y1 = 2.7, solid = true) {
      const cuts = opens.slice().sort((a, b) => a.x0 - b.x0); let at = x0;
      const hd = d / 2, SIDES = 4 | 8;
      const piece = (a, b, ya, yb, sol, lap = 0, ends = 0) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        boxW(mat, (a + b) / 2, (ya + yb) / 2, zc, b - a + 2 * lap, yb - ya, d, (63 & ~SIDES) | ends);
        if (sol && solid) solidBox(b - a, Math.max(1.2, yb - ya), d, (a + b) / 2, Math.max(0.6, (ya + yb) / 2), zc); };
      cuts.forEach((o, i) => {
        piece(at, o.x0, y0, y1, true, 0, at === x0 ? 8 : 0); piece(o.x0, o.x1, y0, o.y0, o.y0 > 0.6, LAP); piece(o.x0, o.x1, o.y1, y1, false, LAP);
        const ya = Math.max(y0, o.y0), yb = Math.min(y1, o.y1), nx = i + 1 < cuts.length ? cuts[i + 1].x0 : x1;
        if (yb - ya > 0.005) {
          if (o.x0 - at >= 0.005) quad(mat, [o.x0, ya, zc + hd], [o.x0, ya, zc - hd], [o.x0, yb, zc - hd], [o.x0, yb, zc + hd], -(zc + hd), ya);   // its left reveal (+x)
          if (nx - o.x1 >= 0.005) quad(mat, [o.x1, ya, zc - hd], [o.x1, ya, zc + hd], [o.x1, yb, zc + hd], [o.x1, yb, zc - hd], zc - hd, ya); }   // its right reveal (-x)
        at = o.x1; });
      piece(at, x1, y0, y1, true, 0, (at === x0 ? 8 : 0) | 4);
    }
    function wallZ(mat, xc, d, z0, z1, opens = [], y0 = 0, y1 = 2.7, solid = true) {
      const cuts = opens.slice().sort((a, b) => a.z0 - b.z0); let at = z0;
      const hw = d / 2, SIDES = 1 | 2;
      const piece = (a, b, ya, yb, sol, lap = 0, ends = 0) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        boxW(mat, xc, (ya + yb) / 2, (a + b) / 2, d, yb - ya, b - a + 2 * lap, (63 & ~SIDES) | ends);
        if (sol && solid) solidBox(d, Math.max(1.2, yb - ya), b - a, xc, Math.max(0.6, (ya + yb) / 2), (a + b) / 2); };
      cuts.forEach((o, i) => {
        piece(at, o.z0, y0, y1, true, 0, at === z0 ? 2 : 0); piece(o.z0, o.z1, y0, o.y0, o.y0 > 0.6, LAP); piece(o.z0, o.z1, o.y1, y1, false, LAP);
        const ya = Math.max(y0, o.y0), yb = Math.min(y1, o.y1), nz = i + 1 < cuts.length ? cuts[i + 1].z0 : z1;
        if (yb - ya > 0.005) {
          if (o.z0 - at >= 0.005) quad(mat, [xc - hw, ya, o.z0], [xc + hw, ya, o.z0], [xc + hw, yb, o.z0], [xc - hw, yb, o.z0], xc - hw, ya);   // its near reveal (+z)
          if (nz - o.z1 >= 0.005) quad(mat, [xc + hw, ya, o.z1], [xc - hw, ya, o.z1], [xc - hw, yb, o.z1], [xc + hw, yb, o.z1], -(xc + hw), ya); }   // its far reveal (-z)
        at = o.z1; });
      piece(at, z1, y0, y1, true, 0, (at === z0 ? 2 : 0) | 1);
    }
    /* a window's aluminium frame and its glass, in a wall along x (z its middle) or along z (x its middle) */
    const glass = [];
    function windowX(o, zc, d, mat = mGlass) {
      const w = o.x1 - o.x0, h = o.head - o.sill, fr = 0.04, xm = (o.x0 + o.x1) / 2;
      box(mAlu, xm, o.sill + fr / 2, zc, w, fr, d * 0.6); box(mAlu, xm, o.head - fr / 2, zc, w, fr, d * 0.6);
      box(mAlu, o.x0 + fr / 2, (o.sill + o.head) / 2, zc, fr, h, d * 0.6); box(mAlu, o.x1 - fr / 2, (o.sill + o.head) / 2, zc, fr, h, d * 0.6);
      box(mAlu, xm, (o.sill + o.head) / 2, zc, 0.035, h, d * 0.5);
      glass.push({ mat, a: [o.x0, o.sill, zc], b: [o.x1, o.sill, zc], c: [o.x1, o.head, zc], d: [o.x0, o.head, zc] });
    }
    function windowZ(o, xc, d, mat = mGlass) {
      const w = o.z1 - o.z0, h = o.head - o.sill, fr = 0.04, zm = (o.z0 + o.z1) / 2;
      box(mAlu, xc, o.sill + fr / 2, zm, d * 0.6, fr, w); box(mAlu, xc, o.head - fr / 2, zm, d * 0.6, fr, w);
      box(mAlu, xc, (o.sill + o.head) / 2, o.z0 + fr / 2, d * 0.6, h, fr); box(mAlu, xc, (o.sill + o.head) / 2, o.z1 - fr / 2, d * 0.6, h, fr);
      box(mAlu, xc, (o.sill + o.head) / 2, zm, d * 0.5, h, 0.035);
      glass.push({ mat, a: [xc, o.sill, o.z1], b: [xc, o.sill, o.z0], c: [xc, o.head, o.z0], d: [xc, o.head, o.z1] });
    }

    /* A HOME'S WINDOW SEEN FROM OUTSIDE (the storeys over his home, the court's side walls): in the wall's opening its
       aluminium frame and mullion, its glass (the sky's reflection), a ledge under it, and the room behind it in shadow:
       one plain dark surface 0.32 m in (R108, Chad: "Adding those fake details behind the windows look even worse than no
       details": the painted curtains, lit rooms and televisions that stood there are gone). `axis` 'x': a wall along x
       whose outer face is at z = face, `n` the way it faces (+1 / -1 in z); 'z': along z, face at x. */
    const ROOMS = B({ color: 0x24252a });
    function quadSub(mat, a, b, c, d, u0, v0, u1, v1) { const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); } }
    const roomRng = rng(28526);
    function homeWin(axis, face, n, a0, a1, sill, head, kind = -1) {
      const w = a1 - a0, h = head - sill, fr = 0.05, am = (a0 + a1) / 2, k = kind >= 0 ? kind : Math.floor(roomRng() * 4);
      const u0 = (k % 2) * 0.5, v1 = 1 - ((k / 2) | 0) * 0.5, v0 = v1 - 0.5;
      /* a point at `a` along the wall, height y, `d` outward from the face */
      const P = (a, y, d) => axis === 'x' ? [a, y, face + n * d] : [face + n * d, y, a];
      const bx = (a, y, d, la, ly, ld, mat) => { const c = P(a, y, d); if (axis === 'x') box(mat, c[0], c[1], c[2], la, ly, ld); else box(mat, c[0], c[1], c[2], ld, ly, la); };
      bx(am, sill + fr / 2, -0.06, w, fr, 0.07, mAlu); bx(am, head - fr / 2, -0.06, w, fr, 0.07, mAlu);
      bx(a0 + fr / 2, (sill + head) / 2, -0.06, fr, h, 0.07, mAlu); bx(a1 - fr / 2, (sill + head) / 2, -0.06, fr, h, 0.07, mAlu);
      bx(am, (sill + head) / 2, -0.06, 0.04, h, 0.06, mAlu);
      bx(am, sill - 0.035, 0.04, w + 0.14, 0.07, 0.14, mBand);                                  // the ledge under it
      /* (the order of the corners makes each quad face out: a from the far end along the wall to b) */
      const flip = (axis === 'x') === (n < 0);
      const [aa, ab] = flip ? [a1, a0] : [a0, a1];
      glass.push({ mat: mGlass, a: P(aa, sill, -0.07), b: P(ab, sill, -0.07), c: P(ab, head, -0.07), d: P(aa, head, -0.07) });
      quadSub(ROOMS, P(aa, sill - 0.05, -0.32), P(ab, sill - 0.05, -0.32), P(ab, head + 0.05, -0.32), P(aa, head + 0.05, -0.32), u0, v0, u0 + 0.5, v1);
    }
    const mPipe = M({ color: 0xbdb8ac, roughness: 0.6 });
    /* a downpipe from the ground to the roof, its brackets at every storey */
    function downpipe(x, z, top) { bar(mPipe, [x, 0, z], [x, top, z], 0.045, 8); for (let y = 0.4; y < top; y += STOREY) box(mPipe, x, y + 1.6, z, 0.12, 0.05, 0.12); }

    /* ================================================================ THE WALKWAY (the plan's 4.1 and 8.1)
       An open walkway along the block's face, 1.9 m wide, covered by the storey above's slab (its soffit 2.75 m), open
       on its outer side over the estate behind a balustrade (w5rail, 2 m sections stretched to fit each run), its lights
       on the soffit every 4 m (w5walklight); along its inner side the other homes' walls and gates. It begins at the lift's
       doors in its end wall, runs 17.8 m along -z, turns to -x and runs 8.5 m to his gate (R46: 2.6 m longer). A drain's grating at its outer
       edge 8.7 m from the lift, where water has stood (the decoy of 4.1). */
    function buildWalkway() {
      const W = WALK, s = W.soffit;
      /* the floor of both runs, to the slab's outer edge (the balustrade stands on it) */
      floor(mWalkFloor, W.x0, W.z0 + 0.0, W.edge, W.z1);
      floor(mWalkFloor, W.endX, W.z0, W.x0, W.turnZ);
      /* the soffit (the storey above's walkway) and the slab's edge outside the balustrade; and the slab's underside seen
         from the estate below */
      const ceilQ = (x0, z0, x1, z1, y) => quad(mSoffit, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
      ceilQ(W.x0, W.z0, W.edge, W.z1, s); ceilQ(W.endX, W.z0, W.x0, W.turnZ, s);
      box(mFace, W.edge + 0.06, s + 0.1, (W.z0 + W.z1) / 2 - 0.03, 0.12, 0.4, W.z1 - W.z0 + 0.06);           // the slab's edge above, run 1
      box(mFace, (W.endX + W.edge) / 2 + 0.03, s + 0.1, W.z0 - 0.06, W.edge - W.endX + 0.06, 0.4, 0.12);       // and run 2
      box(mBand, W.edge + 0.06, -0.15, (W.z0 + W.z1) / 2 - 0.03, 0.12, 0.3, W.z1 - W.z0 + 0.06);              // this storey's slab edge below
      box(mBand, (W.endX + W.edge) / 2 + 0.03, -0.15, W.z0 - 0.06, W.edge - W.endX + 0.06, 0.3, 0.12);
      /* the walkway's own collision: the balustrade's line and the walkway's ends */
      solidXZ(W.edge - 0.20, W.z0 - 0.3, W.edge + 0.3, W.z1 + 0.2);
      solidXZ(W.endX - 0.3, W.z0 - 0.3, W.edge + 0.3, W.z0 + 0.10);
      /* THE INNER SIDE of run 1 (x -0.95): the neighbours' homes, a wall of the block's paint with one other home's gate
         and its court's low wall (the condominium's pattern: every home behind its own court) */
      wallZ(mFace, W.x0 - 0.1, 0.2, W.turnZ, W.z1, [{ z0: -6.6, z1: -5.35, y0: 0, y1: 1.4 }], 0, s);
      /* (a neighbour's gate, shut: painted iron bars in its opening; its court is not walked) */
      for (let z = -6.55; z < -5.4; z += 0.12) bar(mBand, [W.x0 - 0.1, 0.02, z], [W.x0 - 0.1, 1.38, z], 0.009, 5);
      for (const y of [0.1, 0.7, 1.35]) bar(mBand, [W.x0 - 0.1, y, -6.6], [W.x0 - 0.1, y, -5.35], 0.012, 5);
      solidXZ(W.x0 - 0.2, -6.6, W.x0, -5.35);
      /* (behind it, its court: a strip of its paving and its far wall in shade, so the bars stand against a place) */
      floor(mPave, W.x0 - 2.4, -6.6, W.x0 - 0.2, -5.35, -0.002);
      wallZ(M({ color: 0x9a9284, roughness: 0.95 }), W.x0 - 2.4, 0.1, -6.7, -5.25, [], 0, 2.6, false);
      /* (31 Dec 2026, Chad's R390: "so many screenshots just showing plain colour all over") WHAT A LANDING HAS BESIDE ITS LIFT: the riser's steel doors, painted as the wall, their plate in red; a fire hose's cabinet further on; the extinguisher on its hook. Flat to the wall, out of everybody's way (0 to 9 cm) */
      if (ctx.props && ctx.props.told.on) { const PR = ctx.props, gapM = M({ color: 0x1b1917, roughness: 0.95 }), P9 = { paint: mFace, gap: gapM }, w9 = { bg: '#a3201a', fg: '#ffffff', px: 256, thick: 0.004 };
        PR.put(world, [0.98, 2.12, 0.06], [[W.x0 + 0.028, 1.06, 0.26, Math.PI / 2], [W.x0 + 0.028, 1.06, -3.35, Math.PI / 2]], 'riser', { paint: P9 }); PR.words(world, [0.24, 0.066], [[W.x0 + 0.036, 1.66, 0.04, Math.PI / 2]], { ...w9, lines: [['DRY RISER', 0.5]] }); PR.words(world, [0.30, 0.066], [[W.x0 + 0.036, 1.66, -3.57, Math.PI / 2]], { ...w9, bg: '#e9e4d8', fg: '#2a2a2c', lines: [['ELECTRICAL', 0.46]] });
        PR.words(world, [0.11, 0.11], [[W.x0 + 0.006, 1.72, -0.52, Math.PI / 2]], { bg: '#a3201a', fg: '#ffffff', px: 128, thick: 0.006, lines: [['FIRE', 0.24], ['EXTINGUISHER', 0.12]] }); PR.dress(world, [['ph_extinguisher', W.x0 + 0.11, 0.92, -0.52, Math.PI / 2, { h: 0.50 }]]); }
      wallX(mCourtWall, -6.65, 0.1, W.x0 - 2.4, W.x0 - 0.2, [], 0, 2.6, false); wallX(mCourtWall, -5.3, 0.1, W.x0 - 2.4, W.x0 - 0.2, [], 0, 2.6, false);
      /* THE INNER SIDE of run 2 (z -14.0): the corner's wall, the neighbours' court wall, his gate between its posts, his
         court's low front wall, and the end wall */
      wallX(mFace, W.turnZ + 0.1, 0.2, COURT.x1 + 0.1, W.x0 - 0.2, [{ x0: -3.8, x1: -2.55, y0: 0, y1: 1.4 }], 0, s);   // (x0 < x1: the walk test found it missing)
      /* (a second neighbour's gate in it, shut: its bars, and its court's strip behind) */
      for (let x = -3.75; x < -2.6; x += 0.12) bar(mBand, [x, 0.02, W.turnZ + 0.1], [x, 1.38, W.turnZ + 0.1], 0.009, 5);
      for (const y of [0.1, 0.7, 1.35]) bar(mBand, [-3.8, y, W.turnZ + 0.1], [-2.55, y, W.turnZ + 0.1], 0.012, 5);
      solidXZ(-3.8, W.turnZ, -2.55, W.turnZ + 0.2);
      floor(mPave, -3.8, W.turnZ + 0.2, -2.55, W.turnZ + 2.4, -0.002);
      wallX(M({ color: 0x9a9284, roughness: 0.95 }), W.turnZ + 2.4, 0.1, -3.9, -2.45, [], 0, 2.6, false);
      wallZ(mCourtWall, -3.85, 0.1, W.turnZ + 0.2, W.turnZ + 2.4, [], 0, 2.6, false); wallZ(mCourtWall, -2.5, 0.1, W.turnZ + 0.2, W.turnZ + 2.4, [], 0, 2.6, false);
      wallX(mFace, W.turnZ + 0.1, 0.2, W.endX - 0.2, COURT.x0 - 0.1, [], 0, s);
      const gp = GATE.w / 2 + GATE.post / 2 + 0.005;
      const gl = GATE.x - gp - GATE.post / 2, gr = GATE.x + gp + GATE.post / 2;
      kohOn();      // (his court's low wall goes with his court)
      wallX(mCourtWall, W.turnZ + 0.1, 0.2, COURT.x0 - 0.1, gl, [], 0, GATE.frontH);
      wallX(mCourtWall, W.turnZ + 0.1, 0.2, gr, COURT.x1 + 0.1, [], 0, GATE.frontH);
      box(mBand, (COURT.x0 + gl) / 2 - 0.05, GATE.frontH + 0.03, W.turnZ + 0.1, gl - COURT.x0 + 0.1, 0.06, 0.26);      // the copings
      box(mBand, (gr + COURT.x1) / 2 + 0.05, GATE.frontH + 0.03, W.turnZ + 0.1, COURT.x1 - gr + 0.1, 0.06, 0.26);
      kohOff();
      /* above his court's low wall the walkway is open to the court: the storey above's slab ends at the court's line */
      wallZ(mFace, W.endX - 0.1, 0.2, W.z0, W.turnZ + 0.2, [], 0, s);                                          // the walkway's west end
      /* the end wall at the lift (z 1.2): the lift's doors in it (LIFT.door each side of the middle) */
      wallX(mFace, W.z1 + 0.075, 0.15, W.x0 - 0.2, W.edge + 0.12, [{ x0: -LIFT.door, x1: LIFT.door, y0: 0, y1: 2.1 }], 0, s);
      LIFT_SHUT5 = solidXZ(-LIFT.door, W.z1, LIFT.door, W.z1 + 0.15);                                            // the doors, shut in play
      /* the lift's hall: its call button and the storey's number over the doors (painted, as a builder's plate is) */
      const plate = (() => { const [c, x] = canvas(256, 128); x.fillStyle = '#9aa0a5'; x.fillRect(0, 0, 256, 128);
        x.fillStyle = '#1e2024'; x.fillRect(84, 14, 88, 100); x.fillStyle = '#d65b2c'; x.font = 'bold 80px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('3', 128, 66);
        return B({ map: tex(done(THREE, c, false)) }); })();
      quadUV(plate, [0.25, 2.18, W.z1 - 0.002], [-0.25, 2.18, W.z1 - 0.002], [-0.25, 2.43, W.z1 - 0.002], [0.25, 2.43, W.z1 - 0.002]);
      box(mSteel, 0.66, 1.15, W.z1 - 0.01, 0.09, 0.16, 0.02);
      box(B({ color: 0xffe9b0 }), 0.66, 1.17, W.z1 - 0.022, 0.03, 0.03, 0.006);
      /* the storeys below, seen over the balustrade: each a band of parapet and the slab's edge */
      for (let st = 1; st <= 2; st++) { const y = -st * STOREY;
        box(mFace, W.edge + 0.06, y + 0.5, (W.z0 + W.z1) / 2, 0.15, 1.3, W.z1 - W.z0);
        box(mFace, (W.endX + W.edge) / 2, y + 0.5, W.z0 - 0.06, W.edge - W.endX, 1.3, 0.15);
        box(mBand, W.edge + 0.07, y - 0.15, (W.z0 + W.z1) / 2, 0.13, 0.3, W.z1 - W.z0);
        box(mBand, (W.endX + W.edge) / 2, y - 0.15, W.z0 - 0.07, W.edge - W.endX, 0.3, 0.13); }
      /* and the storeys above: their parapets over the slab's edge, to the roof (a six-storey block) */
      for (let st = 1; st <= 3; st++) { const y = st * STOREY;
        box(mFace, W.edge + 0.06, y + 0.5, (W.z0 + W.z1) / 2, 0.15, 1.1, W.z1 - W.z0);
        box(mFace, (W.endX + W.edge) / 2, y + 0.5, W.z0 - 0.06, W.edge - W.endX, 1.1, 0.15);
        box(mBand, W.edge + 0.07, y + 1.1, (W.z0 + W.z1) / 2, 0.16, 0.06, W.z1 - W.z0);
        box(mBand, (W.endX + W.edge) / 2, y + 1.1, W.z0 - 0.07, W.edge - W.endX, 0.06, 0.16);
        if (st < 3) { box(mFace, W.edge + 0.06, y + STOREY - 0.1, (W.z0 + W.z1) / 2, 0.12, 0.4, W.z1 - W.z0);
          box(mFace, (W.endX + W.edge) / 2, y + STOREY - 0.1, W.z0 - 0.06, W.edge - W.endX, 0.4, 0.12); } }
      /* THE WALKWAYS ABOVE, as built: each storey's slab over both runs (its underside the soffit of the walkway below
         it), and where the walkway passes his court a balustrade on the court's side too (it runs there as a bridge
         between the court and the outside); the homes' walls along their inner side. From his court, between the
         storeys, the eye meets railings, slabs and soffits, and past them the estate */
      const mSlabTop = M({ color: 0xa69e90, roughness: 0.8 });
      for (let st = 1; st <= 3; st++) { const y = st * STOREY;
        box(mSoffit, (W.x0 - 0.2 + W.edge + 0.12) / 2, y - 0.095, (W.z0 + W.z1) / 2 - 0.06, W.edge + 0.32 - W.x0, 0.19, W.z1 - W.z0 + 0.12, 0, mSlabTop, st === 1);
        box(mSoffit, (W.endX + W.x0 - 0.2) / 2, y - 0.095, (W.z0 + W.turnZ) / 2 - 0.06, W.x0 - 0.2 - W.endX, 0.19, W.turnZ - W.z0 + 0.12, 0, mSlabTop, st === 1);
        if (st < 3) {
          wallZ(mFace, W.x0 - 0.1, 0.2, W.turnZ, W.z1, [], y, y + STOREY - 0.2, false);
          wallX(mFace, W.turnZ + 0.1, 0.2, COURT.x1 + 0.1, W.x0 - 0.2, [], y, y + STOREY - 0.2, false);
          wallX(mFace, W.turnZ + 0.1, 0.2, W.endX - 0.2, COURT.x0 - 0.1, [], y, y + STOREY - 0.2, false);
          box(mBand, (COURT.x0 + COURT.x1) / 2, y + STOREY - 0.32, W.turnZ - 0.06, COURT.x1 - COURT.x0, 0.24, 0.12);   // the slab's edge over the court
        } }
      { const R2 = [], n = 3, L = (COURT.x1 - COURT.x0) / n;
        for (let st = 1; st <= 2; st++) for (let i = 0; i < n; i++) R2.push({ x: COURT.x0 + (i + 0.5) * L, y: st * STOREY, z: W.turnZ - 0.09, ry: 0, sx: L / 2.0 });
        manyX('w5rail', R2, 3); }
    }

    /* ================================================================ HIS COURT AND HIS HOUSE (the plan's 4.2, 4.3, 8.1) */
    function buildCourt() {
      const C = COURT, H = HOUSE;
      /* the paving, and its path from the gate to the door (300 mm pavers, a shade darker) */
      floor(mPave, C.x0, C.z0, C.x1, C.z1);
      floor(mPath, GATE.x - 0.6, C.z0 + 0.05, GATE.x + 0.6, C.z1 - 0.05, 0.004);
      /* THE COURT'S SIDE WALLS, his (west: his bedroom wing) and his neighbour's (east), to the block's roof (the court is
         open to the sky): the block's paint over a tiled dado, a slab band at every storey, and the homes' windows that
         look into the court (his bedroom's at the ground storey behind its grille; two a storey above) */
      const SW = [{ z0: -16.0, z1: -14.8 }, { z0: -12.4, z1: -11.2 }, { z0: -8.8, z1: -7.6 }];   // (R46: a third pair on the longer walls, the same rhythm)
      /* (storey by storey: wallZ takes openings in order along the wall, and the ground window and an upper one overlap
         in z: built as one, the upper one's cut drew a wall over the ground window. The ground storey is solid) */
      for (let st = 0; st <= 2; st++) { const y = st * STOREY, y1 = st === 2 ? C.wallTop : y + STOREY;
        const up = st ? SW.map(q => ({ z0: q.z0, z1: q.z1, y0: y + 0.9, y1: y + 2.1 })) : [];
        wallZ(mCourtWall, C.x0 - 0.1, 0.2, C.z0, H.face, st ? up : [{ z0: -9.1, z1: -7.7, y0: 1.0, y1: 2.15 }], y, y1, st === 0);
        wallZ(mCourtWall, C.x1 + 0.1, 0.2, C.z0, H.face, up, y, y1, st === 0); }
      homeWin('z', C.x0, 1, -9.1, -7.7, 1.0, 2.15, 0);
      for (let gz = -9.06; gz < -7.72; gz += 0.11) bar(M({ color: 0xe6e6e0, roughness: 0.5 }), [C.x0 + 0.05, 1.0, gz], [C.x0 + 0.05, 2.15, gz], 0.008, 5);
      for (let st = 1; st <= 2; st++) for (const q of SW) { homeWin('z', C.x0, 1, q.z0, q.z1, st * STOREY + 0.9, st * STOREY + 2.1); homeWin('z', C.x1, -1, q.z0, q.z1, st * STOREY + 0.9, st * STOREY + 2.1); }
      for (let st = 1; st <= 2; st++) { const y = st * STOREY;
        box(mBand, C.x0 + 0.03, y - 0.02, (C.z0 + H.face) / 2, 0.06, 0.22, H.face - C.z0 - 0.05);
        box(mBand, C.x1 - 0.03, y - 0.02, (C.z0 + H.face) / 2, 0.06, 0.22, H.face - C.z0 - 0.05); }
      /* THE STOREYS OVER HIS HOME: the block's face over his front wall, to the roof, built as it stands: two windows a
         storey, each with its frame, glass and ledge and a home behind it, the air-conditioner's ledge between them behind
         its louvred screen, the slab band at each floor, the downpipes at the court's corners, the roof's parapet */
      const FZ = H.face - 0.2;
      const UW = [{ x0: -10.45, x1: -9.25 }, { x0: -7.75, x1: -6.55 }];
      for (let st = 1; st <= 2; st++) { const y = st * STOREY;
        wallX(mCourtWall, H.face - 0.1, 0.2, C.x0, C.x1, UW.map(q => ({ x0: q.x0, x1: q.x1, y0: y + 0.9, y1: y + 2.1 })), y, y + STOREY, false);
        for (const q of UW) homeWin('x', FZ, -1, q.x0, q.x1, y + 0.9, y + 2.1);
        box(mBand, (C.x0 + C.x1) / 2, y - 0.02, FZ - 0.03, C.x1 - C.x0, 0.22, 0.06);
        /* the air-conditioner's ledge: a concrete shelf, its two cheeks and its screen of aluminium louvres */
        const ax = (UW[0].x1 + UW[1].x0) / 2;
        box(mFace, ax, y + 0.32, FZ - 0.3, 0.92, 0.08, 0.6, 0, mFace, false);
        for (const sx of [-0.45, 0.45]) box(mFace, ax + sx, y + 0.8, FZ - 0.3, 0.04, 0.96, 0.6);
        for (let k = 0; k < 8; k++) box(mAlu, ax, y + 0.44 + k * 0.105, FZ - 0.58, 0.88, 0.022, 0.07); }
      downpipe(C.x0 + 0.12, FZ - 0.07, C.wallTop); downpipe(C.x1 - 0.12, FZ - 0.07, C.wallTop);
      /* the roof's parapet over his home's face */
      box(mFace, (C.x0 + C.x1) / 2, C.wallTop + 0.45, FZ + 0.05, C.x1 - C.x0, 0.9, 0.2);
      /* THE DADO: 150 mm ceramic tiles to 0.8 m round the court (its walls, his front wall either side of the door, the
         low front wall's inside), over the plinth, 4 mm proud */
      const mDado = M({ map: pic(tiles(256, 4, [176, 168, 152], '#7c7468', 28527, 0.06, 60), 0.6, 0.6), roughness: 0.35 }); kohOld.add(mDado);
      const dy0 = 0.15, dy1 = 0.8;
      quad(mDado, [C.x0 + 0.004, dy0, H.face], [C.x0 + 0.004, dy0, C.z0 + 0.2], [C.x0 + 0.004, dy1, C.z0 + 0.2], [C.x0 + 0.004, dy1, H.face], 0, dy0);
      quad(mDado, [C.x1 - 0.004, dy0, C.z0 + 0.2], [C.x1 - 0.004, dy0, H.face], [C.x1 - 0.004, dy1, H.face], [C.x1 - 0.004, dy1, C.z0 + 0.2], 0, dy0);
      quad(mDado, [DOOR_FRONT.x0 - 0.06, dy0, FZ - 0.004], [C.x0, dy0, FZ - 0.004], [C.x0, dy1, FZ - 0.004], [DOOR_FRONT.x0 - 0.06, dy1, FZ - 0.004], 0, dy0);
      quad(mDado, [C.x1, dy0, FZ - 0.004], [DOOR_FRONT.x1 + 0.06, dy0, FZ - 0.004], [DOOR_FRONT.x1 + 0.06, dy1, FZ - 0.004], [C.x1, dy1, FZ - 0.004], 0, dy0);
      quad(mDado, [C.x0, dy0, C.z0 + 0.204], [GATE.x - 0.84 - 0.21, dy0, C.z0 + 0.204], [GATE.x - 0.84 - 0.21, dy1, C.z0 + 0.204], [C.x0, dy1, C.z0 + 0.204], 0, dy0);
      quad(mDado, [GATE.x + 0.84 + 0.21, dy0, C.z0 + 0.204], [C.x1, dy0, C.z0 + 0.204], [C.x1, dy1, C.z0 + 0.204], [GATE.x + 0.84 + 0.21, dy1, C.z0 + 0.204], 0, dy0);
      /* the roof's coping round the court's top, against the sky */
      box(mBand, C.x0 - 0.1, C.wallTop + 0.1, (C.z0 + H.face) / 2, 0.3, 0.2, H.face - C.z0);
      box(mBand, C.x1 + 0.1, C.wallTop + 0.1, (C.z0 + H.face) / 2, 0.3, 0.2, H.face - C.z0);
      box(mBand, (C.x0 + C.x1) / 2, C.wallTop + 0.1, H.face - 0.1, C.x1 - C.x0 + 0.4, 0.2, 0.3);
      /* HIS FRONT WALL (z -5.6): the door in the middle, a window either side, curtains drawn behind both */
      wallX(mCourtWall, H.face - 0.1, 0.2, Math.min(LIVING.x0, C.x0) - 0.1, Math.max(LIVING.x1, C.x1) + 0.1, [   // (R46: across the wider court)
        { x0: WIN_A.x0, x1: WIN_A.x1, y0: WIN_A.sill, y1: WIN_A.head },
        { x0: DOOR_FRONT.x0, x1: DOOR_FRONT.x1, y0: 0, y1: DOOR_FRONT.h },
        { x0: WIN_B.x0, x1: WIN_B.x1, y0: WIN_B.sill, y1: WIN_B.head }], 0, STOREY);
      windowX(WIN_A, H.face - 0.1, 0.2); windowX(WIN_B, H.face - 0.1, 0.2);
      /* the lamps' light through the drawn curtains: a soft warm glow between the glass and the cloth (seen from the court
         it is the cloth lit from behind; from the room it is behind the cloth and hidden) */
      { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 48, 4, 64, 64, 80); g.addColorStop(0, 'rgba(255,226,170,0.9)'); g.addColorStop(0.6, 'rgba(255,206,140,0.35)'); g.addColorStop(1, 'rgba(255,200,130,0.05)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        const mBack = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.45 }); mats.push(mBack);
        for (const Wn of [WIN_A, WIN_B]) quadUV(mBack, [Wn.x1, Wn.sill, H.face + 0.02], [Wn.x0, Wn.sill, H.face + 0.02], [Wn.x0, Wn.head, H.face + 0.02], [Wn.x1, Wn.head, H.face + 0.02]); }
      /* the walls' feet: a grey plinth 15 cm high round the court (a builder's waterproof band), standing 1 cm proud */
      box(mBand, C.x0 + 0.005, 0.075, (C.z0 + H.face) / 2, 0.03, 0.15, H.face - C.z0 - 0.2);
      box(mBand, C.x1 - 0.005, 0.075, (C.z0 + H.face) / 2, 0.03, 0.15, H.face - C.z0 - 0.2);
      box(mBand, (C.x0 + DOOR_FRONT.x0) / 2, 0.075, H.face - 0.205, DOOR_FRONT.x0 - C.x0, 0.15, 0.03);
      box(mBand, (DOOR_FRONT.x1 + C.x1) / 2, 0.075, H.face - 0.205, C.x1 - DOOR_FRONT.x1, 0.15, 0.03);
      box(mBand, (C.x0 + C.x1) / 2, 0.075, C.z0 + 0.205, C.x1 - C.x0, 0.15, 0.03);
      /* on his neighbour's wall (the east) at the ground storey, a high louvred vent (painted: seen across the court) */
      const vent = (() => { const [c, x] = canvas(128, 64); x.fillStyle = '#9e978a'; x.fillRect(0, 0, 128, 64);
        for (let j = 0; j < 7; j++) { x.fillStyle = '#3a3630'; x.fillRect(6, 6 + j * 8, 116, 4); x.fillStyle = '#c9c2b2'; x.fillRect(6, 10 + j * 8, 116, 2); }
        return B({ map: tex(done(THREE, c, false)) }); })();
      quadUV(vent, [C.x1 - 0.012, 2.2, -10.4], [C.x1 - 0.012, 2.2, -9.4], [C.x1 - 0.012, 2.7, -9.4], [C.x1 - 0.012, 2.7, -10.4]);
      /* the door's frame: its jambs and head in dark timber, 7 cm wide on the court's face, covering the leaf's edges
         (the leaf's hinge edge came back ragged: the frame covers it, RECORD.md 8) */
      const mJamb = M({ color: 0x3a2618, roughness: 0.6 });
      box(mJamb, DOOR_FRONT.x0 + 0.02, DOOR_FRONT.h / 2, H.face - 0.215, 0.11, DOOR_FRONT.h, 0.035);
      box(mJamb, DOOR_FRONT.x1 - 0.02, DOOR_FRONT.h / 2, H.face - 0.215, 0.11, DOOR_FRONT.h, 0.035);
      box(mJamb, (DOOR_FRONT.x0 + DOOR_FRONT.x1) / 2, DOOR_FRONT.h + 0.03, H.face - 0.215, DOOR_FRONT.x1 - DOOR_FRONT.x0 + 0.14, 0.09, 0.035);
      box(mJamb, (DOOR_FRONT.x0 + DOOR_FRONT.x1) / 2, 0.012, H.face - 0.1, DOOR_FRONT.x1 - DOOR_FRONT.x0, 0.024, 0.22);   // the threshold
      /* the step of the house's floor over the court's is none: one level (the walk test floods it whole) */
    }

    function buildHouse() {
      const H = HOUSE, L = LIVING, D = DINING, t = H.wall, h = H.ceil;
      floor(mFloorIn, L.x0, L.z0, L.x1, L.z1); floor(mFloorIn, D.x0, D.z0, D.x1, D.z1);
      floor(mFloorIn, DOOR_FRONT.x0, H.face - 0.2, DOOR_FRONT.x1, L.z0, 0.001);
      const ceilQ = (x0, z0, x1, z1) => quad(mCeil, [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]);
      ceilQ(L.x0, L.z0 - 0.1, L.x1, L.z1); ceilQ(D.x0, D.z0, D.x1, D.z1);
      /* the front wall's inside face (its paint) round the openings */
      const zi = L.z0 + 0.002, skin = (x0, x1, y0, y1) => quad(mWallIn, [x0, y0, zi], [x1, y0, zi], [x1, y1, zi], [x0, y1, zi], x0, y0);
      skin(L.x0, WIN_A.x0, 0, h); skin(WIN_A.x1, DOOR_FRONT.x0, 0, h); skin(DOOR_FRONT.x1, WIN_B.x0, 0, h); skin(WIN_B.x1, L.x1, 0, h);
      skin(WIN_A.x0, WIN_A.x1, 0, WIN_A.sill); skin(WIN_A.x0, WIN_A.x1, WIN_A.head, h); skin(WIN_B.x0, WIN_B.x1, 0, WIN_B.sill); skin(WIN_B.x0, WIN_B.x1, WIN_B.head, h);
      skin(DOOR_FRONT.x0, DOOR_FRONT.x1, DOOR_FRONT.h, h);
      /* (R75's debug, the devotee film at 20 s looking down through the door: a pale triangle on the floor at the west jamb.
         The wall's own reveal stops at its inner face (z -5.6) and the inside paint stands 10 cm further in, so through the
         door's sides the void between them showed, and through it the sky's colour. The door's reveal now runs on to the
         paint: both jambs and the head's underside, in the inside paint) */
      { const x0 = DOOR_FRONT.x0, x1 = DOOR_FRONT.x1, hd = DOOR_FRONT.h, zf = H.face;
        quad(mWallIn, [x0, 0, zi], [x0, 0, zf], [x0, hd, zf], [x0, hd, zi], zi, 0);
        quad(mWallIn, [x1, 0, zf], [x1, 0, zi], [x1, hd, zi], [x1, hd, zf], zf, 0);
        quad(mWallIn, [x0, hd, zf], [x1, hd, zf], [x1, hd, zi], [x0, hd, zi], x0, zf); }
      /* the living room's east wall (x -5.1), its north wall (z -1.6) with the bedrooms' door (shut), the dining room's
         east wall (x -8.5) with the kitchen's door (shut), its north wall (z 1.6), and the west wall (x -12.3) with the
         terrace doors in the living room's part and a window in the dining room's */
      wallZ(mWallIn, L.x1 + t / 2, t, L.z0 - 0.1, L.z1 + t / 2, [], 0, h);
      wallX(mWallIn, L.z1 + t / 2, t, D.x1 - t / 2, L.x1 + t, [{ x0: -6.15, x1: -5.35, y0: 0, y1: 2.1 }], 0, h);
      wallZ(mWallIn, D.x1 + t / 2, t, L.z1, D.z1 + t, [{ z0: 0.25, z1: 1.05, y0: 0, y1: 2.1 }], 0, h);
      wallX(mWallIn, D.z1 + t / 2, t, D.x0 - t, D.x1 + t, [], 0, h);
      const WIN_D = { z0: -0.75, z1: 0.75, sill: 0.9, head: 2.1 };
      wallZ(mWallIn, L.x0 - t / 2, t, L.z0 - 0.1, D.z1 + t, [
        { z0: TERRACE.z0, z1: TERRACE.z1, y0: 0, y1: TERRACE.h },
        { z0: WIN_D.z0, z1: WIN_D.z1, y0: WIN_D.sill, y1: WIN_D.head }], 0, h);
      windowZ(WIN_D, L.x0 - t / 2, t);
      /* the shut doors: a veneer leaf in each opening (painted; nobody opens them), and what stops him there */
      box(mVeneer, -5.75, 1.05, L.z1 + 0.005, 0.8, 2.1, 0.04); solidXZ(-6.15, L.z1 - 0.05, -5.35, L.z1 + 0.1);
      box(mVeneer, D.x1 + 0.005, 1.05, 0.65, 0.04, 2.1, 0.8); solidXZ(D.x1 - 0.05, 0.25, D.x1 + 0.1, 1.05);
      /* THE TERRACE DOORS: two sliding glass leaves in aluminium; the terrace beyond (1.5 m, its parapet), never walked */
      { const xc = L.x0 - t / 2, z0 = TERRACE.z0, z1 = TERRACE.z1, hh = TERRACE.h;
        box(mAlu, xc, hh - 0.02, (z0 + z1) / 2, t * 0.7, 0.04, z1 - z0); box(mAlu, xc, 0.02, (z0 + z1) / 2, t * 0.7, 0.04, z1 - z0);
        box(mAlu, xc, hh / 2, z0 + 0.02, t * 0.7, hh, 0.04); box(mAlu, xc, hh / 2, z1 - 0.02, t * 0.7, hh, 0.04); box(mAlu, xc, hh / 2, (z0 + z1) / 2, t * 0.7, hh, 0.05);
        glass.push({ mat: mGlass, a: [xc, 0.04, z1], b: [xc, 0.04, z0], c: [xc, hh - 0.04, z0], d: [xc, hh - 0.04, z1] });
        solidXZ(xc - 0.1, z0, xc + 0.06, z1);
        floor(mWalkFloor, TERRACE.out, z0 - 0.6, xc - t / 2, z1 + 0.6, -0.02);
        box(mFace, TERRACE.out - 0.08, 0.5, (z0 + z1) / 2, 0.15, 1.0, z1 - z0 + 1.2);
        box(mFace, (TERRACE.out + xc) / 2, 0.5, z0 - 0.6, xc - TERRACE.out, 1.0, 0.15);
        box(mFace, (TERRACE.out + xc) / 2, 0.5, z1 + 0.6, xc - TERRACE.out, 1.0, 0.15);
        quad(mSoffit, [TERRACE.out, h + 0.05, z1 + 0.6], [xc, h + 0.05, z1 + 0.6], [xc, h + 0.05, z0 - 0.6], [TERRACE.out, h + 0.05, z0 - 0.6]); }
      /* the skirting (100 mm of dark timber) round the rooms' walls */
      const sk = (a, b) => wall(mSkirt, a[0], a[1], b[0], b[1], 0, 0.1);
      sk([L.x1 - 0.006, L.z0], [L.x1 - 0.006, L.z1 - 0.006]); sk([L.x1 - 0.006, L.z1 - 0.006], [-5.35, L.z1 - 0.006]);
      sk([-6.15, L.z1 - 0.006], [D.x1 + 0.006, L.z1 - 0.006]);
      /* the house's outer faces seen from the estate past the terrace (its west end): the block's paint, to the roof */
      box(mFace, TERRACE.out - 0.08, h + 0.3 + (STOREY * 3 - h) / 2, (TERRACE.z0 + TERRACE.z1) / 2, 0.15, STOREY * 3 - h, TERRACE.z1 - TERRACE.z0 + 1.2);   // the terrace above's parapets, to the roof
      kohOff(); box(mBand, (TERRACE.out + L.x0) / 2, h + 0.15, (TERRACE.z0 + TERRACE.z1) / 2, L.x0 - TERRACE.out + 0.2, 0.3, TERRACE.z1 - TERRACE.z0 + 1.2); kohOn();      // (his terrace's own slab is no part of what the modelled house has: it stays)
    }

    /* ================================================================ THE ESTATE ROUND THE BLOCK (seen past the
       balustrade and from the terrace): its ground 5.9 m below, its lawn, its pool, its paths, the other blocks of the
       same condominium round it (six storeys, the same paint, every home's windows its own: lit warm, cool, or dark at
       dusk), and the city's haze. Painted light only (v9.4). Seeded (v6.15): the same estate every run. */
    /* (R105) THE ESTATE'S GROUND WITH THE HOUR: its painted surfaces as painted for dusk, darker and bluer in the evening and
       at night, and its lamps' light the other way (their globes, the glow round them, their light on the ground). Set by
       the play's look (c_story.js lookAt0) and a film's (c_yfilm.js fmLook); filled by buildEstate. Its numbers: each hour's
       red, green and blue on the painted ground, and the lamps' light */
    const EST5 = { est: [], sun: [], shade: [], glow: null, low: null, look: null, name: 'DUSK' };
    const EST_LOOK5 = { DUSK: [1, 1, 1, 0.8], EVENING: [0.74, 0.76, 0.88, 0.85], NIGHT: [0.44, 0.47, 0.64, 1.0], TRANCE: [0.44, 0.47, 0.64, 1.0], DAY: [1, 1, 1, 0] };
    /* (the other blocks' faces, turned to the low sun, and what stands in the long shadow our block lays over the lawn at
       dusk: their colours by the hour, the shadow's own strength the fourth) */
    const SUN_LOOK5 = { DUSK: [1.0, 0.86, 0.70], EVENING: [0.72, 0.72, 0.86], NIGHT: [0.46, 0.48, 0.64], TRANCE: [0.46, 0.48, 0.64], DAY: [1, 1, 1] };
    const SHADE_LOOK5 = { DUSK: [0.66, 0.68, 0.80, 1], EVENING: [1, 1, 1, 0], NIGHT: [1, 1, 1, 0], TRANCE: [1, 1, 1, 0], DAY: [1, 1, 1, 0] };
    function estateLook5(name) {
      const L = EST_LOOK5[name] || EST_LOOK5.DUSK; if (EST5.look === L) return; EST5.look = L; EST5.name = EST_LOOK5[name] ? name : 'DUSK';
      const S = SUN_LOOK5[name] || SUN_LOOK5.DUSK, H = SHADE_LOOK5[name] || SHADE_LOOK5.DUSK;
      for (const e of EST5.est) e.m.color.setRGB(e.c.r * L[0], e.c.g * L[1], e.c.b * L[2]);
      for (const e of EST5.sun) e.m.color.setRGB(e.c.r * S[0], e.c.g * S[1], e.c.b * S[2]);
      for (const e of EST5.shade) e.m.color.setRGB(e.c.r * H[0], e.c.g * H[1], e.c.b * H[2]);
      if (EST5.glow) EST5.glow(L[3]);
      if (EST5.low) EST5.low(H[3]);
      if (EST5.hour) EST5.hour(EST5.name);
      if (EST5.west) EST5.west();
    }
    /* a model's materials into the long shadow's list, each with its own colour, at once in the hour that stands */
    function shaded5(made) { const K = SHADE_LOOK5[EST5.name] || SHADE_LOOK5.DUSK; for (const im of [].concat(made)) im.traverse(q => { if (!q.isMesh) return;
      for (const mt of [].concat(q.material)) { if (!mt || !mt.color || EST5.shade.some(e => e.m === mt)) continue; const e = { m: mt, c: mt.color.clone() }; EST5.shade.push(e);
        mt.color.setRGB(e.c.r * K[0], e.c.g * K[1], e.c.b * K[2]); } }); }
    function buildEstate() {
      const G = GROUND_Y;
      /* (R105, 24 Nov 2026: Chad, "The outdoor environment below the corridor can be improved further". It was a lawn, a
         deck, a pool and four trees. It is laid out now as a 1980s condominium's grounds are: a paved path along the
         block's foot under a row of foxtail palms, a bed of ixora along the block (w5shrub), two paths across the lawn and
         one along the estate's road; in the middle of the lawn the children's playground on its poured rubber mat
         (w5playground), ixora behind it and at the paths' corners; garden lamps along the paths, their globes lit and
         their light on the ground (w5gardenlamp: the light painted, never a lamp added, v15.1); the road along the east
         block with its kerb, its markings and its car park, cars parked in it (chapter 1's, declared), its street lamps
         (chapter 4's, declared); the pool's coping, its water lit from below, its deck of pavers; a contact shadow under
         every standing thing (v9.3). Every place was read from the walkway's views (tools/probes/e4c5world.mjs below*,
         belowwide) and from the opening film's first shot, which looks out over it (c_yfilm.js FILMS5.open) */
      const EB = (o) => { const m = B(Object.assign({ fog: true }, o)); EST5.est.push({ m, c: m.color.clone() }); return m; };
      /* THE LAWN: a mown evening green, lighter and darker over a few metres (one picture of 7 m: its repeat is not read
         across the lawn), fine blades speckled in it */
      const mGrass = EB({ map: (() => { const [c, x] = canvas(512, 512), r = rng(28530);
        x.fillStyle = '#334420'; x.fillRect(0, 0, 512, 512);
        const blob = (cx, cy, q, col) => { for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { const X = cx + ox, Y = cy + oy;
          if (X + q < 0 || X - q > 512 || Y + q < 0 || Y - q > 512) continue;
          const g = x.createRadialGradient(X, Y, 0, X, Y, q); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(X - q, Y - q, q * 2, q * 2); } };
        for (let s = 0; s < 70; s++) { const v = r(); blob(r() * 512, r() * 512, 40 + r() * 110, v < 0.45 ? 'rgba(86,106,48,0.30)' : v < 0.8 ? 'rgba(20,30,12,0.32)' : 'rgba(106,100,54,0.22)'); }
        for (let s = 0; s < 9000; s++) { x.fillStyle = r() < 0.5 ? `rgba(${70 + r() * 40},${92 + r() * 40},${36 + r() * 20},0.55)` : `rgba(${18 + r() * 14},${30 + r() * 16},${10 + r() * 10},0.5)`;
          x.fillRect(r() * 512, r() * 512, 1 + r() * 1.5, 1 + r() * 2.5); }
        return pic(c, 7, 7); })() });
      /* the paths: 200 by 100 mm concrete pavers in a stretcher bond, a warm grey, a few a shade darker (one picture 1.6 m) */
      const mPaver = EB({ map: (() => { const [c, x] = canvas(512, 512), r = rng(28561), W = 64, H = 32;
        x.fillStyle = '#4c473f'; x.fillRect(0, 0, 512, 512);
        for (let j = 0; j < 16; j++) for (let i = 0; i <= 8; i++) { const k = 0.88 + r() * 0.18, ox = (j % 2) * W / 2;
          x.fillStyle = `rgb(${(150 * k) | 0},${(141 * k) | 0},${(128 * k) | 0})`; x.fillRect(i * W - ox + 1.5, j * H + 1.5, W - 3, H - 3); }
        for (let s = 0; s < 1600; s++) { x.fillStyle = r() < 0.5 ? 'rgba(40,36,32,0.22)' : 'rgba(232,228,218,0.14)'; x.fillRect(r() * 512, r() * 512, 1.5, 1.5); }
        return pic(c, 1.6, 1.6); })() });
      const mEdge = EB({ color: 0x5c574f });
      const mKerb = EB({ color: 0x9a958a });
      /* the estate's road: asphalt, its grit speckled, a little worn pale where the wheels run (one picture 4 m) */
      const mRoad = EB({ map: (() => { const [c, x] = canvas(256, 256), r = rng(28562);
        x.fillStyle = '#2a2a2c'; x.fillRect(0, 0, 256, 256);
        for (let s = 0; s < 6000; s++) { const v = 28 + r() * 52; x.fillStyle = `rgba(${v},${v},${v + 3},0.55)`; x.fillRect(r() * 256, r() * 256, 1, 1); }
        return pic(c, 4, 4); })() });
      const mLine = EB({ color: 0xc4c0b4 });
      /* the playground's mat: poured rubber, terracotta red, a band of green round it */
      const rubber = (base, seed) => { const [c, x] = canvas(256, 256), r = rng(seed);
        x.fillStyle = base; x.fillRect(0, 0, 256, 256);
        for (let s = 0; s < 7000; s++) { const k = 0.7 + r() * 0.6; x.fillStyle = `rgba(${(255 * k) | 0},${(255 * k) | 0},${(255 * k) | 0},0.07)`; x.fillRect(r() * 256, r() * 256, 1.4, 1.4); }
        return pic(c, 2, 2); };
      const mEpdm = EB({ map: rubber('#8c3b2b', 28563) });
      const mEpdmG = EB({ map: rubber('#2e6538', 28564) });
      /* the beds: dark bark mulch */
      const mMulch = EB({ map: (() => { const [c, x] = canvas(256, 256), r = rng(28565);
        x.fillStyle = '#33251a'; x.fillRect(0, 0, 256, 256);
        for (let s = 0; s < 2600; s++) { const k = 0.6 + r() * 0.8; x.save(); x.translate(r() * 256, r() * 256); x.rotate(r() * 3.14);
          x.fillStyle = `rgba(${(98 * k) | 0},${(68 * k) | 0},${(44 * k) | 0},0.7)`; x.fillRect(-3, -1, 6 + r() * 6, 2); x.restore(); }
        return pic(c, 1.5, 1.5); })() });
      /* the pool's deck: pale 400 mm pavers; its coping a pale stone; its water lit from below at dusk (a turquoise, brighter
         in the middle, the light's net of ripples over it) */
      const mDeck = EB({ map: pic(tiles(512, 4, [172, 166, 152], '#6a645b', 28566, 0.08, 300), 1.6, 1.6) });
      const mCoping = EB({ color: 0xcfc8b8 });
      const mWater = EB({ map: (() => { const [c, x] = canvas(512, 512), r = rng(28531);
        const g = x.createRadialGradient(256, 256, 30, 256, 256, 360); g.addColorStop(0, '#5fc4cf'); g.addColorStop(1, '#2e8aa6'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
        x.lineWidth = 2;
        for (let s = 0; s < 260; s++) { x.strokeStyle = `rgba(225,250,255,${0.08 + r() * 0.16})`; x.beginPath(); const px = r() * 512, py = r() * 512;
          x.moveTo(px, py); x.bezierCurveTo(px + r() * 40 - 20, py + r() * 40 - 20, px + r() * 60 - 30, py + r() * 60 - 30, px + r() * 70 - 35, py + r() * 70 - 35); x.stroke(); }
        return pic(c, 6, 6); })() });

      floor(mGrass, -90, -80, 80, 40, G);
      /* the deck, from the path along the block's foot to the road's end, and its strip west along the block's south side */
      floor(mDeck, 2.4, -40, 28, -18, G + 0.02); floor(mDeck, -40, -26, 2.4, -21, G + 0.02);
      floor(mWater, 7, -37, 25, -24, G + 0.045);
      box(mCoping, 16, G + 0.05, -37.2, 18.8, 0.06, 0.4); box(mCoping, 16, G + 0.05, -23.8, 18.8, 0.06, 0.4);
      box(mCoping, 6.8, G + 0.05, -30.5, 0.4, 0.06, 13.0); box(mCoping, 25.2, G + 0.05, -30.5, 0.4, 0.06, 13.0);
      /* THE PATHS: along the block's foot (x 2.4 to 4.2), across the lawn to the road twice (z -10.4 to -8.6 and 7.4 to 9.2),
         and the road's footpath (x 23.3 to 25.1); a darker edge where a path meets the grass, a kerb at the road */
      const PATHS = [[2.4, -18.0, 4.2, 16.5], [4.2, -10.4, 23.3, -8.6], [4.2, 7.4, 23.3, 9.2], [23.3, -18.0, 25.1, 40.0]];
      for (const [x0, z0, x1, z1] of PATHS) floor(mPaver, x0, z0, x1, z1, G + 0.025);
      for (const z of [-10.4, -8.68, 7.4, 9.12]) floor(mEdge, 4.2, z, 23.3, z + 0.08, G + 0.03);
      floor(mEdge, 4.12, -18.0, 4.2, -10.4, G + 0.03); floor(mEdge, 4.12, -8.6, 4.2, 7.4, G + 0.03); floor(mEdge, 4.12, 9.2, 4.2, 16.5, G + 0.03);
      floor(mEdge, 23.3, -18.0, 23.38, -10.4, G + 0.03); floor(mEdge, 23.3, -8.6, 23.38, 7.4, G + 0.03); floor(mEdge, 23.3, 9.2, 23.38, 40.0, G + 0.03);
      box(mKerb, 2.32, G + 0.06, -0.75, 0.16, 0.12, 34.5);                                  // (the kerb between the path and the bed along the block)
      /* THE ROAD (x 25.1 to 30.5) and its car park (x 30.5 to 35.3) at the east block's foot, from the deck's end north out
         of the estate: its kerbs, its dashed middle line, the bays' lines (2.5 m) and their line along the road */
      floor(mRoad, 25.1, -17.5, 35.4, 40, G + 0.02);
      box(mKerb, 25.1, G + 0.06, 11.25, 0.16, 0.12, 57.5); box(mKerb, 30.25, G + 0.06, -17.5, 10.3, 0.12, 0.16);
      box(mKerb, 35.38, G + 0.06, 11.25, 0.16, 0.12, 57.5);
      for (let z = -15.5; z < 39; z += 4.5) floor(mLine, 27.72, z, 27.86, z + 2.2, G + 0.03);
      for (let z = -16.0; z <= 38.6; z += 2.5) floor(mLine, 30.5, z - 0.05, 35.3, z + 0.05, G + 0.03);
      floor(mLine, 30.45, -16.0, 30.55, 38.5, G + 0.03);
      /* THE PLAYGROUND'S MAT, round the frame's fall zone (8.0 by 7.6 m), its kerb of concrete */
      const PG = { x: 14.0, z: -0.6, w: 8.0, d: 7.6 };
      floor(mEpdmG, PG.x - PG.w / 2, PG.z - PG.d / 2, PG.x + PG.w / 2, PG.z + PG.d / 2, G + 0.03);
      floor(mEpdm, PG.x - PG.w / 2 + 0.4, PG.z - PG.d / 2 + 0.4, PG.x + PG.w / 2 - 0.4, PG.z + PG.d / 2 - 0.4, G + 0.04);
      box(mKerb, PG.x, G + 0.05, PG.z - PG.d / 2 - 0.08, PG.w + 0.32, 0.1, 0.16); box(mKerb, PG.x, G + 0.05, PG.z + PG.d / 2 + 0.08, PG.w + 0.32, 0.1, 0.16);
      box(mKerb, PG.x - PG.w / 2 - 0.08, G + 0.05, PG.z, 0.16, 0.1, PG.d); box(mKerb, PG.x + PG.w / 2 + 0.08, G + 0.05, PG.z, 0.16, 0.1, PG.d);
      /* THE BEDS of mulch: along the block's foot, behind the playground, at the paths' corners by the road and where the
         first path leaves the block's; the deck's palms in theirs */
      const bed = (cx, cz, rx, rz, y = G + 0.022) => { const P = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; P.push([cx + rx * Math.cos(a), y, cz - rz * Math.sin(a)]); } planar(mMulch, P); };
      /* (the ixora's beds only where the ixora is: a bed of bare mulch reads as dug earth, not a garden) */
      if (have('w5shrub')) {
        floor(mMulch, 0.4, -17.6, 2.24, 16.2, G + 0.022);
        floor(mMulch, 18.6, -4.4, 20.4, 3.2, G + 0.022);
        bed(21.6, -12.1, 1.45, 1.05); bed(21.6, -6.9, 1.45, 1.05); bed(21.6, 5.7, 1.45, 1.05); bed(21.6, 10.9, 1.45, 1.05);
        bed(6.5, -12.6, 1.6, 1.2); bed(6.7, -6.4, 1.6, 1.2);
      }
      bed(5, -20, 0.95, 0.95, G + 0.035); bed(27, -21, 0.95, 0.95, G + 0.035);
      /* the block itself, seen from below and beyond: its body under the walkway down to the ground, its void deck */
      box(mFace, -6.8, (G - 0.35) / 2, -7.35, 11.6, -G - 0.35, 18.7);   // (R46: under the wider, longer court too; was x -11..-1, z -14..2)
      /* the other blocks: a six-storey slab of homes, each storey's band and its windows, from an atlas of households */
      /* (R105, R108) THE OTHER BLOCKS' FACES: each bay of each storey a condominium's balcony as the estate sees it (its
         slab's shadow over it, its sliding doors in aluminium, their glass plain with the sky in it), dealt from 18 cells (3
         by 6 of 512 by 256: a bay is 7 m by a storey's 2.95 m). R105 painted the homes' lives on it (lit curtains, air-con
         units, plants, washing, a railing) and R108 took every one of them off at Chad's word ("Adding those fake details
         behind the windows look even worse than no details"): the face's depth is what slab() BUILDS in front of it (each
         balcony's slab, its solid parapet, the fins). Its colour is the low sun's on a face that turns to it, and the hour's
         (EST5.sun) */
      const NW = 8, ATL = { cols: 3, rows: 6 }, atlas = (() => { const CW = 512, CH = 256, [c, x] = canvas(CW * ATL.cols, CH * ATL.rows), r = rng(28532);
        for (let i = 0; i < ATL.cols; i++) for (let j = 0; j < ATL.rows; j++) { const ox = i * CW, oy = j * CH;
          /* the wall either side, the recess behind the railing, the slab over it and its shadow */
          x.fillStyle = '#e6decd'; x.fillRect(ox, oy, CW, CH);
          x.fillStyle = '#d3c9b5'; x.fillRect(ox + 34, oy, CW - 68, CH - 24);
          const sh = x.createLinearGradient(0, oy, 0, oy + 70); sh.addColorStop(0, 'rgba(40,34,28,0.55)'); sh.addColorStop(1, 'rgba(40,34,28,0)');
          x.fillStyle = sh; x.fillRect(ox + 34, oy, CW - 68, 70);
          x.fillStyle = 'rgba(60,52,44,0.25)'; x.fillRect(ox + 34, oy, 6, CH - 24); x.fillRect(ox + CW - 40, oy, 6, CH - 24);
          /* the sliding doors: three or four panels in aluminium, their glass PLAIN (R108, Chad: "Adding those fake details
             behind the windows look even worse than no details": no curtain, no lit room, nothing on the balcony painted on
             the face), the sky in it a little lighter at its head, a home's panes a shade darker or lighter than the next */
          const np = r() < 0.5 ? 3 : 4, dx0 = ox + 66, dw = CW - 132, pw = dw / np, shade = 0.78 + r() * 0.22;
          for (let p = 0; p < np; p++) { const px = dx0 + p * pw;
            x.fillStyle = '#9fa3a6'; x.fillRect(px, oy + 30, pw, CH - 56);
            const gx = px + 4, gy = oy + 34, gw = pw - 8, gh = CH - 64, k = shade * (0.94 + r() * 0.06);
            const g = x.createLinearGradient(0, gy, 0, gy + gh);
            g.addColorStop(0, `rgb(${(122 * k) | 0},${(131 * k) | 0},${(150 * k) | 0})`); g.addColorStop(1, `rgb(${(46 * k) | 0},${(52 * k) | 0},${(64 * k) | 0})`);
            x.fillStyle = g; x.fillRect(gx, gy, gw, gh); }
          /* (the balcony's parapet and its slab are BUILT in front of this face, slab() below: R108) */
          /* the slab's edge at the storey's foot */
          x.fillStyle = '#8f8a82'; x.fillRect(ox, oy + CH - 22, CW, 22); x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(ox, oy + CH - 22, CW, 4); }
        const t = tex(done(THREE, c, false)); t.anisotropy = 8; return B({ map: t, fog: true }); })();
      EST5.sun.push({ m: atlas, c: new THREE.Color(1, 1, 1) });
      const BAYW = 7.0, mFaceD = B({ color: 0xcfc8b8, fog: true, side: THREE.DoubleSide }); EST5.sun.push({ m: mFaceD, c: mFaceD.color.clone() });
      for (const e of EST5.sun) e.m.color.setRGB(e.c.r * SUN_LOOK5.DUSK[0], e.c.g * SUN_LOOK5.DUSK[1], e.c.b * SUN_LOOK5.DUSK[2]);   // (the hour it opens in)
      const mBandS = M({ color: 0x8f8a82, roughness: 0.85 });      // (the other blocks' bands, a paint of their own since v35.0: laid aside with them once the real ones stand)
      const slab = (x0, z0, x1, z1, storeys, seed) => {
        const r = rng(seed), L = Math.hypot(x1 - x0, z1 - z0), ax = (x1 - x0) / L, az = (z1 - z0) / L, nb = Math.max(1, Math.round(L / BAYW)), bw = L / nb;
        const P = (u, y, w = 0) => [x0 + ax * u + az * w, y, z0 + az * u - ax * w];
        for (let st = 0; st < storeys; st++) for (let i = 0; i < nb; i++) { const y = G + st * STOREY, k = (r() * ATL.cols * ATL.rows) | 0, ci = k % ATL.cols, cj = (k / ATL.cols) | 0;
          const u0 = ci / ATL.cols, u1 = (ci + 1) / ATL.cols, v0 = 1 - (cj + 1) / ATL.rows, v1 = 1 - cj / ATL.rows;
          const a = P(i * bw, y), b = P((i + 1) * bw, y), c = P((i + 1) * bw, y + STOREY), d = P(i * bw, y + STOREY), Bt = batchOf(atlas);
          const PP = [a, b, c, a, c, d], U = [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]];
          for (let q = 0; q < 6; q++) { Bt.p.push(PP[q][0], PP[q][1], PP[q][2]); Bt.n.push(-az, 0, ax); Bt.u.push(U[q][0], U[q][1]); } }
        const top = G + storeys * STOREY, dp = 12;
        /* (the face's depth: each storey's balcony slab standing 0.5 m out of it, and a fin between every second pair of
           homes, ground to roof: seen across the estate a real block's ledges and shadows, not a picture of one) */
        const along = Math.abs(ax) > 0.5, bxAt = (u, y, w, la, h, ld) => { const c = P(u, y, w); box(mBandS, c[0], c[1], c[2], along ? la : ld, h, along ? ld : la); };
        for (let st = 1; st < storeys; st++) bxAt(L / 2, G + st * STOREY + 0.05, -0.25, L, 0.16, 0.5);
        /* (R108: each balcony's solid parapet, 0.95 m, on its slab's edge, its face a centimetre behind the slab's and the
           fins': the depth a 1980s block's face has, built, where a railing and the homes' lives were painted on the face) */
        for (let st = 1; st < storeys; st++) bxAt(L / 2, G + st * STOREY + 0.12 + 0.475, -0.43, L, 0.95, 0.12);
        for (let i = 0; i <= nb; i += 2) bxAt(Math.min(L - 0.1, Math.max(0.1, i * bw)), G + (top - G) / 2, -0.25, 0.22, top - G, 0.5);
        const e0 = P(0, 0), e1 = P(L, 0), b0 = P(0, 0, dp), b1 = P(L, 0, dp);
        quad(mFaceD, [b0[0], G, b0[2]], [e0[0], G, e0[2]], [e0[0], top, e0[2]], [b0[0], top, b0[2]]);
        quad(mFaceD, [e1[0], G, e1[2]], [b1[0], G, b1[2]], [b1[0], top, b1[2]], [e1[0], top, e1[2]]);
        quad(mFaceD, [e0[0], top, e0[2]], [e1[0], top, e1[2]], [b1[0], top, b1[2]], [b0[0], top, b0[2]]);
        const c0 = P(-0.3, top - 0.1, 0.3), c1 = P(L + 0.3, top - 0.1, 0.3);
        box(mBandS, (c0[0] + c1[0]) / 2, top + 0.5, (c0[2] + c1[2]) / 2, Math.abs(c1[0] - c0[0]) || 0.4, 1.2, Math.abs(c1[2] - c0[2]) || 0.4);
      };
      /* (each slab's face turned toward the walkway: P's w is out of its face) */
      slab(36, -30, 36, 22, 6, 28541);          // east, across the pool, its face to the west
      slab(-30, -52, 26, -52, 6, 28542);        // south, beyond the deck
      slab(-44, 12, -44, -40, 6, 28543);        // west, seen from the terrace
      /* THE ESTATE'S TREES (chapter 4's real models of Singapore's street trees: declared, reuseInEpisode): angsanas on the
         lawn, 6 m and more from every lamp; foxtail palms round the pool as before */
      /* (each a model of ~28,000 triangles: a few where they are seen, past the balustrade and the terrace, in cells of
         24 m, each cell its own instanced mesh culled by its own sphere: the phone's budget, the plan's 13) */
      const TREES = [], PALMS = [], tr = rng(28544);
      for (const [x, z] of [[12.5, -16.5], [11.0, 15.0], [19.0, -17.0], [19.5, 15.5], [-14, -30], [-28, -24], [6, -46], [-34, 2]])
        TREES.push({ x: x + (tr() - 0.5) * 1.2, y: G, z: z + (tr() - 0.5) * 1.2, ry: tr() * 6.28, s: 0.72 + tr() * 0.18 });
      for (const [x, z] of [[5, -20], [27, -21], [5, -41], [27, -41], [-20, -22]])
        PALMS.push({ x, y: G, z, ry: tr() * 6.28, s: 0.85 + tr() * 0.2 });
      const cells = (list) => { const m = new Map(); for (const it of list) { const k = Math.floor(it.x / 24) + ',' + Math.floor(it.z / 24); if (!m.has(k)) m.set(k, []); m.get(k).push(it); } return [...m.values()]; };
      const onLawn = (c) => c.some(t => t.x > 0 && t.x < 26 && t.z > -19 && t.z < 30) ? shaded5 : null;     // (in the long shadow at dusk)
      for (const c of cells(TREES)) many('w4angsana', c, world, 0.03, onLawn(c));
      for (const c of cells(PALMS)) many('w4foxpalm', c, world, 0.03, onLawn(c));

      /* THE PLAYGROUND (w5playground: 4.0 by 4.35 m, its roof 3.3 m): in the middle of its mat, its slides toward the walkway */
      stand('w5playground', PG.x, G + 0.04, PG.z, -Math.PI / 2, { done: (m) => shaded5(m) });
      /* THE IXORA (w5shrub, 1.1 m): along the block's foot, behind the playground, at the paths' corners */
      const SHRUBS = [], sr = rng(28567), sh = (x, z, s = 1) => SHRUBS.push({ x: x + (sr() - 0.5) * 0.3, y: G + 0.02, z: z + (sr() - 0.5) * 0.3, ry: sr() * 6.28, s: s * (0.85 + sr() * 0.3) });
      for (let z = -16.4; z < 15.8; z += 3.6) sh(1.32, z, 0.9);
      for (let z = -3.5; z < 3.0; z += 1.6) sh(19.5, z, 1.0);
      for (const [x, z] of [[21.6, -12.2], [21.6, -6.8], [21.6, 5.6], [21.6, 11.0]]) sh(x, z, 0.9);
      /* (where the first path leaves the block's: its two beds' ixora (the palms first set in them stood at the walkway's eye,
         their crowns across its view: below1)) */
      for (const [x, z] of [[6.0, -12.9], [7.1, -12.3], [6.2, -6.1], [7.3, -6.7]]) sh(x, z, 0.95);
      if (have('w5shrub')) for (const c of cells(SHRUBS)) many('w5shrub', c, world, 0.03, shaded5);
      /* THE GARDEN LAMPS (w5gardenlamp, 3.2 m, the middle of its globe 2.95 m up): along the cross paths, along the block's
         path, two by the playground. Its globe is lit: what is pale in its picture glows (the opal glass; the dark pole
         does not), by the hour (EST5.glow) */
      const LAMPS = [];
      for (const x of [8.0, 15.5, 21.0]) { LAMPS.push([x, -11.0]); LAMPS.push([x, 9.8]); }
      for (const z of [-16.0, -4.0, 4.0, 15.0]) LAMPS.push([4.75, z]);
      LAMPS.push([9.4, -5.0], [18.6, 3.9]);
      const uGlobe = { value: 0 };
      many('w5gardenlamp', LAMPS.map(([x, z], i) => ({ x, y: G, z, ry: i * 1.3 })), world, 0.03, (made) => { shaded5(made); for (const im of made) {
        const mt = im.material; mt.onBeforeCompile = (sh2) => { sh2.uniforms.uGlobe = uGlobe;
          sh2.fragmentShader = 'uniform float uGlobe;\n' + sh2.fragmentShader.replace('#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\n{ float gl = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)); totalEmissiveRadiance += vec3(1.0, 0.86, 0.62) * smoothstep(0.42, 0.72, gl) * uGlobe; }'); };
        mt.customProgramCacheKey = () => 'globe5'; mt.needsUpdate = true; } });
      /* THE ESTATE ROAD'S STREET LAMPS (chapter 4's w4streetlamp, 7 m, its arm 1.45 m from its pole: declared,
         reuseInEpisode): on its footpath, the arm over the road; the file's pole stands 0.75 m off its middle, so turned
         half round each stands 0.75 m to the west of where it is placed */
      const STREET = [-12, 4, 20, 36];
      many('w4streetlamp', STREET.map(z => ({ x: 24.4 + 0.75, y: G, z, ry: Math.PI })), world, 0.02);
      /* THE CARS parked in the bays (chapter 1's lighter sedan and SUV: declared, reuseInEpisode), nose in or backed in as
         people park; one of each in its own paint (a black sedan, a maroon SUV) */
      /* (four: each file is 30,000 triangles, a weight the walkway's views pay; measured, tools/probes/e4c5world.mjs) */
      const CARS = [[-9.75, 'e4suvfar', 0], [-2.25, 'e4sedanfar', 1], [5.25, 'e4suvfar', 1], [12.75, 'e4sedanfar', 0]];
      for (const key of ['e4sedanfar', 'e4suvfar']) for (const paint of [0, 1]) {
        const L = CARS.filter(c => c[1] === key && c[2] === paint).map(([z], i) => ({ x: 32.85, y: G + 0.02, z, ry: (Math.round(z * 7) % 2 ? 1 : -1) * Math.PI / 2 }));
        if (L.length) many(key, L, world, 0.02, paint ? (made) => { for (const im of made) im.material.color.multiply(new THREE.Color(key === 'e4sedanfar' ? 0x3a3a40 : 0x8a4848)); } : null); }

      /* THE LONG SHADOW: at dusk the low sun in the west lays our block's shadow across the lawn toward the road, the east
         block's face still in the sun; painted over the lawn, darkest at the block's foot and gone by the road (drawn before the
         lamps' light, so their pools lie over it: one draw); only at dusk (EST5.low), the hours after it have no sun */
      const mLow = (() => { const [c, x] = canvas(256, 64), img = x.createImageData(256, 64);
        for (let j = 0; j < 64; j++) for (let i = 0; i < 256; i++) { const u = i / 255, v = j / 63, fx = u < 0.5 ? 1 - 0.2 * u / 0.5 : Math.max(0, 0.8 * (1 - (u - 0.5) / 0.47)),
          fz = Math.min(1, v / 0.08, (1 - v) / 0.08), a = 0.55 * fx * fz, p = (j * 256 + i) * 4; img.data[p] = 10; img.data[p + 1] = 14; img.data[p + 2] = 26; img.data[p + 3] = Math.round(255 * a); }
        x.putImageData(img, 0, 0);
        const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); mats.push(m); return m; })();
      quadUV(mLow, [0.4, G + 0.044, 30], [27, G + 0.044, 30], [27, G + 0.044, -19], [0.4, G + 0.044, -19]);
      EST5.low = (k) => { mLow.opacity = k; mLow.visible = k > 0.01; };
      /* THE LAMPS' LIGHT, painted (v15.1): a soft glow round each globe and head (one draw for all), and its pool of light on
         the ground (one draw for all); both by the hour */
      const glow5 = (() => { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 64, 1, 64, 64, 62);
        g.addColorStop(0, 'rgba(255,240,206,1)'); g.addColorStop(0.3, 'rgba(255,214,150,0.42)'); g.addColorStop(1, 'rgba(255,200,130,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
      const HALO = [];
      for (const [x, z] of LAMPS) HALO.push(x, G + 2.95, z);
      for (const z of STREET) HALO.push(25.85, G + 6.75, z);
      const haloG = new THREE.BufferGeometry(); haloG.setAttribute('position', new THREE.Float32BufferAttribute(HALO, 3)); owned.push(haloG);
      const mHalo = new THREE.PointsMaterial({ map: glow5, color: 0xffd9a8, size: 1.8, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }); mats.push(mHalo);
      const halos = new THREE.Points(haloG, mHalo); halos.name = 'estate:halos'; world.add(halos);
      const mPoolL = new THREE.MeshBasicMaterial({ map: glow5, color: 0xffd49a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(mPoolL);
      const pool = (x, z, r, y = G + 0.06) => quadUV(mPoolL, [x - r, y, z + r], [x + r, y, z + r], [x + r, y, z - r], [x - r, y, z - r]);
      for (const [x, z] of LAMPS) pool(x, z, 3.4);
      for (const z of STREET) pool(26.6, z, 6.5);
      /* the pool's lamps under its edge: their light in the water */
      const mPoolW = new THREE.MeshBasicMaterial({ map: glow5, color: 0x9ef0ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(mPoolW);
      for (const x of [9.5, 14, 18.5, 23]) for (const z of [-36.3, -24.7]) quadUV(mPoolW, [x - 2.2, G + 0.05, z + 2.2], [x + 2.2, G + 0.05, z + 2.2], [x + 2.2, G + 0.05, z - 2.2], [x - 2.2, G + 0.05, z - 2.2]);
      EST5.glow = (k) => { mHalo.opacity = 0.95 * k; mPoolL.opacity = 0.42 * k; mPoolW.opacity = 0.6 * k; uGlobe.value = 1.3 * k; halos.visible = k > 0.01; };
      EST5.glow(EST_LOOK5.DUSK[3]);
      /* CONTACT SHADOWS (v9.3: on a phone nothing casts one): under each tree, palm, bush, lamp, car and the playground, a
         soft dark pool a little toward the east and south, away from the evening's light */
      const mShade = (() => { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, 'rgba(6,8,12,0.6)'); g.addColorStop(0.55, 'rgba(6,8,12,0.3)'); g.addColorStop(1, 'rgba(6,8,12,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); mats.push(m); return m; })();
      const shade = (x, z, sx, sz, a = 0, y = G + 0.05) => { const c = Math.cos(a), s = Math.sin(a), hx = sx / 2, hz = sz / 2;
        const P = (u, v) => [x + u * c + v * s, y, z - u * s + v * c];
        quadUV(mShade, P(-hx, hz), P(hx, hz), P(hx, -hz), P(-hx, -hz)); };
      const OFF = [0.18, -0.12];
      for (const t of TREES) { const r = 7.6 * t.s; shade(t.x + OFF[0] * r, t.z + OFF[1] * r, r * 1.5, r * 1.3); }
      for (const p of PALMS) { const r = 2.8 * p.s; shade(p.x + OFF[0] * r, p.z + OFF[1] * r, r * 1.4, r * 1.2); }
      if (have('w5shrub')) for (const b of SHRUBS) { const r = 0.9 * b.s; shade(b.x + 0.15, b.z - 0.1, r * 2.0, r * 1.8, 0, G + 0.048); }
      for (const [x, z] of LAMPS) shade(x + 0.1, z - 0.06, 0.9, 0.8);
      for (const [z] of CARS) shade(32.95, z - 0.05, 5.2, 2.6, 0, G + 0.035);
      shade(PG.x + 0.3, PG.z - 0.2, 6.2, 5.8, 0, G + 0.055);
      /* THE GROUNDS AND THE OTHER BLOCKS AS REAL ONES (v35.0, 30 Dec 2026; Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props", R344, R346): masters/up/e4c5/condo/condo.py, on these very lines and in these colours, from photographs of the real kind; its light worked out ray by ray (the low sun
         past our own block, whose long shadow lies over the lawn; its homes' lamps by night). What stands above is laid aside once it has landed, and stays where it is if it never does; the playground, the cars, the palms, the ixora and the lamps are as they were. Its hours are the chapter's own (estateLook5) */
      if (ctx.props && ctx.props.place) {
        const old5 = new Set([mGrass, mPaver, mEdge, mKerb, mRoad, mLine, mEpdm, mEpdmG, mMulch, mDeck, mCoping, atlas, mFaceD, mBandS, mLow]);
        const HOUR5 = { DUSK: { amb: [2.9, 2.8, 2.9], sun: 0.56, night: 0.3, lamps: 0.6 }, EVENING: { amb: [0.8, 0.88, 1.2], sun: 0, night: 0.9, lamps: 1 }, NIGHT: { amb: [0.22, 0.27, 0.46], sun: 0, night: 1, lamps: 1 }, TRANCE: { amb: [0.22, 0.27, 0.46], sun: 0, night: 1, lamps: 1 }, DAY: { amb: [1.7, 1.7, 1.72], sun: 0.35, night: 0, lamps: 0 } };
        ctx.props.place(world, 'ph_condo', { paints: { asphalt: [0.52, 0.50, 0.36], grass: [0.30, 0.32, 0.18] }, light: ['ph_condoa', 'ph_condob'], night: ['ph_condoan', 'ph_condobn'], shade: 'ph_condos', env: 'ph_condoenv', sun: [-26, 10.5, 5.5], warm: [1, 0.80, 0.56], power: 3.6, top: 1.6, nightTop: 1.0,
          with: () => { const L = []; world.traverse(o => { if (o.isMesh && !o.isInstancedMesh && old5.has(o.material)) L.push(o); }); return L; }, then: (g, U) => { world.traverse(o => { if (o.isMesh && o.material === mWater) { o.position.y -= 0.125; o.updateMatrix(); } });      /* (his water, lit from below as a pool is after sunset, lies under the new one's surface: without it the pool was a black hole in the lawn all evening: 31 Dec 2026, R386, R360) */ EST5.hour = (n) => U.hour(HOUR5[n] || HOUR5.DUSK); EST5.hour(EST5.name); } });
      }
      /* THE WEST SIDE, WHAT THE DINING ROOM'S WINDOW LOOKS OUT ON (31 Dec 2026, Chad's R346, R386). For half a minute of the devotee's film it stood beside his face as two bands, grey and violet: the old lawn that ran out there was laid aside with the rest when the grounds were made anew, and beyond it there never was anything. A lawn again, two uneven rows of rain trees and palms, and past them the slabs of the next estate, their windows lit after dark. All of it painted, coloured by the chapter's own hours as the rest of the estate is */
      if (ctx.props && ctx.props.far) {
        const mLawnW = EB({ map: mGrass.map }); floor(mLawnW, -128, -96, -13.5, 88, G + 0.02);
        const W5 = new THREE.Group(), day = new THREE.Group(), dark = new THREE.Group(); W5.name = 'the west side'; W5.position.y = G - 0.03; W5.add(day, dark); world.add(W5);
        const TREE5 = { DUSK: [0.54, 0.37, 0.43], EVENING: [0.27, 0.25, 0.36], NIGHT: [0.12, 0.13, 0.19], TRANCE: [0.12, 0.13, 0.19], DAY: [0.95, 0.90, 0.88] }, FACE5 = { DUSK: [0.66, 0.53, 0.58], DAY: [0.95, 0.94, 0.92] };
        EST5.west = () => { const n = EST5.name, nt = !FACE5[n], T5 = TREE5[n] || TREE5.DUSK, F5 = FACE5[n] || FACE5.DUSK; day.visible = !nt; dark.visible = nt; W5.traverse(o => { if (!o.isMesh || !o.material || !o.material.map) return; if (/fartree/.test(o.name)) o.material.color.setRGB(...T5); else if (o.parent === day) o.material.color.setRGB(...F5); }); };
        /* (his lens there is a long one: through the window it sees from eight degrees under the horizon to seven over it, so the lawn from fifty metres out, the trees' heads a little over the horizon, the slabs half way up the rest and sky above them) */
        const B5 = [[-122, -40, 1.45, { w: 58, h: 19 }], [-126, 22, 1.68, { w: 66, h: 22, rear: true }], [-108, -98, 1.05, { w: 56, h: 18, rear: true }], [-112, 78, 2.15, { w: 58, h: 20 }]], o5 = { flat: true, seed: 53, at: [-9, -5], then: EST5.west };
        ctx.props.far(day, Object.assign({ blocks: B5 }, o5)); ctx.props.far(dark, Object.assign({ blocks: B5, night: true, gain: 0.72 }, o5));
        ctx.props.far(W5, Object.assign({ rows: [{ from: [-62, -70], to: [-62, 62], n: 19, h: [6.5, 9.5], deep: 9 }, { from: [-84, -88], to: [-84, 80], n: 30, h: [8.5, 12], deep: 10 }, { from: [-100, -96], to: [-100, 90], n: 46, h: [6.5, 9], deep: 6 }] }, o5)); EST5.west();
      }
    }
    /* ================================================================ THE LIFT CAR (the opening film: through his eyes,
       no chapter has stood him in one). Behind the walkway's end wall: brushed steel, a grey rubber floor, a lit panel
       over, the car's panel of buttons (w5liftpanel) on its right wall, and its two doors, which slide (liftDoors) */
    const liftDoorL = new THREE.Group(), liftDoorR = new THREE.Group();
    function buildLift() {
      const Lf = LIFT;
      floor(mRubber, Lf.x0, Lf.z0 - 0.15, Lf.x1, Lf.z1);
      quad(mLit, [Lf.x0 + 0.25, Lf.h - 0.01, Lf.z0 + 0.25], [Lf.x1 - 0.25, Lf.h - 0.01, Lf.z0 + 0.25], [Lf.x1 - 0.25, Lf.h - 0.01, Lf.z1 - 0.25], [Lf.x0 + 0.25, Lf.h - 0.01, Lf.z1 - 0.25]);
      quad(mSteel, [Lf.x0, Lf.h, Lf.z0 - 0.15], [Lf.x1, Lf.h, Lf.z0 - 0.15], [Lf.x1, Lf.h, Lf.z1], [Lf.x0, Lf.h, Lf.z1]);
      wall(mSteel, Lf.x0, Lf.z1, Lf.x0, Lf.z0 - 0.15, 0, Lf.h);
      wall(mSteel, Lf.x1, Lf.z0 - 0.15, Lf.x1, Lf.z1, 0, Lf.h);
      wall(mSteel, Lf.x1, Lf.z1, Lf.x0, Lf.z1, 0, Lf.h);
      /* its handrail on the back wall */
      bar(mSteel, [Lf.x0 + 0.1, 0.92, Lf.z1 - 0.06], [Lf.x1 - 0.1, 0.92, Lf.z1 - 0.06], 0.02, 8);
      /* the doors: two steel leaves in the end wall's opening, each LIFT.door wide; liftDoors(k) slides them apart */
      for (const [g, s] of [[liftDoorL, -1], [liftDoorR, 1]]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(LIFT.door - 0.004, 2.1, 0.04), mSteel); m.position.set(s * LIFT.door / 2, 1.05, 0); g.add(m); if (s < 0) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.1, 0.006), mRubber); e.position.set(0.004, 1.05, 0.024); g.add(e); }      /* (the rubber edge the two leaves close on: a crack of light stood between them) */
        g.position.set(0, 0, WALK.z1 + 0.06); world.add(g); owned.push(m.geometry); }
      stand('w5liftpanel', Lf.x1 - 0.03, 0.55, Lf.z0 + 0.35, -Math.PI / 2);
    }
    function liftDoors(k) { const s = Math.max(0, Math.min(1, k)) * (LIFT.door + 0.02); liftDoorL.position.x = -s; liftDoorR.position.x = s; }

    /* ================================================================ CASE THREE'S ROOM (the plan's 4.7 and 8.2)
       Where Grandmaster Pho receives people when he is in Singapore: a plain upstairs room, 4 m by 5 m, in daylight. A low
       table covered with a white cloth in its middle (w5clothtable, 1.2 m by 0.70 m), Grandmaster Pho's cushion behind it
       with the empty altar shelf on the wall behind him (w5altarshelf), the collector's at its west end, the student's
       across from his teacher; one window on its east wall (the afternoon in it: the street's shophouses across); a
       ceiling fan over the table (w5ceilfan); the door in its south wall, shut. */
    function buildRoom() {
      const R = ROOM, h = R.ceil, t = 0.12;
      floor(mRoomFloor, R.x0, R.z0, R.x1, R.z1);
      quad(M({ color: 0xf2f0ea, roughness: 0.95, emissive: 0x3a3a36 }), [R.x0, h, R.z0], [R.x1, h, R.z0], [R.x1, h, R.z1], [R.x0, h, R.z1]);
      const WIN = { z0: 239.0, z1: 241.0, sill: 0.95, head: 2.15 };
      wallZ(mRoomWall, R.x1 + t / 2, t, R.z0 - t, R.z1 + t, [{ z0: WIN.z0, z1: WIN.z1, y0: WIN.sill, y1: WIN.head }], 0, h);
      windowZ(WIN, R.x1 + t / 2, t, mGlassDay);
      wallZ(mRoomWall, R.x0 - t / 2, t, R.z0 - t, R.z1 + t, [], 0, h);
      wallX(mRoomWall, R.z1 + t / 2, t, R.x0 - t, R.x1 + t, [], 0, h);
      wallX(mRoomWall, R.z0 - t / 2, t, R.x0 - t, R.x1 + t, [{ x0: -1.6, x1: -0.75, y0: 0, y1: 2.1 }], 0, h);
      box(mVeneer, -1.175, 1.05, R.z0 - 0.005, 0.85, 2.1, 0.04); solidXZ(-1.6, R.z0 - 0.12, -0.75, R.z0 + 0.04);
      const sk = (a, b) => wall(mSkirt, a[0], a[1], b[0], b[1], 0, 0.08);
      sk([R.x0 + 0.006, R.z1 - 0.006], [R.x0 + 0.006, R.z0 + 0.006]); sk([R.x1 - 0.006, R.z0 + 0.006], [R.x1 - 0.006, R.z1 - 0.006]);
      sk([R.x1 - 0.006, R.z1 - 0.006], [R.x0 + 0.006, R.z1 - 0.006]);
      sk([R.x0 + 0.006, R.z0 + 0.006], [-1.6, R.z0 + 0.006]); sk([-0.75, R.z0 + 0.006], [R.x1 - 0.006, R.z0 + 0.006]);
      /* a plaster cornice round the ceiling, the door's casing, the window's inside sill, and the afternoon's light on the
         floor under the window (painted: v9.4) */
      const mCorn = M({ color: 0xf0eee8, roughness: 0.9 });
      box(mCorn, R.x0 + 0.03, h - 0.04, (R.z0 + R.z1) / 2, 0.06, 0.08, R.z1 - R.z0); box(mCorn, R.x1 - 0.03, h - 0.04, (R.z0 + R.z1) / 2, 0.06, 0.08, R.z1 - R.z0);
      box(mCorn, (R.x0 + R.x1) / 2, h - 0.04, R.z0 + 0.03, R.x1 - R.x0, 0.08, 0.06); box(mCorn, (R.x0 + R.x1) / 2, h - 0.04, R.z1 - 0.03, R.x1 - R.x0, 0.08, 0.06);
      const mCase = M({ color: 0x6a4c34, roughness: 0.6 });
      box(mCase, -1.63, 1.07, R.z0 + 0.012, 0.07, 2.14, 0.025); box(mCase, -0.72, 1.07, R.z0 + 0.012, 0.07, 2.14, 0.025); box(mCase, -1.175, 2.14, R.z0 + 0.012, 0.98, 0.07, 0.025);
      box(mCorn, R.x1 - 0.06, WIN.sill - 0.02, (WIN.z0 + WIN.z1) / 2, 0.14, 0.04, WIN.z1 - WIN.z0 + 0.1);
      { const [c, x] = canvas(256, 128); const g = x.createLinearGradient(256, 0, 0, 0); g.addColorStop(0, 'rgba(255,246,222,0.5)'); g.addColorStop(1, 'rgba(255,246,222,0)');
        x.fillStyle = g; x.beginPath(); x.moveTo(256, 18); x.lineTo(0, 0); x.lineTo(0, 128); x.lineTo(256, 110); x.closePath(); x.fill();
        const mSun = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(mSun);
        quadUV(mSun, [R.x1 - 1.9, 0.003, WIN.z1 + 0.35], [R.x1 - 0.02, 0.003, WIN.z1 + 0.05], [R.x1 - 0.02, 0.003, WIN.z0 - 0.05], [R.x1 - 1.9, 0.003, WIN.z0 - 0.35]); }
      /* the afternoon in the window: a row of shophouses across the street, 14 m off, and the sky over them (geometry
         with perspective, never a painted sheet on the glass: v8.9) */
      const shop = (() => { const [c, x] = canvas(1024, 512), r = rng(28550);
        const cols = ['#e9d7a9', '#cfe0d6', '#f0c7b4', '#dfe3ea', '#e8d0e0', '#f2e6c8'];
        for (let i = 0; i < 6; i++) { const ox = i * 170.67; x.fillStyle = cols[i]; x.fillRect(ox, 0, 171, 512);
          x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(ox, 0, 4, 512);
          for (const wx of [0.18, 0.62]) { x.fillStyle = '#6d4b33'; x.fillRect(ox + wx * 171, 60, 44, 120); x.fillStyle = '#2b2d30'; x.fillRect(ox + wx * 171 + 5, 66, 34, 108);
            x.fillStyle = '#6d4b33'; for (let k = 0; k < 6; k++) x.fillRect(ox + wx * 171 + 5, 70 + k * 18, 34, 3); }
          x.fillStyle = '#7f8188'; x.fillRect(ox, 236, 171, 30);
          x.fillStyle = '#3a3532'; x.fillRect(ox + 10, 270, 151, 242); x.fillStyle = '#b84a2c'; x.fillRect(ox, 0, 171, 14); }
        const tt = tex(done(THREE, c, false)); tt.anisotropy = 8; return B({ map: tt, fog: true }); })();
      const SX = R.x1 + 14;
      quad(shop, [SX, -6, 252], [SX, -6, 228], [SX, 7.0, 228], [SX, 7.0, 252]);
      box(B({ color: 0x8e3a26, fog: true }), SX - 0.2, 7.25, 240, 0.8, 0.5, 24);
      floor(B({ color: 0x55565a, fog: true }), R.x1 + 0.2, 226, SX, 254, -6.0);
      box(mRoomWall, R.x1 + 0.2, -3.0, 240, 0.2, 6.0, 5.2);
    }

    /* the glass of every window, drawn last (see-through: after the opaque) */
    function buildGlass() { for (const g of glass) quadUV(g.mat, g.a, g.b, g.c, g.d); }

    /* (2 Jan 2027: what stands for Mr Koh's court and rooms stays in the same batches as ever; where it lies in each is written down, so that those points alone are no longer drawn when the modelled ones land (below, ph_koh), and are drawn if they never do. Batches of its own were tried first: eleven of his came out parted, and the inventory rightly said so) */
    const kohAt = new Map(), kohOld = new Set(), kohMesh = new Map(); let kohN = new Map();
    function kohOn() { kohN = new Map([...batches.values()].map(B => [B, B.p.length / 3])); }
    function kohOff() { for (const B of batches.values()) { const a = kohN.get(B) || 0, b = B.p.length / 3; if (b > a) { if (!kohAt.has(B.mat)) kohAt.set(B.mat, []); kohAt.get(B.mat).push([a, b]); } } }
    buildWalkway();
    kohOn();
    buildCourt();
    buildHouse();
    kohOff();
    buildEstate();
    buildLift();
    /* (2 Jan 2027, Chad's R391, R392, R363: his teacher's receiving room is a real upstairs room now: below, ph_room3) what stood for it is gathered by itself, so that it can be laid aside whole when the new one lands, and is drawn if it never does */
    { const n9 = world.children.length; flush(world); for (const o of world.children.slice(n9)) if (o.isMesh && kohAt.has(o.material)) kohMesh.set(o.material, o); }
    const room3Was = new THREE.Group(); room3Was.name = 'room3Was'; world.add(room3Was);
    { const n0 = world.children.length; buildRoom(); const own = world.children.slice(n0).filter(o => o.visible && !solids.includes(o)); flush(room3Was); for (const o of own) room3Was.add(o); }
    buildGlass();
    flush(world);
    /* DAY COMES IN AT THE WINDOW HE ALREADY HAS (v35.0, R240). The receiving room was one even white, wall, ceiling and floor: in all four endings a man in a box with nothing in it. It is the same room; what a room does with one window's light is laid on it, painted (v9.4: no light added): every wall a little darker with each step
       from the window and into its corners, under the ceiling and at the floor, darker under the shelf, the table and the two cushions; and on the wall across from the window, where the collector sits, what the shophouses' panes throw back of the afternoon: the window's own two panes, leaning, soft at their
       edges, before his face and not behind it. Drawn before everything else that is seen through (renderOrder), so no smoke and no glass is dimmed by it */
    {
      const R = ROOM, K = 0.004, at = [R.x1, 1.55, 240.0], ex = (d, s) => Math.exp(-Math.max(0, d) / s), g2 = (d, s) => Math.exp(-(d / s) * (d / s)), box2 = (x, a, b, s) => 1 / (1 + Math.exp(-(x - a) / s)) - 1 / (1 + Math.exp(-(x - b) / s));
      /* (`T`: what darkens a place of the wall, each a pair, how it goes along it (0 to 1) and how it goes up it, worked out once a column and once a row and multiplied; `o.row` has the last word on a row. Laid as a picture of a shade's own colour, its last step broken up by chance so that no band is seen on a white wall.
         Asked dot by dot it was a third of a second of the wait before the chapter begins, and more than one on a phone) */
      let ch = 35040;      // (rng's own row of chances, by whole numbers)
      const times = (r, p, q) => { for (let i = 0; i < r.length; i++) r[i] += p[i] * q; }, dots = (D, n, r, C) => { for (let i = 0; i < r.length; i++) { ch = (Math.imul(ch, 1664525) + 1013904223) | 0; const k = Math.floor(r[i] * 255 + (ch < 0 ? ch / 4294967296 + 1 : ch / 4294967296)); D[n + i] = C | ((k < 0 ? 0 : k > 255 ? 255 : k) << 24); } };
      const lay = (w, h, col, T, a, b, c, d, o = {}) => { const [cv, x] = canvas(w, h), I = x.createImageData(w, h), D = new Int32Array(I.data.buffer), C = col[0] | (col[1] << 8) | (col[2] << 16), R1 = new Float64Array(w), add = o.add,
          A = T.map(q => Float64Array.from({ length: w }, (_, i) => q[0]((i + 0.5) / w))), B = T.map(q => Float64Array.from({ length: h }, (_, j) => q[1](1 - (j + 0.5) / h)));
        for (let j = 0; j < h; j++) { R1.fill(0); for (let m = 0; m < T.length; m++) times(R1, A[m], B[m][j]); if (o.row) o.row(R1, w, 1 - (j + 0.5) / h); dots(D, j * w, R1, C); }
        x.putImageData(I, 0, 0); const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, cv, false)), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }); mats.push(m);
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); owned.push(g);
        const q = new THREE.Mesh(g, m); q.renderOrder = add ? -2 : -3; q.name = 'the receiving room\'s light'; world.add(q); return q; };
      const SH = [74, 58, 40], L = R.z1 - R.z0, X = R.x1 - R.x0, H = R.ceil, up = (y) => 0.17 * ex(H - y, 0.34) + 0.13 * ex(y, 0.26), one = () => 1, high = [one, (v) => up(v * H)];
      /* (and on the wall behind his teacher what he himself keeps from it, the window on his left: broad and faint, he sits a step from it) */
      /* the wall across from the window (west), the two beside it (north behind his teacher, south with the door), the window's own */
      lay(256, 144, SH, [[(u) => { const z = R.z0 + u * L; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + 0.10 * (1 - g2(z - at[2], 1.7)); }, one], high], [R.x0 + K, 0, R.z0], [R.x0 + K, 0, R.z1], [R.x0 + K, H, R.z1], [R.x0 + K, H, R.z0]);
      const side = (x) => 0.10 + 0.24 * (R.x1 - x) / X + 0.12 * ex(x - R.x0, 0.5) + 0.10 * ex(R.x1 - x, 0.35);
      lay(256, 144, SH, [[(u) => side(R.x1 - u * X), one], high, [(u) => { const dx = Math.abs(R.x1 - u * X - R.cx) - 0.46; return 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)); }, (v) => (v * H < 1.56 ? ex(1.56 - v * H, 0.16) : 0)], [(u) => 0.15 * g2(R.x1 - u * X - (R.cx - 0.52), 0.42), (v) => g2(Math.max(0, Math.abs(v * H - 0.86) - 0.22), 0.42)]], [R.x1, 0, R.z1 - K], [R.x0, 0, R.z1 - K], [R.x0, H, R.z1 - K], [R.x1, H, R.z1 - K]);
      lay(256, 144, SH, [[(u) => side(R.x0 + u * X), one], high], [R.x0, 0, R.z0 + K], [R.x1, 0, R.z0 + K], [R.x1, H, R.z0 + K], [R.x0, H, R.z0 + K]);
      lay(256, 144, SH, [[(u) => { const z = R.z1 - u * L; return 0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5); }, one], high], [R.x1 - K, 0, R.z1], [R.x1 - K, 0, R.z0], [R.x1 - K, H, R.z0], [R.x1 - K, H, R.z1],
        { row: (r, w, v) => { if (v * H > 0.86 && v * H < 2.18) for (let i = 0; i < w; i++) { const z = R.z1 - (i + 0.5) / w * L; if (z > 238.94 && z < 241.06) r[i] = 0; } } });      // (the window itself)
      /* the ceiling and the floor */
      lay(160, 200, SH, [[(u) => { const x = R.x0 + u * X; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3)); }, one], [one, (v) => { const z = R.z0 + v * L; return 0.12 * (ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); }]], [R.x0, H - K, R.z0], [R.x1, H - K, R.z0], [R.x1, H - K, R.z1], [R.x0, H - K, R.z1]);
      /* (what stands on the floor: the table, his teacher's cushion, the collector's, the student's: middle, half its size, how dark) */
      const ON = [[R.cx - 0.05, R.cz, 0.62, 0.36, 0.42], [R.cx - 0.03, R.cz + 0.78, 0.30, 0.30, 0.36], [R.cx - 1.27, R.cz - 0.05, 0.31, 0.30, 0.36], [R.cx - 0.03, R.cz - 0.80, 0.30, 0.30, 0.36]];
      lay(256, 320, SH, [[(u) => { const x = R.x0 + u * X; return 0.05 + 0.12 * (R.x1 - x) / X + 0.13 * (ex(x - R.x0, 0.3) + ex(R.x1 - x, 0.3)); }, one], [one, (v) => { const z = R.z1 - v * L; return 0.13 * (ex(z - R.z0, 0.3) + ex(R.z1 - z, 0.3)); }]]
        .concat(ON.map(q => [(u) => q[4] * box2(R.x0 + u * X, q[0] - q[2], q[0] + q[2], 0.05), (v) => box2(R.z1 - v * L, q[1] - q[3], q[1] + q[3], 0.05)])), [R.x0, 0.002, R.z1], [R.x1, 0.002, R.z1], [R.x1, 0.002, R.z0], [R.x0, 0.002, R.z0], { row: (r, w) => { for (let i = 0; i < w; i++) if (r[i] > 0.72) r[i] = 0.72; } });
      /* what the panes across the street throw back: two leaning panes on the wall before him (his face in profile stands at 240.45 on it as the student sees him) */
      const PZ = Float64Array.from({ length: 1026 }, (_, q) => { const z = 240.1 + q / 1024 * 1.8; return box2(z, 240.42, 240.96, 0.022) + box2(z, 241.03, 241.50, 0.0286); });
      lay(256, 160, [255, 232, 196], [], [R.x0 + K * 1.6, 0.55, 239.9], [R.x0 + K * 1.6, 0.55, 241.9], [R.x0 + K * 1.6, 2.25, 241.9], [R.x0 + K * 1.6, 2.25, 239.9],
        { add: true, row: (r, w, v) => { const y = 0.55 + v * 1.7, b = 0.34 * box2(y, 0.84, 1.86, 0.0264) * (1 - 0.35 * v), o = 239.9 - 0.30 * (y - 1.2); if (b > 0.0005) for (let i = 0; i < w; i++) { const q = (o + (i + 0.5) / w * 2 - 240.1) / 1.8 * 1024; if (q > 0 && q < 1024) { const n = Math.floor(q); r[i] = b * (PZ[n] + (PZ[n + 1] - PZ[n]) * (q - n)); } } } });
    }

    /* HIS TEACHER'S RECEIVING ROOM, AS SUCH A ROOM REALLY IS (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R392 "Many chapters still look bad", R344): two and a half minutes of film in a white box with nothing in it. Modelled whole from photographs of old shophouses' upper floors (masters/up/e4c5/room3/room3.py): limewash on brick, pale
       boards with their gaps and nails, white joists under the floor above, a deep window with louvred shutters folded back and white bars, the shophouses across the road in it, a panelled door, a clock, the wires run on the wall, a woven mat. The window, the door, the table, the cushions, the empty altar shelf, the fan, the cabinet and the pictures stand where he had them; its light is the same window's, followed
       once, and what the panes across throw back falls on the same wall before the collector's face */
    { const P3 = ctx.props; if (P3 && P3.place && P3.has && P3.has('ph_room3')) P3.place(world, 'ph_room3', { light: ['ph_room3a'], shade: 'ph_room3s', env: 'ph_room3env', sun: [4, 0.24, -0.95], warm: [1, 0.90, 0.74], gain: 1, power: 2.0, top: 1.9, film: 1.25, lamp: 1, fog: false, who: 0.62,
        with: () => [room3Was, ...world.children.filter(o => o.name === 'the receiving room\'s light')] }); }

    /* ================================================================ THE THINGS (masters/v28.0/props/RECORD.md: each one
       made once, prepared in metres on its base's middle, its front along +z; every number is a place). With the mends
       taken here at no credits (Chad's rule: keep, mend here, or pay for another; mending here is the default): */
    const DEG = Math.PI / 180;
    const C3 = new THREE.Color();
    /* THE ROSEWOOD, darkened at runtime (RECORD.md: every "dark rosewood" thing came back a bright saturated red): the
       picture's own colour turned 16 degrees toward orange about the grey axis (hueTurn) and darkened, so its grain and
       wear stay and its red becomes a dark reddish brown. His files untouched (v12.4 holds it for his; it costs nothing) */
    function rosewood(m) { m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) { if (!mt || !mt.color) continue;
      mt.color.multiply(C3.set(0xa88c7e)); hueTurn(mt, 16); } }); }
    /* the case's foam (RECORD.md 7): its pits drew as black mirrors. Matte: no shine and no metal, the whole case */
    function matte(m) { m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) { if (!mt) continue;
      if ('metalness' in mt) { mt.metalness = 0; mt.metalnessMap = null; } if ('roughness' in mt) { mt.roughness = 0.92; mt.roughnessMap = null; } mt.needsUpdate = true; } }); }
    /* a model stood and SCALED on its own axes (a table to its plan's size), then mended */
    /* THE ROOMS DRAWN ONLY WHERE THEY CAN BE SEEN (R23: "Why is the courtyard so heavy when it looks so simple visually?"):
       from the court, three's lens cut drew every thing in his two rooms behind the front wall (the sofa 30.9k, the armchair
       30.8k, the sideboard, the shoe cabinet, the tables, the lamps: about 157k triangles a frame) although the wall hides
       all but what the doorway and the two windows frame. Each thing placed in the rooms stands in a holder of its own
       (INSIDE), and before every draw of the scene (its onBeforeRender: the first person, the fight's boom and a film's lens
       alike, each draw for its own lens) a holder is shown only if its bounding sphere meets the frustum from the lens
       through one of the three openings. It is exact for the court: a ray from the court into the rooms either meets a
       court side wall (to the block's roof, z -14 to -5.6, its window backed) or crosses the front wall's outer face
       (z -5.8) inside the court's width, where the wall is solid but for the door and the windows, and the storeys over it
       are each backed behind their glass. The test is CONSERVATIVE (the outer face's opening, wider than what the wall's
       depth lets through), so nothing a phone draws can change. Anywhere else (the walkway, the doorway's depth, the rooms
       themselves, case three's room) every holder is shown. */
    const INSIDE = [];
    const inHouse = (x, z) => x > LIVING.x0 - 0.01 && x < LIVING.x1 + 0.01 && z > HOUSE.face && z < DINING.z1 + 0.3;
    function cullHold(name) { const h = new THREE.Group(); h.name = 'inside:' + name; world.add(h); INSIDE.push({ h, n: -1, c: new THREE.Vector3(), r: -1 }); return h; }
    function place(key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, { parent: inHouse(x, z) ? cullHold(o.name || key) : undefined,
        done: (m) => { if (o.wood) rosewood(m); if (o.matte) matte(m); if (o.done) o.done(m); } });
      if (o.sx || o.sy || o.sz) g.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
      if (o.name) g.name = o.name;
      return g;
    }
    /* MANY OF ONE THING, each stretched along its own x (the balustrade's 2 m sections fitted to each run): manyOf's own
       way (one InstancedMesh a mesh of the file, the file's transform folded in), with a scale per instance */
    function manyX(key, list, chunk = 3) {
      if (!have(key)) { waiting.add(key); return; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        src.traverse(o => { if (!o.isMesh) return;
          const mat = o.material.clone(); mats.push(mat);
          /* (in pieces of `chunk`, each culled by its own sphere: one mesh for both runs was all of them in every frame) */
          for (let c0 = 0; c0 < list.length; c0 += chunk) { const part = list.slice(c0, c0 + chunk);
          const im = new THREE.InstancedMesh(o.geometry, mat, part.length);
          part.forEach((it, i) => { _me.set(0, it.ry || 0, 0, 'YXZ'); _mq.setFromEuler(_me);
            _mm.compose(_mp.set(it.x, it.y, it.z), _mq, _ms.set(it.sx || 1, 1, 1)).multiply(o.matrixWorld); im.setMatrixAt(i, _mm); });
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.name = 'stock:' + key;
          world.add(im); owned.push(im); } });
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    const things = {};
    /* --- the walkway: the balustrade along both runs (each run's sections stretched to fill it: run 1 nine of 1.883 m,
       run 2 seven of 1.871 m), its lights on the soffit every 4 m (as they came: the rim up against the soffit, the ribbed
       dome below it), the drain's grating at the edge (as it came: put to Chad) */
    { const R = [], W = WALK, rz0 = W.z0 + 0.15, rz1 = W.z1, n1 = 9, L1 = (rz1 - rz0) / n1;
      for (let i = 0; i < n1; i++) R.push({ x: W.edge - 0.09, y: 0, z: rz1 - (i + 0.5) * L1, ry: -Math.PI / 2, sx: L1 / 2.0 });
      const rx0 = W.endX, rx1 = W.edge - 0.16, n2 = 7, L2 = (rx1 - rx0) / n2;
      for (let i = 0; i < n2; i++) R.push({ x: rx0 + (i + 0.5) * L2, y: 0, z: W.z0 + 0.09, ry: 0, sx: L2 / 2.0 });
      manyX('w5rail', R); }
    { const L = [];
      for (let z = -0.8; z > WALK.z0 + 0.5; z -= 4.0) L.push({ x: 0.0, y: WALK.soffit - 0.168, z, ry: 0 });
      for (let x = -3.2; x > WALK.endX + 0.5; x -= 4.0) L.push({ x, y: WALK.soffit - 0.168, z: (WALK.z0 + WALK.turnZ) / 2, ry: 0 });
      many('w5walklight', L, world, 0.2); things.walkLights = L; }
    const DRAIN = { x: WALK.edge - 0.42, z: -8.7 };                      // (clear of the balustrade's plinth: clipscan)
    things.grating = place('w5grating', DRAIN.x, 0.0, DRAIN.z, Math.PI / 2, { name: 'grating' });
    /* --- his gate between its posts (the gate swings on its left post into the court: shut on the walkway, open from the
       hunt on: gateOpen); the posts' caps a bright terracotta, as made */
    const gp = GATE.w / 2 + GATE.post / 2 + 0.005;
    place('w5gatepost', GATE.x - gp, 0, WALK.turnZ + 0.1, 0);
    place('w5gatepost', GATE.x + gp, 0, WALK.turnZ + 0.1, 0);
    solidXZ(GATE.x - gp - 0.21, WALK.turnZ - 0.11, GATE.x - gp + 0.21, WALK.turnZ + 0.31);
    solidXZ(GATE.x + gp - 0.21, WALK.turnZ - 0.11, GATE.x + gp + 0.21, WALK.turnZ + 0.31);
    const gateHinge = new THREE.Group(); gateHinge.position.set(GATE.x - GATE.w / 2, 0, WALK.turnZ + 0.1); world.add(gateHinge);
    things.gate = place('w5gate', GATE.w / 2, 0, 0, 0, { name: 'gate' });
    world.remove(things.gate); gateHinge.add(things.gate);
    const gateShut = solidXZ(GATE.x - GATE.w / 2, WALK.turnZ, GATE.x + GATE.w / 2, WALK.turnZ + 0.2);
    const gateOpenLeaf = solidXZ(GATE.x - GATE.w / 2 - 0.08, WALK.turnZ + 0.15, GATE.x - GATE.w / 2 + 0.12, WALK.turnZ + 0.15 + GATE.w);
    /* (R41, 23 Nov: R37's stop for the fight's lens at the gate is retired. Drawn in along its line by it, the lens came down
       to half a metre behind his head at the yard's gate end and his head filled the picture (the live check of build 30:
       1.8 m up). The lens is held at the gate's line by the mode's box again and keeps its height there, looking down at him:
       the engine's crane, a_head.js) */
    function gateOpen(k) { gateHinge.rotation.y = -Math.max(0, Math.min(1, k)) * 92 * DEG; }
    /* --- the court: the two planters along its sides near the gate (each 2 m long, turned to run along the court),
       SUNK into the paving until their ragged bottoms are hidden (RECORD.md 3: the first 15 cm, the second 25 cm); the
       two wall lamps either side of his door; a pair of slippers by it */
    /* (R37, 23 Nov: the fight's court made the yard itself (c_fightrules.js NUM): the planters moved 1.05 m toward the gate,
       into its two corners, their far ends 5 cm off the low wall's inner face (z -13.8); was -11.7) */
    const PLANT_Z = -15.35;   // (R46: in the gate's corners of the longer court, as R37 set them in the old one: -12.75 there)
    place('w5planter', COURT.x1 - 0.373 - 0.02, -0.15, PLANT_Z, Math.PI / 2, { name: 'planterL' });        // (his LEFT, walking in)
    place('w5planter2', COURT.x0 + 0.413 + 0.02, -0.25, PLANT_Z, -Math.PI / 2, { name: 'planterR' });
    solidXZ(COURT.x1 - 0.76, PLANT_Z - 1.0, COURT.x1, PLANT_Z + 1.0, 1.4);
    solidXZ(COURT.x0, PLANT_Z - 1.0, COURT.x0 + 0.84, PLANT_Z + 1.0, 1.4);
    place('w5walllamp', DOOR_FRONT.x0 - 0.38, 1.55, HOUSE.face - 0.2 - 0.074, Math.PI, { name: 'courtLampL' });
    place('w5walllamp', DOOR_FRONT.x1 + 0.38, 1.55, HOUSE.face - 0.2 - 0.074, Math.PI, { name: 'courtLampR' });
    place('w5slippers', DOOR_FRONT.x0 - 0.12, 0.0, HOUSE.face - 0.55, Math.PI + 12 * DEG, { name: 'slippers' });
    /* --- his front door, hung in its frame: the leaf's hinge edge (its +x, ragged) on the frame's west jamb, which covers
       it; shut on the walkway, open from the hunt (doorOpen) */
    /* (hinged at the wall's inner face, so it swings into the room clear of the wall: clipscan found the leaf, hinged in the
       wall's middle, back through the wall and into the shoe cabinet) */
    const doorHinge = new THREE.Group(); doorHinge.position.set(DOOR_FRONT.x0 + 0.005, 0, LIVING.z0 - 0.05); world.add(doorHinge);
    { const mStop = M({ color: 0x3a2618, roughness: 0.6 }), zs = LIVING.z0 - 0.115;      // the door stops, on the court side of the leaf: 3.5 cm over each edge
      box(mStop, DOOR_FRONT.x0 + 0.035, DOOR_FRONT.h / 2, zs, 0.07, DOOR_FRONT.h, 0.03); box(mStop, DOOR_FRONT.x1 - 0.035, DOOR_FRONT.h / 2, zs, 0.07, DOOR_FRONT.h, 0.03);
      box(mStop, (DOOR_FRONT.x0 + DOOR_FRONT.x1) / 2, DOOR_FRONT.h - 0.035, zs, DOOR_FRONT.x1 - DOOR_FRONT.x0, 0.07, 0.03); }
    things.door = place('w5frontdoor', 0.395, 0, 0, Math.PI, { name: 'frontdoor', wood: true });
    world.remove(things.door); doorHinge.add(things.door);
    /* (R25: wide open it stands at 85.5 degrees, not 90: at 90 the leaf's back crossed the jamb's wall piece at (-8.93, 1.05,
       -5.50), 126 crossings in the devotee film's slippers shot (FILMS' clipscan; 0.95 of the way clears it). The one number:
       the hunt and every film open it through here) */
    const DOOR_OPEN_DEG = 85.5;
    function doorOpen(k) { doorHinge.rotation.y = -Math.max(0, Math.min(1, k)) * DOOR_OPEN_DEG * DEG; }
    /* (the open leaf's footprint along the wall's inside: its solid here, and what stops a line of sight from the room to
       the court through the doorway, c_play.js nineInView: one table, v16.7) */
    const DOOR_LEAF = { x0: DOOR_FRONT.x0 - 0.05, z0: LIVING.z0 - 0.05, x1: DOOR_FRONT.x0 + 0.07, z1: LIVING.z0 + 0.75 };
    solidXZ(DOOR_LEAF.x0, DOOR_LEAF.z0, DOOR_LEAF.x1, DOOR_LEAF.z1);                 // the leaf, open, along the wall
    /* --- inside, by the door: the shoe cabinet against the front wall, west of the door, scaled to 0.35 m deep and
       darkened (RECORD.md 4; its ragged edges stay); the place under it is the first stain's */
    const SHOE = { x: (WIN_A.x1 + DOOR_FRONT.x0) / 2, z: LIVING.z0 + 0.175 + 0.01 };
    place('w5shoecab', SHOE.x, 0, SHOE.z, 0, { name: 'shoecab', wood: true, sz: 0.35 / 0.53 });
    solidXZ(SHOE.x - 0.45, LIVING.z0, SHOE.x + 0.45, SHOE.z + 0.18, 1.06);
    /* --- the curtains: drawn over both front windows, each window two curtains a little apart and one a hand behind
       the other (RECORD.md 1: the cloth's two slits are each covered by the other's cloth), their rails 5 cm under the
       ceiling; and one gathered beside the terrace doors, pushed to the side */
    /* (a drawn curtain is lit from the room: its back glows a little in the lamps' warmth, seen from the court at dusk) */
    const lamplit = (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.emissive) { mt.emissive.set(0x2a2824); if (mt.map) mt.emissiveMap = mt.map; } }), lampold = (m) => { lamplit(m); m.visible = !PR9; };
    /* (31 Dec 2026, Chad's R390, one of these ringed: near, their folds were smooth round pillars, as of wood) THEY HANG AS CLOTH NOW, in sewn pleats from rings, of a cream weave (src/props/home.mjs `drape`), each where the old one hung, as wide and as long; the old ones are drawn only if there is no such cloth */
    const PR9 = ctx.props && ctx.props.told.on ? ctx.props : null, cloth9 = PR9 ? PR9.picture('ph_linen', { repeat: [5, 5], both: true, rough: 0.96, wait: 0xe8dcc6, tint: new THREE.Color(1.34, 1.30, 1.02) }) : null, hung9 = (w, x, y, z, ry, seed) => { if (PR9) PR9.put(world, [w, 2.38, 0.13], [[x, y + 1.19, z, ry]], 'drape', { seed, folds: Math.round(w / 0.115), paint: { drape: cloth9, rod: 0x4a3a2c } }); };
    for (const Wn of [WIN_A, WIN_B]) { const xm = (Wn.x0 + Wn.x1) / 2; hung9(1.02, xm - 0.04, HOUSE.ceil - 2.41, LIVING.z0 + 0.10, 0, 3 + Math.round(xm)); hung9(0.99, xm + 0.04, HOUSE.ceil - 2.45, LIVING.z0 + 0.32, 0, 9 + Math.round(xm));
      /* (clipscan: 10 cm apart in z the two cloths crossed; each is 0.195 deep, so 0.22 apart) */
      place('w5curtain', xm - 0.04, HOUSE.ceil - 2.40 - 0.05 + 0.04, LIVING.z0 + 0.10, 0, { sx: 0.72, done: lampold });
      place('w5curtain', xm + 0.04, HOUSE.ceil - 2.40 - 0.05, LIVING.z0 + 0.32, 0, { sx: 0.70, done: lampold }); }
    place('w5curtain', LIVING.x0 + 0.2, HOUSE.ceil - 2.40 - 0.05, TERRACE.z1 + 0.42, Math.PI / 2, { sx: 0.55, done: (m) => { m.visible = !PR9; } }); hung9(0.62, LIVING.x0 + 0.2, HOUSE.ceil - 2.45, TERRACE.z1 + 0.42, Math.PI / 2, 21);
    /* --- the living room: the sofa facing the television across the low table, the old armchair at the table's north
       end (where his nose is once behind the truth: 4.3), the television's console on the east wall, the wall clock and a
       framed picture on the north wall (R42, 23 Nov, Chad: "Remove the 2 standing lamps from inside the living room as it
       blocks the path of the player and i unnecessary": the floor lamp by the sofa's end and the armchair's reading lamp
       are gone, with their solids; the room's light was always painted, v9.4, so nothing of it changes) */
    const SOFA = { x: -8.62, z: -3.62 }, TV = { x: LIVING.x1 - 0.36, z: -3.62 }, TABLE = { x: -7.28, z: -3.62 }, ARM = { x: -7.25, z: -2.18 };
    things.sofa = place('w5sofa', SOFA.x, 0, SOFA.z, Math.PI / 2, { name: 'sofa' });
    solidXZ(SOFA.x - 0.44, SOFA.z - 1.05, SOFA.x + 0.44, SOFA.z + 1.05, 0.8);
    place('w5lowtable', TABLE.x, 0, TABLE.z, Math.PI / 2, { name: 'lowtable', wood: true });
    solidXZ(TABLE.x - 0.38, TABLE.z - 0.6, TABLE.x + 0.38, TABLE.z + 0.6, 0.36);
    place('w5tvconsole', TV.x, 0, TV.z, -Math.PI / 2, { name: 'tvconsole', wood: true });
    solidXZ(TV.x - 0.36, TV.z - 0.9, LIVING.x1, TV.z + 0.9, 1.2);
    things.armchair = place('w5oldchair', ARM.x, 0, ARM.z, Math.PI, { name: 'armchair' });
    solidXZ(ARM.x - 0.47, ARM.z - 0.42, ARM.x + 0.47, ARM.z + 0.42, 0.82);
    /* (the console's top is 0.45 and its television fills it to 0.65 m either side of its middle, measured from the file:
       no table lamp fits on it. The table lamp is on the sideboard) */
    place('w5wallclock', -6.15, 1.42, LIVING.z1 - 0.06 - 0.062, Math.PI, { name: 'wallclock', wood: true });
    /* --- the dining room: the table (scaled to 0.75 m tall) and four chairs round it, the pendant over it, the sideboard
       against its north wall, a framed picture over it */
    const DT = { x: -10.4, z: -0.15 };
    place('w5dintable', DT.x, 0, DT.z, 0, { name: 'dintable', wood: true, sy: 0.75 / 0.873 });
    solidXZ(DT.x - 0.75, DT.z - 0.75, DT.x + 0.75, DT.z + 0.75, 0.75);
    for (const [dx, dz, ry] of [[0, -0.80, 0], [0, 0.70, Math.PI], [-0.80, 0, Math.PI / 2], [0.80, 0, -Math.PI / 2]])
      place('w5dinchair', DT.x + dx, 0, DT.z + dz, ry, { wood: true });
    things.pendant = place('w5pendant', DT.x, HOUSE.ceil - 0.45 - 0.35, DT.z, 0, { name: 'pendant' });
    const SB = { x: -10.4, z: DINING.z1 - 0.06 - 0.283, top: 0.77 };
    place('w5sideboard', SB.x, 0, SB.z, Math.PI, { name: 'sideboard', wood: true });
    /* the table lamp at its east end, clear of the vase (the sideboard's top 0.77 m: the file's measure; turned, its own -x is the world's +x) */
    things.tableLamp = place('w5tablelamp', SB.x + 0.62, SB.top, SB.z + 0.02, 0, { name: 'tablelamp' });
    solidXZ(SB.x - 0.85, DINING.z1 - 0.65, SB.x + 0.85, DINING.z1, 1.0);
    /* the pictures in their frames (w5frame's white card is the chapter's to fill): ink landscapes, mountains and water,
       painted here (a Chinese home of the period; nobody in them: no face is drawn into the world) */
    function inkLandscape(seed) {
      const [c, x] = canvas(512, 340), r = rng(seed);
      x.fillStyle = '#efe7d4'; x.fillRect(0, 0, 512, 340);
      for (let layer = 0; layer < 4; layer++) { const base = 120 + layer * 55, a = 0.18 + layer * 0.16;
        x.fillStyle = `rgba(40,42,44,${a})`; x.beginPath(); x.moveTo(0, 340);
        for (let px = 0; px <= 512; px += 16) x.lineTo(px, base - Math.abs(Math.sin(px * 0.011 * (layer + 1) + r() * 0.4)) * (90 - layer * 14) - r() * 10);
        x.lineTo(512, 340); x.fill(); }
      x.fillStyle = 'rgba(160,40,30,0.85)'; x.fillRect(452, 30, 22, 30);
      return B({ map: tex(done(THREE, c, false)) });
    }
    function framed(x, y, z, ry, seed) {
      place('w5frame', x, y, z, ry, { wood: false });
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (inHouse(x, z) ? cullHold('picture') : world).add(g);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.33), inkLandscape(seed)); m.position.set(0, 0.2305, 0.0255); g.add(m); owned.push(m.geometry);
    }
    framed(ARM.x, 1.45, LIVING.z1 - 0.06 - 0.024, Math.PI, 28561);
    framed(SB.x, 1.5, DINING.z1 - 0.06 - 0.024, Math.PI, 28562);
    /* --- THE RITE'S THINGS, made ready and put away (the films and the play show them where their story puts them; each
       a handle on the stage: stage.things): the black bag open and tied, the reel of white thread (set down on its ball:
       RECORD.md 6, its loose end into the paving), the wrapped staff, its cloth, the Naga stick, Jun's duffel */
    const away = (key, name, o = {}) => { const g = place(key, 0, 0, 0, 0, Object.assign({ name }, o)); g.visible = false; things[name] = g; return g; };
    away('w5bagopen', 'bagOpen'); away('w5bagtied', 'bagTied'); away('w5threadreel', 'threadReel');
    things.threadReel.userData.sink = -0.015;
    away('w5staffwrap', 'staffWrap'); away('w5staffcloth', 'staffCloth'); away('w5nagastaff', 'nagaStaff'); away('w5duffel', 'duffel');
    /* where each is set when it is set down (the plan's 4.4): the bag on the paving before the doorway, the reel beside it */
    const RITE = { bag: { x: GATE.x + 0.35, z: HOUSE.face - 1.35 }, reel: { x: GATE.x - 0.35, z: HOUSE.face - 1.2 }, duffel: { x: DOOR_FRONT.x1 + 0.9, z: HOUSE.face - 0.45 } };
    function setDown(name, at, ry = 0) { const g = things[name]; if (!g) return; g.position.set(at.x, g.userData.sink || 0, at.z); g.rotation.y = ry; g.visible = true; }
    /* --- case three's room: the table and its cloth (scaled to 0.70 m deep), the collector's padded case on it (matte),
       the cushions, the altar shelf (empty, as asked) on the wall behind Grandmaster Pho, the ceiling fan */
    const R = ROOM;
    place('w5clothtable', R.cx, 0, R.cz, 0, { name: 'clothtable', sz: 0.70 / 0.976 });
    solidXZ(R.cx - 0.66, R.cz - 0.40, R.cx + 0.66, R.cz + 0.40, 0.34);
    things.padcase = place('w5padcase', R.cx - 0.36, 0.34, R.cz - 0.05, 18 * DEG, { name: 'padcase', matte: true });
    const SEAT = { pho: { x: R.cx, z: R.cz + 0.78 }, him: { x: R.cx, z: R.cz - 0.80 }, collector: { x: R.cx - 1.23, z: R.cz - 0.05 } };   // (R25: 0.25 m west of where it was: seated there his knees crossed the cloth table's edge and the padded case, clipscan)
    place('w5cushion', SEAT.pho.x, 0, SEAT.pho.z, 0); place('w5cushion', SEAT.him.x, 0, SEAT.him.z, 0); place('w5cushion', SEAT.collector.x, 0, SEAT.collector.z, 0);
    place('w5altarshelf', R.cx, 1.55, R.z1 - 0.2, Math.PI, { name: 'altarshelf', wood: true });
    things.fan = place('w5ceilfan', R.cx, R.ceil - 0.52, R.cz, 0, { name: 'ceilfan' });

    /* ================================================================ THE LAMPS' LIGHT (painted: v9.4, v15.1)
       Each lamp's glow (a soft card over its shade, drawn over what stands at its depth: v25.5) and its pool on the floor,
       wall or ceiling; lamp(i, k) sets one by k (0 off, 1 on: the one of 4.2 that flickers, LAMP_FLICK, by the play's hand); the
       court's two wall lamps are lit for the night (courtLamps(k)) */
    const glowTex = (() => { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
      g.addColorStop(0, 'rgba(255,236,196,1)'); g.addColorStop(0.35, 'rgba(255,214,150,0.45)'); g.addColorStop(1, 'rgba(255,200,130,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const lights = [];
    function lightAt(x, y, z, size, pool) {
      const mat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffe2b4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }); mats.push(mat);
      const sp = new THREE.Sprite(mat); sp.position.set(x, y, z); sp.scale.set(size, size, 1); world.add(sp);
      let pm = null;
      if (pool) { pm = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffd9a0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.32, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(pm);
        const q = new THREE.Mesh(new THREE.PlaneGeometry(pool.w, pool.h), pm); q.position.set(pool.x, pool.y, pool.z); q.rotation.set(pool.rx || 0, pool.ry || 0, 0); world.add(q); owned.push(q.geometry); }
      const L = { sp, mat, pm, k: 1, o0: mat.opacity, p0: pm ? pm.opacity : 0 }; lights.push(L); return L;
    }
    /* (R42: the two standing lamps' glows went with them; the light that flickers (Mr Koh's "the lights keep going off",
       the plan's 4.2 and 5) is the dining room's pendant now, LAMP_FLICK: it was the armchair's reading lamp) */
    lightAt(SB.x + 0.62, SB.top + 0.38, SB.z + 0.02, 0.42, { x: SB.x + 0.62, y: 1.4, z: DINING.z1 - 0.062, w: 1.4, h: 1.4, ry: Math.PI });
    const LAMP_FLICK = lights.indexOf(lightAt(DT.x, HOUSE.ceil - 0.62, DT.z, 0.6, { x: DT.x, y: 0.758, z: DT.z, w: 1.6, h: 1.6, rx: -Math.PI / 2 }));
    const courtL = [lightAt(DOOR_FRONT.x0 - 0.38, 1.86, HOUSE.face - 0.3, 0.38, { x: DOOR_FRONT.x0 - 0.38, y: 1.6, z: HOUSE.face - 0.212, w: 1.6, h: 1.6, ry: Math.PI }),
                    lightAt(DOOR_FRONT.x1 + 0.38, 1.86, HOUSE.face - 0.3, 0.38, { x: DOOR_FRONT.x1 + 0.38, y: 1.6, z: HOUSE.face - 0.212, w: 1.6, h: 1.6, ry: Math.PI })];
    /* (the rooms' holders, tested before each draw: see INSIDE) */
    /* THE ESTATE DRAWN ONLY WHERE THE COURT CAN SEE IT (R23, the second cut): from the court, three drew every instance of
       the estate's stock (the balustrades, the walkway's lights, the trees and the palms on the lawn: each InstancedMesh
       culled only by the sphere round ALL its instances) though the court is closed by walls to the block's roof. While
       the lens is in the court, each instance of a 'stock:' InstancedMesh is drawn only if its sphere meets the court
       itself, or meets the lens's own frustum AND the frustum from the lens through one of the court's openings: its open
       south side (z -14, from the paving to the roof's slab, the gate and the walkways' storeys in it), its open top (the
       walls' tops, 8.85 m), and the house's door and two windows (anything seen through the rooms). Each is CONSERVATIVE
       (the low wall, the slabs, the rails and the house's walls are not counted as hiding anything). The kept instances
       are packed to the buffer's front (the engine's own cullInstances way); outside the court every instance is drawn as
       placed. window.__e5nocut (a probe's switch) turns both cuts off, for the same frame drawn both ways. */
    { const PZ = HOUSE.face - 0.2, PORTS = [WIN_A, { x0: DOOR_FRONT.x0, x1: DOOR_FRONT.x1, sill: 0, head: DOOR_FRONT.h }, WIN_B];
      const C = COURT, TOP = C.wallTop;
      /* every opening as its four corners, in order round it */
      const RECTS = PORTS.map(P => [[P.x0, P.sill, PZ], [P.x1, P.sill, PZ], [P.x1, P.head, PZ], [P.x0, P.head, PZ]]);
      const NFRONT = RECTS.length;
      RECTS.push([[C.x0, 0, C.z0], [C.x1, 0, C.z0], [C.x1, TOP, C.z0], [C.x0, TOP, C.z0]]);          // the court's open south side
      RECTS.push([[C.x0, TOP, C.z0], [C.x1, TOP, C.z0], [C.x1, TOP, HOUSE.face], [C.x0, TOP, HOUSE.face]]);   // its open top
      const N = RECTS.map(() => [0, 1, 2, 3].map(() => new THREE.Vector3()));
      const e = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), bx = new THREE.Box3(), bs = new THREE.Sphere();
      const COURTBOX = new THREE.Box3(new THREE.Vector3(C.x0, -1, C.z0), new THREE.Vector3(C.x1, TOP, HOUSE.face));
      const fr = new THREE.Frustum(), pv = new THREE.Matrix4(), m4 = new THREE.Matrix4(), sph = new THREE.Sphere();
      const seenBy = (i, x, y, z, r) => { const Nn = N[i]; for (let k = 0; k < 4; k++) { const n = Nn[k]; if (n.x * (x - e.x) + n.y * (y - e.y) + n.z * (z - e.z) < -r) return false; } return true; };
      const EST = [], estSeen = new WeakSet(); let worldKids = -1;
      function estateFind() {
        if (world.children.length === worldKids) return; worldKids = world.children.length;
        for (const im of world.children) {
          if (!im.isInstancedMesh || estSeen.has(im) || !/^stock:/.test(im.name)) continue;
          estSeen.add(im); const n = im.count, g = im.geometry; if (!(n > 0)) continue;
          if (!g.boundingSphere) g.computeBoundingSphere(); const gs = g.boundingSphere; if (!gs) continue;
          im.updateWorldMatrix(true, false);
          const full = im.instanceMatrix.array.slice(0, n * 16), cs = new Float32Array(n * 4);
          for (let i = 0; i < n; i++) { m4.fromArray(full, i * 16).premultiply(im.matrixWorld); a.copy(gs.center).applyMatrix4(m4);
            cs[i * 4] = a.x; cs[i * 4 + 1] = a.y; cs[i * 4 + 2] = a.z; cs[i * 4 + 3] = gs.radius * m4.getMaxScaleOnAxis() * 1.02 + 0.05; }
          im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
          EST.push({ im, n, full, cs, vis: new Uint8Array(n).fill(1), whole: true });
        }
      }
      function estateCull(cam, out) {
        estateFind();
        if (out) { pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pv); }
        for (const U of EST) {
          const im = U.im, arr = im.instanceMatrix.array;
          if (!out) { if (!U.whole) { arr.set(U.full); im.count = U.n; U.whole = true; U.vis.fill(1);
            im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.needsUpdate = true; } continue; }
          let changed = U.whole;
          for (let i = 0; i < U.n; i++) {
            const x = U.cs[i * 4], y = U.cs[i * 4 + 1], z = U.cs[i * 4 + 2], r = U.cs[i * 4 + 3];
            sph.center.set(x, y, z); sph.radius = r;
            let keep = COURTBOX.intersectsSphere(sph);
            if (!keep && fr.intersectsSphere(sph)) for (let q = 0; q < RECTS.length && !keep; q++) keep = seenBy(q, x, y, z, r);
            const v = keep ? 1 : 0; if (v !== U.vis[i]) { U.vis[i] = v; changed = true; }
          }
          if (!changed) continue;
          let k = 0; for (let i = 0; i < U.n; i++) if (U.vis[i]) { arr.set(U.full.subarray(i * 16, i * 16 + 16), k * 16); k++; }
          im.count = k; U.whole = false;
          if (k > 0) { im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, k * 16); im.instanceMatrix.needsUpdate = true; }
        }
      }
      function insideCull(cam) {
        e.setFromMatrixPosition(cam.matrixWorld);
        const out = !window.__e5nocut && e.x > C.x0 && e.x < C.x1 && e.z > C.z0 && e.z < PZ - 0.01 && e.y > 0 && e.y < TOP;
        if (out) RECTS.forEach((R, i) => {
          c.set(0, 0, 0); for (const q of R) c.x += q[0] / 4, c.y += q[1] / 4, c.z += q[2] / 4; c.sub(e);
          for (let k = 0; k < 4; k++) { const p0 = R[k], p1 = R[(k + 1) % 4];
            a.set(p0[0], p0[1], p0[2]).sub(e); b.set(p1[0], p1[1], p1[2]).sub(e);
            const n = N[i][k].crossVectors(a, b).normalize(); if (n.dot(c) < 0) n.negate(); } });
        for (const T of INSIDE) {
          let cnt = 0; T.h.traverse(q => { if (q.isMesh) cnt++; });
          if (cnt !== T.n) { T.n = cnt; T.h.updateWorldMatrix(true, true); bx.setFromObject(T.h);
            if (bx.isEmpty()) T.r = -1; else { bx.getBoundingSphere(bs); T.c.copy(bs.center); T.r = bs.radius; } }
          if (!out || T.r < 0) { T.h.visible = true; continue; }
          let seen = false;
          for (let i = 0; i < NFRONT && !seen; i++) seen = seenBy(i, T.c.x, T.c.y, T.c.z, T.r);
          T.h.visible = seen;
        }
        estateCull(cam, out);
      }
      const prevBR = scene.onBeforeRender;
      const onBR = function (r, sc, cam, rt) {
        if (!alive) { if (scene.onBeforeRender === onBR) scene.onBeforeRender = prevBR; }
        else if (cam && cam.isCamera) insideCull(cam);
        return prevBR.call(this, r, sc, cam, rt);
      };
      scene.onBeforeRender = onBR; }
    function lamp(i, k) { const L = lights[i]; if (!L) return; L.k = k; L.mat.opacity = L.o0 * k; if (L.pm) L.pm.opacity = L.p0 * k; L.sp.visible = k > 0.01; }
    function courtLamps(k) { for (const L of courtL) { L.mat.opacity = L.o0 * k; if (L.pm) L.pm.opacity = L.p0 * k; L.sp.visible = k > 0.01; } }
    /* (one of the court's two lamps by itself: the bag-tied film's "one, then the other", R75's debug V10) */
    function courtLamp(i, k) { const L = courtL[i]; if (!L) return; L.mat.opacity = L.o0 * k; if (L.pm) L.pm.opacity = L.p0 * k; L.sp.visible = k > 0.01; }
    courtLamps(0);      // (dark till the evening of the hunt, from the first frame on and by every way into the chapter: the opening had them lit when one came back by Continue and dark when one came from the list, 2 Jan 2027)
    /* MR KOH'S COURT AND HIS ROOMS, AS SUCH A HOME REALLY IS (2 Jan 2027, Chad's R391, R392, R344, R346, R454): masters/up/e4c5/koh/koh.py, on these very numbers and in these paints: concrete pavers and their darker path, rendered walls three storeys high with the slab's band at each, the homes' windows set into the wall's thickness with their sills, the dado of small tiles over its plinth,
       a drain under its grating; inside, polished stone-look tiles that give back the lamps, warm plaster under a run cornice, dark timber at the doors and the floor's edge, switches, the breaker box, a bowl of opal glass on the sitting room's ceiling. Its light was followed once for each of: the sky over the court, the court's two wall lamps, the pendant over the table (the one
       that flickers) and the table lamp with the bowl; the chapter's own hour and its own lamps turn them on every frame. What his own faces were is laid aside, never taken out */
    const KOH9 = { sky: 1.15, court: 0.7, pend: 0.26, side: 0.4 };
    { const P9 = ctx.props, K9 = 'ph_koh'; if (P9 && P9.place && P9.has && P9.has(K9)) { const both = (c) => ['a', 'b'].map(q => K9 + q + c), v9 = new THREE.Vector3(), c9 = (k) => [k, k, k], hemi9 = scene.children.find(o => o.isHemisphereLight); for (const m of [mPave, mPath, mCourtWall, mBand, mFloorIn, mCeil, mWallIn, mSkirt]) kohOld.add(m);
      P9.place(world, K9, { paints: { floor9: [6.2, 6.9, 6.6], wall: [1.68, 1.95, 2.30], cwall: [0.90, 0.82, 0.57], dado: [1.65, 1.62, 1.05], path: [3.5, 2.95, 1.90], ceil: [1.12, 1.38, 1.42], pave: [3.45, 2.70, 1.88], band: [1.9, 1.7, 1.25] }      /* (each paint held against his own of 26 December, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027, 17:12) */, light: both(''), mix: both('m'), shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.2, film: 1.25, who: 0.62, lamp: 1, fog: true, boxes: [[[COURT.x0, -0.01, COURT.z0], [COURT.x1, COURT.wallTop, HOUSE.face - 0.2], [-8.5, 1.6, -11.0]], [[LIVING.x0, -0.01, LIVING.z0], [LIVING.x1, HOUSE.ceil, DINING.z1], [-9.4, 1.4, -2.6]]],
        with: () => { const L = []; for (const [m, o] of kohMesh) { if (!kohOld.has(m)) continue; const n = o.geometry.attributes.position.count, A = kohAt.get(m), rest = []; for (let i = 0; i < n; i++) if (!A.some(([a, b]) => i >= a && i < b)) rest.push(i); if (rest.length) { o.geometry.setIndex(rest); o.userData.parted = n - rest.length; } else L.push(o); }      /* (a batch that is his house alone is laid aside whole; of one that holds other places too, only his house's points) */
          world.updateMatrixWorld(true); world.traverse(o => { if (!o.isMesh || !['cove', 'plate', 'trunk', 'dado'].includes(o.userData.piece)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (v9.x > LIVING.x0 - 0.3 && v9.x < LIVING.x1 + 0.3 && v9.z > COURT.z0 && v9.z < DINING.z1 + 0.3 && v9.y < 3) L.push(o); }); return L; },
        then: (g, U) => { let was = ''; const on = (L) => L ? L.mat.opacity / L.o0 : 0; const w9 = (k) => [0.88 * k, k, 1.22 * k]; /* (his rooms are whiter than a warm bulb leaves them) */ U.follow = () => { const F = KOH9, h = hemi9 ? hemi9.intensity : 0.6, s = hemi9 ? [hemi9.color.r * h * F.sky, hemi9.color.g * h * F.sky, hemi9.color.b * h * F.sky] : c9(0.3), c = (on(courtL[0]) + on(courtL[1])) / 2 * F.court, p = on(lights[LAMP_FLICK]) * F.pend, t = on(lights[0]) * F.side, sig = [...s, c, p, t].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig;
          U.lamps({ pages: [[s, c9(c), c9((p + t) / 2)], [s, w9(p), w9(Math.max(t, 0.6 * c))]], back: [s.map((v, i) => 0.9 * v + [0.10, 0.07, 0.04][i] * c + 0.01), s.map((v, i) => 0.25 * v + [0.5, 0.44, 0.34][i] * (0.4 * p + 0.6 * t) + 0.01)], lit: { side: c9(Math.max(0.04, t)) } }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } }); } }

    /* ================================================================ WHERE EACH PHASE PUTS THINGS AND PEOPLE
       (the plan's 4: each phase a save, and a Continue lands at its start). Every place is named here, so a film, the
       play and the walk test read one table. `at` is where he stands at the phase's start (and where a film hands him
       back); a person's station is where that person stands while that phase is played. Mr Koh's and Jun's are cast by
       the world (b_xpeople.js); Grandmaster Pho's, Ton's and the collector's are MARKED for their builders. */
    const STATION = {
      walk:  { at: { x: 0, z: 0.25, ry: 0 },
               /* (the PLAY helper's measure: from the spawn Ton must be in a phone's view, v12.3; each clears the balustrade (x 0.8),
                  the inner wall (x -0.95) and the others by 0.7 m or more) */
               pho: { x: 0.0, z: -3.2, ry: Math.PI }, ton: { x: -0.3, z: -2.0, ry: 0.13 }, jun: { x: 0.32, z: -2.35, ry: -0.12 },
               koh: { x: -9.6, z: -4.75, ry: Math.PI } },   // (R25: out of the sofa, between it and the shoe cabinet, the door's west side)
      hunt:  { at: { x: -7.9, z: -5.05, ry: Math.PI + 0.2 },
               pho: { x: -9.6, z: -4.6, ry: -Math.PI / 2 }, ton: { x: -7.4, z: -15.2, ry: Math.PI }, jun: { x: -9.4, z: -8.4, ry: 0.4 },   // (R46: Ton by the gate, 1.4 m in from its line as before; was z -12.6)
               koh: { x: -9.85, z: -2.25, ry: Math.PI * 0.85 } },
      /* the cleansing: he in the court (the fight's own start is the fight's), the three in the doorway behind the thread */
      fight: { at: { x: -8.5, z: -10.6, ry: Math.PI },
               /* (the FILMS builder's measure: Ton at x -9.12 stood behind the open door's leaf, x -8.95 to -8.83, and was hidden
                  from the court; he stands in the doorway's west half now, Mr Koh a step behind between the two) */
               /* (R25, FILMS' clipscan of the preparation: Mr Koh at (-8.25, -4.45) stood in the sofa, 555 to 756 crossings, and 0.6
                  m from Ton, 567 between them. The doorway's floor is 0.8 m wide and 0.83 m deep to the sofa's front (z -4.67),
                  the open leaf along its west side: the three in it as a group, Ton in its west half, Jun in its east half, both
                  at the threshold, Mr Koh a step behind and between them, clear of the sofa) */
               /* (FILMS-2, from the films' after-measure on the leaf's 85.5 degrees (724e203): Ton at (-8.66, -5.22) had his left
                  hand at x -8.886 at its widest, and the open leaf reaches x -8.79: 241 to 608 crossings in the preparation, the
                  together and the bag tied films, at hip height. 0.12 m east clears it by 2 cm at his widest; 0.13 m toward the
                  court keeps his back clear of Mr Koh's front, a step behind him, as before; his walk in from the court still
                  crosses the threshold inside the doorway, 0.2 m off either jamb) */
               pho: { x: -8.0, z: -11.4, ry: Math.PI }, ton: { x: -8.54, z: -5.35, ry: Math.PI }, jun: { x: -7.72, z: -5.24, ry: Math.PI },   // (Jun 0.14 m east: his arm crossed Mr Koh's, clipscan)
               koh: { x: -8.3, z: -4.9, ry: Math.PI } },   // (R76, limbread on build 44: his hands went 8 cm into Ton's thigh and Jun's forearm: 8 cm further back, his back at the sofa's front)
      /* case three: seated across the table from his teacher (the play seats him) */
      table: { at: { x: SEAT.him.x, z: SEAT.him.z, ry: Math.PI },
               pho: { x: SEAT.pho.x, z: SEAT.pho.z, ry: Math.PI }, collector: { x: SEAT.collector.x, z: SEAT.collector.z, ry: Math.PI / 2 },
               jun: { x: 1.45, z: 238.15, ry: -0.8 }, koh: null, ton: null }
    };
    STATION.ask = STATION.table;
    const DRAIN_SPOT = DRAIN;
