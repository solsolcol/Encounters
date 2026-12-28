    /* ================================================================ THE NIGHT'S SKY (masters/v32.0/parts/b_zzsky.js; the
       tracker's CP5.4; his R6 of the plan: "Do you see how incomplete your road and outdoor environment looks like": the
       sky was one flat gradient, no cloud, nothing lit from below). A PHOTOGRAPH OF A NIGHT SKY over this coast (w54sky,
       made for it and toned for the game's night: masters/v32.0/props/sky.py): broken low cloud, its undersides lit a
       dirty amber by the city and the airport, blue-black between with a few stars. Laid on a dome round the lens (it
       stands where the lens is, so it is infinitely far): the picture TWICE round, both times the same way (28 Dec 2026: the
       second time was mirrored, and over the village's flats its join was a cloud with two sides alike, "a horned face over
       the block": the picture's one end goes over into its other now, props/skywrap.py, and no join is a mirror); from 4 degrees under the horizon to 70 over it, a cap of its top row's own colour above. Drawn
       just after the engine's gradient dome and before everything else (no depth: the world stands in front of it), as
       episode 5 chapter 3's was. The next morning's flat keeps the engine's own morning sky.
       ITS SHARE BY THE LOOK (the head's presets): the village's edge brightest (its own lights lift the haze), the road,
       then under the tree and at the hill's foot, where the night is thickest. */
    const SKY54 = { g: new THREE.Group(), mat: null, cap: null, k: 0, want: 0.8, on: true };
    SKY54.g.name = 'the night sky (CP5.4)'; world.add(SKY54.g);
    const SKY_K = { VILLAGE: 0.92, ROAD: 0.8, TREE: 0.62, HILL: 0.72, MORNING: 0 };
    {
      const m = villagePic('w54sky', 1, true); m.side = THREE.FrontSide; m.depthWrite = false; m.depthTest = false; m.fog = false; SKY54.mat = m;
      const R = 130, NA = 96, NE = 18, e0 = -4 * Math.PI / 180, e1 = 70 * Math.PI / 180, pos = [], uv = [], idx = [], col = [];
      /* (R89, 16 Dec 2026: where the ground ended, the picture's rows UNDER the horizon showed as a lilac strip. Rows at the
         horizon itself now, and everything under it darkened toward the night's ground: a tenth of the picture by a degree
         and a half down; the picture over the horizon exactly as it was, mapped by the same angle) */
      const D2R = Math.PI / 180, ELS = [-4, -1.5, -0.6, 0, 0.8].map(v => v * D2R);
      for (let j = 1; j <= NE; j++) { const e = e0 + (e1 - e0) * j / NE; if (e > 0.8 * D2R) ELS.push(e); }
      const kUnder = (e) => { const d = e / D2R; return d >= 0.8 ? 1 : d >= 0 ? 0.62 + 0.38 * d / 0.8 : d >= -0.6 ? 0.3 + 0.32 * (d + 0.6) / 0.6 : d >= -1.5 ? 0.1 + 0.2 * (d + 1.5) / 0.9 : 0.1; };
      for (const e of ELS) { const k = kUnder(e);
        for (let i = 0; i <= NA; i++) { const a = 2 * Math.PI * i / NA;
          pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a));
          uv.push(a / Math.PI, (e1 - e) / (e1 - e0)); col.push(k, k, k); } }
      /* (wound so its faces look in at the lens: drawn front-sided, as chapter 3's was after its first form was culled
         from inside and never seen) */
      for (let j = 0; j < ELS.length - 1; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); m.vertexColors = true; sky54v(m);      // (28 Dec 2026: near the ground, the city's side and the sea's: b_worldv_village.js)
      const band = new THREE.Mesh(g, m); band.name = 'the night sky'; band.renderOrder = -999; band.frustumCulled = false; SKY54.g.add(band);
      /* the cap: the picture's top row's own colour (sky.py prints it: 9, 11, 20), drawn as the band is (unlit) */
      const cg = new THREE.SphereGeometry(R, 48, 8, 0, Math.PI * 2, 0, Math.PI / 2 - e1 + 0.004); owned.push(cg);
      const cm = B({ color: 0xffffff, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false }); SKY54.cap = cm;
      const cap = new THREE.Mesh(cg, cm); cap.name = 'the night sky: its cap'; cap.renderOrder = -999; cap.frustumCulled = false; SKY54.g.add(cap);
    }
    /* ---- THE FAR SHORE (CP5.4: "ship lights and Pulau Ubin's dark line where the trees open toward the sea"; seen over
       the chalets' hedge where their far trees part, s 96 to 108, the gap stood open on nothing but sky: its own picture,
       14 Dec 2026). Across the water from this road lies Pulau Ubin, a kilometre and a half off: at night a low black
       shape under the sky's glow, one red light on a mast, and the anchorage's ships. It is as far as the sky at a
       walker's scale, so it goes with the lens on the same dome: a band from a degree and a half under the horizon to
       four over it, a third of the way round, centred on the sea's side (east: +x). His eyes stand 28 cm under the
       hedge's top, 12 m off: nothing under 1.3 degrees is seen from the footway, so what the band shows him is the
       island's back against the glow and what stands on it; the water under it is painted for anywhere he stands
       higher. A CUT-OUT (alphaTest), drawn with the sky before the world: a see-through layer would be drawn after every
       solid thing, over the trees. Painted here (a picture of the far, as the far tree walls are): no map in a file */
    { const W = 2048, H = 96, [c, x] = wCanvas(W, H), r = rng(54130), A0 = 30, A1 = 150, E0 = -1.5, E1 = 4;
      const X = (deg) => (deg - A0) / (A1 - A0) * W, Y = (el) => (E1 - el) / (E1 - E0) * H;
      x.clearRect(0, 0, W, H);
      /* the water, to the horizon */
      x.fillStyle = '#080a10'; x.fillRect(0, Y(0), W, H - Y(0));
      /* the island: low hills, 1.5 to 2.7 degrees at their tops, down to the water at both ends; a ragged tree line */
      const i0 = 52, i1 = 131, hill = (u) => { const env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.5);
        return env * (2.35 + 0.6 * Math.sin(u * 7.3 + 0.6) + 0.34 * Math.sin(u * 17.1 + 2.1) + 0.12 * Math.sin(u * 41 + 0.3)); };
      x.fillStyle = '#0a0d12'; x.beginPath(); x.moveTo(X(i0), Y(0));
      for (let px = X(i0); px <= X(i1); px += 2) { const u = (px - X(i0)) / (X(i1) - X(i0)); x.lineTo(px, Y(hill(u)) - (r() < 0.5 ? r() * 1.6 : 0)); }
      x.lineTo(X(i1), Y(0)); x.closePath(); x.fill();
      /* a second, lower shore past its left end (the mainland across the strait), and its far lights */
      x.fillStyle = '#0b0e14'; x.beginPath(); x.moveTo(X(31), Y(0)); for (let px = X(31); px <= X(50); px += 3) { const u = (px - X(31)) / (X(50) - X(31)); x.lineTo(px, Y(0.35 + 0.3 * Math.sin(u * 5 + 1) * Math.sin(Math.PI * u))); } x.lineTo(X(50), Y(0)); x.closePath(); x.fill();
      const dot = (deg, el, col, rad = 1.5) => { x.fillStyle = col; x.beginPath(); x.arc(X(deg), Y(el), rad, 0, 6.2832); x.fill(); };
      for (let k = 0; k < 22; k++) dot(31.5 + r() * 18, 0.42 + r() * 0.3, r() < 0.7 ? '#e9b877' : '#f4ead2', 0.9 + r() * 0.5);
      /* the mast on one of its hills: one red light. (WHERE EACH THING STANDS ROUND THE BAND is set by where the chalets'
         far trees part: from the footway that opening shows about 15 degrees of the horizon, sliding from 100 degrees
         round at s 90 to 60 at s 118 as he walks, measured in the first picture, where the mast and both ships stood
         behind the trees at either side of it) */
      const MAST = 86; dot(MAST, hill((MAST - i0) / (i1 - i0)) + 0.8, '#ff3a26', 1.9); x.fillStyle = '#0a0d12'; x.fillRect(X(MAST) - 0.7, Y(hill((MAST - i0) / (i1 - i0)) + 0.75), 1.4, Y(0) - Y(hill((MAST - i0) / (i1 - i0)) + 0.75));
      /* a jetty's two lamps low on its shore; a kampong's one */
      dot(78, 0.32, '#f1c68a', 1.3); dot(79.2, 0.3, '#f1c68a', 1.2); dot(112, 0.45, '#eab36e', 1.2);
      /* two ships at anchor before it: a hull's dark length, a masthead light, deck lights, one side light */
      /* (a ship at anchor a few hundred metres out stands higher than the island behind it: its house's lit windows and
         its masthead light are over the hedge's line, its deck lights under it) */
      const ship = (deg, len, mast) => { x.fillStyle = '#06080c'; x.fillRect(X(deg), Y(0.9), X(deg + len) - X(deg), Y(0) - Y(0.9));
        x.fillRect(X(deg + len * 0.7), Y(2.25), X(deg + len * 0.92) - X(deg + len * 0.7), Y(0.9) - Y(2.25));
        x.fillRect(X(deg + len * 0.8) - 0.7, Y(mast), 1.4, Y(2.25) - Y(mast));
        dot(deg + len * 0.8, mast, '#fff4dc', 1.8); dot(deg + len * 0.1, 1.5, '#fff4dc', 1.2);
        for (let k = 0; k < 4; k++) dot(deg + len * (0.73 + k * 0.05), 1.95, '#f3cd92', 1.0);
        for (let k = 0; k < 5; k++) dot(deg + len * (0.16 + k * 0.1), 1.05, '#f3cd92', 1.0);
        dot(deg + len * 0.9, 2.1, deg < 85 ? '#ff4630' : '#3be07a', 1.2); };
      ship(71, 5.6, 3.0); ship(95, 6.2, 3.25);
      const t = tex(done(THREE, c, false)); t.anisotropy = 4;
      const m = B({ map: t, alphaTest: 0.5, side: THREE.FrontSide, depthWrite: false, depthTest: false, fog: false });
      const R = 128, NA = 40, pos = [], uv = [], idx = [], rad = Math.PI / 180;
      for (let j = 0; j <= 1; j++) { const e = (j ? E1 : E0) * rad;
        for (let i = 0; i <= NA; i++) { const a = (A0 + (A1 - A0) * i / NA) * rad; pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a)); uv.push(i / NA, j); } }
      for (let i = 0; i < NA; i++) { const q = i; idx.push(q, q + 1, q + NA + 1, q + 1, q + NA + 2, q + NA + 1); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      m.side = THREE.DoubleSide;                                     // (seen from inside, whichever way it winds)
      const far = new THREE.Mesh(g, m); far.name = 'the far shore'; far.renderOrder = -998; far.frustumCulled = false; SKY54.g.add(far); SKY54.far = far; shore54v(far, SKY54.g); }
    const _skyC = new THREE.Color();
    function skyShare(k) { SKY54.k = k; if (SKY54.mat) SKY54.mat.color.setScalar(k);
      if (SKY54.cap) SKY54.cap.color.copy(_skyC.setRGB(9 / 255, 11 / 255, 20 / 255, THREE.SRGBColorSpace)).multiplyScalar(k); }
    skyShare(SKY_K.ROAD);
    /* every drawing: the dome where the lens is; seen only on the road's side of the world (never in his flat the next
       morning) and only once its picture has landed (a flat cap alone would be a lid); its share eased to the look's */
    function skyTick(camW, at) {
      SKY54.g.position.copy(camW);
      const want = SKY_K[lookNameW] != null ? SKY_K[lookNameW] : 0.8, on = at === 'R' && want > 0 && !!(SKY54.mat && SKY54.mat.map);
      if (SKY54.g.visible !== on) SKY54.g.visible = on;
      if (on && Math.abs(want - SKY54.k) > 0.002) skyShare(SKY54.k + Math.max(-0.02, Math.min(0.02, want - SKY54.k)));
    }
