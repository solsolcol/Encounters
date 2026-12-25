    /* ------------------------------------------------------------ the cast
       ONE parse per model, cloned (`cloneSkinned`, the v4.8 seam), so the
       section, the film's riders and the runner share geometry and maps. */
    const CULL_SPHERE = { fbosling: { x: 0.056, y: 0.837, z: 0.212, r: 1.379 } };
    function wideBounds(root, key) {
      const d = CULL_SPHERE[key];
      root.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = true;
        if (!d || !o.isSkinnedMesh) return;
        const sp = new THREE.Sphere(new THREE.Vector3(d.x, d.y, d.z), d.r * 1.25);
        o.boundingSphere = sp.clone();
        if (o.geometry) o.geometry.boundingSphere = sp.clone();
      });
    }
    const gltfCache = {};
    const loadGltf = (key) => gltfCache[key] || (gltfCache[key] = assetBytes(key).then(BUF => new Promise((res, rej) =>
      new GLTFLoader().parse(BUF, '', (gltf) => {
        rescueTextures(gltf, BUF);
        /* v15: the scene and the takes, not the parser — a resolved gltf holds
           its parser, and the parser a whole copy of the file's binary chunk
           and its image slices, for as long as the cache lives */
        res({ scene: gltf.scene, animations: gltf.animations });
      }, rej))));
    const matProxy = nfm({ color: 0x2c3328, roughness: 0.9 });
    const rigs = [];
    function mkRig(key, opts) {
      const parent = opts.parent || world;
      const group = new THREE.Group();
      group.position.set(opts.x, 0, opts.z); group.rotation.y = opts.ry || 0;
      parent.add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, opts.height - 0.4, 4, 8), matProxy);
      proxy.position.y = opts.height / 2; proxy.castShadow = false; group.add(proxy);
      proxy.visible = false;   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
      const rig = { key, group, proxy, model: null, mixer: null, acts: null, cur: null, head: null,
                    ready: false, height: opts.height, idle: opts.idle || null, rate: opts.rate || 1, at: opts.at };
      rig.play = (name, ts = 1, fade = 0.34, once = false, at) => {
        if (!rig.mixer || !rig.acts || !rig.acts[name]) return false;
        if (rig.cur === name && at === undefined) return true;
        const nx = rig.acts[name], old = rig.cur && rig.cur !== name && rig.acts[rig.cur];
        nx.reset(); nx.setEffectiveTimeScale(ts); nx.setEffectiveWeight(1);
        nx.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
        nx.clampWhenFinished = once;
        if (at !== undefined) {
          nx.play(); nx.time = nx.getClip().duration * at; nx.paused = true;
          for (const a of Object.values(rig.acts)) if (a !== nx) a.stop();
          rig.mixer.update(0);
        } else if (fade > 0) {
          nx.paused = false; nx.fadeIn(fade).play();
          if (old) old.fadeOut(fade);
        } else {
          nx.paused = false; nx.play();
          for (const a of Object.values(rig.acts)) if (a !== nx) a.stop();
          rig.mixer.update(0.0001);
        }
        rig.cur = name;
        return true;
      };
      loadGltf(key).then(gltf => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        wideBounds(g, key);
        group.add(g); rig.model = g;
        /* sized and grounded from the BIND pose's bones BEFORE any take is
           applied (v3.8's law, and v9.1's: this rig's bind pose is a Mixamo
           T-pose standing up) — a kneeling take is a shorter box and would
           ask for a bigger man (the v5.05 law). The take goes on after. */
        g.updateMatrixWorld(true);
        const v = new THREE.Vector3(); let lo = Infinity, hi = -Infinity, crown = false;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
          if (/HeadTop_End/.test(o.name)) crown = true;
          if (HEAD_RE.test(o.name) && !rig.head) rig.head = o;
        });
        if (isFinite(lo) && hi > lo) {
          const span = (hi - lo) / (crown ? 1 : 0.935);
          g.scale.setScalar(opts.height / span); g.updateMatrixWorld(true);
          let lo2 = Infinity;
          g.traverse(o => { if (o.isBone) { o.getWorldPosition(v); lo2 = Math.min(lo2, v.y); } });
          g.position.y += -(lo2 - group.position.y) + (opts.lift || 0);
        }
        if (gltf.animations && gltf.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          if (opts.idle && rig.acts[opts.idle]) {
            rig.play(opts.idle, rig.rate, 0, false, opts.at);
            if (opts.phase) { rig.acts[opts.idle].time = rig.acts[opts.idle].getClip().duration * opts.phase; }
            rig.mixer.update(0.001);
          } else if (opts.idle) {
            /* v11.2: a take a rig does not carry is a bind pose with no error —
               `Idle_6` was asked of this file for two releases (LEARNINGS) */
            console.warn(`${key}: no take named ${opts.idle} — it has ${Object.keys(rig.acts).join(', ')}`);
          }
        }
        proxy.visible = false; rig.ready = true; redoShadows();
        if (opts.onReady) opts.onReady(rig);
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      rigs.push(rig);
      return rig;
    }
    /* `fbosling` is prepped to 1.74 m; the kneel take's own hips sit 0.53 m
       up (models doc §3), so a kneeling man is scaled off the MODEL's known
       standing height rather than measured on the kneel (a folded pose is a
       shorter box, which asks for a bigger man — the v5.05 law). */
    const KNEEL = 'Gesture_with_Hand_on_Gun';
    const cmd    = mkRig('fbosling', { x: CMD.x, z: CMD.z, ry: CMD.ry, height: 1.74, idle: KNEEL, rate: 0.5, lift: 0.015 });
    const buddy  = mkRig('fbosling', { x: BUDDY.x, z: BUDDY.z, ry: BUDDY.ry, height: 1.74, idle: 'Idle_3' });   // v11.2: Idle_3 — this rig's idle (Idle_6 is the no-sling file's, and a take a rig does not have is a bind pose with no error)
    const kneel1 = mkRig('fbosling', { x: KNEEL1.x, z: KNEEL1.z, ry: KNEEL1.ry, height: 1.74, idle: KNEEL, rate: 0.35, phase: 0.45, lift: 0.015 });
    const kneel2 = mkRig('fbosling', { x: KNEEL2.x, z: KNEEL2.z, ry: KNEEL2.ry, height: 1.74, idle: KNEEL, rate: 0.4, phase: 0.8, lift: 0.015 });
    /* one man flat on his back beside his scrape: the rig's own
       Sleep_Normally (v11.2 — Chad's nine-take file; the statue is gone).
       Measured on the take: he lies along the rig's z with the head at −z,
       face up, arms folded, and the body is held 0.85 m OVER the origin
       (Mixamo keeps a sleeper's hips at standing height), so `lift` brings
       the back down onto the litter; a body sinks a little into leaf litter
       (the v9.3 law), which is where the last few centimetres go. */
    /* (v35.0) A REAL FIELD PACK ON EACH BANK. A plain block stood for it, and in ending C it stands at his friend's elbow for twenty seconds. This is the pack off the men's own
       backs: the triangles of his own model behind the shoulders, with their paint, laid down along the bank on its straps. Nothing is downloaded for it, its points are the
       model's own, and the block stays if the model never lands. */
    loadGltf('fbosling').then(gltf => {
      if (!alive) return;
      let man = null; gltf.scene.traverse(o => { if (o.isMesh && !man) man = o; });
      const src = man && man.geometry, P = src && src.attributes.position, I = src && src.index; if (!P || !I) return;
      const his = (i) => P.getZ(i) < -0.1207 && P.getY(i) > 0.035 && P.getY(i) < 0.759 && Math.abs(P.getX(i)) < 0.247, on = [];      // the model runs from -1 to 1 over his 1.74 m: a box behind the back
      for (let t = 0; t < I.count; t += 3) { const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2); if (his(a) && his(b) && his(c)) on.push(a, b, c); }
      if (on.length < 9000) { console.warn('e2c3: the field pack was not found on the soldier'); return; }
      const geo = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) if (src.attributes[k]) geo.setAttribute(k, src.attributes[k]);
      geo.setIndex(on); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.397, -0.23), 0.5);
      const down = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0)));      // his height along the bank, his back on the ground
      packs.forEach((block, i) => {
        const at = new THREE.Group(), m = new THREE.Mesh(geo, man.material); at.position.set(0.55, 0.19, 0.49); at.rotation.set(0.18, (hash(i, 71) - 0.5) * 0.5, 0);
        m.scale.setScalar(0.87); m.quaternion.copy(down); m.position.set(-0.345, -0.125, 0); m.castShadow = !LOW; m.receiveShadow = true; at.add(m); block.parent.add(at); block.visible = false;
      });
    }).catch(() => {});
    const lie = mkRig('fbosling', { x: LIE1.x, z: LIE1.z, ry: LIE1.ry, height: 1.74, idle: 'Sleep_Normally', rate: 0.8, lift: -0.58 });   // measured: at −0.80 the field pack under his back went 0.255 m into the litter; he lies ON it

    /* THE RUNNER — the same figure as the man in the shower, the tenth man and
       the man at the flagpole (`fbosling`, so no new download), ghostified
       and hidden until scene A puts the torch on him. PALER than the v4.9
       treatment: under a torch in a black jungle a dark-grey ghost is a
       shadow, and this one has to be seen for half a second at the beam's
       edge before he is gone. */
    const GHOST_A = 0.6;
    function ghostify(rig, look) {
      const grey = look && look.grey !== undefined ? look.grey : 0.35;
      const glow = look && look.glow !== undefined ? look.glow : 0x0a0c14;
      rig.ghostBase = look && look.alpha !== undefined ? look.alpha : GHOST_A;
      const mats = [];
      rig.model.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;
        /* HIS OWN MATERIALS. This chapter parses each model ONCE and clones
           it (`cloneSkinned`), and SkeletonUtils.clone shares materials by
           reference — so treating the runner's in place made the five riders
           in the tonner and the whole section grey and, at the runner's
           resting alpha of 0, invisible (found by probe: every rider present,
           posed and in frame, opacity 0). e2c1 never met this because its
           mkRig parses afresh per rig. The clones share the maps, and the
           dispose sweep collects every material in the world, so they cost
           nothing to free. */
        o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone();
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          m.transparent = true; m.opacity = rig.ghostBase; m.color.setScalar(grey);
          m.emissive?.setHex(glow); m.depthWrite = false;
          mats.push(m);
        }
      });
      rig.ghostMats = mats;
      if (rig.ghostA !== undefined) ghostAlpha(rig, rig.ghostA);
    }
    function ghostAlpha(rig, k) {
      rig.ghostA = k;
      if (rig.ghostMats) for (const m of rig.ghostMats) m.opacity = (rig.ghostBase || GHOST_A) * k;
      const on = k > 0.002;
      if (rig.group.visible !== on) rig.group.visible = on;
    }
    const RUN_HOME = { x: 0, z: -30, ry: 0 };
    const runner = mkRig('fbosling', { x: RUN_HOME.x, z: RUN_HOME.z, ry: 0, height: 1.74, idle: 'Idle_3', noProxy: true,
      onReady: (r) => ghostify(r, { grey: 0.8, glow: 0x30405a, alpha: 0.6 }) });
    runner.ghostA = 0;
    runner.group.visible = false;
    /* the pressed-down patch of litter the beam lands on where he was, and
       which lifts back by itself (scene A) */
    /* v11.6 (Chad): THE TORCH ON THE GROUND. Play opens with his bare hands
       and the torch lying switched ON beside his scrape — a step in front
       and to the right, its beam grazing the litter toward the spoil heap —
       so the first thing the chapter asks is to pick it up. Chad's own
       flashlight model (the viewmodel's file, parsed once more here as a
       world prop), a spot from its lens, a warm glow at the head and an
       additive cone so the BEAM reads in the dark from any angle. Hidden
       the moment it is picked up; the film lights it at 44.2 where the hand
       torch used to click on. */
    const GT = { x: 0.30, z: -0.70, ry: -0.60 };
    const gtorch = new THREE.Group(); gtorch.position.set(GT.x, 0.018, GT.z); gtorch.rotation.y = GT.ry; world.add(gtorch);
    const gtLight = new THREE.SpotLight(0xfff1d6, 0, 9, 0.46, 0.55, 1.6);
    gtLight.position.set(0, 0.0, -0.10); gtLight.target.position.set(0, -0.03, -6); gtLight.castShadow = false;
    gtorch.add(gtLight); gtorch.add(gtLight.target);
    const gtGlow = new THREE.PointLight(0xffd9a0, 0, 0.9, 1.6); gtGlow.position.set(0, 0.03, -0.14); gtorch.add(gtGlow);
    /* the beam is a SHORT flare at the lens, not the whole throw: the first
       cone was four metres, double-sided and flat-alpha, and photographed
       as a grey slab standing in the dark (LEARNINGS) — the lit ground
       under the spot is what says "on". A cylinder's v runs 0 at its −y
       end, which after the quarter turn is the lens, to 1 at the far end;
       the gradient is bright there and gone by the far rim. */
    const gtBeamTex = mt((() => { const [c, cx] = cnv(64); const g = cx.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, 'rgba(255,224,176,0)'); g.addColorStop(0.5, 'rgba(255,224,176,0.18)'); g.addColorStop(0.92, 'rgba(255,224,176,0.9)'); g.addColorStop(1, 'rgba(255,224,176,0.3)');
      cx.fillStyle = g; cx.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })());
    const gtBeamMat = new THREE.MeshBasicMaterial({ map: gtBeamTex, color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false });
    const gtBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.012, 1.6, 18, 1, true), gtBeamMat);
    gtBeam.rotation.x = -Math.PI / 2; gtBeam.position.set(0, 0.0, -0.10 - 0.8); gtorch.add(gtBeam);
    let gtOn = false;
    function gtorchSet(on) { gtOn = !!on; gtLight.intensity = gtOn ? 9 : 0; gtGlow.intensity = gtOn ? 1.6 : 0; gtBeamMat.opacity = gtOn ? 0.22 : 0; }
    function gtorchShow(v) { gtorch.visible = !!v; if (!v) gtorchSet(false); }
    gtorchShow(false);
    loadGltf('flashlight').then(gltf => {
      if (!alive) return;
      const m = gltf.scene.clone();
      m.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false; o.receiveShadow = false;
        o.material = (Array.isArray(o.material) ? o.material : [o.material]).map(mm => {
          const c = mm.clone();
          if (c.color) c.color.setScalar(2.2);                                   // the v11.3 lift: the body's sheet averages 33/255
          if (c.emissive && !c.emissiveMap) { c.emissive.setHex(0x1a1614); c.emissiveIntensity = 1; }
          return c;
        });
        if (o.material.length === 1) o.material = o.material[0];
      });
      gtorch.add(m);
    }).catch(err => { console.warn('ground torch failed', err); ctx.loadFail && ctx.loadFail('flashlight', err); });
    const patch = new THREE.Mesh(new THREE.CircleGeometry(0.22, 14), nfm({ map: litterTex, color: 0x3a3226, roughness: 1 }));
    patch.rotation.x = -Math.PI / 2; patch.position.y = 0.015; patch.visible = false; patch.userData.moves = true; world.add(patch);

    /* v11.4 (Chad: "that soldier should have a talking animation"): A MAN WHO
       SPEAKS MOVES. `talk(rig, secs)` puts a standing rig on the file's own
       talking take for the length of his line and hands him back to his
       idle, stated in dayClock through after() — and restore() and reset()
       put every talker back, because a take a beat set must be cleared by
       whatever ends that beat (the v9.6 law). The kneeling man cannot use it
       (the talking take is a STANDING one: he would rise to speak and drop
       again), so he TURNS HIS HEAD to the player instead — chapter 5's
       head-look, weight eased in on his line and out after it. */
    const TALK = 'Talk_with_Left_Hand_Raised';
    const talkers = new Set();
    function talk(rig, secs) {
      if (!rig.acts || !rig.acts[TALK]) return false;
      rig.play(TALK, 1, 0.25); talkers.add(rig);
      after(secs, () => talkEnd(rig));
      return true;
    }
    function talkEnd(rig) { if (!talkers.has(rig)) return; talkers.delete(rig); if (rig.idle && rig.acts) rig.play(rig.idle, rig.rate, 0.3); }
    function talkReset() { for (const r of [...talkers]) talkEnd(r); }
    const _lookP = new THREE.Vector3(), _lookH = new THREE.Vector3();
    const kneelLook = { x: 0, y: 0, w: 0, want: 0, saved: new THREE.Quaternion(), hasSaved: false };
    const buddyLook = { x: 0, y: 0, w: 0, low: 0, saved: new THREE.Quaternion(), hasSaved: false };      // (v35.0) his head in ending C, set by the film: `w` how much of it, `low` how far under the eyes he looks, in metres (the leg)
    function buddyHome() { buddyLook.w = buddyLook.low = buddyLook.x = buddyLook.y = 0; headUndo(buddy, buddyLook); buddyLook.hasSaved = false; buddy.group.rotation.y = BUDDY.ry; }
    /* v11.4 fix (Chad: "spins his head when talking"): the look is laid on
       AFTER the mixer, and three.js's PropertyMixer only writes a bone whose
       interpolated value differs from the ORIGINAL it saved — so on a frame
       where the kneel take's head sits still, the mixer leaves our turned
       bone alone and the next frame's addition stacks on it. Chapter 5's
       clips move the head every frame and never met this. The bone is now
       put back to what the mixer last wrote BEFORE the mixer runs again
       (`headUndo`), so every frame's offset is added to the clip's pose and
       never to last frame's. */
    function headUndo(rig, st) { if (st.hasSaved && rig.head) rig.head.quaternion.copy(st.saved); }
    function headLook(rig, st, dt) {
      const head = rig.head; if (!head) return;
      st.saved.copy(head.quaternion); st.hasSaved = true;
      const w = st.w;
      camera.getWorldPosition(_lookP); head.getWorldPosition(_lookH); _lookP.y -= st.low || 0;
      const dx = _lookP.x - _lookH.x, dz = _lookP.z - _lookH.z, flat = Math.hypot(dx, dz);
      let dy = Math.atan2(dx, dz) - rig.group.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const YAW = 0.8, PIT = 0.34, EYE_UP = 0.11, DOWN_BIAS = 0.10;
      const wy = Math.abs(dy) > YAW + 0.9 ? 0 : Math.max(-YAW, Math.min(YAW, dy));
      const wx = flat < 0.05 ? 0 : Math.max(-PIT, Math.min(PIT, Math.atan2(_lookP.y - (_lookH.y + EYE_UP), flat) - DOWN_BIAS));
      const k = Math.min(1, dt * 3.5);
      st.y += (wy * w - st.y) * k; st.x += (wx * w - st.x) * k;
      head.rotation.y += st.y;
      head.rotation.x += (-st.x - head.rotation.x) * 0.88 * w;
    }

    /* v11.4 (Chad: "every 10 seconds in the playable scene, the ghost soldier
       should be running around the jungle in the very far background, fade
       in and out while running, each run about 2-3 seconds"): THE FAR RUNS.
       The same runner scenes A and D use, on his own deterministic stream,
       crossing the trees 15–22 m out on a tangent — never through the ring —
       for 2–3 s at the run take's own speed, in over the first 15 % and out
       over the last 20 %, a faint leaf-litter run panned to his side. Stated
       in dayClock, so a run never advances under a panel: one caught by the
       decision opening is ENDED on that frame rather than left hanging at
       half alpha behind the options, and restore()/reset() end one too. */
    let farAt = 0, farRun = null, farN = 0, farSeed = 29;
    const farRand = () => { farSeed = (farSeed * 1664525 + 1013904223) >>> 0; return farSeed / 4294967296; };
    const FAR_GAP = [7.5, 9.5], FAR_R = [15, 22], FAR_SPD = 2.6;
    /* at twenty metres the torch's cone gives him nothing and the close-up
       glow (0x30405a, right for a man crossing the beam in scene A) is a
       shadow between trunks — photographed from the ring, he was not there.
       The far runs wear a paler self-light and hand the scenes' one back. */
    const FAR_GLOW = 0xa4b4d8, NEAR_GLOW = 0x30405a;   // photographed at 0x8a9cc4: a figure, but a faint one
    const runnerGlow = (hex) => { if (runner.ghostMats) for (const m of runner.ghostMats) m.emissive?.setHex(hex); };
    function farEnd() {
      farRun = null; ghostAlpha(runner, 0); runnerGlow(NEAR_GLOW);
      if (runner.idle && runner.acts) runner.play(runner.idle, 1, 0);
      runner.group.position.set(RUN_HOME.x, 0, RUN_HOME.z); runner.group.rotation.y = 0;
    }
    function farTick() {
      /* v12.5: and neither does anything RUN out there while he is saying so.
         The far pass carries `ghostrunleaf` — vegetation moving, by name. */
      if (phase === 'pressure' || phase === 'decide') { if (farRun) farEnd(); farAt = 0; return; }
      if (!farAt) { farAt = dayClock.t + 4 + farRand() * 4; return; }
      if (!farRun) {
        if (dayClock.t < farAt || !runner.ready || !runner.acts) return;
        const a = farRand() * Math.PI * 2, r = FAR_R[0] + farRand() * (FAR_R[1] - FAR_R[0]);
        const cx = Math.sin(a) * r, cz = Math.cos(a) * r;
        const dur = 2.0 + farRand() * 1.0, L = FAR_SPD * dur, s = farRand() < 0.5 ? -1 : 1;
        const dx = Math.cos(a) * s, dz = -Math.sin(a) * s;          // the tangent, either way round
        farRun = { t0: dayClock.t, dur, ax: cx - dx * L / 2, az: cz - dz * L / 2, bx: cx + dx * L / 2, bz: cz + dz * L / 2 };
        runner.group.position.set(farRun.ax, 0, farRun.az); runner.group.rotation.y = Math.atan2(dx, dz);
        ghostAlpha(runner, 0.01); runnerGlow(FAR_GLOW); runner.play('Running', 1, 0.1);
        if (worldSfx) worldSfx('ghostrunleaf', 0.12, 1, Math.sin(a - yaw.rotation.y) * 0.8);
        farN++;
        return;
      }
      const k = (dayClock.t - farRun.t0) / farRun.dur;
      if (k >= 1) { farEnd(); farAt = dayClock.t + FAR_GAP[0] + farRand() * (FAR_GAP[1] - FAR_GAP[0]); return; }
      runner.group.position.x = farRun.ax + (farRun.bx - farRun.ax) * k;
      runner.group.position.z = farRun.az + (farRun.bz - farRun.az) * k;
      ghostAlpha(runner, 1.35 * Math.max(0.01, Math.min(1, k / 0.15, (1 - k) / 0.2)));   // 1.35 x the 0.6 base: 0.81 at the crest, still a ghost
    }

