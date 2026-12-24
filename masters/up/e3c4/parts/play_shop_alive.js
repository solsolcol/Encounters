    /* ============================================== WORLD H, ALIVE (CP7, docs/V22.0-E3C4-PLAN.md §4.3)
       The shop on an ordinary afternoon — its people, its door, its sound — and the owner's new Hanuman: set on his
       stand, picked up, and what it does to him; then the run out of the mall (the run-out film). Everything that moves
       is driven from hTick on WALL time (the v7.4 law) and nothing in World H runs while he is in another world.
       Every name below is used at RUN time only by the functions that follow (the chapter clock, the phase machine and
       the words are declared further down): nothing here reads them while build() is still running. */
    const BASE_FOV = 72;                                   // the engine's CAM_FOV: the world's lens in play (borrowed here, always given back)
    const hLive = { t: 0, owner: null, staff: null, cust: [], walker: null, walkDur: 0, look: false };
    const RADIO_H = { x: 1.95, z: -6.63 };                 // the shop's radio on its little table by the altar (chapter 3's)
    /* the shop's light when the piece surges: the same tubes gone to gold, the air thick with it (kit.daylight eases
       the chapter's own light into this and back) */
    const H_GOLD = {
      stops: [[0.00, '#ffd27a'], [0.30, '#f0a64a'], [0.60, '#c8742a'], [1.00, '#8a4a1a']],
      bg: 0xd89a4a, fog: [0xe2a656, 0.016],
      hemi: [0xffd88a, 0x8a5020, 1.2], key: [0xffc060, 1.15, 2, 8, 4], fill: [0xffa040, 0.5],
      stars: 0, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xffd88a, 0x8a5020, 1.15], vmKey: [0xffc060, 1.0]
    };

    /* ---- THE PEOPLE. CHAD'S owner behind his counter (v21.32's model on its retargeted standing idle and his own
       talking take, his shoulders eased toward his body — chapter 3's armFix); the staff man behind the other; two
       customers — Chad's granny at the staff's counter, chatting, and a young man in a blue tee at the far end of the
       owner's, looking into the glass (the botak recruit on his Walking take parked at 0.122, the frame where his feet
       are together — e2c1's stand, v8.1); and a shopper in a green tee walking the corridor past the glass. Every one a
       real model (v21.16): a file that fails to land leaves its place empty. The customers' columns stop him walking
       through them. */
    hLive.owner = mkPerson('owner', { parent: H.shopG, x: H.OWN.x, z: H.OWN.z, ry: -Math.PI / 2, height: 1.66, idle: 'Idle_9',
      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });
    hLive.staff = mkPerson('staffman', { parent: H.shopG, x: H.STAFF.x, z: H.STAFF.z, ry: Math.PI / 2, height: 1.73, idle: 'Idle_9',
      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 0.6, armFix: { sh: 6, arm: 7 } });
    const CUST = [{ x: -2.3, z: -3.25, ry: -Math.PI / 2 }, { x: 2.3, z: -3.6, ry: Math.PI / 2 }];
    hLive.cust.push(mkPerson('granny', { parent: H.shopG, x: CUST[0].x, z: CUST[0].z, ry: CUST[0].ry, height: 1.55, idle: 'Stand_and_Chat', idleRate: 0.85, look: 0.45 }));
    hLive.cust.push(mkPerson('botak', { parent: H.shopG, x: CUST[1].x, z: CUST[1].z, ry: CUST[1].ry, height: 1.72, idle: 'Walking', at: 0.122, look: 0.5 }));
    for (const c of CUST) { const m = box(0.44, 1.6, 0.44, c.x, 0.8, c.z, matProxy, H.shopG, false); m.visible = false; solids.push(m); }
    /* the shopper: up and down the corridor's far side at a stroll, turning round at each end (a quarter of a second of
       stepping in place); his take's rate from the ground he covers, so his feet never skate (the v9.3 law: STRIDE is
       the Walking take's own, measured at e2c1 — 1.33–1.44 m a cycle for a man of 1.72) */
    const WALK = { z: 3.80, x0: -11.5, x1: 11.5, v: 1.15, stride: 1.38, turn: 0.8 };   // (v22.3, L3-6: 25 cm in from the far side — at 4.05 his hand went through the kitchen's outdoor table)
    const walk = { x: -8.5, dir: 1, turnT: 0 };
    hLive.walker = mkPerson('admintee', { parent: H.mallG, x: walk.x, z: WALK.z, ry: Math.PI / 2, height: 1.74, idle: 'Walking', look: 0,
      then: (P) => { hLive.walkDur = P.idle ? P.idle.getClip().duration : 0;
                     P.model.traverse(o => { if (o.isMesh) o.castShadow = false; }); } });   // a walker's shadow would redraw the maps every frame
    function walkerTick(wdt) {
      const P = hLive.walker; if (!P || !P.ready || runLive.on) return;
      const rate = hLive.walkDur ? WALK.v * hLive.walkDur / WALK.stride : 1;
      if (walk.turnT > 0) {
        walk.turnT = Math.max(0, walk.turnT - wdt);
        const k = smooth(1 - walk.turnT / WALK.turn), r0 = (walk.dir > 0 ? -1 : 1) * Math.PI / 2, r1 = -r0;
        P.group.rotation.y = r0 + (r1 - r0) * k;                       // through facing the far shops, never the glass
        if (P.idle) P.idle.setEffectiveTimeScale(rate * 0.55);
      } else {
        walk.x += walk.dir * WALK.v * wdt;
        if (walk.x > WALK.x1 || walk.x < WALK.x0) { walk.x = THREE.MathUtils.clamp(walk.x, WALK.x0, WALK.x1); walk.dir = -walk.dir; walk.turnT = WALK.turn; }
        else P.group.rotation.y = walk.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        if (P.idle) P.idle.setEffectiveTimeScale(rate);
      }
      P.group.position.set(walk.x, 0, WALK.z);
    }

    /* ---- THE DOOR: its two leaves on their outer stiles, swinging OUT into the corridor (the run-out film opens them;
       in play the doorway is shut by its blocker, as chapter 3's was) */
    function doorsTo(k) { for (const L of H.doorLeaves) L.hinge.rotation.y = L.s * 1.38 * k; }

    /* ---- THE NEW HANUMAN ON HIS STAND. Chapter 3's stand on the owner's counter is EMPTY on an ordinary day (the Luang
       Phu Tim went with him on Buddha Day), and the owner brings the new piece up from under his counter as he calls him
       over: it rises onto the red velvet, half a second, and its glow comes up round it (chapter 3's v21.8 glow,
       lpGlowTick). CHAD'S Hanuman amulet, every triangle within 1.4 m (the v14.14 rule). */
    const LP_Y0 = H.lpAmulet.position.y;
    const stand = { k: 0, to: 0 };
    function standShow(on, now) { stand.to = on ? 1 : 0; if (now) stand.k = stand.to; }
    function standTick(wdt) {
      stand.k += (stand.to - stand.k) * (1 - Math.exp(-wdt / 0.16));
      if (Math.abs(stand.to - stand.k) < 0.003) stand.k = stand.to;
      const on = stand.k > 0.002, e = smooth(stand.k);
      H.lpAmulet.visible = H.lpHalo.visible = on;
      H.lpAmulet.position.y = LP_Y0 - 0.05 * (1 - e);
      H.lpAmulet.scale.setScalar(0.6 + 0.4 * e);
      H.lpHalo.scale.setScalar(Math.max(0.01, e));
    }
    /* where it falls when he lets it go: lying on the counter's glass in front of its stand, at every triangle up close
       and the light cut beyond (the stand's own two levels, the far one wearing the near one's material) */
    const hDrop = new THREE.LOD(); hDrop.visible = false;
    hDrop.position.set(H.LPT.x - 0.17, H.RCNT.top + 0.008, H.LPT.z + 0.12); hDrop.rotation.set(-Math.PI / 2, 0, 0.6); H.shopG.add(hDrop);
    Promise.all([parseOnce('hanuamuletlod'), parseOnce('hanuamulet')]).then(([lo, hd]) => {
      if (!alive) return;
      let nearMat = null;
      for (const [src, d] of [[hd.scene, 0], [lo.scene, 1.4]]) {
        const m = src.clone(true); m.scale.setScalar(0.075);
        m.traverse(q => { if (!q.isMesh) return; q.castShadow = false; q.receiveShadow = true;
          if (d > 0 && nearMat) q.material = nearMat; else if (!nearMat) nearMat = q.material; });
        hDrop.addLevel(m, d);
      }
    }).catch(() => {});
    function dropShow(on) { hDrop.visible = !!on; }

    /* ---- THE HANUMAN IN HIS HAND: CHAD'S amulet at every triangle, 9 cm, its face to the lens (the Yin locket's own
       place above the fingertip, CP5e), with its own copy of the materials so its gold can be lit from within as it
       surges; a glint in its eyes, embers rising off it, the ring the roar sends out of it — additive, in the hands'
       pass (kit.hold makes it a child of the right arm). When the urge comes he closes both hands round it, the way a
       piece is held to feel it, and it rides into the clasp over the clasp's own 0.9 s. */
    const hanHeld = new THREE.Group(); hanHeld.visible = false;
    const hanAm = new THREE.Group(); hanHeld.add(hanAm);
    const hanMats = [];
    parseOnce('hanuamulet').then(hd => {
      if (!alive) return;
      const m = hd.scene.clone(true); m.scale.setScalar(0.09);
      m.traverse(q => {
        if (!q.isMesh) return;
        q.castShadow = false; q.receiveShadow = false;
        q.material = (Array.isArray(q.material) ? q.material : [q.material]).map(mt => {
          if (!mt || !mt.emissive) return mt;
          const c = mt.clone(); c.emissive.set(0xffb347); c.emissiveIntensity = 0; c.emissiveMap = c.map || null;
          hanMats.push(c); mats.push(c); return c;
        });
        if (q.material.length === 1) q.material = q.material[0];
      });
      hanAm.add(m);
    }).catch(err => { console.warn('the Hanuman amulet failed to load', err); ctx.loadFail && ctx.loadFail('hanuamulet', err); });
    const hGlowTex = tex(makeGlowTex(THREE, cnv, [255, 214, 140]));
    const hSprite = (color, ro) => {
      const m = new THREE.SpriteMaterial({ map: hGlowTex, color, transparent: true, opacity: 0, depthTest: false, depthWrite: false,
        blending: THREE.AdditiveBlending, fog: false }); mats.push(m);
      const sp = new THREE.Sprite(m); sp.renderOrder = ro; sp.visible = false; return sp;
    };
    const glint = hSprite(0xffffff, 52); glint.position.set(0.003, 0.021, 0.008); hanHeld.add(glint);
    // the light that leaks from between his palms once they have closed round it (CP7: the piece itself, turned
    // edge-on to fit the gap, read as a gold stick standing between his hands)
    const claspGlow = hSprite(0xffc463, 54); claspGlow.position.set(0, 0.012, 0.03); hanHeld.add(claspGlow);
    const hEmb = [];
    for (let i = 0; i < 14; i++) {
      const sp = hSprite(i % 3 ? 0xffa83a : 0xffd27a, 51); hanHeld.add(sp);
      hEmb.push({ sp, ph: i / 14, a: hash(i, 71) * Math.PI * 2, r: 0.006 + 0.022 * hash(i, 73), rise: 0.7 + 0.6 * hash(i, 79) });
    }
    const hRing = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(makeShockRing(THREE, cnv)), color: 0xffc860, transparent: true, opacity: 0,
      depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    hRing.renderOrder = 53; hRing.visible = false; hanHeld.add(hRing); mats.push(hRing.material);
    owned.push({ dispose: () => { if (kit && kit.holding && kit.holding() === hanHeld) kit.hold(null); } });
    const HELD_POS = [0.02, 0.0, -0.19];
    const hold = { mode: '', k: 1, p0: new THREE.Vector3(), q0: new THREE.Quaternion(), p1: new THREE.Vector3(), q1: new THREE.Quaternion() };
    /* (CP7, photographed: at HELD_POS — the Yin locket's place, "above the fingertip" — it floated over the finger on a
       desktop and sat BEHIND the finger on a phone; neither read as held.) It hangs from his fingertip by its loop now,
       the way a piece is held up to be looked at: the index's last joint, carried on past itself to the tip, measured
       off the rig in the arm's own frame each time it is taken (so a re-laid phone frame cannot leave it in the air);
       the loop a few millimetres over the tip, the piece hanging under it, a centimetre nearer the lens than the finger
       so it hangs in front of it. HOLD_TUNE is for a probe (stage.han.tune). */
    const HOLD_TUNE = { up: 0.006, near: 0.012, side: 0, tilt: -0.25 };
    const _ft2 = new THREE.Vector3(), _ft3 = new THREE.Vector3(), _ftd = new THREE.Vector3();
    function fingertipIn(arm) {
      let b2 = null, b3 = null;
      arm.traverse(o => { if (!o.isBone) return; if (o.name === 'f_index02R') b2 = o; else if (o.name === 'f_index03R') b3 = o; });
      if (!b2 || !b3) return null;
      arm.updateMatrixWorld(true);
      b2.getWorldPosition(_ft2); b3.getWorldPosition(_ft3);
      _ftd.subVectors(_ft3, _ft2);
      return arm.worldToLocal(_ft3.addScaledVector(_ftd, 0.85));
    }
    function hangFromTip() {
      const arm = hanHeld.parent, tip = arm ? fingertipIn(arm) : null;
      if (!tip) return false;
      hanHeld.rotation.set(ARM_INV.x + HOLD_TUNE.tilt, ARM_INV.y, ARM_INV.z);
      _ftd.set(HOLD_TUNE.side, -(0.045 - HOLD_TUNE.up), HOLD_TUNE.near).applyQuaternion(hanHeld.quaternion);
      hanHeld.position.copy(tip).add(_ftd);
      return true;
    }
    function hanHeldShow(mode) {
      if (!kit || !kit.hold) return;
      if (!mode) { hanHeld.visible = false; hold.mode = ''; if (!kit.holding || kit.holding() === hanHeld) kit.hold(null); return; }
      hanHeld.visible = true;
      if (mode === 'hand') {
        kit.hold(hanHeld, { pos: HELD_POS, rot: [ARM_INV.x - 0.25, ARM_INV.y, ARM_INV.z] });
        hangFromTip();
        hold.mode = 'hand'; hold.k = 1; hanAm.scale.setScalar(1); hanAm.rotation.y = 0; hanAm.visible = true; claspGlow.visible = false;
      } else {
        // the clasp's place and turn are kit.hold's own (between the palms): read them, then ease there from the hand's
        hold.p0.copy(hanHeld.position); hold.q0.copy(hanHeld.quaternion);
        kit.hold(hanHeld, { clasp: true, lift: 0.012 });
        hold.p1.copy(hanHeld.position); hold.q1.copy(hanHeld.quaternion);
        hanHeld.position.copy(hold.p0); hanHeld.quaternion.copy(hold.q0);
        hold.mode = 'clasp'; hold.k = 0;
      }
    }

    /* ---- THE VISION. Chad's Hanuman (chapter 3's file), HUGE — 4.6 m — in translucent gold fire, standing before him
       wherever he looks: a vision is in his mind, not in the room, so it is drawn OVER everything (the depth buffer is
       cleared under it once the shop is drawn: `clearer`, the first thing drawn after every room surface) and it keeps
       to his line of sight a step behind his turning. Out of the floor, leaning toward the lens. Two layers as in
       chapter 3 — one solid body of light (its depth laid first, then its colour on that depth only, so its near arm
       hides its far side: the Yin ghost's two passes, v22.0 CP5) and a thin additive shell — over a halo that breathes,
       embers round it. Unlit and additive: no light, so the light count never changes (v15.1).
       (CP7, photographed: stood on the floor 6.8 m out, its FACE landed under the stat bars on a phone and above the
       frame on a desktop — the shot was its costume. Now its face is put where the eye goes: the base is solved every
       frame from the lens as it is — its fov AND its pitch — so the face sits in the middle, a little above centre
       (`ndc`: 32 % of the way from the middle to the top — clear of the stat bars on a phone, its crown included, at
       the urge's narrowest lens), and the figure sinks into the floor as far as that takes — a vision rises out of the
       ground, it does not stand on it. `lean`: the metres its face comes nearer as it leans in. FACE is the
       forward-most part at head height, in heights, measured off the scan: masters/v22.0/cp7/hanuslices.mjs) */
    const VIS = { d: 8.5, h: 4.6, ndc: 0.32, lean: 0.6 };
    const FACE = { x: -0.14, y: 0.78, z: 0.42 };
    const hanVis = new THREE.Group(); hanVis.visible = false; hanVis.rotation.order = 'YXZ'; world.add(hanVis);
    const visMats = [];
    let visReady = false;
    { const cm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, transparent: true }); mats.push(cm);
      const clearer = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), cm);
      clearer.renderOrder = 899; clearer.frustumCulled = false; clearer.onBeforeRender = (r) => r.clearDepth(); hanVis.add(clearer); }
    parseOnce('hanuman').then(gl => {
      if (!alive) return;
      const src = gl.scene; src.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(src), k = VIS.h / (bb.max.y - bb.min.y);
      const pre = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true }); mats.push(pre);
      for (const [color, op, blend, sc, ro] of [[0xffd27a, 0.74, THREE.NormalBlending, 1.0, 901], [0xffa83a, 0.34, THREE.AdditiveBlending, 1.025, 902]]) {
        const m = src.clone(true), pres = [];
        m.traverse(o => {
          if (!o.isMesh) return;
          const mt = new THREE.MeshBasicMaterial({ map: o.material.map || null, color, transparent: true, opacity: 0, depthWrite: false,
            depthFunc: THREE.LessEqualDepth, blending: blend, fog: false, side: THREE.FrontSide });
          mt.userData.peak = op; visMats.push(mt); mats.push(mt);
          o.material = mt; o.castShadow = false; o.receiveShadow = false; o.renderOrder = ro; o.frustumCulled = false;
          if (blend === THREE.NormalBlending) {          // the body's depth, laid first
            const pm = new THREE.Mesh(o.geometry, pre); pm.renderOrder = 900; pm.frustumCulled = false;
            pm.position.copy(o.position); pm.quaternion.copy(o.quaternion); pm.scale.copy(o.scale); pres.push([o.parent, pm]);
          }
        });
        for (const [par, pm] of pres) par.add(pm);
        const w = new THREE.Group(); w.scale.setScalar(k * sc); w.position.y = -bb.min.y * k * sc; w.add(m); hanVis.add(w);
      }
      visReady = true;
    }).catch(err => { console.warn('hanuman failed to load', err); ctx.loadFail && ctx.loadFail('hanuman', err); });
    const visHalo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hGlowTex, color: 0xffb04a, transparent: true, opacity: 0,
      depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    visHalo.renderOrder = 898; visHalo.frustumCulled = false; world.add(visHalo); visHalo.visible = false; mats.push(visHalo.material);
    const VEMB = 80, visEmbGeo = new THREE.BufferGeometry(), visEmbSeed = [];
    for (let i = 0; i < VEMB; i++) visEmbSeed.push([hash(i, 3) * Math.PI * 2, 0.5 + hash(i, 5) * 1.3, hash(i, 7), 0.4 + hash(i, 11) * 0.8, (hash(i, 13) - 0.5) * 2]);
    visEmbGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(VEMB * 3), 3));
    const visEmbMat = new THREE.PointsMaterial({ map: hGlowTex, color: 0xffd090, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0,
      depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(visEmbMat);
    const visEmb = new THREE.Points(visEmbGeo, visEmbMat); visEmb.frustumCulled = false; visEmb.renderOrder = 905; visEmb.visible = false; world.add(visEmb);

    /* ---- THE EXPERIENCE'S STATE, every number eased on wall time; `run` cancels a beat a reset or a second start
       has made stale (the Yin's shape) */
    const hanX = { on: false, run: 0, released: false, tries: 0, uw: 0, uwTo: 0, gold: 0, goldTo: 0, emb: 0, embTo: 0,
                   glintT: -1, ring: -1, fovK: 0, fovTo: 0, kick: 0, kickWas: 0, silent: 0, pushWas: { p: 0, y: 0 },
                   vis: { on: false, t: 0, placed: false, burst: 0, base: new THREE.Vector3() } };
    const _hq = new THREE.Quaternion(), _hu = new THREE.Vector3(), _hv = new THREE.Vector3(), _hc = new THREE.Vector3(), _hw = new THREE.Vector3();
    const _vt = new THREE.Vector3(), _vo = new THREE.Vector3();
    function visShow(on) { const V = hanX.vis; V.on = !!on; if (on) { V.t = 0; V.placed = false; V.burst = 0; } }
    // (for the probes: where its face is on the screen, as NDC — CP7's framing is checked by number, not only by eye)
    function visFaceNdc() {
      if (!hanVis.visible) return null;
      _hw.set(FACE.x * VIS.h, FACE.y * VIS.h, FACE.z * VIS.h).applyMatrix4(hanVis.matrixWorld).project(camera);
      return [+_hw.x.toFixed(3), +_hw.y.toFixed(3)];
    }
    function visTick(wdt) {
      const V = hanX.vis;
      // (v23.1) last frame's push on the lens comes off first: the vision is solved from the look the player owns
      if (hanX.pushWas.p || hanX.pushWas.y) { pitch.rotation.x -= hanX.pushWas.p; yaw.rotation.y -= hanX.pushWas.y; hanX.pushWas.p = hanX.pushWas.y = 0; }
      if (!V.on || !visReady) { hanVis.visible = visHalo.visible = visEmb.visible = false; return; }
      V.t += wdt;
      const rise = smooth(cl01(V.t / 1.5)), lean = smooth(cl01((V.t - 0.8) / 2.4));
      if (V.burst > 0) V.burst = Math.min(1, V.burst + wdt / 0.55);
      const b = V.burst, k = rise * (1 - b);
      hanVis.visible = k > 0.003;
      /* THE PUSH (v23.1, Chad: "the screen can slightly shake or move around so that the hanuman looks like it is moving
         along together with the player's camera movement. Like it is really trying to get into the player"): while it is
         up the lens sways and shivers — laid on his look and taken off again next frame (the roll is the gesture's own,
         kit.hands, so only the yaw and the pitch) — and the figure is solved from the lens as it is after that and held to
         it tightly below: the shop moves behind it and it stays on him, a sway the follow keeps up with, a shiver it does
         not */
      if (k > 0.003 && getState() === 'play') {
        const tt = hLive.t, a = k * (0.5 + 0.5 * lean);
        hanX.pushWas.p = a * (0.012 * Math.sin(tt * 1.7) + 0.005 * Math.sin(tt * 11.3));
        hanX.pushWas.y = a * (0.016 * Math.sin(tt * 1.1 + 0.6) + 0.004 * Math.sin(tt * 13.7 + 2.0));
        pitch.rotation.x += hanX.pushWas.p; yaw.rotation.y += hanX.pushWas.y;
      }
      // ITS FACE'S PLACE ON THIS FRAME: on the ray through (0, VIS.ndc) of the lens as it IS — its pitch included. (CP7,
      // photographed: he takes the piece looking DOWN at its stand, 16° under the level, and a face solved on the level
      // rode up behind the stat bars on a phone and off the top of a desktop's frame — worse as the lens drew in on the
      // urge.) It comes VIS.lean metres nearer as it leans in, so the lean reads as an approach, not a change of pose.
      // The base is solved back from that face through the vision's own turn and lean, and eased after it, so it follows
      // his eyes the way a thing in the mind does — never glued to the glass.
      camera.getWorldPosition(_hc);
      const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), D = VIS.d - FACE.z * VIS.h - VIS.lean * lean;
      _vt.set(0, VIS.ndc * tanH * D, -D); camera.localToWorld(_vt);
      // turned to him: from where it stands once it is placed, and on its first frame from his own heading (where it
      // stood last time is no guide)
      if (!V.placed) camera.getWorldDirection(_hv);
      // (v23.1: its own name — a `yaw` declared here shadowed the camera rig's for the whole function, and the push
      //  above, which writes the rig's, threw on every frame and froze the vision)
      const faceYaw = V.placed ? Math.atan2(_hc.x - hanVis.position.x, _hc.z - hanVis.position.z) : Math.atan2(-_hv.x, -_hv.z);
      hanVis.rotation.set(0.13 * lean, faceYaw, 0, 'YXZ');
      const sc = 1 + 0.35 * smooth(b);
      _vo.set(FACE.x * VIS.h * sc, FACE.y * VIS.h * sc, FACE.z * VIS.h * sc).applyEuler(hanVis.rotation);
      _vt.sub(_vo);
      if (!V.placed) { V.base.copy(_vt); V.placed = true; } else V.base.lerp(_vt, 1 - Math.exp(-wdt * 6.5));   // (v23.1: 2.2 → 6.5, held to his eyes)
      hanVis.position.copy(V.base); hanVis.position.y -= VIS.h * 0.55 * (1 - rise);
      hanVis.scale.setScalar(sc);
      hanVis.updateMatrixWorld(true);
      const flick = 0.86 + 0.14 * Math.sin(hLive.t * 9.3) * Math.sin(hLive.t * 5.7 + 1.3), beat = 0.5 + 0.5 * Math.sin(hLive.t * (hanX.fovTo > 0 ? 13.4 : 7.0));
      for (const m of visMats) m.opacity = m.userData.peak * k * (m.blending === THREE.AdditiveBlending ? flick * (0.85 + 0.35 * beat) : 1);
      // the halo behind its head and shoulders, and its embers: drawn up into it as it rises, flung out of it when it bursts
      _hw.set(FACE.x * VIS.h, VIS.h * 0.66, 0).applyMatrix4(hanVis.matrixWorld);
      visHalo.visible = visEmb.visible = k > 0.003 || (b > 0 && b < 1);
      visHalo.position.copy(_hw); camera.getWorldQuaternion(visHalo.quaternion);
      visHalo.scale.setScalar((5.2 + 0.4 * Math.sin(hLive.t * 6.0)) * (1 + 0.6 * b));
      visHalo.material.opacity = 0.5 * k * flick * (0.8 + 0.4 * beat);
      const EP = visEmbGeo.attributes.position;
      for (let i = 0; i < VEMB; i++) {
        const [a0, r0, ph, rs, sp] = visEmbSeed[i], u = (hLive.t * rs * 0.3 + ph) % 1, a = a0 + hLive.t * sp * 0.5;
        const rr = (r0 * (1.2 - 0.6 * rise) + 0.2) * (1 + 6 * b * b);
        EP.setXYZ(i, _hw.x + Math.cos(a) * rr, _hw.y - VIS.h * 0.45 + u * VIS.h * 1.05 + 3 * b * (ph - 0.3), _hw.z + Math.sin(a) * rr);
      }
      EP.needsUpdate = true;
      visEmbMat.opacity = Math.min(1, 0.9 * (k + (b > 0 ? 1.2 * (1 - b) : 0)));
      if (b >= 1) { V.on = false; hanVis.visible = visHalo.visible = visEmb.visible = false; }
    }
    function hanTick(wdt) {
      const ease = (v, to, s) => v + (to - v) * (1 - Math.exp(-wdt / s));
      hanX.uw = ease(hanX.uw, hanX.uwTo, hanX.uwTo > hanX.uw ? 0.12 : 0.9);
      hanX.gold = ease(hanX.gold, hanX.goldTo, hanX.goldTo > hanX.gold ? 0.3 : 0.5);
      hanX.emb = ease(hanX.emb, hanX.embTo, 0.4);
      const beat = 0.5 + 0.5 * Math.sin(hLive.t * (hanX.fovTo > 0 ? 13.4 : 7.0));
      for (const m of hanMats) {
        if (!m.emissiveMap && m.map) { m.emissiveMap = m.map; m.needsUpdate = true; }
        m.emissiveIntensity = hanX.gold * (0.35 + 0.45 * beat);
      }
      // the glint in its eyes, once, at the weight of it
      if (hanX.glintT >= 0) {
        hanX.glintT += wdt; const k = hanX.glintT / 0.45;
        glint.visible = k < 1; glint.material.opacity = k < 1 ? Math.sin(Math.PI * k) : 0;
        glint.scale.setScalar(0.01 + 0.035 * Math.sin(Math.PI * Math.min(1, k)));
        if (k >= 1) hanX.glintT = -1;
      }
      // the embers rising off it — up the vm scene's own up, carried into the held frame
      if (hanHeld.visible && hanX.emb > 0.01) {
        hanHeld.getWorldQuaternion(_hq); _hu.set(0, 1, 0).applyQuaternion(_hq.invert());
        for (const e of hEmb) {
          e.ph = (e.ph + wdt * 0.55 * e.rise) % 1;
          const u = e.ph, a = e.a + hLive.t * 1.3;
          e.sp.position.set(Math.cos(a) * e.r, 0, Math.sin(a) * e.r * 0.5).addScaledVector(_hu, 0.012 + u * 0.17);
          const sc = 0.006 + 0.013 * Math.sin(Math.PI * u); e.sp.scale.set(sc, sc, 1);
          e.sp.material.opacity = Math.sin(Math.PI * u) * hanX.emb * 0.85; e.sp.visible = true;
        }
      } else for (const e of hEmb) e.sp.visible = false;
      // the ring the roar sends out of it, past the edges of the frame
      if (hanX.ring >= 0) {
        hanX.ring += wdt; const k = hanX.ring / 0.7;
        hRing.visible = k < 1; hRing.scale.setScalar(0.03 + 1.9 * smooth(Math.min(1, k))); hRing.material.opacity = 0.95 * Math.max(0, 1 - k);
        if (k >= 1) hanX.ring = -1;
      }
      // into the clasp, over the clasp's own 0.9 s: the piece goes in between his palms and is gone from sight (it is
      // held, not shown), and the gold leaks out between them — breathing with the heart, brightest as the urge pulls
      if (hold.mode === 'clasp') {
        if (hold.k < 1) {
          hold.k = Math.min(1, hold.k + wdt / 0.9); const e = smooth(hold.k);
          hanHeld.position.lerpVectors(hold.p0, hold.p1, e); hanHeld.quaternion.slerpQuaternions(hold.q0, hold.q1, e);
          hanAm.scale.setScalar(Math.max(0.001, 1 - e)); hanAm.visible = e < 0.98;
        }
        const g = smooth(hold.k) * (0.45 + 0.55 * hanX.gold) * (0.7 + 0.3 * beat);
        claspGlow.visible = g > 0.01; claspGlow.material.opacity = Math.min(1, g);
        claspGlow.scale.setScalar(0.05 + 0.03 * beat + 0.04 * hanX.fovK);
      }
      visTick(wdt);
      // the lens drawn in toward it (being pulled), and the kick of the roar — both laid on the look the player owns
      const st = getState();
      hanX.fovK = ease(hanX.fovK, hanX.fovTo, hanX.fovTo > hanX.fovK ? 2.2 : 0.6);
      if (st === 'play') {
        const fov = hanX.fovK < 0.002 && hanX.fovTo === 0 ? BASE_FOV : BASE_FOV - 14 * hanX.fovK;
        if (Math.abs(camera.fov - fov) > 0.005 && (hanX.on || hanX.fovK > 0.0001 || camera.fov < BASE_FOV)) { camera.fov = fov; camera.updateProjectionMatrix(); }
        pitch.rotation.x += hanX.kick - hanX.kickWas; hanX.kickWas = hanX.kick;
        hanX.kick *= Math.exp(-wdt * 5.5); if (hanX.kick < 1e-4) { pitch.rotation.x -= hanX.kickWas; hanX.kick = hanX.kickWas = 0; }
      }
    }

    /* ---- THE MALL AROUND THE SHOP: chapter 3's seven small sounds of a Golden Mile afternoon (h4*, its own copies), one
       at a time on the chapter's clock from a seeded stream, panned from where each comes from — a neighbour's shutter,
       a trolley, a phone next door, a till, a plastic bag, a child, slippers. Only while he browses; never under the
       experience; reset() rewinds the stream (the v8.1 law) */
    const H_AMB = [
      { n: 'h4shutter', v: 0.30, at: () => ({ x: hSide(6, 12), z: 2.5 }) },
      { n: 'h4trolley', v: 0.30, at: () => ({ x: hSide(0, 10), z: 2.5 }) },
      { n: 'h4phone', v: 0.14, at: () => ({ x: hSide(6, 7), z: -3.0 }) },
      { n: 'h4cash', v: 0.18, at: () => ({ x: hSide(6, 7), z: -2.0 }) },
      { n: 'h4bag', v: 0.26, at: () => ({ x: hSide(0, 4), z: 1.0 }) },
      { n: 'h4child', v: 0.18, at: () => ({ x: hSide(2, 9), z: 2.5 }) },
      { n: 'h4slippers', v: 0.30, at: () => ({ x: hSide(0, 6), z: 1.5 }) }
    ];
    const hAmb = { at: 0, seed: 0 };
    const hRand = () => hash(++hAmb.seed, 97);
    const hSide = (lo, hi) => (hRand() < 0.5 ? -1 : 1) * (lo + hRand() * (hi - lo));
    function hAmbTick() {
      if (worldOf(yaw.position.x) !== 'H' || !(phase === 'han' || phase === 'hanHold') || hanX.on || getState() !== 'play') return;
      if (!hAmb.at) { hAmb.at = dayClock.t + 6; return; }
      if (dayClock.t < hAmb.at) return;
      const a = H_AMB[Math.floor(hRand() * H_AMB.length) % H_AMB.length], p = a.at();
      if (worldSfx) worldSfx(a.n, a.v * (quiet() ? 1 : 0.66), 1, panAt(HX + p.x, p.z));
      hAmb.at = dayClock.t + 8 + hRand() * 10;
    }
    /* the shop's beds, by where he stands (chapter 3's v21.13 levels): the A/C and its fans, the corridor's people
       through the glass (louder at the front), the mall's own air, and the radio by the altar (its pan its bearing);
       under the roar every one of them goes under water, and for the 0.4 s after he lets go, nothing at all */
    const mixH = { air: 0, walla: 0, mall: 0, radio: 0 };
    function mixBedsH(wdt, st) {
      const B = DATA.ambience.beds, inH = worldOf(yaw.position.x) === 'H';
      const z = yaw.position.z, front = cl01((z + 4.5) / 4.0), out = z > 0.15;
      const live = inH && st !== 'result' && st !== 'complete';
      const sink = (1 - 0.82 * hanX.uw) * (1 - hanX.silent);
      const dR = Math.hypot(yaw.position.x - (HX + RADIO_H.x), z - RADIO_H.z);
      const radio = live ? (out ? 0.07 : 0.3 * (0.55 + 0.45 / (1 + (dR / 3.0) ** 2))) * sink * (1 - 0.6 * hanX.uw) : 0;
      const air = live ? (out ? 0.03 : 0.11) * sink : 0;
      const walla = live ? (out ? 0.8 : 0.36 + 0.44 * front) * sink : 0;
      const mall = live ? (out ? 0.34 : 0.12 + 0.2 * front) * sink : 0;
      const k = 1 - Math.exp(-wdt / (hanX.silent ? 0.05 : 0.8));
      mixH.radio += (radio - mixH.radio) * k; mixH.air += (air - mixH.air) * k;
      mixH.walla += (walla - mixH.walla) * k; mixH.mall += (mall - mixH.mall) * k;
      B[4][1] = mixH.air; B[5][1] = mixH.walla; B[6][1] = mixH.mall; B[7][1] = mixH.radio;
      B[7][2] = inH ? panAt(HX + RADIO_H.x, RADIO_H.z) : 0;
    }
    function hTick(wdt) {
      if (wdt <= 0) return;
      if (Math.abs(yaw.position.x - HX) > 60 && !hanX.on) return;
      hLive.t += wdt;
      H.lpGlowTick(hLive.t);
      standTick(wdt);
      walkerTick(wdt);
      hanTick(wdt);
    }

