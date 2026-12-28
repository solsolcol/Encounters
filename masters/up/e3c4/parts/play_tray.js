    /* ============================================== THE TRAY SHOP, PLAYED (CP8, docs/V22.0-E3C4-PLAN.md §4.4)
       He comes in out of the run and the owner has tea on. The order is to sit at the counter — the stool's glow, or a
       press. Seated (the stool's own height, drawn up to the counter; his look his own through the stool's swing), the
       owner tells him what he has noticed and slides the tray across: three pieces on red velvet — CHAD'S lersi amulet
       at every triangle on a teak foot, CHAD'S Thao Wessuwan as a small red figure, and (v22.1, Chad's call) a naga
       crystal ball on a gilt lotus stand with CHAD'S naga coiled inside it. Each is pressed (or tapped), taken in his
       hand and ANSWERED, and every answer STAYS behind him:
         THE LERSI — the fans wind down and the clock's tick slows, incense smoke rises round the counter out of nothing,
           dry leaves come down out of the ceiling, the light goes amber, a deep OM under a forest at night; behind him
           the old hermit's face forms in the air of the shop, amber, two metres tall (cut out of the amulet itself).
         THAO WESSUWAN — four steps down the street, each one nearer and heavier, the lens and the cups shaking, the
           lamps swinging, dust out of the joists, the sun on the floor going out step by step; the light goes red-gold,
           and in the road outside the open front a giant stands — his legs like pillars, the rest of him above the shop.
         THE NAGA CRYSTAL BALL — the naga inside it wakes, teal, turning; then water all round, the room under it: light
           rippling over the floor, the walls and the ceiling, drops rising UPWARD past him, the light going teal, a long
           hiss; a jade serpent (the same scan) comes in off the street across the floor behind him and rears.
       The view is DRAWN ROUND to each as it comes, held while he speaks, and given back (e3c3's seated turn: the stool's
       swing re-aimed every frame through kit.pose('lying')). Each presence stays, fainter; the light goes back to the
       afternoon; the piece is set back on the velvet. Then the fourth piece, in faded red cloth, unwrapped by the owner;
       THE CLOCK STOPS mid-swing and with it everything — the fans, the smoke in the air, the flames, the dust in the sun;
       the street goes silent and the music under it; the three behind him brighten and go still, and the view is drawn
       round to them; a pressure in the ears; "Everything went quiet. Even them." — and the decision opens by itself.
       Every number eased on wall time (the v7.4 law); every beat cancelled by a reset or a second start (`run`). An
       experience is never resumed half-way (§8): a Continue lands with the piece back on the velvet. */
    const TS = { x: TSTOOL.x, z: TSTOOL.z - 0.18 };              // his eye, seated: the stool drawn up to the counter
    const T_SEAT = { lo: -0.95, hi: 0.55, span: 2.9, pitch: -0.42 };   // seated, the stool swings nearly all the way round
    /* (CP8, photographed on a phone: at the tray's pitch the owner's face sat under the stat bars for every word he
       said.) The view is drawn to whoever speaks: up to his face for his lines (T_OWN puts it a third of the way down a
       phone, under the objective box), down to the tray when a piece is to be taken, down to the open bundle as the
       decision opens (tDec(): the piece above a phone's decision panel) */
    const T_OWN = -0.08;
    /* (CP8, photographed: at −0.6 the open bundle sat at the middle of a phone's screen — under the top edge of the
       decision panel, which covers its lower 57 %. On an upright screen the eye goes down far enough to hold the piece in
       the top third, above the panel; on a wide one the panel sits low and the owner stays in the frame) */
    const tDec = () => (camera.aspect < 1 ? -0.9 : -0.6);
    const eyeYaw = (x, z) => Math.atan2(-(x - TS.x), -(z - TS.z));
    const eyePitch = (x, y, z) => Math.atan2(y - TSEAT.eye, Math.hypot(x - TS.x, z - TS.z));
    /* the shop's light, three times answered and once stopped (kit.daylight eases the afternoon into each and back; five
       stops each, as T_DAY has, so the sky through the front tweens rather than snaps) */
    /* (CP8, photographed on a phone twice: at hemi 0.42 / key 0.55 the room under the Lersi read as the plain afternoon —
       the shop's own warm plaster and teak hid a dim orange, where the red and the teal, each as strong as the day, were
       unmistakable. Amber is as strong as they are now, and GOLD where the giant's is red: an oil lamp in a forest) */
    const T_AMBER = { stops: [[0.00, '#e0a048'], [0.12, '#c4822e'], [0.35, '#8a5420'], [0.65, '#523014'], [1.00, '#2a1808']],
      bg: 0x6a4418, fog: [0x7a4c1a, 0.042], hemi: [0xffc060, 0x3a2008, 0.8], key: [0xffb040, 0.95, -3, 6, 8], fill: [0xd08a28, 0.3],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0xffc468, 0x3a2008, 0.82], vmKey: [0xffb048, 0.72] };
    const T_RED = { stops: [[0.00, '#ffa064'], [0.12, '#ec7a44'], [0.35, '#bc4c2c'], [0.65, '#7c2c1c'], [1.00, '#4c1810']],
      bg: 0x8c3a22, fog: [0x8c3a22, 0.014], hemi: [0xff9a6a, 0x4a1a0a, 0.78], key: [0xff7444, 0.92, -3, 6, 8], fill: [0xff6030, 0.26],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0xff9a6a, 0x4a1a0a, 0.82], vmKey: [0xff7444, 0.76] };
    const T_TEAL = { stops: [[0.00, '#7adcc8'], [0.12, '#4abcb0'], [0.35, '#2a8c8c'], [0.65, '#1a5c66'], [1.00, '#0a3040']],
      bg: 0x1a5c66, fog: [0x1a6670, 0.035], hemi: [0x8af0e0, 0x0a2a30, 0.62], key: [0x6ae0d0, 0.56, -3, 6, 8], fill: [0x40c0c0, 0.32],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0x8af0e0, 0x0a2a30, 0.7], vmKey: [0x6ae0d0, 0.56] };
    const T_STILL = { stops: [[0.00, '#c8c4bc'], [0.12, '#b8b4ac'], [0.35, '#9a9890'], [0.65, '#7a7872'], [1.00, '#5a5854']],
      bg: 0x9a968e, fog: [0x8a8680, 0.02], hemi: [0xe0ddd4, 0x2c2824, 0.6], key: [0xd8d4ca, 0.55, -3, 6, 8], fill: [0xb0b4c0, 0.2],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0xe0ddd4, 0x2c2824, 0.66], vmKey: [0xd8d4ca, 0.55] };
    const ORDER = ['lersi', 'wess', 'naga'];
    const SLOT = { lersi: -0.135, wess: 0, naga: 0.135 };      // across the tray, left to right as he sees it
    const tX = { run: 0, seated: false, on: '', trayIn: false, unknown: false, amber: 0, amberTo: 0, red: 0, redTo: 0, teal: 0, tealTo: 0,
                 silent: 0, silentTo: 0, tension: 0, fanTo: 1, tickTo: 1, sunK: 1, sunTo: 1, smokeK: 0, smokeTo: 0, leaves: 0,
                 caus: 0, causTo: 0, drops: 0, dropsTo: 0, lamp: 0, lampTo: 0, cupJ: 0, glow: 0, glowTo: 0, tea: 0, teaTo: 0,
                 dustT: 9, dustAmt: 0, shake: 0, shakeWas: { p: 0, r: 0 }, tray: { k: 0, to: 0, aside: 0, asideTo: 0 },
                 bundle: { on: false, t: 0, open: 0, openTo: 0 }, clasp: false, ut: 0 };

    /* ---- THE OWNER: the stand-in towkay (chapter 3's first owner, his own takes) behind his counter, facing the stool,
       his shoulders eased toward his body (chapter 3's armFix); a column so he is not walked through */
    tLive.owner = mkPerson('towkay', { parent: worldT, x: TOWN.x - TX, z: TOWN.z, ry: 0, height: 1.64, idle: 'Idle_9',
      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });
    solids.push(hidBox(0.5, 1.6, 0.5, TOWN.x - TX, 0.8, TOWN.z, worldT));
    /* v35.0 (R238 to R242): THE TOWKAY STANDS AND TURNS AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. He went from foot to foot by a sixth of a phone's picture as he spoke, and came round to the shelf all at once */
    if (ctx.lib) ctx.lib.people(THREE, { who: { towkay: { P: () => tLive.owner, not: ['play'], rock: true, seed: 31, leg: 0.5 } } });

    /* ---- THE STOOL'S GLOW: on the floor round his stool while it is the order (a press or a step into it sits him) */
    const tGlowW = tex(makeGlowTex(THREE, cnv, [255, 226, 170]));
    const zoneMat = new THREE.MeshBasicMaterial({ map: tGlowW, color: 0xffcf86, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); mats.push(zoneMat);
    const tZone = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), zoneMat);
    tZone.rotation.x = -Math.PI / 2; tZone.position.set(TSTOOL.x - TX, 0.02, TSTOOL.z); tZone.renderOrder = 4; tZone.visible = false; worldT.add(tZone);

    /* ---- THE TRAY: teak, its rim, red velvet; the three pieces in their places across it. It waits under the counter's
       back edge on the owner's side and is slid across to him on "Here. Hold them" */
    const mTrayTeak = M({ map: tex(makeTeak(THREE, cnv, 4183)), color: 0x6a4228, roughness: 0.4 });
    const mTrayVel = M({ color: 0x74101a, roughness: 0.95 });
    const trayG = new THREE.Group(); trayG.visible = false; worldT.add(trayG);
    box(TTRAY.w, 0.014, TTRAY.d, 0, 0.007, 0, mTrayTeak, trayG, false);
    box(TTRAY.w - 0.03, 0.006, TTRAY.d - 0.03, 0, 0.017, 0, mTrayVel, trayG, false);
    for (const s of [-1, 1]) {
      box(TTRAY.w, 0.026, 0.015, 0, 0.013, s * (TTRAY.d / 2 - 0.0075), mTrayTeak, trayG, false);
      box(0.015, 0.026, TTRAY.d - 0.03, s * (TTRAY.w / 2 - 0.0075), 0.013, 0, mTrayTeak, trayG, false);
    }
    const PAD_Y = 0.02;                                          // the velvet's top
    const pcG = {};
    for (const k of ORDER) { const g = new THREE.Group(); g.position.set(SLOT[k], PAD_Y, 0); trayG.add(g); pcG[k] = g; }
    box(0.046, 0.01, 0.028, 0, 0.005, -0.004, mTrayTeak, pcG.lersi, false);     // the Lersi's foot, a teak block it stands in

    /* ---- THE NAGA CRYSTAL BALL (v22.1, Chad: "Instead of a naga on the tray, replace that naga with a naga crystal
       ball, the naga model can still appear as special effect"). A ball of pale sea-green crystal, 5.2 cm across, on a
       small gilt lotus stand, and inside it CHAD'S naga coiled on itself with its head raised, pale as the etching in a
       crystal — the way such a ball is kept (แก้วพญานาค, the naga's crystal). The glass is DRAWN, never lit: two painted
       matcaps (its body, then its skin laid on additively), unlit and untoned, so no light is added, and no refraction
       pass (that would draw the whole shop a second time on a phone). In his hands the naga inside wakes — teal,
       brighter, turning slowly, a glow at its heart — and the serpent that comes in off the street behind him is the
       same scan, six metres long. He lifts the ball off its stand; the stand stays on the velvet. */
    const BALL_R = 0.026, BALL_K = 1.22;                         // the coiled naga inside: 1.22 of the ball's radius across
    const BALL_SIT = 0.0137 + Math.sqrt(BALL_R * BALL_R - 0.0135 * 0.0135);   // resting on the cup's rim (its radius 13.5 mm, its height 13.7)
    const tBallBody = tex(makeCrystalBodyT(THREE, cnv)), tBallSkin = tex(makeCrystalSkinT(THREE, cnv)), tBallCore = tex(makeGlowTex(THREE, cnv, [255, 255, 255]));
    const ballGeo = new THREE.SphereGeometry(1, 64, 48);
    const lotusGeo = new THREE.LatheGeometry([[0.0001, 0], [0.0165, 0], [0.0172, 0.0012], [0.0168, 0.0026], [0.0135, 0.0036], [0.0085, 0.0048], [0.0072, 0.0068],
      [0.0082, 0.0086], [0.0115, 0.0108], [0.0138, 0.0128], [0.0142, 0.0136], [0.0128, 0.0139]].map(([r, y]) => new THREE.Vector2(r, y)), 40);
    const petalGeo = new THREE.SphereGeometry(1, 12, 8);
    owned.push({ dispose: () => { ballGeo.dispose(); lotusGeo.dispose(); petalGeo.dispose(); } });
    function crystalBall(r) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(ballGeo, new THREE.MeshMatcapMaterial({ matcap: tBallBody, transparent: true, opacity: 0.74, depthWrite: false, fog: false, toneMapped: false }));
      const skin = new THREE.Mesh(ballGeo, new THREE.MeshMatcapMaterial({ matcap: tBallSkin, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
      const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: tBallCore, color: 0x6affd2, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
      body.scale.setScalar(r); skin.scale.setScalar(r);
      core.scale.setScalar(r * 2.2); core.visible = false;
      // drawn in this order, none writing depth: the body, then the naga inside adding its light over it, its heart, the skin
      body.renderOrder = 60; core.renderOrder = 62; skin.renderOrder = 63;
      for (const m of [body, skin]) { m.castShadow = false; m.receiveShadow = false; }
      mats.push(body.material, skin.material, core.material);
      const inner = new THREE.Group(); g.add(body, inner, core, skin);
      return { g, body, skin, core, inner, r, nm: null, U: null, face: 0, spin: 0 };
    }
    // the stand, on the velvet at the naga's place: a round foot, a neck, a cup, and ten petals round it leaning out
    const ballStand = new THREE.Group(); ballStand.position.set(SLOT.naga, PAD_Y, 0); trayG.add(ballStand);
    { const cup = new THREE.Mesh(lotusGeo, matGold); cup.castShadow = false; cup.receiveShadow = true; ballStand.add(cup);
      const pet = new THREE.InstancedMesh(petalGeo, matGold, 10), M4 = new THREE.Matrix4(), A = new THREE.Matrix4();
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        A.makeRotationY(a); M4.copy(A).multiply(new THREE.Matrix4().makeTranslation(0.0104, 0.0112, 0))
          .multiply(new THREE.Matrix4().makeRotationZ(-0.62)).multiply(new THREE.Matrix4().makeScale(0.0058, 0.0094, 0.0022));
        pet.setMatrixAt(i, M4);
      }
      pet.instanceMatrix.needsUpdate = true; pet.computeBoundingSphere(); pet.castShadow = false; pet.receiveShadow = true; ballStand.add(pet); }
    const ballTray = crystalBall(BALL_R); ballTray.g.position.y = BALL_SIT; pcG.naga.add(ballTray.g);
    const trayPlace = () => {
      const e = smooth(tX.tray.k), a = smooth(tX.tray.aside);
      trayG.position.set(TTRAY.x + 0.40 * a, TCNT.top, TCNT.z - 0.17 + (TTRAY.z - (TCNT.z - 0.17)) * e);
      trayG.visible = tX.tray.k > 0.001 || tX.trayIn;
    };
    trayPlace();

    /* ---- EACH PIECE IN HIS HAND: its own copy (its own materials, so it can be lit from within as it answers), hung in
       the arm's frame at the Yin locket's place (CP5e: chosen from photographs), each at the size a piece is held at.
       HOLD_T is for a probe (stage.trayTry) */
    const HOLD_T = {
      lersi: { pos: [0.018, 0.012, -0.19], tilt: -0.25, s: 0.085 },
      wess:  { pos: [0.02, -0.004, -0.205], tilt: -0.18, s: 0.06 },
      naga:  { pos: [0.02, -0.006, -0.2], tilt: -0.42, s: 0.052 }     // (v22.1: the crystal ball, built a unit across: 5.2 cm, the size it is on the velvet)
    };
    const PIECE_GLOW = { lersi: 0xffb060, wess: 0xff6a3a, naga: 0x6af0c8 };
    const heldG = {}, heldModel = {}, heldMats = { lersi: [], wess: [], naga: [] }, heldHalo = {};
    for (const k of ORDER) {
      const g = new THREE.Group(); g.visible = false; heldG[k] = g;
      const m = new THREE.Group(); m.scale.setScalar(HOLD_T[k].s); g.add(m); heldModel[k] = m;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlowW, color: PIECE_GLOW[k], transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); mats.push(sp.material);   // depth-tested: the piece hides it where it stands
      sp.renderOrder = 49; sp.position.set(0, 0, -0.02); sp.scale.setScalar(0.12); g.add(sp); heldHalo[k] = sp;
    }
    const ballHeld = crystalBall(0.5); heldModel.naga.add(ballHeld.g);   // the ball in his hands (its naga lands with the scan)
    owned.push({ dispose: () => { for (const k of ORDER) if (kit && kit.holding && kit.holding() === heldG[k]) kit.hold(null); } });
    function glowMats(root, color, k) {
      root.traverse(q => {
        if (!q.isMesh) return;
        q.castShadow = false; q.receiveShadow = false;
        q.material = (Array.isArray(q.material) ? q.material : [q.material]).map(mt => {
          if (!mt || !mt.emissive) return mt;
          const c = mt.clone(); c.emissive.set(color); c.emissiveIntensity = 0; c.emissiveMap = c.map || null;
          heldMats[k].push(c); mats.push(c); return c;
        });
        if (q.material.length === 1) q.material = q.material[0];
      });
    }
    /* (CP8, photographed: hung at the Yin locket's place, each piece sat on his knuckles under a hand whose pose cannot
       close on it — a figure standing on the back of his fingers.) Now he takes each between his joined palms, the
       anjali kit.pray holds — the way a sacred piece is held to be felt — and it rises out of his fingertips, its face to
       him. CLASP is for a probe (stage.trayTry). */
    const CLASP = { lersi: { lift: 0.05, ahead: 0 }, wess: { lift: 0.065, ahead: 0 }, naga: { lift: 0.105, ahead: 0 }, y: -0.27 };   // (v22.1: the ball rides above his fingertips, never between his palms)
    function pieceShow(k, where) {
      pcG[k].visible = where !== 'hand';
      heldG[k].visible = where === 'hand';
      if (!kit || !kit.hold) return;
      if (where === 'hand') {
        if (kit.pray) { kit.pray(true, { secs: 0.7, y: CLASP.y }); tX.clasp = true; }
        kit.hold(heldG[k], { clasp: true, lift: CLASP[k].lift, ahead: CLASP[k].ahead });
      } else {
        if (kit.holding && kit.holding() === heldG[k]) kit.hold(null);
        if (tX.clasp && kit.pray) { kit.pray(false, { secs: 0.7 }); tX.clasp = false; }
      }
    }

    /* ---- THE PRESENCES: each one a scan drawn as a translucent figure in TWO passes (the Yin ghost's: its depth first,
       then its colour on that depth only, so its near side hides its far side — one figure, never its back blended
       through its front), unlit, its own map tinted; a halo of painted light behind it. Unlit and additive: no light, so
       the light count never changes (v15.1). They stand where they formed and stay, fainter, until the clock stops. */
    const LFACE = { x: -0.45, y: 1.85, z: -1.9, h: 2.1 };        // the hermit's face, behind him, in the air of the shop (local)
    const GIANT = { x: 0.3, z: 12.4, h: 11 };                     // the giant, in the road outside the open front
    const NAGA_END = { x: 0.85, z: -2.55, len: 6.8 };             // where the serpent's head comes to rest, 2.6 m behind him
    const PRES = {};
    for (const [k, rest, ph] of [['lersi', 0.3, 0.0], ['wess', 0.28, 1.7], ['naga', 0.3, 3.1]]) {
      const g = new THREE.Group(); g.visible = false; worldT.add(g);
      PRES[k] = { g, inner: null, mats: [], k: 0, to: 0, rest, ph, t: 0, ready: false, frozen: false, halo: null, haloPeak: 0, slide: null };
    }
    function ghostify(root, color, peak, list) {
      const pres = [];
      root.traverse(q => {
        if (!q.isMesh) return;
        const col = new THREE.MeshBasicMaterial({ map: (q.material && q.material.map) || null, color, transparent: true, opacity: 0,
          depthWrite: false, depthFunc: THREE.LessEqualDepth, fog: false });
        col.userData.peak = peak; mats.push(col); list.push(col);
        q.material = col; q.renderOrder = 41; q.castShadow = false; q.receiveShadow = false;
        const pre = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true, opacity: 1,
          polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }); mats.push(pre);   // a hair behind: its colour always passes it
        const pm = new THREE.Mesh(q.geometry, pre); pm.renderOrder = 40;
        pm.position.copy(q.position); pm.quaternion.copy(q.quaternion); pm.scale.copy(q.scale); pres.push([q.parent, pm]);
      });
      for (const [par, pm] of pres) par.add(pm);
    }
    function presHalo(P, color, size, peak, x, y, z) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tGlowW, color, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
      mats.push(m.material); m.renderOrder = 882; m.position.set(x, y, z); m.visible = false; worldT.add(m);   // after the spectres: hidden behind each, round it
      P.halo = m; P.haloPeak = peak;
    }
    /* (CP8, photographed: tinted flat and blended whole, the three read as pale stains — the hermit's face a cream blob
       with its features washed out, the giant a pair of legs under the shop's lintel.) Each is drawn now as a SPECTRE:
       its own map tinted, brightest at its edges (a rim — the surface turning away from the eye glows, the surface
       facing it lets the room through), unlit and untoned, so its colour is the one chosen. And they are VISIONS,
       drawn over the room as the Hanuman's was (CP7): the depth is cleared once the shop is drawn (`clearer`), then
       their own depth is laid, so each hides its own far side and the nearer of two hides the farther, and the shop's
       walls hide none of them — the giant is seen whole past the lintel, eleven metres tall in the road. */
    const presOver = new THREE.Group(); presOver.visible = false; worldT.add(presOver);
    { const cm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, transparent: true }); mats.push(cm);
      const clearer = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), cm);
      clearer.renderOrder = 879; clearer.frustumCulled = false; clearer.onBeforeRender = (r) => r.clearDepth(); presOver.add(clearer); }
    const L_LERSI = { tint: 0xffb064, rim: 0xffd890, pow: 1.9, body: 0.85, base: 0.42, rimA: 0.78, peak: 0.95 };
    const L_WESS  = { tint: 0xff8a66, rim: 0xff5a36, pow: 2.3, body: 0.9, base: 0.42, rimA: 0.7, peak: 0.85 };
    const L_NAGA  = { tint: 0x86ffd6, rim: 0xa8fff0, pow: 2.1, body: 0.9, base: 0.4, rimA: 0.72, peak: 0.85 };
    function spectral(root, L, list) {
      const pres = [];
      root.traverse(q => {
        if (!q.isMesh) return;
        const col = new THREE.MeshBasicMaterial({ map: (q.material && q.material.map) || null, color: L.tint, transparent: true, opacity: 0,
          depthWrite: false, depthFunc: THREE.LessEqualDepth, fog: false, toneMapped: false });
        const U = { uRim: { value: new THREE.Color(L.rim) }, uRimPow: { value: L.pow }, uBody: { value: L.body }, uBase: { value: L.base }, uRimA: { value: L.rimA } };
        col.onBeforeCompile = (sh) => {
          Object.assign(sh.uniforms, U);
          sh.vertexShader = 'varying vec3 vSpN;\nvarying vec3 vSpV;\n' + sh.vertexShader.replace('#include <project_vertex>',
            '#include <project_vertex>\n  vSpN = normalize(normalMatrix * normal);\n  vSpV = -mvPosition.xyz;');
          sh.fragmentShader = 'uniform vec3 uRim;\nuniform float uRimPow;\nuniform float uBody;\nuniform float uBase;\nuniform float uRimA;\nvarying vec3 vSpN;\nvarying vec3 vSpV;\n' +
            sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  float spF = pow(1.0 - abs(dot(normalize(vSpN), normalize(vSpV))), uRimPow);\n' +
              '  diffuseColor.rgb = diffuseColor.rgb * uBody + uRim * spF;\n  diffuseColor.a = clamp(diffuseColor.a * (uBase + uRimA * spF), 0.0, 1.0);');
        };
        col.customProgramCacheKey = () => 'e3c4spectral';
        col.userData.peak = L.peak; mats.push(col); list.push(col);
        q.material = col; q.renderOrder = 881; q.castShadow = false; q.receiveShadow = false;
        const pre = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true, opacity: 1,
          polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }); mats.push(pre);   // a hair behind: its colour always passes it
        const pm = new THREE.Mesh(q.geometry, pre); pm.renderOrder = 880;
        pm.position.copy(q.position); pm.quaternion.copy(q.quaternion); pm.scale.copy(q.scale); pres.push([q.parent, pm]);
      });
      for (const [par, pm] of pres) par.add(pm);
    }
    /* the hermit's FACE, cut out of the amulet's own light cut at run time: the front of its middle (every triangle in
       front of the backplate, inside the face's box — measured off the file, masters/v22.0/cp8), two metres tall, amber,
       with a thin additive shell over it */
    function lersiFace(lo) {
      let src = null; lo.scene.traverse(m => { if (m.isMesh && !src) src = m; });
      if (!src) return;
      const g = src.geometry, P = g.attributes.position, U = g.attributes.uv, I = g.index;
      const nT = (I ? I.count : P.count) / 3, keep = [];
      for (let t = 0; t < nT; t++) {
        const a = I ? I.getX(3 * t) : 3 * t, b = I ? I.getX(3 * t + 1) : 3 * t + 1, c = I ? I.getX(3 * t + 2) : 3 * t + 2;
        const cx = (P.getX(a) + P.getX(b) + P.getX(c)) / 3, cy = (P.getY(a) + P.getY(b) + P.getY(c)) / 3, cz = (P.getZ(a) + P.getZ(b) + P.getZ(c)) / 3;
        if (cz > 0.01 && Math.abs(cx) < 0.44 && cy > -0.75 && cy < 0.5) keep.push(a, b, c);
      }
      if (keep.length < 300) { console.warn('e3c4: the lersi face cut is empty', keep.length); return; }
      const N = g.attributes.normal;
      const pos = new Float32Array(keep.length * 3), uv = new Float32Array(keep.length * 2), nrm = new Float32Array(keep.length * 3);
      keep.forEach((v, j) => { pos[3 * j] = P.getX(v); pos[3 * j + 1] = P.getY(v); pos[3 * j + 2] = P.getZ(v); if (U) { uv[2 * j] = U.getX(v); uv[2 * j + 1] = U.getY(v); }
                               if (N) { nrm[3 * j] = N.getX(v); nrm[3 * j + 1] = N.getY(v); nrm[3 * j + 2] = N.getZ(v); } });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (U) geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      if (N) geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); else geo.computeVertexNormals();
      geo.computeBoundingSphere(); owned.push({ dispose: () => geo.dispose() });
      const Pz = PRES.lersi, s = LFACE.h / 1.25;
      const inner = new THREE.Group(); inner.scale.setScalar(s); inner.position.y = 0.125 * s; Pz.g.add(inner); Pz.inner = inner; Pz.s0 = s;
      const face = new THREE.Mesh(geo, src.material); inner.add(face);
      spectral(face, L_LERSI, Pz.mats);
      Pz.g.position.set(LFACE.x, LFACE.y, LFACE.z); Pz.g.rotation.y = Math.PI;
      presHalo(Pz, 0xffa040, 3.6, 0.32, LFACE.x, LFACE.y + 0.1, LFACE.z + 0.25);   // (v22.3: behind the face as seen from his seat — it was 0.25 m in front)
      Pz.ready = true;
    }
    /* the naga laid flat: it was baked for a stair (v16.7: its body rises 32° toward its tail), so turned back about x by
       that slope it lies along the floor with its head still rearing; grounded on its own lowest point (measured off
       its vertices, never its box, which a turned box overstates) */
    const NAGA_FLAT = -0.575;
    function nagaFlat(src) {
      const w = new THREE.Group(), m = src.clone(true); w.add(m); m.rotation.x = NAGA_FLAT;
      w.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m, true);
      m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, 0);
      return { w, m, bb, len: bb.max.z - bb.min.z };
    }
    /* CHAD'S naga COILED, for inside the crystal ball (v22.1): the scan laid flat, then every vertex carried onto a flat
       spiral that tightens toward the head — a point s along the body lands s along the spiral (its arc length tabled),
       each cross-section turned with the spiral's own heading, its height kept and lifted a little as it winds in — so
       the tail lies outside, the coils inside it, and the head rears up out of the middle. Bent once, at load, from the
       scan's own triangles; returned a unit across, centred, with the turn that faces its head to +z (toward him). */
    const COIL = { turns: 1.6, k: 0.6, rise: 0.06, n: 720 };
    function nagaCoil(src) {
      const t = nagaFlat(src); t.w.updateMatrixWorld(true);
      const L = t.len, z0 = t.bb.min.z, TH = COIL.turns * Math.PI * 2, N = COIL.n, K = COIL.k;
      const arc = new Float64Array(N + 1);
      for (let i = 1; i <= N; i++) { const u = (i - 0.5) / N; arc[i] = arc[i - 1] + Math.hypot((1 - K * u) * TH, K) / N; }
      const R0 = L / arc[N];
      const uAt = (sv) => { const a = sv * arc[N]; let lo = 0, hi = N;
        while (hi - lo > 1) { const md = (lo + hi) >> 1; if (arc[md] < a) lo = md; else hi = md; }
        return (lo + (a - arc[lo]) / Math.max(1e-12, arc[hi] - arc[lo])) / N; };
      const parts = []; let map = null;
      t.m.traverse(q => { if (q.isMesh) { parts.push(q); if (!map && q.material && q.material.map) map = q.material.map; } });
      let nv = 0, ni = 0;
      for (const q of parts) { const G = q.geometry; nv += G.attributes.position.count; ni += G.index ? G.index.count : G.attributes.position.count; }
      const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
      const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
      const v = new THREE.Vector3(), nn = new THREE.Vector3(), nmx = new THREE.Matrix3();
      let o = 0, oi = 0;
      for (const q of parts) {
        const G = q.geometry, P = G.attributes.position, Nm = G.attributes.normal, U = G.attributes.uv, I = G.index;
        nmx.getNormalMatrix(q.matrixWorld);
        for (let i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i).applyMatrix4(q.matrixWorld);
          const u = uAt(Math.min(1, Math.max(0, (v.z - z0) / L))), th = TH * u, R = R0 * (1 - K * u), c = Math.cos(th), sn = Math.sin(th);
          const ph = Math.atan2(-R0 * K * c - R * TH * sn, -R0 * K * sn + R * TH * c), cp = Math.cos(ph), sp = Math.sin(ph), j = o + i;
          pos[3 * j] = R * c + v.x * cp; pos[3 * j + 1] = v.y + COIL.rise * L * u; pos[3 * j + 2] = R * sn - v.x * sp;
          if (Nm) { nn.fromBufferAttribute(Nm, i).applyMatrix3(nmx).normalize();
                    nrm[3 * j] = nn.x * cp + nn.z * sp; nrm[3 * j + 1] = nn.y; nrm[3 * j + 2] = -nn.x * sp + nn.z * cp; }
          if (U) { uv[2 * j] = U.getX(i); uv[2 * j + 1] = U.getY(i); }
        }
        if (I) for (let jj = 0; jj < I.count; jj++) idx[oi + jj] = I.getX(jj) + o; else for (let jj = 0; jj < P.count; jj++) idx[oi + jj] = o + jj;
        oi += I ? I.count : P.count; o += P.count;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingBox();
      const bb = geo.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
      const ext = Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);
      geo.translate(-cx, -cy, -cz); geo.scale(1 / ext, 1 / ext, 1 / ext); geo.computeBoundingSphere();
      const th1 = TH, R1 = R0 * (1 - K);
      const face = -Math.atan2(-R0 * K * Math.cos(th1) - R1 * TH * Math.sin(th1), -R0 * K * Math.sin(th1) + R1 * TH * Math.cos(th1));
      return { geo, map, face };
    }
    /* the naga inside the glass: its own map read as LIGHT (its scales as brightness, never their colour), brightest at
       its edges, added over the ball's body — a white etching on the velvet, teal and alive in his hands */
    function crystalNaga(B, coil, k) {
      const U = { uTint: { value: new THREE.Color(0xc4dcd8) }, uRim: { value: new THREE.Color(0xe8fffa) } };
      const m = new THREE.MeshBasicMaterial({ map: coil.map || null, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false, toneMapped: false });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.vertexShader = 'varying vec3 vCbN;\nvarying vec3 vCbV;\n' + sh.vertexShader.replace('#include <project_vertex>',
          '#include <project_vertex>\n  vCbN = normalize(normalMatrix * normal);\n  vCbV = -mvPosition.xyz;');
        sh.fragmentShader = 'uniform vec3 uTint;\nuniform vec3 uRim;\nvarying vec3 vCbN;\nvarying vec3 vCbV;\n' +
          sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n' +
            '  float cbL = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));\n' +
            '  float cbF = pow(1.0 - abs(dot(normalize(vCbN), normalize(vCbV))), 1.7);\n' +
            '  diffuseColor.rgb = uTint * (0.25 + 0.9 * cbL) + uRim * cbF;\n  diffuseColor.a *= 0.28 + 0.95 * cbF;');
      };
      m.customProgramCacheKey = () => 'e3c4crystalnaga';
      mats.push(m);
      const mesh = new THREE.Mesh(coil.geo, m); mesh.renderOrder = 61; mesh.castShadow = false; mesh.receiveShadow = false;
      mesh.scale.setScalar(k * B.r); B.inner.add(mesh);
      B.inner.rotation.y = coil.face; B.face = coil.face; B.nm = m; B.U = U;
    }
    /* every frame: the glass takes the room's light (it is painted, so it is told — the afternoon, the amber, the red,
       the teal, the stillness), and the naga inside wakes by `g` in his hands, turning slowly with a glow at its heart;
       once it has answered, the ball on the velvet keeps a little of it */
    const _bt = new THREE.Color(), _btA = new THREE.Color(1.0, 0.82, 0.6), _btR = new THREE.Color(1.0, 0.7, 0.6),
          _btT = new THREE.Color(0.62, 1.0, 0.94), _btS = new THREE.Color(0.8, 0.8, 0.8);
    const _bnW = new THREE.Color(0xc4dcd8), _bnT = new THREE.Color(0x58ffd0), _brW = new THREE.Color(0xe8fffa), _brT = new THREE.Color(0xa8fff0);
    function ballTick(wdt, g) {
      const frozen = !!tLive.frozen, after = held.has('naga');
      _bt.setRGB(1, 1, 1).lerp(_btA, 0.7 * tX.amber).lerp(_btR, 0.7 * tX.red).lerp(_btT, 0.75 * tX.teal);
      if (frozen) _bt.lerp(_btS, 0.6);
      const beat = 0.8 + 0.2 * Math.sin(tLive.t * 3.0);
      for (const B of [ballTray, ballHeld]) {
        const live = B === ballHeld ? g : (after ? 0.3 : 0);
        B.body.material.color.copy(_bt).multiplyScalar(0.94 + 0.45 * live);
        B.skin.material.color.copy(_bt);
        const co = B === ballHeld ? 0.7 * g * beat : 0.16 * live;
        B.core.visible = co > 0.004; B.core.material.opacity = co;
        if (!B.nm) continue;
        B.U.uTint.value.copy(_bnW).lerp(_bnT, Math.min(1, live * 1.5));
        B.U.uRim.value.copy(_brW).lerp(_brT, Math.min(1, live * 1.5));
        B.nm.opacity = 0.38 + 0.6 * live * (B === ballHeld ? beat : 1);
        if (!frozen) B.spin += wdt * (B === ballHeld ? 0.55 * g : 0.12 * live);
        B.inner.rotation.y = B.face + (B === ballHeld ? B.spin : 0.3 * Math.sin(B.spin * 2.4));
      }
      if (!frozen) ballHeld.g.position.y = 0.06 * g * Math.sin(tLive.t * 1.5);   // (a unit across: 3 mm of float as it answers)
    }

    /* the pieces' models: every one a clone of one parse (v15.0), the tray's and his hand's and the presence's */
    const L_S = 0.066;                                            // the Lersi on its foot: 6.6 cm (its file is 1.0 unit tall, centred)
    Promise.all([parseOnce('lersiamulet'), parseOnce('lersiamuletlod')]).then(([hd, lo]) => {
      if (!alive) return;
      let mat = null; hd.scene.traverse(m => { if (m.isMesh && !mat) mat = m.material; });
      /* (v24.30) the yin amulet's lift, AMULET_LIFT (above): 0.25 of the room on the tray, 0.125 between his palms (the
         held copy's material is a clone of this one, glowMats) */
      if (mat) { mat.envMapIntensity = AMULET_LIFT; for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) if (mat[k]) mat[k].anisotropy = 8; }
      const lod = new THREE.LOD();
      for (const [src, d] of [[hd.scene, 0], [lo.scene, 1.4]]) {
        const m = src.clone(true); m.scale.setScalar(L_S); m.position.y = 0.01 + L_S / 2;
        m.traverse(q => { if (!q.isMesh) return; q.castShadow = false; q.receiveShadow = true; if (d > 0 && mat) q.material = mat; });
        lod.addLevel(m, d);
      }
      pcG.lersi.add(lod);
      const h = hd.scene.clone(true); glowMats(h, PIECE_GLOW.lersi, 'lersi'); heldModel.lersi.add(h);
      lersiFace(lo);
    }).catch(err => { console.warn('the lersi amulet failed to load', err); ctx.loadFail && ctx.loadFail('lersiamulet', err); });
    const W_S = 0.07;                                             // the Thao Wessuwan on the velvet: 13 cm (its file 1.9 units, feet on 0)
    parseOnce('wessred').then(gl => {
      if (!alive) return;
      const m = gl.scene.clone(true); m.scale.setScalar(W_S);
      m.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = true; } });
      pcG.wess.add(m);
      const h = gl.scene.clone(true); h.position.y = -0.951; glowMats(h, PIECE_GLOW.wess, 'wess'); heldModel.wess.add(h);   // held by its middle
      // THE GIANT: the same figure, eleven metres, red-gold, in the road
      const Pz = PRES.wess, gi = gl.scene.clone(true), s = GIANT.h / 1.902;
      gi.scale.setScalar(s); Pz.g.add(gi); Pz.inner = gi;
      spectral(gi, L_WESS, Pz.mats);
      Pz.g.position.set(GIANT.x, 0, GIANT.z); Pz.g.rotation.y = Math.PI;
      presHalo(Pz, 0xff5a2a, 11, 0.22, GIANT.x, 3.2, GIANT.z + 1.6);   // (v22.3: behind him, out in the road — it was 1.6 m in front)
      Pz.ready = true;
    }).catch(err => { console.warn('wessred failed to load', err); ctx.loadFail && ctx.loadFail('wessred', err); });
    parseOnce('naga').then(gl => {
      if (!alive) return;
      // INSIDE THE CRYSTAL BALL (v22.1): the scan coiled once and shared by the ball on the velvet and the ball in his
      // hands, each with its own material so each can be lit as it is
      const coil = nagaCoil(gl.scene); owned.push({ dispose: () => coil.geo.dispose() });
      crystalNaga(ballTray, coil, BALL_K); crystalNaga(ballHeld, coil, BALL_K);
      // THE SERPENT: 6.8 m, its head front on its group's origin, turned to come at him; jade
      const Pz = PRES.naga, n = nagaFlat(gl.scene);
      n.m.position.z = -n.bb.max.z;
      n.w.scale.setScalar(NAGA_END.len / n.len);
      const inner = new THREE.Group(); inner.rotation.y = Math.PI; inner.add(n.w); Pz.g.add(inner); Pz.inner = inner;
      spectral(n.m, L_NAGA, Pz.mats);
      Pz.g.position.set(NAGA_END.x, 0, NAGA_END.z);
      presHalo(Pz, 0x30ffc0, 4.2, 0.2, NAGA_END.x, 1.5, NAGA_END.z + 0.6);
      Pz.ready = true;
    }).catch(err => { console.warn('naga failed to load', err); ctx.loadFail && ctx.loadFail('naga', err); });
    function presShow(k, how, now) {
      const P = PRES[k];
      P.to = how === 'rest' ? P.rest : how === 'bright' ? 0.62 : how ? 1 : 0;
      if (now) P.k = P.to;
    }

    /* ---- WHAT EACH ANSWER DOES TO THE ROOM (built once; each driven from tPlayTick by its own number) */
    const tfx = new THREE.Group(); worldT.add(tfx);
    // THE CAUSTICS (the naga): light rippling over the floor, the walls and the ceiling — two layers of one drawn cell
    // pattern (tileable), in metres on every surface so a wall's cells are a floor's, drifting two ways
    const cTexA = tex(makeCausticT(THREE, cnv)), cTexB = tex(cTexA.clone()); cTexB.needsUpdate = true; cTexB.repeat.set(1.37, 1.37);
    const causMats = [], causMeshes = [];
    { const TW = TSHOP.x1 - TSHOP.x0, TD = TSHOP.z1 - TSHOP.z0, TH = TSHOP.H, cz = (TSHOP.z0 + TSHOP.z1) / 2;
      const plane = (w, h, x, y, z, rx, ry, map, ceilingOnly) => {
        const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.6, uv.getY(i) * h / 1.6);
        const m = new THREE.MeshBasicMaterial({ map, color: 0x5affe0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
          fog: false, toneMapped: false }); m.userData.ceil = !!ceilingOnly; mats.push(m); causMats.push(m);
        const p = new THREE.Mesh(geo, m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0, 'YXZ'); p.renderOrder = 3; p.visible = false; tfx.add(p); causMeshes.push(p);
      };
      for (const map of [cTexA, cTexB]) {
        plane(TW, TD, 0, 0.016, cz, -Math.PI / 2, 0, map);
        plane(TW, TD, 0, TH - 0.035, cz, Math.PI / 2, 0, map, true);
        plane(TD, TH, TSHOP.x0 + 0.012, TH / 2, cz, 0, Math.PI / 2, map);
        plane(TD, TH, TSHOP.x1 - 0.012, TH / 2, cz, 0, -Math.PI / 2, map);
        plane(TW, TH, 0, TH / 2, TSHOP.z0 + 0.012, 0, 0, map);
      } }
    // THE DROPS (the naga): rising past him from the floor to the ceiling
    const NDROP = LOW ? 60 : 110, dropSeed = [];
    for (let i = 0; i < NDROP; i++) { const a = hash(i, 201) * Math.PI * 2, rr = 0.45 + hash(i, 203) * 2.6;
      dropSeed.push([TS.x - TX + Math.cos(a) * rr, TS.z + Math.sin(a) * rr, hash(i, 207), 0.3 + hash(i, 209) * 0.5, hash(i, 211) * 6.28]); }
    const dropGeo = new THREE.BufferGeometry(); dropGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NDROP * 3), 3));
    const dropMat = new THREE.PointsMaterial({ map: tGlowW, color: 0xa8fff0, size: 0.04, sizeAttenuation: true, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(dropMat);
    const dropsP = new THREE.Points(dropGeo, dropMat); dropsP.frustumCulled = false; dropsP.visible = false; tfx.add(dropsP);
    // THE DUST (the giant's steps): out of the joists, falling through the light
    const NDUST = LOW ? 90 : 170, dustSeed = [];
    for (let i = 0; i < NDUST; i++) dustSeed.push([-2.6 + hash(i, 221) * 5.2, -7.6 + hash(i, 223) * 6.4, 0.45 + hash(i, 227) * 0.8, hash(i, 229) * 6.28]);
    const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NDUST * 3), 3));
    const dustMat = new THREE.PointsMaterial({ map: tGlowW, color: 0xe6dccb, size: 0.026, sizeAttenuation: true, transparent: true, opacity: 0,
      depthWrite: false, fog: false }); mats.push(dustMat);
    const dustP = new THREE.Points(dustGeo, dustMat); dustP.frustumCulled = false; dustP.visible = false; tfx.add(dustP);
    // THE LEAVES (the Lersi): dry leaves out of the ceiling, falling with a flutter, lying where they land a while
    const leafMat = M({ map: tex(makeMLeaf(THREE, cnv)), color: 0xc89a5a, roughness: 0.85, alphaTest: 0.4, side: THREE.DoubleSide });
    const leafGeo = new THREE.PlaneGeometry(0.075, 0.075);
    const leaves = [];
    for (let i = 0; i < 28; i++) { const m = new THREE.Mesh(leafGeo, leafMat); m.visible = false; m.castShadow = false; tfx.add(m);
      leaves.push({ m, on: false, x: 0, y: 0, z: 0, vy: 0, ph: 0, landY: 0, life: 0 }); }
    let leafNext = 0, leafN = 0;
    // THE SMOKE (the Lersi): incense rising round the counter where there is no incense
    const lsmoke = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.2), new THREE.MeshBasicMaterial({ map: tLive.tSmoke, color: 0xdccfb8, transparent: true,
        opacity: 0, depthWrite: false, fog: false })); mats.push(m.material); m.visible = false; m.renderOrder = 5; tfx.add(m);
      const a = (i / 12) * Math.PI * 2 + hash(i, 233);
      lsmoke.push({ m, x: TS.x - TX + Math.cos(a) * (0.9 + hash(i, 235) * 1.3), z: TS.z - 0.3 + Math.sin(a) * (0.7 + hash(i, 237) * 1.2), ph: hash(i, 239) });
    }
    // THE STEAM off the two cups
    const steam = [];
    for (let i = 0; i < 4; i++) {
      const c = tLive.cups[i >> 1]; if (!c) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.2), new THREE.MeshBasicMaterial({ map: tLive.tSmoke, color: 0xf2ece2, transparent: true,
        opacity: 0, depthWrite: false, fog: false })); mats.push(m.material); m.renderOrder = 5; m.visible = false; tfx.add(m);
      steam.push({ m, x: c.cup.position.x, z: c.cup.position.z, ph: i * 0.5, cup: i >> 1 });
    }

    /* ---- THE FOURTH PIECE: a bundle in faded red cloth (four flaps folded over a takrut — a rolled lead sheet scratched
       with script, bound in red string, the owner's own tag on it: "?"). It comes up from behind the counter's back edge,
       is set down before him where the tray was, and opens */
    const bundleG = new THREE.Group(); bundleG.visible = false; worldT.add(bundleG);
    const mCloth = M({ map: tex(makeOldCloth(THREE, cnv)), roughness: 0.95, side: THREE.DoubleSide });
    const B_W = 0.17;
    { const base = new THREE.Mesh(new THREE.PlaneGeometry(B_W, B_W), mCloth); base.rotation.x = -Math.PI / 2; base.position.y = 0.002; bundleG.add(base); }
    const flaps = [];
    for (let i = 0; i < 4; i++) {
      const hinge = new THREE.Group(); hinge.rotation.y = i * Math.PI / 2; bundleG.add(hinge);
      const piv = new THREE.Group(); piv.position.set(0, 0.003 + i * 0.0015, B_W / 2); hinge.add(piv);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(B_W, B_W * 0.56), mCloth); f.rotation.x = -Math.PI / 2; f.position.z = B_W * 0.28; piv.add(f);
      flaps.push({ piv, shut: -(Math.PI - 0.42 + i * 0.05) });
    }
    { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.078, 16, 1), M({ map: tex(makeTakrutT(THREE, cnv)), color: 0x9a968e, roughness: 0.55, metalness: 0.45 }));
      tk.rotation.z = Math.PI / 2; tk.position.set(0, 0.0125, 0); bundleG.add(tk);
      const mString = M({ color: 0xa8141a, roughness: 0.7 });
      for (const x of [-0.024, 0, 0.024]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0113, 0.0012, 6, 20), mString); ring.rotation.y = Math.PI / 2; ring.position.set(x, 0.0125, 0); bundleG.add(ring); }
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.018), M({ map: tex(makeTagT(THREE, cnv)), roughness: 0.9 }));
      tag.rotation.set(-Math.PI / 2, 0, 0.35); tag.position.set(0.03, 0.004, 0.036); bundleG.add(tag); }
    /* (CP8) what the fourth piece gives off once the clock has stopped — the only thing in the shop still moving: a
       thin black smoke rising off the takrut, and a cold dull light under it (its own clock, tX.ut: the shop's stops) */
    const uSmoke = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.28), new THREE.MeshBasicMaterial({ map: tLive.tSmoke, color: 0x140e18, transparent: true,
        opacity: 0, depthWrite: false, fog: false })); mats.push(m.material); m.renderOrder = 6; m.visible = false; bundleG.add(m);
      uSmoke.push({ m, ph: i / 6, sx: (hash(i, 251) - 0.5) * 0.04 });
    }
    const uGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: tGlowW, color: 0x5a6a9a, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); mats.push(uGlow.material);
    uGlow.rotation.x = -Math.PI / 2; uGlow.position.y = 0.004; uGlow.renderOrder = 5; uGlow.visible = false; bundleG.add(uGlow);
    const B_FROM = new THREE.Vector3(PILE_POS.x - TX, TCNT.top - 0.22, TCNT.z - TCNT.d / 2 - 0.1);
    const B_LIFT = new THREE.Vector3(PILE_POS.x - TX, TCNT.top + 0.07, TCNT.z - TCNT.d / 2 - 0.05);
    const B_AT = new THREE.Vector3(PILE_POS.x - TX, TCNT.top, PILE_POS.z);
    function bundlePlace() {
      const E = endLive.bundleAt;
      if (E) {                                                     // (CP9: an ending puts it — closed, carried, in his drawer)
        bundleG.visible = !!E.vis;
        if (!E.vis) return;
        bundleG.position.set(E.x, E.y, E.z); bundleG.rotation.set(E.rx || 0, E.ry || 0, 0);   // (B stands it on its edge into the bag)
        for (let i = 0; i < flaps.length; i++) { const F = flaps[i], u = smooth(cl01((E.open || 0) * 1.6 - i * 0.2)); F.piv.rotation.x = F.shut * (1 - u); }
        return;
      }
      const B = tX.bundle;
      bundleG.visible = B.on; bundleG.rotation.set(0, 0, 0);
      if (!B.on) return;
      const t = B.t;
      if (t < 0.5) bundleG.position.lerpVectors(B_FROM, B_LIFT, smooth(t / 0.5));
      else { const u = smooth(cl01((t - 0.5) / 0.8)); bundleG.position.lerpVectors(B_LIFT, B_AT, u); bundleG.position.y += 0.05 * Math.sin(Math.PI * u); }
      for (let i = 0; i < flaps.length; i++) {
        const F = flaps[i], u = smooth(cl01(B.open * 1.6 - i * 0.2));
        F.piv.rotation.x = F.shut * (1 - u);
      }
    }
    bundlePlace();

    /* ---- THE VIEW DRAWN ROUND, SEATED (e3c3's turnTo: kit.pose('lying') re-aimed every frame — its swing held to a
       hair round the heading being written, so nothing fights the turn — then let go round where it ends: a little
       room to look about at a presence, the stool's whole swing at the counter) */
    let tTurn = null;
    function seatTurn(to, pitchTo, secs, lock, done, pos) {
      tTurn = { t: 0, from: yaw.rotation.y, to, secs, p0: pitch.rotation.x, p1: pitchTo, lock, done, pos: pos || null,
                x0: yaw.position.x, z0: yaw.position.z };
    }
    function seatTurnTick(wdt) {
      const T2 = tTurn; if (!T2 || !kit || getState() !== 'play') return;
      T2.t += wdt / T2.secs;
      const k = smooth(Math.min(1, T2.t));
      yaw.rotation.y = T2.from + angTo(T2.from, T2.to) * k;
      if (T2.pos) { yaw.position.x = T2.x0 + (T2.pos.x - T2.x0) * k; yaw.position.z = T2.z0 + (T2.pos.z - T2.z0) * k; }
      pitch.rotation.x = T2.p0 + (T2.p1 - T2.p0) * k;
      kit.pose('lying', { y: TSEAT.eye, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T_SEAT.lo, pitch.rotation.x - 0.01),
                          pitchHi: Math.max(T_SEAT.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        tTurn = null;
        const L = T2.lock || { yaw: 0, span: T_SEAT.span };
        kit.pose('lying', { y: TSEAT.eye, yaw: L.yaw, span: L.span, pitchLo: T_SEAT.lo, pitchHi: T_SEAT.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    const PRES_AT = {                                            // where the view is drawn to for each (world)
      lersi: () => [TX + LFACE.x, LFACE.y + 0.05, LFACE.z],
      wess: () => [TX + GIANT.x, 5.0, GIANT.z],
      naga: () => [TX + NAGA_END.x, 1.45, NAGA_END.z + 0.2],
      all: () => [TX - 0.15, 1.95, -1.4]          // (v22.3: nearer the hermit — at +0.25 a phone lost ~19 % of his face)
    };
    function lookRound(k, secs, span = 0.4) {
      const [x, y, z] = PRES_AT[k](), yw = eyeYaw(x, z);
      seatTurn(yw, eyePitch(x, y, z), secs, { yaw: yw, span });
    }
    function lookBack(secs, done, p = T_SEAT.pitch) { seatTurn(0, p, secs, { yaw: 0, span: T_SEAT.span }, done); }

    /* ---- SITTING DOWN */
    function sitNow() {
      tX.seated = true;
      yaw.position.x = TS.x; yaw.position.z = TS.z; yaw.rotation.y = 0; pitch.rotation.x = T_SEAT.pitch;
      if (kit) { kit.root(true); kit.pose('lying', { y: TSEAT.eye, yaw: 0, span: T_SEAT.span, pitchLo: T_SEAT.lo, pitchHi: T_SEAT.hi, secs: 0.05 }); }
    }
    function sitDown() {
      if (phase !== 'tray' || tX.seated || !kit) return false;
      tX.seated = true; tX.run++;
      kit.root(true); kit.objective(null);
      if (kit.waypoint) kit.waypoint(null);
      kit.pose('lying', { y: TSEAT.eye, yaw: yaw.rotation.y, span: 0.02, pitchLo: -1.2, pitchHi: 1.2, secs: 1.0 });
      seatTurn(0, T_OWN, 1.1, null, () => { if (worldSfx) worldSfx('x4cup', 0.45, 1, panAt(TX + tLive.cups[0].cup.position.x, tLive.cups[0].cup.position.z)); },
               { x: TS.x, z: TS.z });
      queueGap(1.2);
      queueLine('to4notice', () => personTalk(tLive.owner, SECS.to4notice));
      queueLine('z4sense');
      queueLine('to4tray', () => { personTalk(tLive.owner, SECS.to4tray); after(1.6, () => trayIn()); });
      return true;
    }
    function teaPour() {
      tX.teaTo = 1;
      if (worldSfx) worldSfx('x4tea', 0.55, 1, panAt(TX + tLive.cups[0].cup.position.x, tLive.cups[0].cup.position.z));
    }
    function trayIn() {
      if (phase !== 'tray' || !tX.seated) return;
      tX.tray.to = 1;
      after(0.25, () => { if (phase === 'tray' && tX.seated) seatTurn(0, T_SEAT.pitch, 1.3, { yaw: 0, span: T_SEAT.span }); });
      after(1.1, () => {
        if (phase !== 'tray') return;
        tX.trayIn = true;
        if (worldSfx) worldSfx('x4set', 0.5, 1, panAt(TX + TTRAY.x, TTRAY.z));
        setPhase('trayHold', '');
      });
    }

    /* ---- THE PIECES: pressed in order, the Lersi first; each held, answered, and set back. Their hotspots stand on each
       piece (at the velvet, the v7.5 law's "on the thing itself"), and only the next one is ever offered */
    const pieceAt = (k) => ({ x: TX + TTRAY.x + SLOT[k], y: TCNT.top + 0.07, z: TTRAY.z });
    function pieceReady(k) {
      return phase === 'trayHold' && tX.trayIn && !tX.on && !tX.unknown && !held.has(k) && ORDER.indexOf(k) === held.size && !tTurn && quiet();
    }
    function holdPiece(k) {
      if (phase !== 'trayHold' || held.has(k) || tX.on || tX.unknown || !tX.trayIn) return false;
      if (ORDER.indexOf(k) !== held.size) return false;
      pieceStart(k);
      return true;
    }
    function pieceStart(k) {
      if (!kit) return;
      const run = ++tX.run;
      const at = (t, fn) => after(t, () => { if (run === tX.run && tX.on === k) fn(); });
      tX.on = k;
      if (k === 'naga') ballHeld.spin = 0;                       // (v22.1: the naga inside faces him as he lifts it)
      kit.objective(null, { complete: false });                 // (CP11: a pickup played OBJECTIVE COMPLETE with the count unmoved)
      pieceShow(k, 'hand');
      if (worldSfx) worldSfx('x4pick', 0.6, 1, 0);
      kit.tremble(0.1, { secs: 0.3 });
      tX.glowTo = 0.55;
      if (k === 'lersi') lersiX(at, run); else if (k === 'wess') wessX(at, run); else nagaX(at, run);
    }
    function answered(k, run, line, reply) {
      queueLine(line, () => after(SECS[line] - 0.8, () => { if (run === tX.run) lookBack(1.5, null, T_OWN); }));
      queueLine(reply, () => personTalk(tLive.owner, SECS[reply]));
      queueFn(() => { if (run === tX.run) pieceDone(k); });
    }
    function lersiX(at, run) {
      at(0.5, () => { if (worldSfx) worldSfx('x4shimmer', 0.45, 0.85, 0); });
      at(1.0, () => {
        kit.daylight(T_AMBER, 3.2);
        tX.amberTo = 1; tX.fanTo = 0.1; tX.tickTo = 0.42; tX.smokeTo = 1; tX.leaves = 1; tX.glowTo = 1;
        if (worldSfx) worldSfx('x4om', 0.85, 1, 0);
        kit.tremble(0.04, { secs: 1.5 });
      });
      at(2.2, () => { if (worldSfx) worldSfx('x4leaves', 0.5, 1, 0); });
      at(2.8, () => { presShow('lersi', true); if (kit.flash) kit.flash({ color: 'rgba(255,176,90,0.22)', secs: 1.4 }); });
      at(4.2, () => { if (worldSfx) worldSfx('x4turn', 0.5, 0.85, panAt(TX + LFACE.x, LFACE.z)); lookRound('lersi', 1.8); });
      at(5.4, () => answered('lersi', run, 'z4lersi', 'to4lersi'));
    }
    function wessX(at, run) {
      at(0.4, () => { if (worldSfx) worldSfx('x4shimmer', 0.4, 0.7, 0); tX.glowTo = 1; });
      at(1.0, () => kit.daylight(T_RED, 5.0));
      for (let i = 0; i < 4; i++) at(0.8 + i * 1.3, () => giantStep(i));
      at(5.3, () => lookRound('wess', 1.9, 0.5));
      at(5.6, () => { presShow('wess', true); if (worldSfx) worldSfx('x4giant', 0.8, 1, panAt(TX + GIANT.x, GIANT.z));
                      if (kit.flash) kit.flash({ color: 'rgba(255,110,60,0.25)', secs: 1.2 }); });
      at(6.8, () => answered('wess', run, 'z4wess', 'to4wess'));
    }
    function giantStep(i) {
      /* (v23.1, Chad: "have the floor shaking effect shake even more, and the stomping sound effects made louder": each
         step's shake nearly twice what it was, and the stomp both played louder and made louder in its file by its average,
         its peak held — masters/v23.1/make.sh) */
      const v = Math.min(1, 0.55 + 0.15 * i), x = 14 - i * 4.2;   // down the street from the right, nearer each time
      if (worldSfx) worldSfx('x4step', v, 1, panAt(TX + x, 9));
      tX.shake = Math.max(tX.shake, 0.7 + 0.4 * i); tX.cupJ = 1; tX.lamp = Math.max(tX.lamp, 0.02 + 0.014 * i);
      tX.sunTo = 1 - 0.21 * (i + 1); tX.redTo = 0.25 * (i + 1);
      if (kit) kit.tremble(0.3 + 0.15 * i, { secs: 0.05 });
      after(0.35, () => { if (kit && tX.on === 'wess') kit.tremble(0.04, { secs: 0.6 }); });
      if (i >= 1) { tX.dustT = 0; tX.dustAmt = Math.min(1, 0.5 + 0.2 * i); if (worldSfx) worldSfx('x4dust', 0.3 + 0.1 * i, 1, 0); }
      if (i >= 1 && worldSfx) worldSfx('x4rattle', 0.25 + 0.12 * i, 1, panAt(TX + TSHOP.x0 + 0.3, -3.2));   // the antiques on their shelves
      if (i === 2 && kit && kit.pulse) kit.pulse({ bpm: 96, secs: 5, erratic: 0.12, sound: 'y4heart', vol: 0.42, kick: true });
    }
    function nagaX(at, run) {
      at(0.5, () => { tX.tealTo = 1; kit.daylight(T_TEAL, 2.4); tX.glowTo = 1; if (worldSfx) worldSfx('x4shimmer', 0.45, 1.15, 0); });
      at(1.0, () => { tX.causTo = 1; tX.dropsTo = 1; if (kit.smear) kit.smear(0.28, { secs: 2.0 }); });
      at(2.0, () => { presShow('naga', true); PRES.naga.slide = { t: 0, secs: 4.4 }; });
      at(3.0, () => { if (worldSfx) worldSfx('x4hiss', 0.8, 1, panAt(TX + NAGA_END.x, NAGA_END.z + 2));
                      if (kit.pulse) kit.pulse({ bpm: 108, secs: 5, erratic: 0.18, sound: 'y4heart', vol: 0.45 }); });
      at(4.4, () => { if (worldSfx) worldSfx('x4turn', 0.45, 1.1, panAt(TX + NAGA_END.x, NAGA_END.z)); lookRound('naga', 1.7); });
      at(5.6, () => answered('naga', run, 'z4naga', 'to4naga'));
    }
    /* set back on the velvet, and what it called stays: fainter, and a little of it in the room */
    function pieceDone(k) {
      if (!kit || tX.on !== k) return;
      held.add(k);
      pieceShow(k, 'tray');
      if (worldSfx) worldSfx('x4set', 0.5, 1, panAt(TX + TTRAY.x + SLOT[k], TTRAY.z));
      tX.on = ''; tX.glowTo = 0;
      kit.daylight(T_DAY, 2.6);
      kit.tremble(0, { secs: 0.6 });
      if (kit.smear) kit.smear(0, { secs: 1.0 });
      if (kit.pulse) { kit.pulse({ bpm: 76, secs: 2.5, erratic: 0, vol: 0.2 }); const run = tX.run; after(4.0, () => { if (run === tX.run && kit.pulse && !tX.on) kit.pulse(null); }); }
      if (k === 'lersi') { tX.amberTo = 0; tX.fanTo = 0.55; tX.tickTo = 0.8; tX.smokeTo = 0.22; tX.leaves = 0; }
      if (k === 'wess') { tX.redTo = 0; tX.sunTo = 0.55; tX.lampTo = 0.008; }
      if (k === 'naga') { tX.tealTo = 0; tX.causTo = 0.14; tX.dropsTo = 0; }
      presShow(k, 'rest');
      setPhase('trayHold', [...held].join(','));
      if (held.size < PIECE_N) seatTurn(0, T_SEAT.pitch, 1.1, { yaw: 0, span: T_SEAT.span });
      if (held.size >= PIECE_N) { bankOnce({ note: W.notePieces }); theUnknown(); }
    }
    /* what stays of each in the room, as a Continue finds it */
    function residue(k) {
      if (k === 'lersi') { tX.fanTo = 0.55; tX.tickTo = 0.8; tX.smokeTo = tX.smokeK = 0.22; }
      if (k === 'wess') { tX.sunTo = tX.sunK = 0.55; tX.lampTo = tX.lamp = 0.008; }
      if (k === 'naga') { tX.causTo = tX.caus = 0.14; }
    }

    /* ---- THE FOURTH PIECE, AND THE CLOCK */
    function theUnknown() {
      const run = ++tX.run;
      const at = (t, fn) => after(t, () => { if (run === tX.run) fn(); });
      tX.unknown = true;
      if (kit) kit.objective(null);
      queueGap(0.9);
      queueFn(() => {
        tX.tray.asideTo = 1;
        if (worldSfx) worldSfx('x4set', 0.36, 0.9, panAt(TX + TTRAY.x, TTRAY.z));
        seatTurn(0, eyePitch(PILE_POS.x, TCNT.top + 0.03, PILE_POS.z), 1.2, { yaw: 0, span: T_SEAT.span });
        at(0.7, () => { tX.bundle.on = true; tX.bundle.t = 0; personTalk(tLive.owner, 1.6); });
        at(2.0, () => { if (worldSfx) worldSfx('x4set', 0.42, 1.1, panAt(PILE_POS.x, PILE_POS.z)); });
        at(2.6, () => { tX.bundle.openTo = 1; if (worldSfx) worldSfx('x4unwrap', 0.7, 1, panAt(PILE_POS.x, PILE_POS.z)); });
      });
      queueGap(3.4);
      queueLine('to4unknown', () => personTalk(tLive.owner, SECS.to4unknown));
      queueGap(0.3);
      queueFn(() => { tX.tickTo = 0.22; seatTurn(0, eyePitch(TX + TCLOCK.x, TCLOCK.y, TCLOCK.z), 1.1, { yaw: 0, span: 0.3 }); });   // its tick dragging: he looks up at it
      queueGap(1.3);
      queueFn(() => clockStops());
      queueGap(1.6);
      queueLine('to4clock', () => personTalk(tLive.owner, SECS.to4clock * 0.7));
      queueFn(() => {
        // THEM: brighter, and still; the view drawn round to them; the pressure in his ears
        for (const k of ORDER) { presShow(k, 'bright'); PRES[k].frozen = true; }
        if (worldSfx) { worldSfx('x4turn', 0.6, 0.9, 0); worldSfx('x4pressure', 0.7, 1, 0); }
        lookRound('all', 2.1, 0.6);
        at(5.0, () => lookBack(1.7, null, tDec()));
      });
      queueGap(7.0);
      queueLine('z4feel', () => { setPhase('decide'); after(SECS.z4feel + 0.4, () => openWhenClear(dayClock.t)); });
    }
    function clockStops() {
      tLive.stopA = Math.sin(tLive.swing) * 0.16; tLive.clockOn = false; tLive.frozen = true;
      if (worldSfx) worldSfx('x4clockstop', 0.85, 1, panAt(TX + TCLOCK.x, TCLOCK.z));
      tX.silentTo = 1; tX.fanTo = 0; tLive.fanK = 0;
      if (kit) {
        kit.daylight(T_STILL, 2.2);
        if (kit.pulse) kit.pulse({ bpm: 56, secs: 3, erratic: 0.05, sound: 'y4heart', vol: 0.55 });
      }
    }

    /* ---- PER FRAME (wall time; only while he is in World T) */
    let tickN = null;
    const _cupBase = tLive.cups.map(c => c.cup.position.y);
    function tPlayTick(wdt, st) {
      const ease = (v, to, s) => v + (to - v) * (1 - Math.exp(-wdt / s));
      const play = st === 'play';
      // the shake laid on the look the player owns: last frame's taken off before anything writes the look, this
      // frame's laid on after (the Hanuman's kick, both ways)
      pitch.rotation.x -= tX.shakeWas.p; camera.rotation.z -= tX.shakeWas.r; tX.shakeWas.p = tX.shakeWas.r = 0;
      seatTurnTick(wdt);
      if (play && tX.shake > 1e-3) {
        tX.shake *= Math.exp(-wdt * 4.2);
        const t = performance.now() / 1000, p = tX.shake * 0.012 * Math.sin(t * 47.3), r = tX.shake * 0.008 * Math.sin(t * 39.1 + 1.1);
        pitch.rotation.x += p; camera.rotation.z += r; tX.shakeWas.p = p; tX.shakeWas.r = r;
      } else if (tX.shake <= 1e-3) tX.shake = 0;
      // the numbers
      tX.amber = ease(tX.amber, tX.amberTo, tX.amberTo > tX.amber ? 1.2 : 1.6);
      tX.red = ease(tX.red, tX.redTo, 0.8);
      tX.teal = ease(tX.teal, tX.tealTo, tX.tealTo > tX.teal ? 0.9 : 1.4);
      tX.silent = ease(tX.silent, tX.silentTo, 0.05);
      tX.smokeK = ease(tX.smokeK, tX.smokeTo, 1.4);
      tX.caus = ease(tX.caus, tX.causTo, tX.causTo > tX.caus ? 0.9 : 1.6);
      tX.drops = ease(tX.drops, tX.dropsTo, 0.8);
      tX.sunK = ease(tX.sunK, tX.sunTo, 0.25);
      tX.glow = ease(tX.glow, tX.glowTo, 0.5);
      tX.tea = ease(tX.tea, tX.teaTo, 1.1);
      tX.lamp = Math.max(tX.lampTo, tX.lamp * Math.exp(-wdt * 0.6));
      tX.cupJ *= Math.exp(-wdt / 0.18);
      if (!tLive.frozen) { tLive.fanK = ease(tLive.fanK, tX.fanTo, 1.3); tLive.tickK = ease(tLive.tickK, tX.tickTo, 1.4); }
      tLive.lampSwing = tX.lamp;
      if (tLive.sun) tLive.sun.material.opacity = 0.32 * tX.sunK;
      if (tLive.motes) tLive.motes.material.opacity = 0.55 * (0.35 + 0.65 * tX.sunK);
      // the tension under the pieces: a step up with each one held, a little more while one answers, nothing once the
      // clock has stopped
      let ten = 0;
      if (tX.seated && !tX.trayIn) ten = 0.12;
      if (tX.trayIn) ten = 0.2 + 0.1 * held.size + (tX.on ? 0.1 : 0);
      if (tX.unknown) ten = 0.52;
      if (endLive.on) ten = endLive.tension;
      tX.tension = ease(tX.tension, ten, 1.2);
      // the tray and the bundle
      tX.tray.k = ease(tX.tray.k, tX.tray.to, 0.35); if (Math.abs(tX.tray.to - tX.tray.k) < 0.002) tX.tray.k = tX.tray.to;
      tX.tray.aside = ease(tX.tray.aside, tX.tray.asideTo, 0.3);
      trayPlace();
      if (tX.bundle.on) { tX.bundle.t += wdt; tX.bundle.open = ease(tX.bundle.open, tX.bundle.openTo, 0.55); }
      bundlePlace();
      tX.ut += wdt;
      // (v22.3, L5-5: never in his room — the shop's stopped clock left `frozen` set through ending B's night, and the smoke
      // and the cold glow rose off the bundle on his desk, off the empty cloth too; the plan says nothing happens there)
      const EB2 = endLive.bundleAt, uk = (!tLive.frozen || endLive.where === 'room') ? 0 : EB2 ? (EB2.vis ? cl01(EB2.open || 0) : 0) : tX.bundle.on ? cl01(tX.bundle.open) : 0;
      uGlow.visible = uk > 0.01; uGlow.material.opacity = 0.32 * uk * (0.8 + 0.2 * Math.sin(tX.ut * 1.7));
      for (const sm of uSmoke) {
        sm.m.visible = uk > 0.01; if (!sm.m.visible) continue;
        const u = (tX.ut * 0.18 + sm.ph) % 1;
        sm.m.position.set(sm.sx + 0.012 * Math.sin(tX.ut * 0.9 + sm.ph * 9), 0.03 + u * 0.32, 0);
        sm.m.material.opacity = 0.42 * uk * Math.sin(Math.PI * u); sm.m.scale.set(1 + 0.8 * u, 1 + 0.5 * u, 1);
        camera.getWorldQuaternion(sm.m.quaternion);
      }
      // the stool's glow while it is the order
      const zoneOn = phase === 'tray' && !tX.seated;
      tZone.visible = zoneOn;
      if (zoneOn) zoneMat.opacity = 0.32 + 0.18 * Math.sin(tLive.t * 2.4);
      // the tea in the cups, its steam, and the cups jumping at each step
      tLive.cups.forEach((c, i) => {
        if (endLive.spilt && i === 0) return;                                        // ending A has it on the floor
        c.tea.visible = tX.tea > 0.02;
        c.tea.position.y = TCNT.top + 0.008 + 0.024 * tX.tea; c.tea.scale.setScalar(0.78 + 0.22 * tX.tea);
        c.cup.position.y = _cupBase[i] + 0.004 * tX.cupJ * Math.abs(Math.sin(tLive.t * 71 + i));
      });
      for (const s of steam) {
        const u = (tLive.t * 0.22 + s.ph) % 1, on = tX.tea > 0.3 && !(endLive.spilt && s.cup === 0);
        s.m.visible = on; if (!on) continue;
        s.m.position.set(s.x + 0.01 * Math.sin(tLive.t * 1.3 + s.ph * 5), TCNT.top + 0.06 + u * 0.16, s.z);
        s.m.material.opacity = 0.16 * tX.tea * Math.sin(Math.PI * u); s.m.scale.set(1 + u, 1 + u * 0.4, 1);
        camera.getWorldQuaternion(s.m.quaternion);
      }
      // the held piece: lit from within as it answers, its halo breathing
      const hk = tX.on;
      for (const k of ORDER) {
        const g = k === hk ? tX.glow : 0, beat = 0.75 + 0.25 * Math.sin(tLive.t * 3.0);
        for (const m of heldMats[k]) m.emissiveIntensity = g * (0.35 + 0.35 * beat);
        heldHalo[k].visible = g > 0.01; heldHalo[k].material.opacity = 0.6 * g * beat;
      }
      ballTick(wdt, hk === 'naga' ? tX.glow : 0);
      presTick(wdt);
      fxTick(wdt);
      if (play || (endLive.on && endLive.where === 'shop')) tickTick();
    }
    function presTick(wdt) {
      if (endLive.presOwn) { presOver.visible = endLive.presVis; return; }   // (CP9: an ending draws them)
      let anyVis = false;
      for (const k of ORDER) {
        const P = PRES[k];
        P.k += (P.to - P.k) * (1 - Math.exp(-wdt / (P.to > P.k ? (k === 'wess' ? 0.35 : 0.9) : 1.4)));
        if (Math.abs(P.to - P.k) < 0.002) P.k = P.to;
        const vis = P.ready && P.k > 0.003;
        P.g.visible = vis; if (P.halo) P.halo.visible = vis;
        if (!vis) continue;
        anyVis = true;
        if (!P.frozen) P.t += wdt;
        const br = P.frozen ? 1 : 0.9 + 0.1 * Math.sin(P.t * 1.3 + P.ph);
        for (const m of P.mats) m.opacity = m.userData.peak * P.k * br;
        if (P.halo) { P.halo.material.opacity = P.haloPeak * P.k * br; camera.getWorldQuaternion(P.halo.quaternion); }
        if (k === 'lersi' && P.inner && !P.frozen) P.g.position.y = LFACE.y + 0.04 * Math.sin(P.t * 0.55);
        if (k === 'lersi' && P.inner && P.s0) P.inner.scale.setScalar(P.s0 * (0.84 + 0.16 * Math.min(1, P.k)));   // it comes forward as it forms
        if (k === 'naga' && P.inner) {
          let u = 1;
          if (P.slide) { P.slide.t += wdt; u = smooth(cl01(P.slide.t / P.slide.secs)); if (P.slide.t >= P.slide.secs) P.slide = null; }
          if (!P.frozen) {
            const sway = 0.14 * Math.sin(P.t * 1.7) * (1 - 0.7 * u) + 0.04 * Math.sin(P.t * 0.6);
            P.g.position.set(NAGA_END.x + 0.25 * Math.sin(P.t * 0.9) * (1 - u), 0, NAGA_END.z + 6.2 * (1 - u));
            P.inner.rotation.y = Math.PI + sway;
          }
          if (P.halo) P.halo.position.set(P.g.position.x, 1.5, P.g.position.z + 0.6);
        }
      }
      presOver.visible = anyVis;
    }
    function fxTick(wdt) {
      const t = tLive.t;
      // the caustics
      const cv = tX.caus > 0.003;
      const wallK = cl01((tX.caus - 0.14) / 0.3);                   // what stays is on the ceiling alone
      for (const m of causMats) m.opacity = m.userData.ceil ? 0.42 * tX.caus : 0.28 * tX.caus * wallK;
      for (const c of causMeshes) c.visible = cv && (c.material.userData.ceil || wallK > 0.002);
      if (cv && !tLive.frozen) { cTexA.offset.x += wdt * 0.05; cTexA.offset.y += wdt * 0.031; cTexB.offset.x -= wdt * 0.036; cTexB.offset.y += wdt * 0.044; }
      // the drops, rising
      dropsP.visible = tX.drops > 0.005;
      if (dropsP.visible) {
        const P = dropGeo.attributes.position;
        for (let i = 0; i < NDROP; i++) { const [x, z, ph, v, a] = dropSeed[i], u = (t * v * 0.3 + ph) % 1;
          P.setXYZ(i, x + 0.05 * Math.sin(t * 1.1 + a), u * 3.5, z + 0.05 * Math.cos(t * 0.9 + a)); }
        P.needsUpdate = true; dropMat.opacity = 0.85 * tX.drops;
      }
      // the dust, falling from the joists after a step
      if (!tLive.frozen) tX.dustT += wdt;
      const dk = tX.dustAmt * Math.exp(-tX.dustT / 1.7);
      dustP.visible = dk > 0.01;
      if (dustP.visible) {
        const P = dustGeo.attributes.position;
        for (let i = 0; i < NDUST; i++) { const [x, z, v, a] = dustSeed[i];
          P.setXYZ(i, x + 0.08 * Math.sin(tX.dustT * 1.4 + a), Math.max(0.1, 3.42 - v * tX.dustT), z + 0.06 * Math.cos(tX.dustT * 1.1 + a)); }
        P.needsUpdate = true; dustMat.opacity = 0.7 * dk;
      }
      // the smoke round the counter
      const sv = tX.smokeK > 0.01;
      for (const s of lsmoke) {
        s.m.visible = sv; if (!sv) continue;
        const u = (t * 0.07 + s.ph) % 1;
        s.m.position.set(s.x + 0.12 * Math.sin(t * 0.4 + s.ph * 7), 0.55 + u * 2.2, s.z);
        s.m.material.opacity = 0.3 * tX.smokeK * Math.sin(Math.PI * u); s.m.scale.set(1 + u * 1.5, 1 + u * 0.6, 1);
        camera.getWorldQuaternion(s.m.quaternion);
      }
      // the leaves
      if (!tLive.frozen) {
        if (tX.leaves > 0 && tLive.t > leafNext) {
          const L = leaves.find(q => !q.on);
          if (L) { const i = leafN++;
            Object.assign(L, { on: true, x: -1.4 + hash(i, 241) * 3.8, y: TSHOP.H - 0.1, z: -7.0 + hash(i, 243) * 4.0, vy: 0.32 + hash(i, 247) * 0.3,
                               ph: hash(i, 249) * 6.28, life: 0, landY: 0 });
            const onCnt = L.x > TCNT.x0 && L.x < TCNT.x1 && Math.abs(L.z - TCNT.z) < TCNT.d / 2;
            L.landY = onCnt ? TCNT.top + 0.003 : 0.008; L.m.visible = true; L.m.scale.setScalar(1); }
          leafNext = tLive.t + 0.22;
        }
        for (const L of leaves) {
          if (!L.on) continue;
          L.life += wdt;
          if (L.y > L.landY) {
            L.x += Math.sin(t * 1.7 + L.ph) * 0.18 * wdt; L.z += Math.cos(t * 1.3 + L.ph) * 0.1 * wdt;
            /* (v22.3, L4-6: where it lands is where it IS — fixed at the spawn, a leaf that drifted off the counter lay flat
               in mid-air at its height for seven seconds, and one that drifted onto it fell through the wood) */
            const over = L.x > TCNT.x0 && L.x < TCNT.x1 && Math.abs(L.z - TCNT.z) < TCNT.d / 2;
            if (over && L.y < TCNT.top + 0.003 && L.y > TCNT.top - 0.1) L.y = TCNT.top + 0.003;
            L.landY = over && L.y >= TCNT.top + 0.003 ? TCNT.top + 0.003 : 0.008;
            L.y = Math.max(L.landY, L.y - L.vy * wdt);
            L.m.rotation.set(Math.sin(t * 2.1 + L.ph) * 1.2, L.ph + t * 0.8, Math.cos(t * 1.7 + L.ph) * 0.9);
            if (L.y <= L.landY) { L.m.rotation.set(-Math.PI / 2, 0, L.ph); L.life = 0; }
          } else if (L.life > 7) { const k = 1 - cl01((L.life - 7) / 0.6); L.m.scale.setScalar(Math.max(0.001, k)); if (k <= 0) { L.on = false; L.m.visible = false; } }
          L.m.position.set(L.x, L.y, L.z);
        }
      }
    }
    function tickTick() {
      const n = Math.floor(tLive.swing / Math.PI);
      if (tickN === null || n === tickN) { tickN = n; return; }
      tickN = n;
      if (!tLive.clockOn || !worldSfx) return;
      const d = Math.hypot(yaw.position.x - (TX + TCLOCK.x), yaw.position.z - TCLOCK.z);
      worldSfx('x4tick', 0.42 / (1 + (d / 3.5) ** 2) * (1 - tX.silent), 1, panAt(TX + TCLOCK.x, TCLOCK.z));
    }
    function tZoneTick() {
      if (phase !== 'tray' || tX.seated || worldOf(yaw.position.x) !== 'T' || !quiet()) return;
      if (Math.hypot(yaw.position.x - TSTOOL.x, yaw.position.z - TSTOOL.z) < 0.5) sitDown();
    }
    function tTickAll(wdt, st) {
      if (wdt <= 0 || worldOf(yaw.position.x) !== 'T') return;
      tTick(wdt);
      tPlayTick(wdt, st);
    }
    /* the street through the open front, one small thing at a time on the chapter's clock from a seeded stream — a
       scooter, a bicycle's bell, people passing — panned from where it passes; while he waits and while he holds the
       tray, never under an answer, never once the clock has stopped; reset() rewinds the stream (the v8.1 law) */
    const T_AMB = [{ n: 'x4scooter', v: 0.34 }, { n: 'x4bicycle', v: 0.3 }, { n: 'x4passers', v: 0.38 }];
    const tAmb = { at: 0, seed: 0 };
    const tRand = () => hash(++tAmb.seed, 131);
    function tAmbTick() {
      if (worldOf(yaw.position.x) !== 'T' || !(phase === 'tray' || phase === 'trayHold') || tX.on || tX.unknown || getState() !== 'play') return;
      if (!tAmb.at) { tAmb.at = dayClock.t + 5; return; }
      if (dayClock.t < tAmb.at) return;
      const a = T_AMB[Math.floor(tRand() * T_AMB.length) % T_AMB.length], x = (tRand() < 0.5 ? -1 : 1) * (4 + tRand() * 9);
      if (worldSfx) worldSfx(a.n, a.v * (quiet() ? 1 : 0.6), 1, panAt(TX + x, 6 + tRand() * 4));
      tAmb.at = dayClock.t + 9 + tRand() * 11;
    }
    /* the shop's beds, by where he stands: the street through the front (louder at the door, its pan its bearing), the
       fans (as fast as they turn), the forest under the Lersi, the water under the naga, the tension under the pieces —
       and when the clock stops, all of it at once */
    const mixT = { street: 0, fan: 0, forest: 0, water: 0, tension: 0 };
    function mixBedsT(wdt, st) {
      const B = DATA.ambience.beds, inT = worldOf(yaw.position.x) === 'T';
      const live = inT && st !== 'result' && st !== 'complete' && !(endLive.on && endLive.where !== 'shop');
      const front = cl01((yaw.position.z + 6) / 6), still = 1 - tX.silent;
      const street = live ? (0.24 + 0.2 * front) * still * (1 - 0.65 * tX.amber) * (1 - 0.55 * tX.teal) : 0;
      const fan = live ? 0.2 * Math.min(1, tLive.fanK) * still : 0;
      const forest = live ? 0.6 * tX.amber : 0;
      const water = live ? 0.62 * tX.teal : 0;
      const tension = live ? tX.tension * still : 0;
      const k = 1 - Math.exp(-wdt / (tX.silentTo > 0.5 ? 0.06 : 0.8));
      mixT.street += (street - mixT.street) * k; mixT.fan += (fan - mixT.fan) * k; mixT.forest += (forest - mixT.forest) * k;
      mixT.water += (water - mixT.water) * k; mixT.tension += (tension - mixT.tension) * k;
      B[8][1] = mixT.street; B[8][2] = inT ? panAt(TX + 0.4, 5.5) : 0;
      B[9][1] = mixT.fan; B[10][1] = mixT.forest; B[11][1] = mixT.water; B[12][1] = mixT.tension;
    }

    /* the endings' two beds (CP9): the street at dusk and in the evening, and his room at night (its fan, the crickets
       outside, the road far below) — by where the ending has him; nothing anywhere else */
    const mixE = { dusk: 0, room: 0 };
    function mixBedsE(wdt, st) {
      const B = DATA.ambience.beds, live = endLive.on && st === 'cine';
      const dusk = live && endLive.where === 'dusk' ? 0.55 : 0, room = live && endLive.where === 'room' ? 0.6 : 0;
      const k = 1 - Math.exp(-wdt / 0.5);
      mixE.dusk += (dusk - mixE.dusk) * k; mixE.room += (room - mixE.room) * k;
      if (dusk === 0 && mixE.dusk < 0.002) mixE.dusk = 0; if (room === 0 && mixE.room < 0.002) mixE.room = 0;
      B[13][1] = mixE.dusk; B[14][1] = mixE.room;
    }

    /* ---- World T as a reset leaves it, and as a Continue finds it (§8): before he sits, standing inside the door with the
       tea made; seated with the tray out and every piece already held back on the velvet, its presence standing; with
       all three held, the fourth piece comes again (toWorld runs it once the black has lifted) */
    function tReset() {
      tX.run++; tTurn = null;
      if (tX.clasp && kit && kit.pray) kit.pray(false, { secs: 0.3 });
      if (tX.shakeWas.p || tX.shakeWas.r) { pitch.rotation.x -= tX.shakeWas.p; camera.rotation.z -= tX.shakeWas.r; }
      Object.assign(tX, { seated: false, on: '', trayIn: false, unknown: false, amber: 0, amberTo: 0, red: 0, redTo: 0, teal: 0, tealTo: 0,
                          silent: 0, silentTo: 0, tension: 0, fanTo: 1, tickTo: 1, sunK: 1, sunTo: 1, smokeK: 0, smokeTo: 0, leaves: 0,
                          caus: 0, causTo: 0, drops: 0, dropsTo: 0, lamp: 0, lampTo: 0, cupJ: 0, glow: 0, glowTo: 0, tea: 0, teaTo: 0,
                          dustT: 9, dustAmt: 0, shake: 0, shakeWas: { p: 0, r: 0 }, clasp: false, ut: 0 });
      Object.assign(tX.tray, { k: 0, to: 0, aside: 0, asideTo: 0 });
      Object.assign(tX.bundle, { on: false, t: 0, open: 0, openTo: 0 });
      trayPlace(); bundlePlace();
      for (const k of ORDER) { pieceShow(k, 'tray'); const P = PRES[k]; P.k = P.to = 0; P.frozen = false; P.slide = null; P.g.visible = false; if (P.halo) P.halo.visible = false; }
      tLive.clockOn = true; tLive.frozen = false; tLive.fanK = 1; tLive.tickK = 1; tLive.lampSwing = 0; tLive.stopA = 0;
      for (const L of leaves) { L.on = false; L.m.visible = false; }
      tAmb.at = 0; tAmb.seed = 0; tickN = null; leafNext = 0; leafN = 0;
      mixT.street = mixT.fan = mixT.forest = mixT.water = mixT.tension = 0;
      tZone.visible = false;
    }
    function tEnter(at, resumed) {
      tReset();
      tX.tea = tX.teaTo = (resumed || at !== 'tray') ? 1 : 0;    // a Continue finds the tea made; a fresh arrival watches it poured
      if (at === 'trayHold' || at === 'decide') {
        sitNow();
        tX.tray.k = tX.tray.to = 1; tX.trayIn = true; trayPlace();
        for (const k of held) { pieceShow(k, 'tray'); presShow(k, 'rest', true); residue(k); }
      }
    }
    function openWhenClear(t0) {
      if (phase !== 'decide') return;
      /* (v22.3, L4-7: the pile is pressable only from here, so this never gives up — a splash or a window up at this
         moment used to leave the decision unopened, which the live pile covered; a tick later it tries again) */
      if (getState() !== 'play') { after(0.25, () => openWhenClear(t0)); return; }
      if (kit && kit.getFade && kit.getFade() > 0.03 && dayClock.t - t0 < 6) { after(0.1, () => openWhenClear(t0)); return; }
      decOpen = true;
      startDecision();
    }

