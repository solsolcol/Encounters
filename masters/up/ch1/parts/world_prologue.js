    /* ================================================================== */
    /* THE PROLOGUE SET (v6.4) — chapter 1's opening film lives here.       */
    /* Three memory POCKETS forty-four metres off the playable world, each   */
    /* a black bubble with its own light (chapter 4's flashback recipe); the */
    /* BOY — Chad's rigged young master — who walks through them and stands  */
    /* at the spawn point for the last beat; the LEAF, the BEAR and the      */
    /* folded NOTE he picks up; and the one hell note that passes his face.  */
    /* Everything here is hidden outside the film, and its lights sit under  */
    /* the hidden groups, so play pays nothing for any of it (an invisible   */
    /* subtree is never collected — the light count only changes on black). */
    /* docs/V6.4-PROLOGUE.md is the build's memory.                         */
    /* ================================================================== */
    const MEM = new THREE.Vector3(-44, 0, 6);          // memRoot, world
    const POCKET_Z = [0, -34, -74];                   // the three pockets, local z (v6.6: bubbles of 18, 14 and 20 m)
    const memRoot = new THREE.Group();
    memRoot.position.copy(MEM);
    memRoot.visible = false;
    world.add(memRoot);
    const proRoot = new THREE.Group();                 // the present tense: the boy, the note, a fill
    proRoot.visible = false;
    world.add(proRoot);
    /* the pockets' concrete is a CLONE of the deck's material: blockers()
       collects every box that wears matConcrete, and a stairwell forty
       metres outside the bounds has no business in the collision list */
    const matPocketCon = matConcrete.clone();
    const matTarmac = new THREE.MeshStandardMaterial({ color: 0x1c1d20, roughness: 0.96 });
    const matPlaster = new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.92 });
    /* v6.6 — THE THREE MEMORIES, BUILT AS PLACES (Chad: "the environments
       are too empty. Build them properly"). Each pocket is a bigger bubble
       whose inside is a PAINTED SKY — the evening over East Coast Park, the
       night outside a stairwell, a hot blue afternoon over an estate — and
       everything inside it wears a fog-free material, because the chapter's
       fog is chapter 1's midnight and the camera stands forty metres out in
       it. Light is still two or three point lights per pocket, switched by
       the film; the count only changes on black.                          */
    const nf = (m, o) => { const c = m.clone(); c.fog = false; if (o) Object.assign(c, o); return c; };
    const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ fog: false }, o));
    const mesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m;
    };
    const boxAt = (parent, w, h, d, mat, x, y, z, ry = 0) => mesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, 0, ry, 0);
    const cylAt = (parent, rt, rb, h, mat, x, y, z, seg = 10) => mesh(parent, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);
    const srgb = (t) => { t.colorSpace = THREE.SRGBColorSpace; return t; };
    /* a sky is a square canvas wrapped on the bubble: row 0 is the zenith,
       the middle row the horizon (a SphereGeometry's v runs top to bottom);
       column 0.25 faces +z, 0.5 faces +x, 0.75 faces -z (measured from the
       geometry's u: phi = 0 is -x). */
    const SKY_S = LOW ? 512 : 1024;
    /* v6.8: a cloud is a CLUSTER OF SOFT PUFFS (Chad, v6.7: "clouds look
       like some shit" — they were five hard-edged ellipses in a row). A
       shaded base row of small round puffs, a lighter cap of bigger ones
       on top, every puff a radial gradient that fades out over its outer
       third, jittered by a small seeded hash so no two clouds repeat. */
    const rgba = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
    const cloud = (ctx, S, cx, cy, w, h, top, bottom, a) => {
      ctx.globalAlpha = a;
      const jit = (i) => (Math.sin(cx * 0.013 + cy * 0.031 + i * 7.3) * 0.5);      // -0.5..0.5, stable per cloud
      const puff = (x, y, r, hex) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(hex, 1)); g.addColorStop(0.55, rgba(hex, 0.95)); g.addColorStop(1, rgba(hex, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      };
      const n = Math.max(3, Math.round(w / (h * 0.8)));
      for (let i = 0; i < n; i++) {                                         // the base: flat-bottomed, shaded
        const u = n === 1 ? 0 : i / (n - 1) - 0.5;
        puff(cx + u * w * 0.85 + jit(i) * h * 0.2, cy + h * 0.22 + jit(i + 3) * h * 0.1, h * (0.5 + 0.12 * Math.abs(jit(i + 5))), bottom);
      }
      for (let i = 0; i < n - 1; i++) {                                     // the cap: bigger, lit
        const u = n === 2 ? 0 : i / (n - 2) - 0.5;
        const r = h * (0.62 + 0.25 * (1 - Math.abs(u) * 1.4) + 0.1 * jit(i + 9));
        puff(cx + u * w * 0.7 + jit(i + 1) * h * 0.25, cy - h * 0.2 - r * 0.15 + jit(i + 4) * h * 0.1, r, top);
      }
      ctx.globalAlpha = 1;
    };
    const skyTex = (paint) => {
      const S = SKY_S, [c, ctx] = cnv(S);
      paint(ctx, S);
      const t = srgb(new THREE.CanvasTexture(c));
      t.wrapS = THREE.RepeatWrapping;
      return t;
    };
    const bubble = (z, r, tex) => {
      const g = new THREE.Group();
      g.position.z = z;
      memRoot.add(g);
      g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 36, 22),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })));
      return g;
    };
    const memLights = [[], [], []];                    // per pocket: [light, intensity when on]
    const memLight = (parent, color, on, dist, decay, x, y, z) => {
      const L = new THREE.PointLight(color, 0, dist, decay);
      L.position.set(x, y, z);
      parent.add(L);
      memLights[parent.userData.p].push([L, on]);
      return L;
    };
    // an evening over the sea: deep blue down to a gold horizon, the sun low at +z, a few lit clouds
    const skyEvening = skyTex((ctx, S) => {
      const g = ctx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#16224a'); g.addColorStop(0.22, '#3b5a95'); g.addColorStop(0.38, '#9a8aa0');
      g.addColorStop(0.46, '#e3a070'); g.addColorStop(0.5, '#f5c37a'); g.addColorStop(0.505, '#24485c');
      g.addColorStop(0.7, '#182a38'); g.addColorStop(1, '#0c141c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
      const sx = S * 0.25, sy = S * 0.472;                       // the sun: +z, five degrees up
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, S * 0.16);
      glow.addColorStop(0, 'rgba(255,236,190,0.95)'); glow.addColorStop(0.18, 'rgba(255,200,120,0.55)');
      glow.addColorStop(0.5, 'rgba(255,160,90,0.18)'); glow.addColorStop(1, 'rgba(255,140,80,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(sx, sy, S * 0.22, S * 0.10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff6dc'; ctx.beginPath(); ctx.arc(sx, sy, S * 0.011, 0, Math.PI * 2); ctx.fill();
      /* v6.8: fewer, smaller, higher — a 0.09 S cloud was 32° of sky */
      const rows = [[0.05, 0.31, 0.030, 0.012], [0.17, 0.27, 0.040, 0.016], [0.31, 0.35, 0.045, 0.017], [0.46, 0.30, 0.034, 0.013],
                    [0.58, 0.37, 0.050, 0.018], [0.72, 0.32, 0.036, 0.014], [0.86, 0.36, 0.044, 0.016], [0.95, 0.28, 0.028, 0.011],
                    [0.24, 0.40, 0.030, 0.010], [0.52, 0.41, 0.026, 0.009], [0.79, 0.40, 0.032, 0.010]];
      for (const [u, v, w, h] of rows) {
        const near = Math.abs(u - 0.25) < 0.2;                   // the clouds by the sun catch its colour
        cloud(ctx, S, u * S, v * S, w * S, h * S, near ? '#ffe4c4' : '#e6dcea', near ? '#d98f66' : '#8a7a98', 0.85);
      }
      // thin stratus at the horizon, lit from below, barely there
      for (const [u, v, w] of [[0.12, 0.435, 0.10], [0.36, 0.45, 0.12], [0.66, 0.44, 0.10], [0.9, 0.455, 0.09]]) {
        const g = ctx.createRadialGradient(u * S, v * S, 0, u * S, v * S, w * S);
        g.addColorStop(0, 'rgba(255,210,170,0.28)'); g.addColorStop(1, 'rgba(255,210,170,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(u * S, v * S, w * S, S * 0.006, 0, 0, Math.PI * 2); ctx.fill();
      }
      // a far shore to the left of the sun, flat and dark (Chad's ECP has one across the strait)
      ctx.fillStyle = 'rgba(40,60,80,0.8)'; ctx.fillRect(S * 0.05, S * 0.496, S * 0.11, S * 0.006);
    });
    // a night outside: black, and one neighbouring block's windows toward +z
    const skyNight = skyTex((ctx, S) => {
      ctx.fillStyle = '#0d0b16'; ctx.fillRect(0, 0, S, S);
      for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) {
        if (((r * 7 + c * 3) % 5) === 0) continue;                // not every flat is up
        const warm = ((r + c) % 4) !== 0;
        ctx.fillStyle = warm ? 'rgba(255,214,150,0.85)' : 'rgba(160,200,255,0.7)';
        ctx.fillRect(S * (0.19 + c * 0.014), S * (0.415 + r * 0.0085), S * 0.006, S * 0.0045);
      }
    });
    // a hot afternoon: blue to haze, cumulus, the sun high behind the camera, a faint estate all round
    const skyDay = skyTex((ctx, S) => {
      const g = ctx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#2a68d0'); g.addColorStop(0.28, '#6ea6e8'); g.addColorStop(0.47, '#c9ddf0');
      g.addColorStop(0.5, '#e6eef2'); g.addColorStop(0.505, '#7a9a6e'); g.addColorStop(1, '#3a5a34');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
      const sx = S * 0.25, sy = S * 0.2;
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, S * 0.2);
      glow.addColorStop(0, 'rgba(255,255,255,0.9)'); glow.addColorStop(0.2, 'rgba(255,250,230,0.35)'); glow.addColorStop(1, 'rgba(255,250,230,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(sx, sy, S * 0.2, 0, Math.PI * 2); ctx.fill();
      // distant blocks all round the horizon, pale in the haze, windows as dots
      for (let i = 0; i < 26; i++) {
        const u = (i * 0.0385 + (i % 3) * 0.008) % 1, w = 0.02 + (i % 4) * 0.008, h = 0.02 + ((i * 5) % 4) * 0.009;
        ctx.fillStyle = `rgba(${150 + (i % 3) * 12},${165 + (i % 2) * 10},${185},0.75)`;
        ctx.fillRect(u * S, (0.5 - h) * S, w * S, h * S);
        ctx.fillStyle = 'rgba(210,225,240,0.6)';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)
          ctx.fillRect((u + 0.003 + c * (w / 3)) * S, (0.5 - h + 0.004 + r * (h / 4)) * S, S * 0.003, S * 0.002);
      }
      // v6.8: fair-weather cumulus — small, scattered, a shaded base under a lit cap
      const rows = [[0.08, 0.31, 0.040, 0.017], [0.2, 0.25, 0.050, 0.021], [0.35, 0.33, 0.044, 0.017], [0.5, 0.28, 0.056, 0.023],
                    [0.63, 0.36, 0.038, 0.015], [0.76, 0.30, 0.050, 0.020], [0.9, 0.34, 0.044, 0.018], [0.44, 0.40, 0.034, 0.012],
                    [0.82, 0.41, 0.036, 0.012], [0.14, 0.39, 0.030, 0.011], [0.29, 0.42, 0.028, 0.010], [0.58, 0.43, 0.026, 0.009], [0.97, 0.38, 0.032, 0.012]];
      for (const [u, v, w, h] of rows) cloud(ctx, S, u * S, v * S, w * S, h * S, '#ffffff', '#c4ceda', 0.92);
    });
    const P1 = bubble(POCKET_Z[0], 18, skyEvening), P2 = bubble(POCKET_Z[1], 14, skyNight), P3 = bubble(POCKET_Z[2], 20, skyDay);
    P1.userData.p = 0; P2.userData.p = 1; P3.userData.p = 2;
    const sunP = [null, null, null], STAGED = !!(ctx.props && ctx.props.place && ctx.props.lawn);                    // (v35.0: the two that have a sun of their own; STAGED: they stand as real places, whose own shade lies in their light)
    // shared bits: a bench, a bin. The trees are the engine's kit (v6.15),
    // planted fog-free because a memory bubble stands forty metres out in
    // the world's midnight fog and must not be dimmed by it.
    const matBenchWood = std({ color: 0x8a5a36, roughness: 0.8 }), matBenchIron = std({ color: 0x2a2a2a, roughness: 0.6, metalness: 0.6 });
    const benchAt = (parent, x, z, ry) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
      for (const dy of [-0.16, 0, 0.16]) boxAt(g, 1.7, 0.035, 0.13, matBenchWood, 0, 0.46, dy);   // three slats
      for (const dy of [0.16, 0.30]) boxAt(g, 1.7, 0.12, 0.03, matBenchWood, 0, 0.62 + dy, -0.22);
      for (const dx of [-0.72, 0.72]) { boxAt(g, 0.06, 0.46, 0.42, matBenchIron, dx, 0.23, 0); boxAt(g, 0.06, 0.5, 0.05, matBenchIron, dx, 0.7, -0.22); }
      return g;
    };
    const binAt = (parent, x, z, mat) => cylAt(parent, 0.24, 0.22, 0.74, mat, x, 0.37, z, 12);

    /* POCKET ONE · EAST COAST PARK, EVENING (Chad). He faces -z at the leaf
       and the lens looks back past him toward +z: so +z is the sea — lawn,
       the jogging path, sand, water to the bubble's edge, two tankers on
       the horizon, the sun low over all of it. Casuarinas and coconut palms
       along the path, a bench, a bin, a lamp, a kite. Everything on the
       lawn keeps the leaf's spot (0, 0.04, 0) as it was. */
    {
      const lawnMat = nf(matGrass, { color: new THREE.Color(1.35, 1.5, 1.0) });
      const lawn = new THREE.Mesh(new THREE.CircleGeometry(18.6, 40), lawnMat);
      lawn.rotation.x = -Math.PI / 2; lawn.position.y = 0.02;
      P1.add(lawn);
      const pathMat = nf(matConcrete, { color: new THREE.Color(1.5, 1.45, 1.35) });
      boxAt(P1, 34, 0.06, 2.4, pathMat, 0, 0.03, 4.3);                          // the jogging path along the beach
      boxAt(P1, 34, 0.012, 0.09, std({ color: 0xf0e2a0, roughness: 0.9 }), 0, 0.062, 4.3);   // its centre line
      boxAt(P1, 9, 0.14, 0.24, pathMat, 0, 0.07, -2.0);                          // the kerb behind him
      boxAt(P1, 9, 0.10, 1.6, pathMat, 0, 0.05, -3.0);                           // and the cycling track
      const sand = mesh(P1, new THREE.PlaneGeometry(40, 6.4), std({ color: 0xc9b58c, roughness: 1 }), 0, 0.03, 8.7, -Math.PI / 2);
      sand.name = 'sand';
      // the sea: a canvas of streaks, scrolled slowly by pocketTick
      const seaCanvas = (() => { const s = 256, [c, ctx] = cnv(s);
        ctx.fillStyle = '#2b6d86'; ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(${120 + Math.random() * 60},${180 + Math.random() * 40},${200 + Math.random() * 40},${0.12 + Math.random() * 0.25})`;
          ctx.fillRect(Math.random() * s, Math.random() * s, 6 + Math.random() * 40, 1 + Math.random() * 2); }
        return c; })();
      const seaTex = srgb(new THREE.CanvasTexture(seaCanvas)); seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping; seaTex.repeat.set(8, 3);
      const seaMat = std({ map: seaTex, color: 0xffffff, roughness: 0.32, metalness: 0.08, emissive: 0x0a2a3a, emissiveIntensity: 0.6 });
      mesh(P1, new THREE.PlaneGeometry(44, 14), seaMat, 0, 0.04, 17.0, -Math.PI / 2);
      const foamMat = std({ color: 0xf4f8f6, roughness: 1, transparent: true, opacity: 0.55, depthWrite: false });
      for (const [z, w] of [[10.05, 30], [10.5, 26], [11.2, 22]]) mesh(P1, new THREE.PlaneGeometry(w, 0.14), foamMat, (z - 10) * 3, 0.046, z, -Math.PI / 2);
      const shipMat = std({ color: 0x2a2e36, roughness: 0.9 });
      for (const [x, z, s] of [[-5.5, 16.4, 1.0], [6.5, 15.6, 0.8], [1.5, 17.1, 0.6]]) {
        boxAt(P1, 2.2 * s, 0.32 * s, 0.4 * s, shipMat, x, 0.18 * s, z);
        boxAt(P1, 0.4 * s, 0.34 * s, 0.34 * s, shipMat, x + 0.7 * s, 0.5 * s, z);
      }
      /* v6.15: the trees along the path, and the one at the edge of frame.
         Five stood as blob casuarinas and three as fanned coconut palms;
         all nine spots are kept and planted from the kit instead, warm for
         the low sun and fog-free like everything in this bubble. */
      /* The nine spots MOVED with the models. The blob casuarinas and the
         fanned palms they replace were thin verticals and could stand in
         the sea view; a real tree's crown is about as wide as it is tall
         (measured on the four: 1.22, 1.13, 0.53 and 0.73 of its height),
         and at the old spots — five to nine metres in front of a lens that
         looks +z at the water — they closed the sky over the whole shot.
         So the park is planted along both BANKS and behind him, and the
         window to the sea, the sun and the path is left open. */
      treeStands.push(plantTrees(P1, [
        [-11.0, 2.5, 8.2], [-13.5, -1.5, 7.4], [-9.0, -4.5, 6.8], [-7.5, 1.0, 7.0],
        [11.5, 2.0, 8.6], [13.5, -2.0, 7.2], [9.5, -5.0, 6.6],
        [-4.5, -7.5, 7.8], [4.0, -8.0, 7.6],
        /* v6.17 — twelve more, thickening both banks and the lawn behind
           him. The window stays open: nothing inside |x| < 6.5 forward of
           z = 0, which is the lens's line to the sea, the sun and the path. */
        [-15.5, 3.5, 7.8], [-12.0, 6.0, 7.0], [-16.0, -5.0, 6.6], [-10.5, -9.0, 7.4],
        [15.5, 4.0, 7.6], [12.0, 6.5, 6.9], [16.5, -6.0, 7.2], [10.0, -9.5, 7.9],
        [-7.0, -12.0, 7.1], [0.5, -12.5, 8.0], [7.5, -12.0, 7.3], [-1.5, -15.5, 6.8],
      ].map(([x, z, h]) => ({ x, z, h })),
        { seed: 21, fog: false, tint: new THREE.Color(1.30, 1.16, 0.94), roughness: 0.92, lowKeep: 0.6 }));
      benchAt(P1, 3.4, 2.3, 0); benchAt(P1, -6.0, 2.5, 0);
      binAt(P1, 4.6, 2.7, std({ color: 0x2c6a3c, roughness: 0.8 }));
      const postMat = nf(matMetal, { color: new THREE.Color(0x8a8a8a) });
      mesh(P1, lampPostGeo, postMat, -2.2, 2.8, 3.3); mesh(P1, lampHeadGeo, nf(lampHeadMat, { emissiveIntensity: 0.6 }), -2.2, 5.7, 3.3);
      // a kite, high over the sand, on its line
      const kite = mesh(P1, new THREE.PlaneGeometry(0.9, 1.2), std({ color: 0xe0303a, side: THREE.DoubleSide }), 5.5, 9.5, 11.0, 0.4, 0.3, 0.6);
      kite.name = 'kite';
      mesh(P1, new THREE.CylinderGeometry(0.006, 0.006, 11.5, 4), std({ color: 0xdddddd }), 4.2, 5.0, 8.3, 0.25, 0, 0.12).userData.stays = 1;
      // the sun itself, a soft disc on the sky wall where the painting put it
      const sunTex = makeSoftDot('rgba(255,244,214,1)', 'rgba(255,190,120,0)');
      const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, fog: false, transparent: true, depthWrite: false }));
      sun.position.set(0, 1.55, 17.5); sun.scale.setScalar(5.5);
      P1.add(sun);
      /* (v35.0, R319: and the evening's: low over the water, everything on the lawn throws a long shade toward the lens) */
      if (ctx.props && ctx.props.sun) sunP[0] = ctx.props.sun(P1, { way: [-2.0, 2.9, 15.0], dark: 0.36, tall: 1.4, men: () => [boy], skip: () => STAGED, on: [{ at: [-7, 0.02, -6], u: [14, 0, 0], v: [0, 0, 9], px: 1536, edge: 0.03 }] });
      memLight(P1, 0xffc27a, 34.0, 60, 1.0, -2.0, 2.6, 15.0);   // the sun, low over the water
      memLight(P1, 0xb8c8ff, 30.0, 50, 1.0, 1.5, 9.0, -6.0);    // the sky, from behind the lens
      memLight(P1, 0xffd2a0, 5.0, 12, 1.4, 1.6, 1.3, -1.6);     // a warm bounce on his face and the leaf
      const seaDrift = seaTex;
      pocketTick = (sdt, t) => { seaDrift.offset.x += sdt * 0.012; seaDrift.offset.y = Math.sin(t * 0.35) * 0.004; kite.rotation.z = 0.6 + Math.sin(t * 1.3) * 0.12; };
    }
    /* POCKET TWO · THE STAIRWELL LANDING, NIGHT — an HDB landing as it is:
       plaster walls, the flight up on the right with its rail, a lift with
       its doors shut, letterboxes, a shoe rack with slippers, a bicycle
       against the wall, a notice board, a plant somebody keeps, the storey
       number, and one fluorescent tube gone green. The bear at (0.3, 0.02,
       -1.0) and the top step he starts on are where they were. */
    {
      const con = nf(matConcrete, { color: new THREE.Color(1.15, 1.15, 1.1) });
      const plaster = nf(matPlaster, { color: new THREE.Color(0.78, 0.76, 0.72) }), metal = nf(matMetal, { color: new THREE.Color(0x6a6a66) });
      boxAt(P2, 11, 0.04, 9, con, 0.5, 0.0, 0);                                  // the floor
      const joint = std({ color: 0x4a4740, roughness: 1 });
      for (const z of [-2.0, -0.5, 1.0, 2.5]) boxAt(P2, 11, 0.008, 0.02, joint, 0.5, 0.024, z);   // its expansion joints
      for (const x of [-2.0, 0.5, 3.0]) boxAt(P2, 0.02, 0.008, 9, joint, x, 0.024, 0);
      boxAt(P2, 11, 4.2, 0.24, plaster, 0.5, 2.1, -3.2);                         // the back wall
      boxAt(P2, 0.24, 4.2, 9, plaster, -3.5, 2.1, 0);                             // the left wall
      boxAt(P2, 0.24, 4.2, 9, plaster, 5.6, 2.1, 0);                              // the right wall, past the flight
      boxAt(P2, 11, 0.1, 9, nf(matPlaster, { color: new THREE.Color(0.7, 0.7, 0.7) }), 0.5, 4.1, 0);   // the ceiling, two storeys up the well
      boxAt(P2, 9, 1.0, 0.2, plaster, 0.5, 0.5, 3.1);                             // the parapet on the open side
      for (const dx of [-3.0, 3.6]) boxAt(P2, 0.3, 4.2, 0.3, plaster, dx, 2.1, 3.1);   // and its two columns
      boxAt(P2, 0.3, 0.7, 0.3, std({ color: 0x8a8070, roughness: 0.9 }), -1.0, 0.35, 1.9);   // a low stain-dark plinth by the parapet
      cylAt(P2, 0.05, 0.05, 3.6, metal, -1.6, 1.8, -3.02, 8);                    // the down-pipe
      /* the flight: a dog-leg. Eight steps rise toward +x along the back
         wall (run 0.28, rise 0.17 — each box runs to the flight's end so
         they stack solid), a half-landing, and the flight above comes back
         toward -x beside it, its underside sloping up to the floor above.
         He starts on the third step (TOP2, y 0.51). */
      const RUN = 0.28, RISE = 0.17, X0 = 2.05, XEND = X0 + 8 * RUN;
      for (let i = 0; i < 8; i++) { const x0 = X0 + i * RUN; boxAt(P2, XEND - x0 + 0.02, RISE, 2.0, con, (x0 + XEND) / 2, RISE / 2 + i * RISE, -2.2); }
      boxAt(P2, 5.6 - XEND, RISE, 4.0, con, (XEND + 5.6) / 2, 8 * RISE - RISE / 2, -1.2);        // the half-landing, full depth
      mesh(P2, new THREE.BoxGeometry(4.8, 0.24, 2.0), con, 2.3, 2.78, -0.2, 0, 0, -0.586);       // the flight above, rising back toward -x
      const rail = std({ color: 0x3a6a4a, roughness: 0.5, metalness: 0.5 });
      for (let i = 0; i < 8; i += 2) cylAt(P2, 0.02, 0.02, 0.9, rail, X0 + i * RUN + 0.14, RISE * (i + 1) + 0.45, -1.22, 6);   // balusters
      mesh(P2, new THREE.CylinderGeometry(0.03, 0.03, 2.0, 8), rail, X0 + 3 * RUN + 0.14, RISE * 4 + 0.9, -1.22, 0, 0, -(Math.PI / 2 - 0.545));   // the handrail, rising with them
      cylAt(P2, 0.02, 0.02, 0.9, rail, 5.0, 8 * RISE + 0.45, 0.3, 6);                                   // one on the half-landing's open edge
      // the lift: two shut doors, a call button, the indicator lit
      const doorMat = std({ color: 0x9a9a96, roughness: 0.32, metalness: 0.7 });
      for (const dx of [-0.24, 0.24]) boxAt(P2, 0.46, 2.1, 0.05, doorMat, -2.3 + dx, 1.05, -3.06);
      boxAt(P2, 1.1, 2.3, 0.04, std({ color: 0x5a5a58, roughness: 0.6 }), -2.3, 1.15, -3.075);
      boxAt(P2, 0.12, 0.05, 0.03, std({ color: 0xff3020, emissive: 0xff3020, emissiveIntensity: 1.6 }), -2.3, 2.34, -3.04);
      boxAt(P2, 0.08, 0.14, 0.03, std({ color: 0x222222 }), -1.62, 1.1, -3.06);
      // letterboxes, three rows of five, on the left wall
      const lbMat = std({ color: 0x8c8c88, roughness: 0.5, metalness: 0.5 }), slotMat2 = std({ color: 0x111111 });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
        boxAt(P2, 0.12, 0.13, 0.28, lbMat, -3.32, 1.16 + r * 0.15, -2.55 + c * 0.31).userData.stays = 1;
        boxAt(P2, 0.005, 0.02, 0.18, slotMat2, -3.255, 1.2 + r * 0.15, -2.55 + c * 0.31).userData.stays = 1;
      }
      // a shoe rack by the back wall, slippers on it and off it
      const rackMat = std({ color: 0x3a2a1c, roughness: 0.85 });
      for (const y of [0.16, 0.42, 0.68]) boxAt(P2, 0.82, 0.03, 0.3, rackMat, 0.6, y, -2.95);
      for (const dx of [-0.4, 0.4]) boxAt(P2, 0.03, 0.72, 0.3, rackMat, 0.6 + dx, 0.36, -2.95);
      const slipperCols = [0x2a4aa0, 0xd03030, 0x222222, 0xe0c070, 0x3a8a4a, 0xf0f0f0];
      let sl = 0;
      for (const [x, y, z, ry] of [[0.42, 0.19, -2.95, 0], [0.62, 0.19, -2.95, 0.1], [0.82, 0.45, -2.95, 0], [0.5, 0.71, -2.95, -0.1], [1.15, 0.012, -2.55, 0.5], [1.32, 0.012, -2.5, 0.4], [-0.25, 0.012, -2.7, 1.9]])
        boxAt(P2, 0.1, 0.025, 0.26, std({ color: slipperCols[sl++ % slipperCols.length], roughness: 0.9 }), x, y, z, ry);
      // the bicycle, leaning on the left wall
      const bikeMat = std({ color: 0x1c1c22, roughness: 0.5, metalness: 0.5 }), tyreMat = std({ color: 0x151515, roughness: 1 });
      const bike = new THREE.Group(); bike.userData.stays = 1; bike.position.set(-3.05, 0, 1.0); bike.rotation.z = 0.13; P2.add(bike);
      for (const dz of [-0.52, 0.52]) mesh(bike, new THREE.TorusGeometry(0.33, 0.025, 6, 22), tyreMat, 0, 0.33, dz, 0, Math.PI / 2, 0);
      mesh(bike, new THREE.BoxGeometry(0.03, 0.03, 0.95), bikeMat, 0, 0.55, 0, 0.2, 0, 0);
      mesh(bike, new THREE.BoxGeometry(0.03, 0.55, 0.03), bikeMat, 0, 0.6, 0.12, 0.35, 0, 0);
      mesh(bike, new THREE.BoxGeometry(0.03, 0.6, 0.03), bikeMat, 0, 0.6, -0.45, -0.3, 0, 0);
      boxAt(bike, 0.14, 0.04, 0.26, bikeMat, 0, 0.92, 0.1);                        // the seat
      mesh(bike, new THREE.BoxGeometry(0.5, 0.025, 0.025), bikeMat, 0, 0.95, -0.6);   // the handlebar
      // a notice board with three notices, the storey number, a plant
      boxAt(P2, 0.9, 0.7, 0.03, std({ color: 0x1e4a30, roughness: 0.9 }), 1.7, 1.75, -3.07);
      for (const [dx, dy, s] of [[-0.25, 0.1, 1], [0.15, 0.05, 1.2], [0.28, -0.2, 0.8]])
        boxAt(P2, 0.2 * s, 0.26 * s, 0.01, std({ color: 0xf0ece0, roughness: 1 }), 1.7 + dx, 1.75 + dy, -3.05);
      const numTex = (() => { const [c, ctx] = cnv(128); ctx.fillStyle = '#b9b3a4'; ctx.fillRect(0, 0, 128, 128);
        ctx.fillStyle = '#2a2a30'; ctx.font = 'bold 84px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('03', 64, 68); return srgb(new THREE.CanvasTexture(c)); })();
      mesh(P2, new THREE.PlaneGeometry(0.5, 0.5), std({ map: numTex, roughness: 1 }), 0.4, 2.2, -3.075);
      cylAt(P2, 0.18, 0.14, 0.32, std({ color: 0x9a5a3a, roughness: 0.9 }), -2.9, 0.16, 2.5, 10).userData.stays = 1;
      for (let i = 0; i < 5; i++) mesh(P2, new THREE.PlaneGeometry(0.34, 0.16), std({ color: 0x3a7a3a, side: THREE.DoubleSide }), -2.9, 0.45 + i * 0.06, 2.5, -0.5, i * 1.25, 0).userData.stays = 1;
      binAt(P2, -0.9, -2.6, metal);
      const litterMat = std({ color: 0xd8d0c0, roughness: 0.9, side: THREE.DoubleSide });
      for (const [lx, lz, ry] of [[-0.3, -1.9, 0.4], [0.9, -2.4, 1.9], [-1.4, -0.9, 2.6]])
        mesh(P2, new THREE.PlaneGeometry(0.16, 0.11), litterMat, lx, 0.024, lz, -Math.PI / 2, 0, ry);
      // grime where the wall meets the floor, and a conduit up to the tube
      boxAt(P2, 10.6, 0.5, 0.01, std({ color: 0x6a6458, roughness: 1, transparent: true, opacity: 0.5 }), 0.5, 0.25, -3.07);
      boxAt(P2, 0.03, 4.0, 0.03, metal, 0.2, 2.0, -3.06); boxAt(P2, 0.03, 0.03, 1.8, metal, 0.2, 4.03, -2.3);
      const tube = boxAt(P2, 1.2, 0.05, 0.08, new THREE.MeshBasicMaterial({ color: 0xd4ffe4, fog: false }), 0.2, 4.0, -1.4);
      tube.name = 'tube';
      boxAt(P2, 1.2, 0.05, 0.08, std({ color: 0x8a8a80 }), 3.6, 4.0, 0.6);       // a second tube, dead
      memLight(P2, 0xcfffdf, 5.0, 10, 1.5, 0.2, 3.85, -1.4);   // the tube
      memLight(P2, 0x6a8fb0, 0.9, 9, 1.8, 3.2, 1.6, 1.8);      // a cold spill from the stair above
      memLight(P2, 0xffd9a0, 1.6, 12, 1.6, 0.4, 2.2, 3.6);     // the lobby's warmth from the open side
    }
    /* POCKET THREE · AN HDB PLAYGROUND, DAY (Chad). The paved apron he
       walks along stays where the walk was written, the drain grate with
       it, and beyond the kerb is the rubber mat: a slide with a little
       roof, swings, a climbing dome, a seesaw, a sand pit; benches, a
       sign, rain trees; and two four-storey blocks with a void deck under
       them at the back of the bubble. The note at (0.62, 0.142, 0.02). */
    {
      const grassDay = nf(matGrass, { color: new THREE.Color(2.4, 2.7, 1.9) });
      const field = new THREE.Mesh(new THREE.CircleGeometry(20.6, 44), grassDay);
      field.rotation.x = -Math.PI / 2; field.position.y = 0.01;
      P3.add(field);
      const con = nf(matConcrete, { color: new THREE.Color(1.3, 1.28, 1.2) });
      boxAt(P3, 16, 0.12, 2.4, con, 0, 0.06, 0.7);                                // the apron
      boxAt(P3, 16, 0.14, 0.18, con, 0, 0.07, -0.55);                              // its kerb
      const matCanvas = (() => { const s = 256, [c, ctx] = cnv(s), n = 4, w = s / n;
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { ctx.fillStyle = ((x + y) % 2) ? '#c8622c' : '#ad4f22'; ctx.fillRect(x * w, y * w, w, w); }
        ctx.strokeStyle = '#7a3814'; ctx.lineWidth = 3; for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(i * w, 0); ctx.lineTo(i * w, s); ctx.moveTo(0, i * w); ctx.lineTo(s, i * w); ctx.stroke(); }
        return c; })();
      const matTex = srgb(new THREE.CanvasTexture(matCanvas)); matTex.wrapS = matTex.wrapT = THREE.RepeatWrapping; matTex.repeat.set(9, 4.5);
      mesh(P3, new THREE.PlaneGeometry(18, 9), std({ map: matTex, roughness: 0.95 }), 0, 0.03, -5.4, -Math.PI / 2);
      mesh(P3, new THREE.CircleGeometry(2.7, 24), std({ color: 0xd8c49a, roughness: 1 }), 3.2, 0.036, -4.4, -Math.PI / 2);   // the sand pit
      const red = std({ color: 0xc83a2a, roughness: 0.6 }), yellow = std({ color: 0xf2c230, roughness: 0.5 }), blue = std({ color: 0x2a5db0, roughness: 0.6 }), green = std({ color: 0x2f9a4a, roughness: 0.6 });
      const steel = std({ color: 0xd0d4d8, roughness: 0.35, metalness: 0.7 });
      // the slide: a platform on four posts under a little pyramid roof, the chute down toward +z, a ladder up from -z
      const slide = new THREE.Group(); slide.position.set(3.2, 0, -5.5); P3.add(slide);
      boxAt(slide, 1.3, 0.08, 1.3, blue, 0, 1.55, 0);
      for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) cylAt(slide, 0.05, 0.05, 2.9, red, dx, 1.45, dz, 8);
      mesh(slide, new THREE.ConeGeometry(1.15, 0.75, 4), green, 0, 3.15, 0, 0, Math.PI / 4, 0);
      for (const dx of [-0.6, 0.6]) boxAt(slide, 0.04, 0.5, 1.3, yellow, dx, 1.85, 0);       // side rails on the platform
      const chute = new THREE.Group(); chute.position.set(0, 0.93, 1.95); chute.rotation.x = 0.42; slide.add(chute);
      boxAt(chute, 0.7, 0.05, 3.0, yellow, 0, 0, 0);
      for (const dx of [-0.36, 0.36]) boxAt(chute, 0.04, 0.22, 3.0, yellow, dx, 0.1, 0);
      const ladder = new THREE.Group(); ladder.position.set(0, 0.8, -0.95); ladder.rotation.x = -0.35; slide.add(ladder);
      for (const dx of [-0.3, 0.3]) cylAt(ladder, 0.025, 0.025, 1.8, steel, dx, 0, 0, 6);
      for (let i = 0; i < 5; i++) mesh(ladder, new THREE.CylinderGeometry(0.02, 0.02, 0.6, 6), steel, 0, -0.7 + i * 0.35, 0, 0, 0, Math.PI / 2);
      // the swings: an A-frame, two seats on chains
      const sw = new THREE.Group(); sw.position.set(-4.2, 0, -5.6); P3.add(sw);
      mesh(sw, new THREE.CylinderGeometry(0.05, 0.05, 3.6, 8), red, 0, 2.4, 0, 0, 0, Math.PI / 2);
      for (const [dx, dz] of [[-1.7, -0.7], [-1.7, 0.7], [1.7, -0.7], [1.7, 0.7]]) mesh(sw, new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), red, dx, 1.2, dz * 0.5, Math.sign(dz) * 0.28, 0, 0);
      for (const sx of [-0.7, 0.7]) {
        boxAt(sw, 0.5, 0.04, 0.2, std({ color: 0x222222 }), sx, 0.55, 0);
        for (const cx of [-0.22, 0.22]) cylAt(sw, 0.01, 0.01, 1.85, steel, sx + cx, 1.47, 0, 5);
      }
      // the climbing dome: three rings and six meridians
      const dome = new THREE.Group(); dome.position.set(7.4, 0, -2.4); P3.add(dome);
      for (const [r, y] of [[1.5, 0.05], [1.3, 0.72], [0.78, 1.28]]) mesh(dome, new THREE.TorusGeometry(r, 0.03, 6, 28), steel, 0, y, 0, Math.PI / 2, 0, 0);
      for (let i = 0; i < 6; i++) mesh(dome, new THREE.TorusGeometry(1.5, 0.03, 6, 28, Math.PI), steel, 0, 0, 0, 0, i * Math.PI / 6, 0);
      // a seesaw
      const ss = new THREE.Group(); ss.position.set(-1.0, 0, -8.0); ss.rotation.y = 0.35; P3.add(ss);
      boxAt(ss, 0.36, 0.5, 0.36, blue, 0, 0.25, 0);
      const plank = new THREE.Group(); plank.position.y = 0.55; plank.rotation.z = 0.17; ss.add(plank);
      boxAt(plank, 2.9, 0.06, 0.3, yellow, 0, 0, 0);
      for (const dx of [-1.2, 1.2]) { boxAt(plank, 0.12, 0.05, 0.36, red, dx, 0.03, 0); cylAt(plank, 0.02, 0.02, 0.32, steel, dx - 0.25 * Math.sign(dx), 0.18, 0, 6); }
      // a spring rider, a bin, two benches, the sign, a covered walkway's edge
      const rider = new THREE.Group(); rider.position.set(0.8, 0, -3.0); P3.add(rider);
      cylAt(rider, 0.06, 0.06, 0.5, steel, 0, 0.25, 0, 8);
      mesh(rider, new THREE.SphereGeometry(0.3, 10, 8), green, 0, 0.7, 0); mesh(rider, new THREE.SphereGeometry(0.18, 8, 6), green, 0, 0.9, 0.3);
      benchAt(P3, -3.6, 2.6, Math.PI); benchAt(P3, 4.4, 2.6, Math.PI);
      binAt(P3, 6.0, 2.4, std({ color: 0x2c6a3c, roughness: 0.8 }));
      cylAt(P3, 0.04, 0.04, 2.0, steel, -6.6, 1.0, -0.9, 6);
      boxAt(P3, 0.9, 0.62, 0.03, std({ color: 0xf4f2ea, roughness: 1 }), -6.6, 1.75, -0.9);
      boxAt(P3, 0.9, 0.14, 0.035, green, -6.6, 1.99, -0.9);
      mesh(P3, lampPostGeo, nf(matMetal, { color: new THREE.Color(0x9a9a9a) }), -5.6, 2.8, -1.4);   // out of the middle of the tracking shot
      mesh(P3, lampHeadGeo, nf(lampHeadMat, { emissiveIntensity: 0.2 }), -5.6, 5.7, -1.4);
      /* rain trees, wide and bright (v6.15: the kit, in the noon white).
         The two that stood closest to the tracking shot are pushed out
         with them, for the reason pocket one's are: a real crown is as
         wide as the tree is tall. */
      /* v6.17: nine more round the playground's edge, still clear of the
         tracking shot along the apron (|x| < 7 near z = 0). */
      treeStands.push(plantTrees(P3, [[-10.5, -3.5, 1.35], [10.8, -6.2, 1.25], [-12.5, 10.5, 1.2], [12.8, 10.0, 1.3], [-15.5, 1.5, 1.1], STAGED ? [15.5, 6.6, 1.15] : [15.5, 2.0, 1.15],
                                      [-14.0, -8.0, 1.28], STAGED ? [15.5, -11.5, 1.18] : [14.5, -9.5, 1.18], [-17.5, 6.5, 1.22], [17.0, 7.0, 1.12],
                                      [-8.5, 14.0, 1.3], [8.0, 14.5, 1.24], [0.0, 16.5, 1.16],
                                      [-18.0, -3.0, 1.08], STAGED ? [24.0, -2.0, 1.26] : [18.5, -2.0, 1.26]]
        .map(([x, z, s]) => ({ x, z, h: 6.6 * s })),
        { seed: 31, fog: false, tint: new THREE.Color(1.22, 1.26, 1.10), roughness: 0.92, lowKeep: 0.6 }));
      // two blocks with a void deck under them, at the back and the right; windows as a repeating storey
      const winCanvas = (() => { const s = 256, [c, ctx] = cnv(s);
        ctx.fillStyle = '#e8dcc4'; ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#c7b99a'; ctx.fillRect(0, s * 0.82, s, s * 0.06);        // the storey line
        ctx.fillStyle = '#5a6a7e'; ctx.fillRect(s * 0.22, s * 0.2, s * 0.56, s * 0.48);   // the window
        ctx.fillStyle = '#f4f2ee'; ctx.fillRect(s * 0.22, s * 0.2, s * 0.56, s * 0.03); ctx.fillRect(s * 0.49, s * 0.2, s * 0.02, s * 0.48);
        ctx.fillStyle = '#9fb7c9'; ctx.fillRect(s * 0.24, s * 0.23, s * 0.24, s * 0.2);
        ctx.fillStyle = '#3a8a4a'; ctx.fillRect(s * 0.18, s * 0.68, s * 0.64, s * 0.05);   // a green sill band
        return c; })();
      const winTex = (rx, ry) => { const t = srgb(new THREE.CanvasTexture(winCanvas)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
      const blockMat = std({ color: 0xe8dcc4, roughness: 0.95 }), deckDark = std({ color: 0x2a2a30, roughness: 1 });
      const pillar = std({ color: 0xd8d0c0, roughness: 0.9 });
      // the long block behind the mat
      boxAt(P3, 16, 7.6, 2.5, blockMat, 0, 6.7, -12.2);
      mesh(P3, new THREE.PlaneGeometry(16, 7.6), std({ map: winTex(6, 3), roughness: 0.95 }), 0, 6.7, -10.93);
      boxAt(P3, 16, 0.5, 2.9, std({ color: 0xb8b0a0 }), 0, 10.7, -12.2);          // the parapet
      boxAt(P3, 16, 3.0, 0.2, deckDark, 0, 1.5, -13.3);                            // the void deck's back
      for (let i = 0; i < 7; i++) boxAt(P3, 0.45, 3.0, 0.45, pillar, -7.2 + i * 2.4, 1.5, -11.0);
      boxAt(P3, 16, 0.12, 2.6, con, 0, 0.06, -12.1);                               // its floor
      // the block on the right, side-on, its face toward -x
      boxAt(P3, 2.5, 7.6, 10, blockMat, 13.2, 6.7, -1.5);
      mesh(P3, new THREE.PlaneGeometry(10, 7.6), std({ map: winTex(4, 3), roughness: 0.95 }), 11.93, 6.7, -1.5, 0, -Math.PI / 2, 0);
      boxAt(P3, 2.9, 0.5, 10, std({ color: 0xb8b0a0 }), 13.2, 10.7, -1.5);
      for (let i = 0; i < 5; i++) boxAt(P3, 0.45, 3.0, 0.45, pillar, 12.0, 1.5, -5.5 + i * 2.0);
      boxAt(P3, 0.2, 3.0, 10, deckDark, 14.3, 1.5, -1.5);
      /* (v35.0, seam 128) the windows drawn on those two faces stand on them, each in the place and size it is drawn: aluminium frames, curtains and a room behind each; an air-conditioner under one here and there; the rain's pipes */
      if (ctx.props) ctx.props.mine(() => { const wall = std({ color: 0xf0eadb, roughness: 0.9 }), how = { kind: 'slide', panes: 3, fog: false, sill: 0.1, sky: [0x8fb6e2, 0xe9f1f8, 0x9a9486], paint: { wall, frame: std({ color: 0xdfe3e3, roughness: 0.4, metalness: 0.2 }) }, room: { lit: 0, day: 1.15, shine: 3.4, curtain: 0.7, cloth: [0xe6d3b0, 0x8fb0b8], walls: [0xe4dcc8, 0xc9d3cf] } }, A = [], B = [], U = [], V = [];
        for (let j = 0; j < 3; j++) { for (let i = 0; i < 6; i++) { const x = -8 + 16 / 6 * (i + 0.5), y = 2.9 + 7.6 / 3 * (j + 0.56); A.push([x, y, -10.86]); if ((i * 5 + j * 3) % 7 === 2) U.push([x + 0.95, y - 0.98, -10.72]); } for (let i = 0; i < 4; i++) { const z = -6.5 + 2.5 * (i + 0.5), y = 2.9 + 7.6 / 3 * (j + 0.56); B.push([11.86, y, z, -Math.PI / 2]); if ((i * 3 + j * 5) % 7 === 1) V.push([11.72, y - 0.98, z + 0.9, -Math.PI / 2]); } }
        ctx.props.put(P3, [1.54, 1.26, 0.2], A, 'window', how); ctx.props.put(P3, [1.45, 1.26, 0.2], B, 'window', how); ctx.props.put(P3, [0.8, 0.66, 0.36], [...U, ...V], 'aircon', { fog: false }); });
      /* THE SUN ON IT (v35.0, Chad's R319: "too bare and flat"): the slide, the swings, the dome, the trees and the boy throw their shades, over the apron he walks along and the mat beyond it, from where his own light for this noon stands */
      if (ctx.props && ctx.props.sun) sunP[2] = ctx.props.sun(P3, { way: STAGED ? [-6, 17, 8] : [5, 17, 8], dark: 0.44, tall: 1.4, men: () => [boy], skip: () => STAGED, trees: STAGED ? [] : [[4.3, 3.1, 5.2, 2.3], [-3.2, 3.5, 5.6, 2.5], [9.2, 3.6, 5.6, 2.6]], on: [{ at: [-8, 0.12, -0.55], u: [16, 0, 0], v: [0, 0, 2.45], px: 2048, edge: 0.004, soft: 0.16 }, { at: [-9, 0.03, -9.9], u: [18, 0, 0], v: [0, 0, 9.2], px: 2048, edge: 0.004, soft: 0.16 }] });
      memLight(P3, 0xfff2dc, 70.0, 80, 1.0, 5.0, 17.0, 8.0);    // the sun, high and behind the lens
      memLight(P3, 0x9fc4ff, 30.0, 60, 1.0, -6.0, 12.0, -6.0);  // the sky
      memLight(P3, 0xffe8c0, 5.0, 10, 1.4, -1.2, 1.4, 1.6);     // bounce off the apron onto him
    }

    /* THE THREE OF THEM AS REAL PLACES (30 Dec 2026, Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props, etc"). The first minute of the game was boxes: a green disc and two black ships, coloured cards for slippers, an orange sheet for a playground. Modelled from photographs of the park, of old lift lobbies and of estates' playgrounds
       (masters/up/ch1/first), each with its own light worked out once and laid on; on the same lines, so every shot, the leaf, the bear and the note are where they were. What each stands for is laid aside, never taken out: a file that does not come costs a nicer place, never the film. What none of his shots sees (the letterboxes, the bicycle, the plant, the kite) stays as it was */
    if (STAGED) {
      const PR = ctx.props, POCK = [P1, P2, P3], kids = POCK.map(p => p.children.slice()), REAL = [0, 0, 0], late = [[], [], []], show = (i, o) => { if (o) { o.visible = !!REAL[i]; late[i].push(o); } return o; };
      for (const p of [P1, P3]) for (const o of p.children) if (/^trees/.test(o.name)) o.position.y -= 0.19;      // (their roots end in a round ball, which stood on the grass)
      const lay = (i, key, how, stays) => PR.place(POCK[i], key, { light: [key + 'a'], shade: key + 's', env: key + 'env', fog: false, ...how, with: () => kids[i].filter(o => !o.isLight && !o.userData.stays && !stays.test(o.name)), then: () => { REAL[i] = 1; for (const o of late[i]) o.visible = true; } });
      /* the park: his evening's own colours in a photographed sky, a low sea with the sun's way on it, blades of grass round the leaf, bent under his feet */
      const SEA = new THREE.Group(); SEA.name = 'props:sea of the park'; SEA.rotation.y = Math.PI; P1.add(SEA); const parkSea = PR.sea(SEA, { y: -0.07, r: 138, top: 0x747a9c, low: 0xbd9c80, deep: 0x1f3841, crest: 0x4b6769, sun: [0.13, 0.10, -1], sunCol: 0xffb566, shore: -10.4, amp: 0.42 }); show(0, SEA);
      show(0, PR.dome(P1, { r: 146, y: 1.2, top: 0x969fc2, mid: 0xd8bcb0, low: 0xeed2a2, cloud: 0, sky: 'ph_sky2', sun: [0.02, 0.1, 1], lit: 0.58, raw: true }));
      const heel = [new THREE.Vector3(), new THREE.Vector3()], toe = [new THREE.Vector3(), new THREE.Vector3()], soles = () => { const F = boyFeet.filter(o => /Foot$/.test(o.name)), T = boyFeet.filter(o => /ToeBase$/.test(o.name)); return F.slice(0, 2).map((f, i) => { f.getWorldPosition(heel[i]); (T[i] || f).getWorldPosition(toe[i]); return [heel[i], toe[i]]; }); };
      show(0, PR.lawn(P1, { y: 0.02, seed: 21, sun: [-2.0, 2.9, 15.0], warm: [1.20, 1.0, 0.62], gain: 1.0, feet: soles, clear: [[0, 0.02, 0.085], [-0.55, 0.85, 0.09], [0.9, -0.35, 0.075]],
        areas: [{ x: [-0.46, 0.46], z: [-0.46, 0.48], n: 9800, h: 0.032, w: 0.0041, seg: 2, soft: 0.14 }, { x: [-0.95, 0.95], z: [-0.60, 1.30], n: 9600, h: 0.037, w: 0.0058, seg: 2, soft: 0.34, not: [-0.34, 0.34, -0.34, 0.36] }, { x: [-2.3, 2.6], z: [-1.1, 3.02], n: 12500, h: 0.040, w: 0.0095, seg: 1, soft: 0.8, not: [-0.62, 0.62, -0.28, 0.96] }, { x: [-5.5, 5.5], z: [-1.8, 3.04], n: 7200, h: 0.050, w: 0.0185, seg: 1, not: [-1.6, 1.8, -0.4, 2.3] }] }));
      lay(0, 'ph_1pk', { sun: [-2.0, 2.9, 15.0], gain: 0.95, power: 1.8, top: 1.8, lamp: 1 }, /^props:|^trees|^kite/);
      /* the landing: nothing but its own tube lights it */
      lay(1, 'ph_1st', { paints: { floor: [0.62, 0.70, 0.78], step: [0.80, 0.87, 1.0] }, sun: [0, 1, 0], gain: 0.74, power: 1.8, top: 1.7, lamp: 1 }, /^props:|^letterbox|^bicycle|^plant/);
      for (const [k, x, y, z, r] of [['ph_shoerack', 0.60, 0.02, -2.90, 0], ['ph_slides', 1.24, 0.02, -2.50, 0.5]]) { const q = PR.dress(P2, [[k, x, y, z, r, { soft: false }]]); if (q) q.then(R => { for (const m of (R || []).flat()) if (m) { show(1, m); PR.stood(m, { sun: [0, 1, 0], gain: 0.95, power: 1.8, env: 'ph_1stenv', up: [0.30, 0.34, 0.31], low: [0.10, 0.115, 0.105], vis: 0 }); } }); }
      /* the playground: its own sky, block 464 of the same estate across the road, the set of slides the estates have */
      show(2, PR.dome(P3, { r: 54, y: 1.2, top: 0x5f8fc6, mid: 0xa3c2de, low: 0xdfe6e8, cloud: 0.9, way: 0.44, sky: 'ph_sky1', sun: [-6, 17, 8], lit: 0.96 }));
      show(2, PR.lawn(P3, { y: 0.0, seed: 33, sun: [-6, 17, 8], warm: [1.08, 1.04, 0.86], gain: 1.55, dryness: 0.07, areas: [{ x: [-7.5, 7.5], z: [2.42, 5.4], n: 9000, h: 0.055, w: 0.016, seg: 1 }] }));
      if (PR.block) { const G = new THREE.Group(); G.name = 'props:block across'; P3.add(G); show(2, G); PR.block(G, { at: [9, 0, 45], turn: Math.PI, hour: { amb: [1.45, 1.5, 1.6], sun: 0, gain: 0.95, power: 1.6, top: 1.75 }, sun: [6, 17, -8] }); }
      lay(2, 'ph_1pl', { sun: [-6, 17, 8], gain: 0.95, power: 1.8, top: 1.9 }, /^props:|^trees|^dress:/);
      { const q = PR.dress(P3, [['ph_playset', 3.2, 0.03, -5.9, 0, { soft: false }]]); if (q) q.then(R => { for (const m of (R || []).flat()) if (m) { show(2, m); PR.stood(m, { sun: [-6, 17, 8], gain: 0.95, power: 1.8, env: 'ph_1plenv', up: [0.62, 0.68, 0.76], low: [0.34, 0.31, 0.28], vis: 1 }); } }); }
      /* one memory at a time (their skies are wider than their bubbles were, and one would stand in another); and while he remembers, the estate of tonight is not drawn: it would stand in the sea */
      const tick0 = pocketTick; pocketTick = (sdt, t) => { tick0(sdt, t); if (REAL[0] && parkSea) parkSea.tick(sdt); const z = ctx.camera.matrixWorld.elements[14] - MEM.z, i = z > -17 ? 0 : z > -54 ? 1 : 2; POCK.forEach((p, k) => { p.visible = k === i || !REAL[i]; }); };
      let shown = false, gone = null; const walk = (o) => { if (o === memRoot || o === proRoot) return; if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && (o.layers.mask & 1)) { o.layers.disable(0); gone.push(o); } for (const c of o.children) walk(c); };
      Object.defineProperty(memRoot, 'visible', { configurable: true, enumerable: true, get: () => shown, set: (v) => { v = !!v; if (v === shown) return; shown = v; if (v) { gone = []; walk(world); for (const c of ctx.scene ? ctx.scene.children : []) if (c !== world) c.traverse(o => { if (o.isPoints && (o.layers.mask & 1)) { o.layers.disable(0); gone.push(o); } }); }      /* (tonight's stars too) */ else { for (const o of gone || []) o.layers.enable(0); gone = null; } } });
    }

    /* THE THINGS HE FINDS. Each has two bodies: the one on the ground and
       an in-hand copy parented to his right hand bone, shown at the grab
       frame; restore() puts them back the way they were. The leaf is
       scaled to 11 cm — a birch leaf is four, and four vanishes in a 72°
       lens; the bear to 28 cm; the note is the real thing's size, folded. */
    const LEAF_SPIN = 0;                                             // v6.6: a trim on the hanging leaf's turn (renders)
    const LEAF_YAW = 0.15;                                           // v6.10: the flat leaf's turn on the palm, about its own normal (renders: 0 and 0.25 both rest on the hand, 0.5 takes the blade off it)
    const LEAF_AT = new THREE.Vector3(0, 0.04, 0);                  // P1 local, above the lawn's 0.02
    const BEAR_AT = new THREE.Vector3(0.3, 0.02, -1.0);             // P2 local
    const NOTE_AT = new THREE.Vector3(0.62, 0.142, 0.02);           // P3 local, on the grate
    const leafGround = new THREE.Group(), leafHand = new THREE.Group();
    leafGround.position.copy(LEAF_AT); P1.add(leafGround);
    const leafExtras = new THREE.Group(); P1.add(leafExtras);      // two more, not his
    const bearGround = new THREE.Group(), bearHand = new THREE.Group();
    bearGround.position.copy(BEAR_AT); P2.add(bearGround);
    const noteGround = new THREE.Group(), noteHand = new THREE.Group();
    noteGround.position.copy(NOTE_AT); P3.add(noteGround);
    leafHand.visible = bearHand.visible = noteHand.visible = false;
    // the folded five-dollar note: two hinged halves, each carrying half of the front
    const noteMat5 = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide });
    loadImageTexture('note5').then(tex => {
      if (!alive || !tex) return;
      noteMat5.map = tex; noteMat5.needsUpdate = true;
    }).catch(() => {});
    function foldedNote(hingeOpen = -0.42, flat = false) {
      const g = new THREE.Group();
      const half = (u0) => {
        const geo = new THREE.PlaneGeometry(0.066, 0.066);
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setX(i, u0 + uv.getX(i) * 0.5);
        return new THREE.Mesh(geo, noteMat5);
      };
      const a = half(0); a.rotation.x = -Math.PI / 2; a.position.set(0, 0, 0.033);
      const hinge = new THREE.Group(); hinge.rotation.x = hingeOpen;   // sprung a little open
      /* the far half is turned in its plane for the FOLDED note (its face
         meets the near half's through the hinge); an OPEN note's far half is
         the plain continuation — turned, it read upside down in the palm (v6.6) */
      const b = half(0.5); b.rotation.x = -Math.PI / 2; b.rotation.z = flat ? 0 : Math.PI; b.position.set(0, 0, -0.033);
      hinge.add(b);
      g.add(a, hinge);
      return g;
    }
    const noteFoldG = foldedNote(); noteFoldG.rotation.y = 0.35; noteFoldG.scale.setScalar(1.6); noteGround.add(noteFoldG);
    /* v6.6: in the hand it lies OPEN and FLAT on the palm (Chad: "flat facing
       up in his palm"): the fold group's normal is +y, a quarter turn about x
       points it out of the palm (the bone's +z), and its length runs down the fingers */
    /* v6.8: ONE FLAT PLANE (Chad: "5 dollar is totally mangled up" — the
       hinged halves each carried half the picture across their own width
       and stacked along the fingers, and the curled fingers pierced a note
       laid on the palm at z 0.010). The hand mesh, measured in the bone's
       frame (dbg-handmesh): the heel of the palm at z 0.020 (y 0.03), the
       curled fingertips at z 0.053 (y 0.125) — the note RESTS ON THEM, tilted
       19°, its length down the fingers, 4 mm clear. 138 x 66 mm, a shade
       over a real five, on a hand that measures 174 mm. */
    const noteFlatH = new THREE.Mesh(new THREE.PlaneGeometry(0.138, 0.066), noteMat5);
    noteFlatH.position.set(0.0, 0.082, 0.042); noteFlatH.rotation.set(0.33, 0, Math.PI / 2);
    noteHand.add(noteFlatH);
    // the leaf and the bear arrive over nothing — a missing download costs a prop, never the film
    const fitTo = (g, height) => {
      const box = new THREE.Box3().setFromObject(g);
      const size = box.getSize(new THREE.Vector3());
      const s = height / Math.max(size.y, 1e-6);
      g.scale.multiplyScalar(s);                   // MULTIPLY: a clone of a fitted scene is already scaled
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.y -= b2.min.y; g.position.x -= (b2.min.x + b2.max.x) / 2; g.position.z -= (b2.min.z + b2.max.z) / 2;
      return g;
    };
    assetBytes('leaf', true).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      gltf.scene.traverse(o => { if (o.isMesh) { o.material.side = THREE.DoubleSide; o.frustumCulled = false;
        if (o.material.map) { o.material.emissive.setScalar(0.35); o.material.emissiveMap = o.material.map; } o.material.needsUpdate = true; } });
      const mk = () => { const g = gltf.scene.clone(); g.rotation.x = -Math.PI / 2; g.scale.setScalar(2.2); return g; };
      const L = mk(); L.rotation.z = 0.6; L.position.y = 0.004; leafGround.add(L);
      const L2 = mk(); L2.rotation.z = 2.4; L2.position.set(-0.55, 0.04, 0.85); leafExtras.add(L2);
      const L3 = mk(); L3.rotation.z = -1.7; L3.position.set(0.9, 0.04, -0.35); L3.scale.setScalar(1.8); leafExtras.add(L3);
      /* in the hand: the bone's frame is nobody's guess — this pose was
         chosen from renders (docs/V6.4-PROLOGUE.md) */
      /* the hand bone's +y runs down the fingers (measured: 0.98 against the
         forearm-to-wrist line), so the props sit a few centimetres along it */
      /* v6.6: PINCHED AT THE FINGERTIPS, the blade hanging (Chad: "held like
         a normal person would"). The pick take carries its object palm-DOWN,
         so nothing can lie on the palm at the hand-up frame; a leaf held by
         its stem between the fingers, blade down, is how a person holds one
         up to look at it. Measured on the bone: +y runs down the fingers, +z
         is the palm, so world-down at that frame is mostly the bone's +x — the
         leaf's own length (+y) goes to +x and its face (+z) to +y, toward a
         lens beyond the fingertips. */
      /* v6.8: measured, not posed. The rig has NO finger bones (the hand is
         one rigid mesh in a spread claw), so the pinch is a fixed point in
         the bone's frame: the thumb tip at (0.054, 0.11, -0.03) and the index
         at (0.004, 0.15, 0.03) (dbg-handmesh, marker renders) — the stem goes
         between them, and the blade hangs on world-down as the hand holds
         it at the hero frame (12.8 s: hand +x = (-0.58, -0.81, -0.06), +y =
         (-0.11, 0.15, -0.98), +z = (0.80, -0.57, -0.18)), its face toward the
         lens beyond the fingertips. The leaf's own frame: length along +y
         from the stem at the origin, face +z. */
      const H = mk(); H.position.set(0.03, 0.135, -0.005);
      const ld = new THREE.Vector3(0.81, -0.15, 0.57).normalize();               // world down, in the hand's frame
      const lc = new THREE.Vector3(0.38, 0.88, 0.27);                            // toward the lens
      const ln = lc.sub(ld.clone().multiplyScalar(lc.dot(ld))).normalize();     // the face: toward the lens, square to the hang
      const lx = new THREE.Vector3().crossVectors(ld, ln);
      H.rotation.setFromRotationMatrix(new THREE.Matrix4().makeBasis(lx, ld, ln));
      H.rotateOnAxis(new THREE.Vector3(0, 1, 0), LEAF_SPIN);
      H.name = 'pinch';
      leafHand.add(H);
      /* v6.10: RESTING FLAT ON THE PALM for the close-up (Chad: "the leaf is
         resting on his palm ... flat facing up in his palm ... just close up
         of the palm") — the five's plane exactly: from the heel of the palm
         (y 0.03, z 0.020) to the curled fingertips (y 0.125, z 0.053) is a
         19° rise, so the stem sits at (0.012, 0.030, 0.024) and the blade runs
         down the fingers on rotation.x 0.33, 4 mm clear at both ends. The
         leaf's own frame: the stem at the origin, its length +y (0.11 m at
         this scale), its face +z, 0.9 mm thick — the GLB's quantized bounds
         at the node's 0.025 and mk()'s 2.2; the blade's centre is 13 mm off
         the stem's line, which the x puts back over the palm. A small turn
         about its own normal so it lies as a leaf lands, not as a ruler.
         Shown from the cut to the palm macro (10.6); the pinch carries the
         lift before it — the take holds its object palm-down there. */
      const HP = mk(); HP.name = 'palm'; HP.visible = false;
      HP.position.set(0.012, 0.030, 0.024); HP.rotation.set(0.33, 0, LEAF_YAW);
      leafHand.add(HP);
    }, () => {})).catch(() => {});
    assetBytes('teddy', true).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      gltf.scene.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false;
        if (o.material.map) { o.material.emissive.setScalar(0.18); o.material.emissiveMap = o.material.map; o.material.needsUpdate = true; } } });
      const B = fitTo(gltf.scene, 0.28);
      const lie = new THREE.Group(); lie.add(B);
      lie.rotation.set(0, 0.9, Math.PI * 0.46);      // on its side on the concrete, face to the wall
      lie.position.y = 0.13;
      bearGround.add(lie);
      const held = new THREE.Group(); held.add(fitTo(gltf.scene.clone(), 0.28));
      held.position.set(0.09, 0.06, 0.0); held.rotation.set(0.2, 0.0, 1.57);
      bearHand.add(held);
    }, () => {})).catch(() => {});

    /* THE BOY. Chad's young master, rigged, five Mixamo takes baked in
       (walk, alert, walkpick, look, pick). Sized and grounded from POSED
       BONES to a head JOINT of 1.24 m — a crown of about 1.42, a boy of ten
       or eleven (the v5.07 lesson: the top bone is the head joint, not the
       crown). Hidden in play; the film shows him, and only the film.

       He is POSED BY TIME, never played: every take is parked at the frame
       the film asks for (`boyPose`), so a seek, a skip and a one-frame-a-
       second box all land on the same picture — the engine's whole rule
       ("a scene is a description of where things ARE at time t") applied
       to an actor. The head look-at is laid on AFTER the pose, inside the
       same call, so the order of the engine's frame cannot undo it.     */
    const BOY_H = 1.24;
    const boy = new THREE.Group();
    boy.position.set(0, 0, 17); boy.rotation.y = Math.PI;   // the spawn, facing the block
    proRoot.add(boy);
    /* v6.6: a soft contact shadow at his feet — the memories are lit by
       point lights that cast none, and a boy with no shadow floats */
    const boyShadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20),
      new THREE.MeshBasicMaterial({ map: makeSoftDot('rgba(0,0,0,0.42)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false, fog: false }));
    boyShadow.rotation.x = -Math.PI / 2; boyShadow.position.y = 0.012; boyShadow.scale.set(0.8, 1.05, 1);
    boy.add(boyShadow);
    let boyMixer = null, boyActs = null, boyHead = null, boyHand = null, boyReady = false, boyS = 1;
    let boyG = null; const boyFeet = [];        // v6.6: the model root and its four foot joints, for grounding
    const _ft = new THREE.Vector3();
    const boyScale = () => boyS;
    /* v6.8: the head bone's FACE is not its +Z. Measured from the BIND pose
       (the inverse bind matrix, inverted): the bone's +Z points 30° BELOW
       the character's forward, so aiming +Z at a thing put his face 30°
       above it — a level paper read as a chin in the air, his own hand as a
       look past the lens, and the leaf at his feet as a look at the sky
       (Chad, v6.7: "head tracking totally broken"). `face` is forward in
       the bone's own frame, R_bind^T (0,0,1); `down`/`up`/`side` are the
       neck's range in radians, wide enough downward to look at his feet. */
    /* v6.9: `cone` is the NECK's range about its rest pose, in the parent
       bone's frame — the head may not turn further from the neck than a
       neck allows, however far the target is; a look set on a leaf at his
       feet while he still stands turns the head as far as a neck goes, and
       the rest of the way comes from the body bending (Chad: "his neck is
       bent and fixed in a static awkward position as his body moves").
       Infinity is off (the pass keeps v6.8's head exactly). `restQ` is the
       head's bind rotation relative to its parent; `mute` is for probes. */
    const boyLook = { target: null, w: 0, x: 0, y: 0, k: 0, face: new THREE.Vector3(0.011, 0.506, 0.862).normalize(), down: 1.25, up: 0.30, side: 1.2,
                      cone: Infinity, restQ: null, mute: false, bent: 0 };
    const _lh = new THREE.Vector3(), _ld = new THREE.Vector3(), _lm = new THREE.Matrix4(), _lq = new THREE.Quaternion(), _lpq = new THREE.Quaternion();
    const _qfix = new THREE.Quaternion(), _fz = new THREE.Vector3(0, 0, 1), _lc = new THREE.Quaternion();
    /* v6.11: THE WRIST TURNS (Chad: "why cant you make the palm facing up
       naturally"). None of his five takes holds a palm up at a standing
       height (dbg-takes: walk 0.71 up at hip height mid-swing, walkpick
       0.71 at the grab on the ground, pick 0.5 passing the body on the way
       down, alert and look never), so the turn is ADDED: a supination about
       the forearm's own axis — `ang` radians at k = 1, `split` of it on the
       forearm bone and the rest at the wrist, which is roughly what a real
       forearm does between the elbow and the hand, on a rig with no twist
       bone. It is ABSOLUTE, evaluated from the clip's own tracks on every
       call: the mixer stops WRITING a parked take's bones once two updates
       agree (PropertyMixer compares its two accumulators before setValue),
       so a relative twist laid on "whatever the bone holds" stacks up frame
       after frame — the first trial spun the wrist round three times. */
    /* v6.12: -3.02, not v6.11's -2.04 (Chad: "you actually need to rotate the
       arms inwards even more? Palm should be facing his face ... he is staring
       at the back of his palm"). -2.22 turns the palm at the SKY, which from
       his eyes is still the back of the hand; the roll has to carry on past it
       until the palm faces him. Measured against the direction from his hand
       to his eyes (dbg-palmface, the head bone + 11 cm): -2.04 scored 0.45,
       and the alignment climbs all the way to the half turn (0.91 at -3.14).
       -3.02 is a hair inside it, so the sign of the roll stays unambiguous. */
    const boyPalm = { k: 0, ang: -3.02, split: 0.75 };
    let boyFore = null; const palmIp = {};                                   // one interpolant per take per bone, made on first use
    const _pq1 = new THREE.Quaternion(), _pq2 = new THREE.Quaternion(), _ptw = new THREE.Quaternion(), _pY = new THREE.Vector3(0, 1, 0);
    function palmBase(n, t, bone, out) {
      const act = boyActs && boyActs[n]; if (!act) return null;
      const clip = act.getClip(), key = n + '|' + bone.name;
      if (palmIp[key] === undefined) { const trk = clip.tracks.find(tr => tr.name === bone.name + '.quaternion'); palmIp[key] = trk ? trk.createInterpolant() : null; }
      const ip = palmIp[key]; if (!ip) return null;
      ip.evaluate(Math.max(0, Math.min(clip.duration - 1e-4, t)));
      return out.fromArray(ip.resultBuffer);
    }
    function boyPalmApply(a, ta, b, tb, k) {
      if (!boyHand || !boyFore) return;
      for (const [bone, share] of [[boyFore, boyPalm.split], [boyHand, 1 - boyPalm.split]]) {
        const qa = palmBase(a, ta, bone, _pq1); if (!qa) continue;
        const qb = k > 0.001 && b ? palmBase(b, tb, bone, _pq2) : null;
        if (qb) qa.slerp(qb, k);
        bone.quaternion.copy(qa);
        if (boyPalm.k > 0) bone.quaternion.multiply(_ptw.setFromAxisAngle(_pY, boyPalm.ang * boyPalm.k * share));
      }
    }
    const LOOK_UP = new THREE.Vector3(0, 1, 0);
    /* v6.6: the look is ABSOLUTE. v6.4 added a yaw on top of the clip's and
       drove the pitch to a target, and it held only while the take kept the
       head still: the dumbfounded look-around turns the head itself, so the
       same additive yaw faced the paper at one frame and away from it a
       second later (measured: head +Z against the direction to the target,
       +0.53 x at 52.5 s, -0.41 at 53.5 with the target at +0.86). Now the
       head bone's +Z — its face, measured — is aimed at the target in world,
       yaw clamped to a neck's range about the BODY's facing, pitch capped
       low (Chad: his chin was too high), and the clip's pose is blended
       toward that aim by an eased weight. `x`/`y` are kept for probes. */
    function boyLookApply() {
      if (!boyHead) return;
      const T = boyLook.target;
      if (!T || boyLook.mute) { boyLook.k = 0; boyLook.x = boyLook.y = 0; boyLook.bent = 0; return; }   // a cut releases the head outright
      /* the weight is the TRACK's, ramped by cine time in lookAt() and the
         pass — not eased here by the wall clock, so a seek lands on the
         same head as playback (v6.4's rule for the whole actor) */
      boyLook.k = Math.max(0, Math.min(1, boyLook.w));
      if (boyLook.k < 0.002) { boyLook.x = boyLook.y = 0; return; }
      boyHead.updateWorldMatrix(true, false);
      boyHead.getWorldPosition(_lh);
      _ld.set(T.x - _lh.x, T.y - _lh.y, T.z - _lh.z);
      const flat = Math.max(0.05, Math.hypot(_ld.x, _ld.z));
      const pitch = THREE.MathUtils.clamp(Math.atan2(_ld.y, flat), -boyLook.down, boyLook.up);
      let dy = Math.atan2(_ld.x, _ld.z) - boy.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const yaw = boy.rotation.y + THREE.MathUtils.clamp(dy, -boyLook.side, boyLook.side);
      boyLook.x = pitch; boyLook.y = dy;
      _ld.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).add(_lh);
      _lm.lookAt(_ld, _lh, LOOK_UP);                  // an object's lookAt: +Z toward the target
      _lq.setFromRotationMatrix(_lm);
      _qfix.setFromUnitVectors(boyLook.face, _fz);    // v6.8: the bone's face onto +Z first, so the FACE lands on the aim
      _lq.multiply(_qfix);
      boyHead.parent.getWorldQuaternion(_lpq);
      _lq.premultiply(_lpq.invert());                 // world aim -> the bone's local frame
      /* v6.9: the neck's cone — the aim, now in the neck's own frame, may
         sit no further than `cone` from the head's rest rotation; beyond
         it the head goes as far as the cone and stops there */
      boyLook.bent = 0;
      if (boyLook.restQ && isFinite(boyLook.cone)) {
        const ang = boyLook.restQ.angleTo(_lq);
        boyLook.bent = ang;
        if (ang > boyLook.cone) { _lc.copy(boyLook.restQ).slerp(_lq, boyLook.cone / ang); _lq.copy(_lc); }
      }
      boyHead.quaternion.slerp(_lq, boyLook.k);
    }
    /* park `a` at time ta (and `b` at tb, blended by k); everything else off */
    function boyPose(a, ta, b, tb, k = 0) {
      if (!boyMixer || !boyActs) return;
      for (const [n, act] of Object.entries(boyActs)) {
        const use = n === a ? 1 - k : n === b ? k : 0;
        /* stop() unconditionally: a PAUSED action is not "running" but is
           still scheduled on the mixer at its old weight, and the first
           version of this asked isRunning() first — so the walk he arrived
           on never left the mix and every pick was half a walk (measured:
           the hand at 0.67 m at the grab frame, 0.16 once it was stopped) */
        if (use <= 0.001) { act.stop(); continue; }
        if (!act.isScheduled()) { act.reset(); act.play(); }
        act.paused = true;
        act.setEffectiveWeight(use);
        const d = act.getClip().duration, tt = n === a ? ta : tb;
        act.time = Math.max(0, Math.min(d - 1e-4, tt));
      }
      boyMixer.update(0);
      { const z = boy.position.z - MEM.z, p = memRoot.visible ? (Math.abs(z) < 15 ? 0 : Math.abs(z - POCKET_Z[2]) < 18 ? 2 : -1) : -1; boyShadow.visible = !(p >= 0 && sunP[p]); if (FARG) FARG.visible = !(memRoot.visible && ctx.camera && ctx.camera.matrixWorld.elements[12] < MEM.x + 16); }      // (v35.0: where the sun throws his own shade, the painted one under him goes: it lay a step before his feet)
      boyPalmApply(a, ta, b, tb, k);              // v6.11: the forearm and the hand, set absolutely, turned when a film asks
      /* v6.6: GROUNDED PER FRAME (Chad: "his feet sunken into the ground").
         He was grounded once, from the look take's frame 2.6; the pick take
         plants the toes 4.4 cm lower and the walk rolls them, so every other
         frame sank. Now the lowest foot joint is put on the group's floor,
         plus a sole's thickness, whatever the take is doing. */
      if (boyG && boyFeet.length) {
        boy.updateMatrixWorld(true);
        let low = Infinity;
        for (const f of boyFeet) { f.getWorldPosition(_ft); if (_ft.y < low) low = _ft.y; }
        if (isFinite(low)) boyG.position.y += (boy.position.y + 0.012) - low;
      }
      boyLookApply();
    }
    assetBytes('young').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      const NAMES = { Walking: 'walk', Alert: 'alert', Female_Walk_Pick_Put_In_Pocket: 'walkpick',
                      Look_Around_Dumbfounded: 'look', Male_Bend_Over_Pick_Up: 'pick' };
      if (gltf.animations && gltf.animations.length) {
        boyMixer = new THREE.AnimationMixer(g);
        const acts = {};
        for (const clip of gltf.animations) { const n = NAMES[clip.name]; if (n) acts[n] = boyMixer.clipAction(clip); }
        boyActs = acts;
        const st = acts.look || Object.values(acts)[0];
        if (st) { st.reset(); st.play(); st.paused = true; st.time = 2.6; boyMixer.update(0); }
      }
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let toe = Infinity, head = -Infinity, skinned = null;
      g.traverse(o => {
        if (o.isSkinnedMesh && !skinned) skinned = o;
        if (!o.isBone) return;
        o.getWorldPosition(v);
        if (/Toe|Foot/.test(o.name)) toe = Math.min(toe, v.y);
        if (HEAD_RE.test(o.name)) { head = Math.max(head, v.y); if (!boyHead) boyHead = o; }
        if (/RightHand$/.test(o.name) && !boyHand) boyHand = o;
        if (/RightForeArm$/.test(o.name) && !boyFore) boyFore = o;      // v6.11: the wrist turn's other half
        if (/Foot$|ToeBase$/.test(o.name)) boyFeet.push(o);
      });
      /* v6.9: the head's REST rotation relative to its parent, from the bind
         matrices (the same source as `face`): neck_bind^-1 * head_bind */
      if (skinned && boyHead && boyHead.parent && boyHead.parent.isBone) {
        const sk = skinned.skeleton, hi = sk.bones.indexOf(boyHead), ni = sk.bones.indexOf(boyHead.parent);
        if (hi >= 0 && ni >= 0) {
          const m = new THREE.Matrix4().copy(sk.boneInverses[ni]).multiply(new THREE.Matrix4().copy(sk.boneInverses[hi]).invert());
          const pos = new THREE.Vector3(), sc = new THREE.Vector3();
          boyLook.restQ = new THREE.Quaternion();
          m.decompose(pos, boyLook.restQ, sc);
        }
      }
      boyG = g;
      if (isFinite(toe) && head > toe) {
        boyS = BOY_H / (head - toe);
        g.scale.setScalar(boyS);
        g.position.y = -toe * boyS;
      }
      if (boyHand) {
        boyHand.add(leafHand, bearHand, noteHand);
        /* the hand bone's frame is in the rig's own units (centimetres under
           a 0.01 root, times his sizing), so the in-hand groups undo the
           bone's WORLD scale and everything inside them is in metres */
        boy.add(g); g.updateMatrixWorld(true);
        const ws = new THREE.Vector3(); boyHand.getWorldScale(ws);
        for (const h of [leafHand, bearHand, noteHand]) h.scale.setScalar(1 / Math.max(ws.x, 1e-6));
      }
      if (g.parent !== boy) boy.add(g);
      boyReady = true;
      redoShadows();
    }, () => { boyReady = true; })).catch(() => { boyReady = true; });

    /* THE NOTE THAT COMES TO HIM — chapter 1's own note art on the chapter's
       own material, so setNoteTexture() brightens it with the rest */
    const flyNote = new THREE.Mesh(noteGeo, noteMat);
    flyNote.visible = false;
    proRoot.add(flyNote);
    // a warm fill on his face for the close-up, motivated by the deck's fire
    const faceFill = new THREE.PointLight(0xffb070, 0, 5, 1.6);
    faceFill.position.set(-0.55, 1.55, 16.25);
    proRoot.add(faceFill);

    function filmReset() {
      memRoot.visible = proRoot.visible = false;
      for (const arr of memLights) for (const [L] of arr) L.intensity = 0;
      faceFill.intensity = 0;
      flyNote.visible = false;
      leafHand.visible = bearHand.visible = noteHand.visible = false;
      leafGround.visible = bearGround.visible = noteGround.visible = true;
      boyLook.target = null; boyLook.w = 0; boyLook.x = boyLook.y = 0; boyLook.cone = Infinity;
      boyPalm.k = 0;                                                       // v6.11
      slowMo = 1;
      boy.position.set(0, 0, 17); boy.rotation.y = Math.PI;
    }

