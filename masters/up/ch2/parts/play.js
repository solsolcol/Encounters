    /* ================================================================== */
    /* THE THING YOU CAN ACT ON                                           */
    /* ================================================================== */
    const PILE_POS = new THREE.Vector3(GAP.x, 0, GAP.z);
    const INTERACT_R = 1.55;
    const HIGHLIGHT_R = 2.6;
    const MARK_R = 4.2;

    const _ndc = new THREE.Vector3(), _ray = new THREE.Raycaster(), _ptr = new THREE.Vector2();
    const syncCamera = () => {
      camera.updateWorldMatrix(true, false);
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    };
    function pileDist() {
      return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z);
    }
    function pileScreen() {
      syncCamera();
      return _ndc.set(PILE_POS.x, 0.45, PILE_POS.z).project(camera);
    }
    function pileInView() {
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (pileDist() > INTERACT_R) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObjects([gapDark, gapBack], false).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.11;
    }
    function canInteract() { return getState() === 'play' && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!canInteract()) return false;
      startDecision();
      return true;
    }

    function updatePile(t) {
      if (getState() === 'cine') {
        markRoot.visible = gapRing.visible = false;
        return;
      }
      const dist = pileDist();
      const m = THREE.MathUtils.clamp(
        (MARK_R - dist) / (MARK_R - INTERACT_R) * 1.9, 0, 1);
      markRoot.visible = m > 0.01;
      if (markRoot.visible) {
        const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
        markRoot.position.y = 1.05 + Math.sin(t * 1.9) * 0.08;
        mark.material.opacity = m;
        mark.scale.setScalar(0.115 * (0.93 + beat * 0.11));
        markGlow.material.opacity = m * beat * 0.55;
      }
      const near = THREE.MathUtils.clamp(
        (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
      const on = near > 0.01;
      gapRing.visible = on;
      if (on) gapRing.material.opacity = near * (0.62 + 0.38 * Math.sin(t * 2.6)) * 0.58;
    }

    /* ================================================================== */
    /* WHAT MOVES                                                         */
    /* ================================================================== */
    let fanSpeed = 1;                 // scenes slow it and stop it
    let noteStorm = 1;                // the contract's name for "how much air"

    const _m4 = new THREE.Matrix4(), mumShade = { x: 99, z: 99 };      // (where her shadow was last drawn)
    function updateNotes(dt, t) {
      // the mother's idle, while she is on screen — a mixer is cheap, but a
      // mixer for somebody behind a shut door is still work for nothing
      if (mumMixer && mother.visible) { if (mumNew) mumNew.update(dt); else mumMixer.update(dt); }
      /* (v35.0) A SHADOW GOES WITH WHOEVER CASTS IT: the maps are drawn on demand (v15.0), and nobody asked as she walked. While she is on the move, comes or goes, they are drawn again; a phone draws none */
      if (!LOW) { const x = mother.visible ? mother.position.x : 99, z = mother.visible ? mother.position.z : 99; if (Math.abs(x - mumShade.x) + Math.abs(z - mumShade.z) > 0.02) { mumShade.x = x; mumShade.z = z; redoShadows(); } }
      /* v4.8, the talking beat: the file ships one clip — a standing idle,
         no talk, no walk — so when she speaks the HEAD carries it: small
         nods laid on top of the idle after every mixer step. */
      /* THE LOOK (v5.03): she turns her head to the boy. Every camera that
         ever sees her in this chapter is his point of view — she only
         appears in scene B — so this needs no per-scene gate, unlike ch5
         where the film cuts to cameras that are nobody. Clamped to a neck's
         range, eased, laid on after the mixer. */
      if (mumHead && !mumNew) {                   // (the new mother looks at him by herself: src/people/mum.mjs)
        camera.getWorldPosition(_lookP);
        mumHead.getWorldPosition(_lookH);
        const dx = _lookP.x - _lookH.x, dz = _lookP.z - _lookH.z;
        const flat = Math.hypot(dx, dz);
        let d = Math.atan2(dx, dz) - mother.rotation.y;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        const w = mother.visible ? 1 : 0;
        /* AIM FROM THE EYES, AND SET PITCH ABSOLUTELY. Two errors compounded
           here and the result was a chin pointed at the player. The Mixamo
           head BONE sits at the base of the skull, ~11 cm under the eyes, so
           aiming it at a 1.62 m camera asks for far more lift than a look
           needs. And the clips carry their own head pitch — measured at
           -0.16 rad of chin-up — which an ADDITIVE offset piles onto instead
           of replacing: the total came to -0.247.
           So the origin rises to eye level, and pitch is driven to an
           ABSOLUTE target (yaw stays additive — the clips barely turn the
           head, 0.07 at rest). The small downward bias is deliberate: a face
           angled a few degrees down reads as attention, a face angled up
           reads as disdain, and she is shorter than him either way. */
        const YAW = 0.75, PIT = 0.34, EYE_UP = 0.11, DOWN_BIAS = 0.14;
        const wy = Math.abs(d) > YAW + 0.9 ? 0 : Math.max(-YAW, Math.min(YAW, d));
        const wx = flat < 0.05 ? 0 : Math.max(-PIT, Math.min(PIT,
          Math.atan2(_lookP.y - (_lookH.y + EYE_UP), flat) - DOWN_BIAS));
        const k = Math.min(1, dt * 3.5);
        mumLook.y += (wy * w - mumLook.y) * k;
        mumLook.x += (wx * w - mumLook.x) * k;
        mumHead.rotation.y += mumLook.y;
        mumHead.rotation.x += (-mumLook.x - mumHead.rotation.x) * 0.88 * w;
      }
      /* the procedural nod is the FALLBACK only: once the real talking clip
         is in, it animates the head itself and adding this on top doubles
         the motion into a twitch. */
      if (mumHead && mumTalk > 0 && mother.visible && !mumActs) {
        mumHead.rotation.x += (Math.sin(t * 8.3) * 0.05 + Math.sin(t * 12.7) * 0.022) * mumTalk;
        mumHead.rotation.y += Math.sin(t * 3.1) * 0.05 * mumTalk;
      }
      fan.rotation.y += dt * 2.1 * fanSpeed;

      /* v5.17 · the model bed takes the weight. Scene D drives the hidden
         mattress and blanket down beside his head; the model is one mesh
         and cannot dip a corner, so the whole bed gives by the same amount
         — three and a half centimetres, on legs nobody is looking at in a
         shot pointed at the ceiling. */
      if (bedModel) bedModel.position.y = bedRestY + (mattress.position.y - 0.44);

      /* and the model curtain swings from its rail instead of rippling in
         its vertices: the mesh ships quantized, so its positions are
         normalised integers that no per-frame float can be written into */
      if (curtainSwing) {
        /* v5.24 — THE SWING IS CLAMPED ON THE WAY BACK, and only that way.
           A positive rotation about x drives the hem toward the window, and
           the amplitude is multiplied by noteStorm, which scene A takes to
           SIX: 0.035 x 6 = 0.21 rad, which on a 1.42 m drop throws the hem
           30 cm — a quarter of a metre THROUGH the grille, the glass and
           the wall behind them. Forward (into the room) it can lunge as far
           as it likes and that is the drama, so the clamp is one-sided:
           0.039 rad is the most the cloth may lean back, which lands its
           back face 3 cm short of the bars. It sits ABOVE the 0.035 the
           swing reaches under its own steam, so in play, where noteStorm
           is 1, the clamp never bites and the motion is exactly what it
           always was.                                                    */
        const sw = (Math.sin(t * 1.4) * 0.022
                  + Math.sin(t * 0.6) * 0.013) * noteStorm;
        curtainSwing.rotation.x = Math.min(sw, 0.045);
        curtainSwing.rotation.z = Math.sin(t * 0.9 + 1.1) * 0.010 * noteStorm;
      }

      // the curtain breathes, and a little more when the air does
      const cp = curtain.geometry.attributes.position.array;
      for (let i = 0; i < cp.length; i += 3) {
        const y = curtainBase[i + 1];
        cp[i + 2] = curtainBase[i + 2]
          + Math.sin(t * 1.4 + y * 2.2) * 0.02 * noteStorm
          + Math.sin(t * 0.6 + y) * 0.012 * noteStorm;
      }
      curtain.geometry.attributes.position.needsUpdate = true;

      // motes, turning over in the bars of light
      for (let i = 0; i < motes.length; i++) {
        const f = motes[i];
        f.y += dt * f.rise * noteStorm;
        if (f.y > 2.2) { f.y = 0.25; f.x = WIN.x + (Math.random() - 0.5) * 1.5; }
        _m4.makeRotationY(t * 0.6 + f.ph);
        _m4.setPosition(f.x + Math.sin(t * 0.5 + f.ph) * 0.09, f.y,
                        f.z + Math.cos(t * 0.4 + f.ph) * 0.07);
        flying.setMatrixAt(i, _m4);
      }
      flying.instanceMatrix.needsUpdate = true;
    }

    function updateFire(t) {
      /* The corridor batten is not a light, it is what the hall light looks
         like it comes from — so it is driven off that light rather than
         animated, and it is right in every scene without any scene saying
         so. Outside the cine guard on purpose: cutscenes are exactly when
         the hall light moves. */
      hallTube.material.color.setScalar(Math.min(0.92, 0.06 + hallLight.intensity * 0.24));
      // an electric candle does not flicker like a flame; it wavers, barely
      const fl = 0.88 + Math.sin(t * 2.3) * 0.07 + Math.sin(t * 7.1) * 0.03;
      if (getState() !== 'cine') {
        fireLight.intensity = 3.4 * fl;
        candleTip.material.color.setHSL(0.045, 1, 0.42 + fl * 0.1);
      }
    }

    function updateSlow(sdt, t) {
      const p = dust.geometry.attributes.position.array;
      for (let i = 0; i < DUST_N; i++) {
        p[i * 3 + 1] += sdt * (0.012 + (dustSeed[i] % 1) * 0.02) * noteStorm;
        p[i * 3] += Math.sin(t * 0.3 + dustSeed[i]) * sdt * 0.02;
        if (p[i * 3 + 1] > 2.45) {
          p[i * 3 + 1] = 0.15;
          p[i * 3] = (Math.random() - 0.5) * R.x * 1.9;
          p[i * 3 + 2] = (Math.random() - 0.5) * R.z * 1.9;
        }
      }
      dust.geometry.attributes.position.needsUpdate = true;
    }

    /* ------------------------------------------------------ cutscene state */
    function snap() {
      return {
        doorRot: door.rotation.y, fanSpeed, storm: noteStorm,
        hall: hallLight.intensity, street: street.intensity,
        candle: fireLight.intensity,
        blanketPos: blanket.position.clone(), blanketRot: blanket.rotation.x,
        mattressY: mattress.position.y, hero: heroNote.visible,
        // scene B walks her in and out; skipping it mid-stride must not
        // leave her standing in the bedroom for the rest of the night
        mumPos: mother.position.clone(), mumRot: mother.rotation.y,
        mumVis: mother.visible
      };
    }
    function restore(s) {
      door.rotation.y = s.doorRot;
      fanSpeed = s.fanSpeed; noteStorm = s.storm;
      hallLight.intensity = s.hall;
      street.intensity = s.street;
      fireLight.intensity = s.candle;
      blanket.position.copy(s.blanketPos); blanket.rotation.x = s.blanketRot;
      mattress.position.y = s.mattressY;
      heroNote.visible = s.hero;
      mother.position.copy(s.mumPos);
      mother.rotation.y = s.mumRot;
      mother.visible = s.mumVis;
      mumTalk = 0;
      mother.rotation.z = 0; mother.position.y = 0;
      mumPlay('idle');
    }

    // taken before a frame has run, so a restart gets the pristine values
    // however many times you go round
    const REST = {
      doorRot: door.rotation.y,
      street: street.intensity,
      blanketPos: blanket.position.clone(),
      mattressY: mattress.position.y
    };
    function reset() {
      door.rotation.y = REST.doorRot;
      street.intensity = REST.street;
      blanket.position.copy(REST.blanketPos);
      blanket.rotation.x = 0;
      mattress.position.y = REST.mattressY;
      hallLight.intensity = 0;
      fanSpeed = 1;
      noteStorm = 1;
      heroNote.visible = true;
      mother.position.set(MUM.x, 0, MUM.z);
      mother.rotation.y = Math.PI;
      mother.visible = false;
      mumTalk = 0;
      mother.rotation.z = 0; mother.position.y = 0;
      mumPlay('idle');
    }

    /* ------------------------------------------------------------ collision
       The room stops you by being a room: every wall is a box of matWall,
       and so are the pieces around the window and the door. The furniture
       you would walk through is added by hand — a bed and a wardrobe are
       solid, and there is not enough floor in here to be sloppy about it. */
    function blockers() {
      const out = [];
      const box = o => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.22);
        out.push(b);
      };
      for (const w of walls) box(w);
      box(frame); box(wardBody); box(deskTop); box(seat);
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(-1.9, 0, R.z - 0.62), new THREE.Vector3(-0.50, 1.4, R.z)), new THREE.Box3(new THREE.Vector3(2.86, 0, 3.2), new THREE.Vector3(3.6, 1.4, 3.88)));      // (v35.0, R316: the shelf against the wall behind the door, the plant at the corridor's end)
      return out;
    }

    /* ------------------------------------------------------------ teardown
       Advancing a chapter is dispose() then build(), never a page reload.
       This gives the GPU back everything build() took — geometries,
       materials, and the textures hanging off them, which removing objects
       from the scene does NOT free. Copied from chapter 1 deliberately:
       leaktest builds and disposes many times over and watches
       renderer.info, and the discipline is the only thing that passes it. */
    function dispose() {
      alive = false;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      // the procedural sources, which no mesh points at directly
      for (const t of [cTex.map, cTex.rough, wallMap, lacquerTex, noteTex,
                       floorTex, dotTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

