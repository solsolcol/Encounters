    /* ============================================== THE YIN EXPERIENCE (CP5)
       S1·09: "an electric-like numbness travelling up my arm, followed by an intense cold". On the chapter's clock
       from the press, his look his own: the locket in his hand (kit.hold) with static crawling from it up his arm and
       the hand trembling (kit.tremble), his heart jumping (kit.pulse, heard and on the monitor); then the cold — what
       it does to HIM, not ice on a lens (Chad: "Why the frost effect has snowflakes? It makes no sense"): the edges of
       his sight blurring and going blue and the world dimming (kit.chill), the picture lagging behind his eyes
       (kit.smear), his heart slowing and missing and jumping while the monitor goes wild, his breath fogging, the
       shop's red draining to a cold blue-white, the candles shrinking, the fan running down, the tape on the
       counter sagging (the song's own source slowing: the bed RATE, main.js's loopRate); then a young woman at
       the very edge of his sight who is gone before his eyes reach her, and her humming beside him — the tape's
       voice, without the tape; then STEADY (the thirty-first seam): keep her steady and set her down gently. The
       set-down: the tape runs down and stops with a click, a sigh at his ear, the warmth back over four seconds, the
       candles straightening, his promise. Every number below is on WALL time or the chapter's clock (the v7.4 law). */
    /* the cold's light: the same tubes gone thin and blue, the room a third darker (CP5a re-derived it from the
       brighter shop; the edge blur, the grey and the dimming on the picture are kit.chill's, on top) */
    const Y_COLD = {
      stops: [[0.00, '#24303c'], [0.30, '#1e2833'], [0.60, '#18202a'], [1.00, '#12181f']],
      bg: 0x12181f, fog: [0x1a222c, 0.02],
      hemi: [0xd6e6ff, 0x1c2430, 0.52], key: [0xdcecff, 0.4, 1, 6, 2], fill: [0x9cc4ff, 0.24],
      stars: 0, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xd6e6ff, 0x1c2430, 0.66], vmKey: [0xdcecff, 0.5]
    };
    const RADIO = { x: YSHOP.x1 - 0.12, z: -2.2 }, BACKROOM = { x: YSHOP.x0 + 0.68, z: YSHOP.z0 + 0.3 }, DOORBELL = { x: 0.3, z: -0.19 };
    const Y_SOUNDS = ['y4song', 'y4dread', 'y4mall', 'y4hum', 'y4tapeclick', 'y4zap', 'y4heart', 'y4shiver', 'y4breath', 'y4sigh',
                      'y4bell', 'y4tube', 'y4beads', 'y4curtain', 'y4candle', 'y4creak', 'y4box', 'y4setdown', 'y4clatter', 'y4sting', 'y4radio', 'y4cry'];
    if (warmSounds) warmSounds(Y_SOUNDS);
    const yin = { on: false, run: 0, setDown: false, cold: 0, coldTo: 0, numb: 0, numbTo: 0, puffT: 0,
                  rate: 1, gain: 1, stopping: false, stopped: false, clicked: false, bellSwing: 0, radioDip: 0,
                  girl: { a: 0, to: 0, shows: 0, side: 1, placed: false, nextAt: 0 } };
    /* his breath: three puffs that fog in front of him and drift away (world sprites, recycled) */
    const puffs = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.SpriteMaterial({ map: yLive.tSmoke, color: 0xe4eef6, transparent: true, opacity: 0, depthWrite: false, fog: false }); mats.push(m);
      const sp = new THREE.Sprite(m); sp.visible = false; worldY.add(sp); puffs.push({ sp, t: 1, v: new THREE.Vector3() });
    }
    /* the locket in his hand, and the static crawling from it up his arm — drawn in the hands' pass (kit.hold makes
       it a child of the right arm). Its frame is turned to undo the arm's rest (0.50, 0.28, −0.48), so +z faces the
       lens. */
    const yinHeld = new THREE.Group(); yinHeld.visible = false;
    const ARM_UP = new THREE.Vector3(0.42, -0.5, 0.76).normalize();      // up the forearm, in the held frame
    const arcs = [];
    let heldFace = null;
    {
      const gold = M({ color: 0xd2a640, roughness: 0.32, metalness: 0.85, emissive: 0x2a1a04, emissiveIntensity: 0.5 });
      const lk = new THREE.Group(); lk.scale.setScalar(1.35); yinHeld.add(lk);
      const heldLinks = [];
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0035, 8, 28), gold); lk.add(rim);
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.004, 28), gold); back.rotation.x = Math.PI / 2; back.position.z = -0.002; lk.add(back);
      const fm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, visible: false }); mats.push(fm);
      const fg = new THREE.CircleGeometry(0.018, 28), fuv = fg.attributes.uv;
      for (let i = 0; i < fuv.count; i++) fuv.setXY(i, 0.28 + fuv.getX(i) * 0.44, 1 - (0.08 + (1 - fuv.getY(i)) * 0.4));
      heldFace = new THREE.Mesh(fg, fm); heldFace.position.z = 0.0015; lk.add(heldFace);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.018, 28), M({ color: 0xbfd4cf, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }));
      glass.position.z = 0.0025; lk.add(glass);
      const bail = new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.0012, 4, 10), gold); bail.position.set(0, 0.025, 0); lk.add(bail);
      /* CHAD'S yin amulet in his hand (v22.0 CP5: "this is the yin amulet that the player holds"): the near cut, every
         triangle, 10 cm with its bail (7.5 read as a coin at the fingertip in the photographs), her portrait to the lens;
         the drawn locket stands until it lands */
      { const drawn = [rim, back, heldFace, glass, bail];
        yinAmulet().then(A => {
          if (!alive) return;
          const m = A.near.clone(true); m.scale.setScalar(0.1 / 1.35); lk.add(m);
          for (const o of drawn) o.visible = false;
          // the chain re-laid for her size: through the bail (its ring 4.5 cm up), back over her ghost's face on the
          // locket's back, and down behind her onto his fingers
          heldLinks.forEach((ln, k) => { const u = k / 17;
            ln.position.set(0.006 * Math.sin(u * 5), 0.033 - u * 0.1, -(0.0105 + 0.006 * Math.sin(Math.PI * Math.min(1, u * 1.4))) * Math.min(1, u * 4) - u * 0.004);
            ln.scale.setScalar(1.25); });
        }).catch(() => {}); }
      // the chain, from the bail over the back of the locket and down onto his fingers (CP5e: held up on the fingertip
      // with the chain rising out of the frame, it read as a locket hanging from something above him)
      const chainG = new THREE.TorusGeometry(0.003, 0.0008, 3, 6);
      for (let k = 0; k < 18; k++) {
        const ln = new THREE.Mesh(chainG, yinChainMat), u = k / 17;
        ln.position.set(0.005 * Math.sin(u * 5), 0.027 - u * 0.078, -0.004 - 0.007 * Math.sin(Math.PI * Math.min(1, u * 1.4)) - u * 0.003);
        ln.rotation.set(u * 2, k % 2 ? Math.PI / 2 : 0, 0); lk.add(ln); heldLinks.push(ln);
      }
      // the cold creeping from the locket up his arm: soft blue lights that rise from her and fade on the wrist, one
      // after another (CP5e: the first build drew jagged white threads here, and in the photographs they read as
      // scribbles on the skin, not as cold). Additive, over the skin, in the hands' pass.
      for (let i = 0; i < 7; i++) {
        const m = new THREE.SpriteMaterial({ map: yLive.tGlow, color: 0x8cc8ff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
        mats.push(m);
        const sp = new THREE.Sprite(m); sp.renderOrder = 50; sp.visible = false; yinHeld.add(sp);
        arcs.push({ sp, ph: i / 7, side: (hash(i, 41) - 0.5) * 2, lift: (hash(i, 43) - 0.5) * 2 });
      }
      const gm = new THREE.SpriteMaterial({ map: yLive.tGlow, color: 0x7cc4ff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      mats.push(gm);
      yin.glow = new THREE.Sprite(gm); yin.glow.scale.set(0.09, 0.09, 1); yin.glow.renderOrder = 51; yinHeld.add(yin.glow);
      owned.push({ dispose: () => {
        if (kit && kit.holding && kit.holding() === yinHeld) kit.hold(null);
        yinHeld.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      } });
    }
    const ARM_INV = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.50, 0.28, -0.48)).invert());
    function heldShow(on) {
      yinHeld.visible = !!on;
      if (!kit || !kit.hold) return;
      if (on) {
        if (yLive.girlTex && heldFace) { heldFace.material.map = yLive.girlTex; heldFace.material.visible = true; heldFace.material.needsUpdate = true; }
        // above the fingertip, clear of the hand (chosen from nine photographed placements — at the palm the index finger
        // covered her face, CP5e)
        kit.hold(yinHeld, { pos: [0.018, 0.005, -0.19], rot: [ARM_INV.x - 0.25, ARM_INV.y, ARM_INV.z] });
      } else if (kit.holding && kit.holding() === yinHeld) kit.hold(null);
    }
    const _as = new THREE.Vector3(), _au = new THREE.Vector3(), _ap = new THREE.Vector3();
    function arcsTick(wdt) {
      const k = yin.numb;
      yin.glow.material.opacity = k * (0.3 + 0.12 * Math.sin(yT * 3.1));       // her glow: a slow breath, not a buzz
      if (k < 0.02) { for (const a of arcs) a.sp.visible = false; return; }
      _as.set(0, 0, 1).cross(ARM_UP).normalize(); _au.copy(ARM_UP).cross(_as).normalize();
      const reach = 0.08 + 0.16 * k;                                          // further up the arm as he goes numb
      for (const a of arcs) {
        a.ph = (a.ph + wdt * (0.32 + 0.1 * k)) % 1;
        const u = a.ph, wob = Math.sin(yT * 2.3 + a.side * 4) * 0.004;
        _ap.copy(ARM_UP).multiplyScalar(u * reach).addScaledVector(_as, a.side * 0.008 * (0.4 + u) + wob).addScaledVector(_au, a.lift * 0.006);
        a.sp.position.copy(_ap);
        const sc = 0.03 + 0.05 * Math.sin(Math.PI * u) * (0.6 + 0.4 * k); a.sp.scale.set(sc, sc, 1);
        a.sp.material.opacity = Math.sin(Math.PI * u) * Math.min(1, k * 1.1) * 0.55;
        a.sp.visible = true;
      }
    }
    /* CP5e · HE TURNS FROM THE COUNTER with her in his hand, to hold her up to the shop's light — looking down the
       shop: the aisle and the cabinets, the altar at the back, her portrait on the right wall. It is also the only
       view in which the frame's edges can hold her: facing the keeper, every spot at the edge of a desktop's frame
       is behind the counter, in the stock or past the wall (the probe, at the counter: 36 candidates, 36 refused).
       1.4 s on wall time, eased; held still under a panel; his look is his own again the moment it ends. */
    const viewTurn = { on: false, t: 0, secs: 1.4, y0: 0, y1: 0, p0: 0, p1: 0 };
    function viewTurnStart(tx, tz, pitchTo, secs) {
      const dx = tx - yaw.position.x, dz = tz - yaw.position.z, want = Math.atan2(-dx, -dz);
      const d = Math.atan2(Math.sin(want - yaw.rotation.y), Math.cos(want - yaw.rotation.y));
      Object.assign(viewTurn, { on: true, t: 0, secs, y0: yaw.rotation.y, y1: yaw.rotation.y + d, p0: pitch.rotation.x, p1: pitchTo });
    }
    function viewTurnTick(wdt) {
      if (!viewTurn.on || getState() !== 'play') return;
      viewTurn.t = Math.min(1, viewTurn.t + wdt / viewTurn.secs);
      const k = viewTurn.t * viewTurn.t * (3 - 2 * viewTurn.t);
      yaw.rotation.y = viewTurn.y0 + (viewTurn.y1 - viewTurn.y0) * k;
      pitch.rotation.x = viewTurn.p0 + (viewTurn.p1 - viewTurn.p0) * k;
      if (viewTurn.t >= 1) viewTurn.on = false;
    }
    /* THE GIRL at the edge of the frame — of THIS screen (a phone's half-width is ~19°, a desktop's ~49°): put where
       the frame ends, held there in the world, and gone the moment his look turns toward her (before it arrives).
       Twice at most, the second time on the other side. */
    const _gd = new THREE.Vector3(), _gp = new THREE.Vector3(), _gq = new THREE.Vector3();
    function halfFovH() { return Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect); }
    function girlFree(x, z) {
      if (x < YSHOP.x0 + 0.35 || x > YSHOP.x1 - 0.35 || z < YSHOP.z0 + 0.4 || z > YSHOP.z1 - 0.5) return false;
      for (const b of (S && S.blockers) || []) if (b.max.y > 0.5 && x > b.min.x - 0.12 && x < b.max.x + 0.12 && z > b.min.z - 0.12 && z < b.max.z + 0.12) return false;
      // never inside the keeper (she stands behind the counter, where the narrow frame's spots fall)
      if (Math.hypot(x - KEEP.x, z - KEEP.z) < 0.62) return false;
      return true;
    }
    /* does the line from him to a spot pass through anything tall (a cabinet, a shelf, the back wall)? A girl behind
       the stock is not a girl at the edge of his sight. 2-D slab test against every blocker taller than a counter:
       furniture's collision COLUMNS all stand to 1.40 whatever is drawn (blockers()' solid, the v5.03 law), so the
       counter he leans on read as a wall at the first threshold (1.2) and every spot past it failed — the probe
       photographs: she never came. Only what really stands above 1.45 (shelves, the walls) hides her. */
    function girlSeen(ax, az, bx, bz) {
      for (const b of (S && S.blockers) || []) {
        if (b.max.y <= 1.45) continue;
        let t0 = 0, t1 = 1;
        const ok = [[ax, bx - ax, b.min.x, b.max.x], [az, bz - az, b.min.z, b.max.z]].every(([o, d, lo, hi]) => {
          if (Math.abs(d) < 1e-9) return o >= lo && o <= hi;
          let u0 = (lo - o) / d, u1 = (hi - o) / d; if (u0 > u1) [u0, u1] = [u1, u0];
          t0 = Math.max(t0, u0); t1 = Math.min(t1, u1); return t0 <= t1;
        });
        if (ok && t1 > 0.02 && t0 < 0.98) return false;
      }
      return true;
    }
    /* CP5e: the first build looked only 0.85-1.3 m out at 0.97 of the half-width, and from the counter every one of
       those spots was inside the counter (the photographs: she never came). Now: further out, a little further in
       from the edge, and only where nothing tall stands between them. */
    function girlPlace() {
      const G = yin.girl, P = yLive.girl; if (!P || !P.ready) return false;
      camera.getWorldDirection(_gd); _gd.y = 0; _gd.normalize(); camera.getWorldPosition(_gp);
      const hf = halfFovH(), fails = G.fail = { free: 0, seen: 0, from: [+_gp.x.toFixed(2), +_gp.z.toFixed(2)], dir: [+_gd.x.toFixed(2), +_gd.z.toFixed(2)], hf: +hf.toFixed(3) };
      /* (Chad's ghost, v22.0 CP5: the cold's own edge blur — kit.chill — swallowed her at 0.82-0.95 of the half-width,
         a pale smear in every photograph; she stands where the sight is still sharp now, two thirds of the way out, and
         far enough off that the whole of her is in the frame, hem to crown) */
      for (const side of [G.side, -G.side]) for (const f of [0.64, 0.7, 0.58, 0.76]) for (const d of [2.2, 2.6, 1.9, 3.1, 1.6, 3.7, 4.4]) {
        const a = side * hf * f, ca = Math.cos(a), sa = Math.sin(a);
        // turn the view direction by a, positive = to his RIGHT (the screen's +x, where a sound panned +1 is heard):
        // facing −z, a quarter turn right faces +x. (The first build turned the other way and panned her breath
        // to the side she was not on.)
        const dx = _gd.x * ca - _gd.z * sa, dz = _gd.x * sa + _gd.z * ca;
        const x = _gp.x + dx * d, z = _gp.z + dz * d;
        if (!girlFree(x, z)) { fails.free++; continue; }
        if (!girlSeen(_gp.x, _gp.z, x, z)) { fails.seen++; continue; }
        P.group.position.set(x, 0, z); P.group.rotation.y = Math.atan2(_gp.x - x, _gp.z - z);
        G.side = side; G.placed = true; G.at = { f, d };
        return true;
      }
      return false;
    }
    function girlTick(wdt) {
      const G = yin.girl, P = yLive.girl; if (!P || !P.ready) return;
      if (G.to > 0 && !G.placed && dayClock.t >= G.nextAt && getState() === 'play') {
        if (girlPlace()) {
          G.shows++; G.a = 0;
          if (worldSfx) {
            const pan = G.side * 0.75;
            if (G.shows === 1) worldSfx('y4sting', 0.4, 1, pan);
            // she CRIES (Chad: "when the ghost appears, i want the ghost to have a pitiful crying voice echoing"):
            // a young woman's broken weeping, laid with an echo that carries down the tiles and back (cry.sh)
            // (v22.3, L7-6: one at a time — her last one let go if it is still sounding)
            if (G.cry) srcFade(G.cry, 0.3);
            G.cry = worldSfx('y4cry', 0.78, 1, pan);
          }
        } else G.nextAt = dayClock.t + 0.4;
      }
      if (G.placed) {
        // is his look turning onto her? (the angle off his view's centre, against this screen's half-width)
        camera.getWorldDirection(_gd); _gd.y = 0; _gd.normalize(); camera.getWorldPosition(_gp);
        _gq.copy(P.group.position).sub(_gp); _gq.y = 0; _gq.normalize();
        const off = Math.acos(THREE.MathUtils.clamp(_gd.dot(_gq), -1, 1)), edge = halfFovH();
        const want = G.to > 0 && off > edge * 0.36 ? 0.8 : 0;            // gone the moment his look turns onto her
        G.a += (want - G.a) * (1 - Math.exp(-wdt * (want > G.a ? 2.2 : 14)));
        if (want === 0 && G.a < 0.02) {
          G.placed = false; G.a = 0;
          srcFade(G.cry, 0.7); G.cry = null;                             // (v22.3, L7-6: her weeping goes with her — 10 s long, it overlapped her next)
          if (G.to > 0 && G.shows < 2) { G.side = -G.side; G.nextAt = dayClock.t + 2.6; } else G.to = 0;
        }
      }
      // CP5e: her own colours kept (her hair dark, her face pale), cooled a little and lit faintly from within, so she
      // reads as a young woman at the edge of his sight and not as a grey shape (the first tint washed her out)
      for (const m of P.mats) { m.opacity = G.a; if (m.color) m.color.setRGB(0.86 + 0.08 * G.a, 0.88 + 0.07 * G.a, 0.97); if (m.emissive) m.emissive.setRGB(0.05 * G.a, 0.06 * G.a, 0.09 * G.a); }
      P.group.visible = G.a > 0.01;
    }
    /* the breath, the static, the light, the lid, the bell — every frame (the shop lives in every state). v22.3 (L1-1):
       but his breath and its shiver come only in PLAY, and the tape's stop key only where the shop is heard (mixBedsY's
       states) — a pause menu or Back to the title mid-cold had them breathing over the menu and the title music */
    function yinTick(wdt, st) {
      if (wdt <= 0) return;
      const heardY = st === 'play' || st === 'unlock' || st === 'choose' || st === 'menu' || st === 'inventory';
      const ease = (v, to, s) => v + (to - v) * (1 - Math.exp(-wdt / s));
      yin.cold = ease(yin.cold, yin.coldTo, yin.coldTo > yin.cold ? 1.6 : 1.4);
      yin.numb = ease(yin.numb, yin.numbTo, 0.5);
      yin.bellSwing *= Math.exp(-wdt * 1.6); yin.radioDip *= Math.exp(-wdt * 2.2);
      if (yLive.bell) yLive.bell.rotation.z = Math.sin(yT * 14) * 0.5 * yin.bellSwing;
      // the tape: a sag and a wow with the cold; running down when he sets her down, then the stop key
      let rateTo = 1 - 0.14 * yin.cold;
      if (yin.stopping) {
        yin.rate = ease(yin.rate, 0.02, 0.42);
        if (yin.rate < 0.1 && !yin.clicked) {
          yin.clicked = true; yin.stopped = true;
          if (worldSfx && heardY && worldOf(yaw.position.x) === 'Y') worldSfx('y4tapeclick', 0.5, 1, panAt(RADIO.x, RADIO.z));
        }
      } else yin.rate = ease(yin.rate, rateTo, 0.9);
      const fk = yin.cold;
      // the velvet box's lid
      if (yLive.box) yLive.box.lid.rotation.z += (-1.9 * yLive.box.open - yLive.box.lid.rotation.z) * (1 - Math.exp(-wdt * 3));
      // his breath, every 2.4 s while it is cold
      if (fk > 0.35 && yin.on && st === 'play') {
        yin.puffT -= wdt;
        if (yin.puffT <= 0) {
          yin.puffT = 2.4;
          const p = puffs.find(q => q.t >= 1);
          if (p) {
            camera.getWorldPosition(_gp); camera.getWorldDirection(_gd);
            p.sp.position.copy(_gp).addScaledVector(_gd, 0.26); p.sp.position.y -= 0.13;
            p.v.copy(_gd).multiplyScalar(0.22); p.v.y += 0.05; p.t = 0; p.sp.visible = true;
            if (worldSfx && hash(Math.floor(yT * 3), 23) < 0.6) worldSfx('y4shiver', 0.36, 1, 0);
          }
        }
      }
      for (const p of puffs) {
        if (p.t >= 1) { p.sp.visible = false; continue; }
        p.t = Math.min(1, p.t + wdt / 1.7);
        p.sp.position.addScaledVector(p.v, wdt);
        const sc = 0.08 + p.t * 0.32; p.sp.scale.set(sc, sc, 1);
        p.sp.material.opacity = Math.sin(Math.PI * Math.min(1, p.t * 1.4)) * 0.32 * (1 - p.t * 0.5);
      }
      // the shop's own lamps follow the cold: the red down, the candles small, the joss's smoke thin, the fan running down
      yLive.redK = 1 - 0.68 * fk;
      yLive.flameK = 1 - 0.6 * fk;
      if (yLive.fan) yLive.fan.k = 1 - 0.88 * fk;
      yLive.smokeK = 1 - 0.7 * fk;
      arcsTick(wdt);
      viewTurnTick(wdt);
      girlTick(wdt);
    }

    /* the cold on him, through the engine's three verbs (kit.chill / kit.smear / kit.pulse, main.js) — each optional,
       so a build without them plays the rest of the experience as it was */
    function coldTo(o) {
      if (!kit) return;
      if (o.chill && kit.chill) kit.chill(o.chill[0], { secs: o.chill[1] });
      if (o.smear && kit.smear) kit.smear(o.smear[0], { secs: o.smear[1] });
      if (o.pulse !== undefined && kit.pulse) kit.pulse(o.pulse);
    }
    /* the experience itself, beat by beat on the chapter clock (a reset or a second start cancels the first: `run`) */
    function yinStart() {
      if (yin.on || !kit) return;
      const run = ++yin.run;
      const at = (t, fn) => after(t, () => { if (run === yin.run && yin.on) fn(); });
      yin.on = true; yin.setDown = false;
      kit.root(true);
      kit.objective(null);
      if (yLive.locket) yLive.locket.visible = false;              // from her box into his hand
      heldShow(true);
      setPhase('yinHold', 'held');
      kit.objective(null);
      at(0.3, () => viewTurnStart(-0.35, -7.4, -0.06, 1.4));      // down the shop, her portrait on the right wall
      at(0.5, () => {
        yin.numbTo = 1; kit.tremble(0.35, { secs: 0.8 }); if (worldSfx) worldSfx('y4zap', 0.55, 1, 0.4);
        // the moment it touches him his heart jumps — heard from here on, and drawn on the monitor beat for beat
        coldTo({ pulse: { bpm: 104, secs: 0.6, erratic: 0.15, sound: 'y4heart', vol: 0.55, kick: true } });
      });
      at(1.4, () => queueLine('z4numb'));
      at(1.9, () => { kit.tremble(0.5, { secs: 1.0 }); if (worldSfx) worldSfx('y4zap', 0.4, 0.9, 0.5); });
      at(3.0, () => {
        yin.coldTo = 1;
        kit.daylight(Y_COLD, 3.0);
        W.presence = W.presenceCold; kit.presence(0.55);
        kit.tremble(0.65, { secs: 1.5 });
        // THE COLD: the edges of his sight blurring and going blue, the world dimming, the picture lagging behind his
        // eyes — and the racing heart SLOWING, missing beats, the monitor starting to go wrong
        coldTo({ chill: [0.6, 3.5], smear: [0.45, 3.5], pulse: { bpm: 58, secs: 4.5, erratic: 0.35 } });
        if (worldSfx) worldSfx('y4shiver', 0.5, 1, 0);
      });
      at(5.0, () => queueLine('z4cold'));
      at(6.6, () => {
        const G = yin.girl; G.to = 1; G.shows = 0; G.nextAt = dayClock.t; G.side = hash(yin.run, 31) < 0.5 ? 1 : -1;
        // as she comes: colder still, the heart down to a crawl and jumping (palpitations), the monitor wild
        coldTo({ chill: [0.85, 2.5], smear: [0.7, 2.5], pulse: { bpm: 44, secs: 4, erratic: 0.7 } });
      });
      at(7.4, () => queueLine('z4beside'));
      at(7.4 + (SECS.z4beside || 4.1) + 0.9, () => queueFn(() => yinSteady(run)));
    }
    function yinSteady(run) {
      if (run !== yin.run || !yin.on || !kit) return;
      let tugs = 0;
      // the cold does not charge him while he reads how to hold her (CP11: 0.8 a second through the brief, and a brief
      // left up long enough fainted him under the panel); it starts again on START
      kit.presence(0);
      kit.event({
        kind: 'steady', label: W.evSteady, brief: W.evSteadyBrief, demo: 'steady',
        secs: 8, ring: 0.16, grace: 1.3, pass: 0.6,
        onBegin: () => { if (worldSfx) worldSfx('y4sting', 0.3, 0.8, 0); if (run === yin.run && yin.on && !yin.setDown) kit.presence(0.55); },
        // the further she drifts from the middle, the harder the hand shakes, the colder the edges and the wilder the heart
        onDrift: (k) => {
          const d = Math.min(1, k);
          kit.tremble(0.45 + 0.75 * d, { secs: 0.15 }); yin.numbTo = 0.6 + 0.4 * d;
          coldTo({ chill: [0.75 + 0.25 * d, 0.3], pulse: { erratic: 0.55 + 0.45 * d } });
        },
        // and every tug is a palpitation on the spot
        onTug: () => {
          tugs++; if (worldSfx) worldSfx(tugs % 2 ? 'y4breath' : 'y4zap', 0.42, 1, (tugs % 2 ? -1 : 1) * 0.6);
          coldTo({ pulse: { kick: true } });
        }
      }).then(r => { if (r && r.aborted) return; if (run === yin.run && yin.on) yinSetDown(!!(r && r.ok)); });   // (aborted: a faint, a film — nothing is paid)
    }
    function yinSetDown(ok) {
      if (yin.setDown || !kit) return;
      yin.setDown = true;
      heldShow(false);
      if (yLive.locket) yLive.locket.visible = true;               // back on her satin
      if (worldSfx) worldSfx(ok ? 'y4setdown' : 'y4clatter', ok ? 0.6 : 0.7, 1, panAt(YBOX.x, YBOX.z));
      if (ok) bankOnce({ s: 3, note: W.noteSteady });
      else {
        kit.award('sanity', -6, { minigame: true });
        bankOnce({ note: W.noteSlip });
        if (kit.flash) kit.flash({ color: 'rgba(170,205,255,0.28)', secs: 0.5 });
        coldTo({ pulse: { kick: true } });                         // the clatter jolts him
      }
      /* the bookmark moves with what was paid (CP11: it stayed 'held' for the ~11 s the keeper speaks, so a Continue
         from a save taken there replayed STEADY and paid for it twice); a Continue lands at the door, her merit line
         said again */
      setPhase('yinHold', 'down');
      // the tape runs down and stops; a sigh at his ear; the cold leaves over four seconds — the edges clearing, the
      // picture catching up with his eyes, the heart steadying and coming back to him, then out of his ears
      yin.stopping = true;
      after(1.1, () => { if (worldSfx) worldSfx('y4sigh', 0.62, 1, -yin.girl.side * 0.6); });
      yin.girl.to = 0;
      yin.coldTo = 0; yin.numbTo = 0;
      kit.daylight(null, 4.0);
      kit.presence(0); W.presence = undefined;
      kit.tremble(0, { secs: 1.6 });
      coldTo({ chill: [0, 4.0], smear: [0, 2.5], pulse: { bpm: 76, secs: 3.0, erratic: 0 } });
      const run = yin.run;
      after(3.4, () => { if (run === yin.run) coldTo({ pulse: { vol: 0.22 } }); });
      after(6.0, () => { if (run === yin.run) coldTo({ pulse: null }); });
      queueGap(2.2);
      queueLine('z4yin');
      queueFn(() => { yin.bellSwing = 0.6; if (worldSfx) worldSfx('y4bell', 0.3, 1, panAt(DOORBELL.x, DOORBELL.z)); });
      queueGap(1.2);
      queueLine('yk4heard', () => personTalk(yLive.keeper, SECS.yk4heard));
      queueLine('yk4merit', () => { personTalk(yLive.keeper, SECS.yk4merit); yinDone(); });
    }
    function yinDone() {
      yin.on = false;
      setPhase('yinDone');
      if (!kit) return;
      kit.root(false);
      if (kit.waypoint) kit.waypoint({ x: 0, y: 1.3, z: 0.1 });
    }
    /* the small wrong things while he browses — each ONCE, on the chapter clock, never under a voice */
    const WRONG = ['radio', 'candle', 'creak', 'beads'];
    let wrongAt = 0, wrongI = 0;
    function wrongThing(k) {
      if (!worldSfx) return;
      if (k === 'radio') { worldSfx('y4radio', 0.5, 1, panAt(RADIO.x, RADIO.z)); yin.radioDip = 1; }
      else if (k === 'candle') { worldSfx('y4candle', 0.5, 1, panAt(YALT.x, YALT.z)); yLive.flameDip = 1; }
      else if (k === 'creak') worldSfx('y4creak', 0.55, 1, panAt(BACKROOM.x, BACKROOM.z));
      else if (k === 'beads') {
        worldSfx('y4beads', 0.45, 1, panAt(0, 0.1));
        const B = yLive.beads; if (B && B.vel) for (let s2 = 0; s2 < B.n; s2++) B.vel[s2] += (hash(s2, 3) - 0.5) * 1.6;
      }
    }
    function wrongTick() {
      if (!(phase === 'yin' || phase === 'yinKeeper') || worldOf(yaw.position.x) !== 'Y') return;
      if (!wrongAt) { wrongAt = dayClock.t + 9; return; }
      if (wrongI >= WRONG.length || dayClock.t < wrongAt || !quiet()) return;
      wrongThing(WRONG[wrongI++]);
      wrongAt = dayClock.t + 10 + hash(wrongI, 13) * 7;
    }
    /* the beds: the cassette from the radio (by distance, panned by its bearing, its rate the tape's), the drone
       under everything in the shop, the mall's emptiness outside — eased, so a door walked through is a fade */
    const mixK = { dread: 0, mall: 0, song: 0 };
    function mixBedsY(wdt, st) {
      const B = DATA.ambience.beds, inY = worldOf(yaw.position.x) === 'Y';
      const filmMall = st === 'cine' && oLive.on && oLive.where === 'mall';   // CP10: the opening film's old mall
      // (v22.3, L7-4: the bag too — opening it silenced this shop's beds alone; L6-3: and the chapter card after the
      // opening film, which lands on this shop — its song dropped out under the card and came back with play)
      const card = st === 'cine' && !booted && !oLive.on && !endLive.on;
      const live = inY && (st === 'play' || st === 'unlock' || st === 'choose' || st === 'menu' || st === 'inventory' || filmMall || card);
      const d = Math.hypot(yaw.position.x - RADIO.x, yaw.position.z - RADIO.z);
      const outside = yaw.position.z > 0.15;
      const att = (1 / (1 + (d / (filmMall ? 5.0 : 2.6)) ** 2)) * (outside ? 0.45 : 1);   // (the film hears it from the far end)
      const humDuck = yin.girl.placed ? 0.55 : 1;
      const song = live && !yin.stopped ? 0.55 * att * (1 - 0.6 * yin.radioDip) * humDuck : 0;
      const k = (s) => 1 - Math.exp(-wdt / s);
      mixK.song += (song - mixK.song) * k(yin.stopped ? 0.05 : 0.5);
      B[0][1] = mixK.song; B[0][2] = panAt(RADIO.x, RADIO.z);
      B[0][3] = yin.rate * (1 + 0.012 * yin.cold * Math.sin(yT * 2 * Math.PI * 0.6));
      const dread = live ? (outside ? 0.12 : 0.22 + 0.18 * yin.cold) * (yin.stopped && !yin.on ? 0.7 : 1) : 0;
      mixK.dread += (dread - mixK.dread) * k(1.5);
      B[1][1] = mixK.dread;
      const mall = live ? (outside ? 0.42 : 0.1) : 0;
      mixK.mall += (mall - mixK.mall) * k(0.8);
      B[2][1] = mixK.mall;
    }
    function yinReset() {
      yin.run++;
      yin.on = false; yin.setDown = false; yin.showing = false; yin.cold = yin.coldTo = 0; yin.numb = yin.numbTo = 0; yin.puffT = 0;
      yin.rate = 1; yin.stopping = false; yin.stopped = false; yin.clicked = false; yin.bellSwing = 0; yin.radioDip = 0;
      srcFade(yin.girl.cry, 0.2);
      Object.assign(yin.girl, { a: 0, to: 0, shows: 0, side: 1, placed: false, nextAt: 0, cry: null });
      viewTurn.on = false;
      coldTo({ chill: [0, 0], smear: [0, 0], pulse: null });     // nothing of the cold outlives a reset (kitReset also clears it)
      if (yLive.girl) yLive.girl.group.visible = false;
      heldShow(false);
      if (yLive.locket) yLive.locket.visible = true;
      if (yLive.box) { yLive.box.open = 0; yLive.box.lid.rotation.z = 0; }
      for (const p of puffs) { p.t = 1; p.sp.visible = false; }
      yLive.redK = 1; yLive.flameK = 1; yLive.smokeK = 1; if (yLive.fan) yLive.fan.k = 1;
      W.presence = undefined;
      wrongAt = 0; wrongI = 0;
      mixK.song = mixK.dread = mixK.mall = 0;
    }

