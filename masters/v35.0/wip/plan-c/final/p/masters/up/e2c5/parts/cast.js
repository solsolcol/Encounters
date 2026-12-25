    /* ------------------------------------------------------------- the cast */
    const CULL_SPHERE = {
      encik2:   { x: 0.015, y: 0.832, z: -0.037, r: 1.253 },
      admintee: { x: 0.067, y: 0.870, z: 0.011, r: 1.376 },
      botak:    { x: 0.041, y: 0.860, z: 0.020, r: 1.320 }
    };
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
    /* v14.1: ONE PARSE PER ASSET. `admintee` was GLTF-parsed twice — once for
       the storeman and once for the apron extra — so the chapter held two full
       copies of a 44.5k-triangle rig and its 2048 px sheets, and `cloneSkinned`
       sat destructured out of ctx and unused. Every rig now takes a CLONE and
       the parsed original is never added to the scene and never touched, which
       is the v9.1 law ("every copy is made before any is touched") in the form
       that cannot be got wrong: no copy is ever taken from a mutated one.
       SkeletonUtils.clone shares geometry and materials, so dispose()'s sweep
       over `world` still frees them. */
    // `parsedGlb` is declared at the top of build(): the trucks ask for a parse
    // before this line runs, and a const read in its TDZ throws (v14.5)
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
        rescueTextures(gltf, BUF);
        /* v15: the scene and the takes, not the parser — a resolved gltf holds
           its parser, and the parser a whole copy of the file's binary chunk
           and its image slices, for as long as the cache lives */
        res({ scene: gltf.scene, animations: gltf.animations });
      }, rej))));
      }
      return parsedGlb.get(key);
    }
    function mkRig(key, opts) {
      const group = new THREE.Group();
      group.position.set(opts.x, 0, opts.z); group.rotation.y = opts.ry || 0;
      world.add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, opts.height - 0.4, 4, 8), matProxy);
      proxy.position.y = opts.height / 2; proxy.castShadow = false; proxy.visible = false; group.add(proxy);   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
      const rig = { key, group, proxy, model: null, mixer: null, acts: null, cur: null, head: null,
                    ready: false, height: opts.height, idle: opts.idle || null };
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
      parseOnce(key).then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        wideBounds(g, key);
        group.add(g); rig.model = g;
        if (gltf.animations && gltf.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          /* v14.1: an idle may be PARKED on one frame (`at`, a fraction of the
             clip). The apron's second man was given `Walking` and played it at
             full rate standing still — a recruit marching for ever and going
             nowhere, in the middle of the chapter's only open space. 0.117 is
             e2c1's measured standing frame for this rig (v8.0): the feet
             closest together and the hands lowest. */
          if (opts.idle && rig.acts[opts.idle]) { rig.play(opts.idle, 1, 0, false, opts.at); rig.mixer.update(0.001); }
        }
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
          const s = opts.height / span;
          g.scale.setScalar(s); g.updateMatrixWorld(true);
          let lo2 = Infinity;
          g.traverse(o => { if (o.isBone) { o.getWorldPosition(v); lo2 = Math.min(lo2, v.y); } });
          g.position.y += -(lo2 - group.position.y);
        }
        /* v14.5: a rig that must be MEASURED standing and then shown in some
           other pose (the push-ups) is sized on its idle above and handed its
           real take here, then re-grounded on that take's own lowest bone */
        if (opts.then && rig.acts) {
          opts.then(rig); rig.mixer.update(0.0001); g.updateMatrixWorld(true);
          let lo3 = Infinity;
          g.traverse(o => { if (o.isBone) { o.getWorldPosition(v); lo3 = Math.min(lo3, v.y); } });
          if (isFinite(lo3)) g.position.y += -(lo3 - group.position.y);
        }
        proxy.visible = false; rig.ready = true; redoShadows();
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      return rig;
    }

    const encik = mkRig('encik2', { x: ENC.x, z: ENC.z, ry: ENC.ry, height: 1.72, idle: 'Idle_9' });
    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];
    const putEncik = () => {
      encik.group.position.set(ENC.x, 0, ENC.z); encik.group.rotation.y = ENC.ry;
      encStep = false;
      if (encik.acts && encik.idle) encik.play(encik.idle, 1, 0);
    };

    /* THE STOREMAN behind the armskote grille. v14.1: he stood at z 8.40,
       which is the BACK plane of the block — outside the building, with 0.9 m
       of concrete between him and the player. He is in the recess now, 0.55 m
       behind the hatch and 0.31 m off its back panel, so he reads from the
       chest up over the counter, which is what a man behind a counter looks
       like. And the two men on the apron: the first stood inside the third
       parked truck (its padded box runs x -8.30..-6.10, z -7.70..-3.10). */
    const storeman = mkRig('admintee', { x: ARMS.x + 0.2, z: ARMS.z + 1.15, ry: Math.PI, height: 1.70, idle: 'Idle_9' });
    /* v14.1: photographed at t=9 and t=12, the first man's shoulder and arm
       filled the right of the frame — the shot-2 camera passes 1.2 m from
       where he stood. Both are out on the line now, 5-8 m from the lens,
       which is where "men crossing" reads as men crossing. */
    const EXTRA = [{ x: -2.0, z: -4.2, ry: -1.2, idle: 'Idle_9', key: 'admintee' },
                   { x: 1.2, z: -5.2, ry: 2.1, idle: 'Walking', at: 0.117, key: 'botak' }];
    const extras = EXTRA.map((p) => mkRig(p.key,
      { x: p.x, z: p.z, ry: p.ry, height: 1.70, idle: p.idle, at: p.at }));

    /* v14.5: THE APRON IS NOT EMPTY. Two men doing push-ups at the +x end
       with a corporal standing over them — the admin tee's own `push_up`
       take, which drops the hips 0.668 m and so can only ever be played on
       the rig it was authored for (v8.3) — and a pair walking the line's
       side of the apron, turning at each end. The walkers are glided on the
       SAME dt their mixer is given, so the stride and the ground covered
       cannot come apart (the v9.3 glide was a wall clock against a clamped
       one); the rate is the ground speed over the take's measured stride
       (STRIDE 1.39 m/s at rate 1, e2c1). THE PHONE keeps one walker, one man
       doing push-ups and no corporal: every admin tee on screen is 44.5k
       triangles, and measured from the spawn on a 390 px phone the full cast
       took the view from ~200k to ~365k. Trimmed, it is back near the ~300k
       e2c1 settled at in v8.6. */
    const PUSH = LOW ? [{ x: 11.0, z: -5.1 }] : [{ x: 11.0, z: -5.7 }, { x: 11.0, z: -4.5 }];
    const pushers = PUSH.map((p, i) => mkRig('admintee', { x: p.x, z: p.z, ry: -Math.PI / 2, height: 1.70, idle: 'Idle_9',
      then: (r) => { r.play('push_up', 0.9 + i * 0.17, 0); r.acts.push_up.time = i * 0.6; } }));
    const CORP = { x: 8.35, z: -5.1 };
    const corporal = LOW ? null : mkRig('admintee', { x: CORP.x, z: CORP.z, ry: Math.PI / 2, height: 1.72, idle: 'Talk_with_Hands_Open' });
    const WALK = { x0: -3.8, x1: 6.4, spd: 1.15, turn: 0.9 };
    const walkers = [{ z: -5.95, rig: extras[1], x: 1.2, dir: 1, t: 0 }];
    if (!LOW) walkers.push({ z: -6.65, rig: mkRig('botak', { x: 1.2, z: -6.65, ry: Math.PI / 2, height: 1.74, idle: 'Walking' }), x: 1.2, dir: 1, t: 0 });
    for (const w of walkers) { w.rig.group.position.set(w.x, 0, w.z); w.rig.group.rotation.y = Math.PI / 2; }
    function walkTick(dt) {
      for (const w of walkers) {
        const r = w.rig; if (!r.acts) continue;
        if (r.cur !== 'Walking' || r.acts.Walking.paused) { r.play('Walking', 1, 0.2); r.acts.Walking.paused = false; }
        if (w.t > 0) {                                     // turning on the spot at an end
          w.t = Math.max(0, w.t - dt);
          const k = 1 - w.t / WALK.turn, from = w.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
          r.group.rotation.y = from + Math.PI * (k * k * (3 - 2 * k));
          r.acts.Walking.setEffectiveTimeScale(0.55);
          continue;
        }
        w.x += w.dir * WALK.spd * dt;
        if (w.x > WALK.x1 || w.x < WALK.x0) {
          w.x = THREE.MathUtils.clamp(w.x, WALK.x0, WALK.x1); w.dir = -w.dir; w.t = WALK.turn;
        }
        r.group.position.x = w.x;
        r.group.rotation.y = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        r.acts.Walking.setEffectiveTimeScale(WALK.spd / 1.39);
      }
    }
    /* (v35.0) A SHADOW GOES WITH THE MAN WHO CASTS IT. The shadow maps are drawn on demand (v15.0, when nothing that casts one moved), and nobody asked for them as these men walk: on a desktop the encik strolled off
       and his stood where he had been, 2.7 m behind him in every ending, and the two who pace the apron left theirs 5.5 m behind in the opening. Whenever one who stands has moved, comes or goes, they are drawn again;
       for the two who pace, only while a film has them in its picture. A phone draws no shadow map and never comes here. */
    const SHADES = [encik, storeman, corporal, extras[0], ...pushers, ...walkers.map(w => w.rig)].filter(Boolean).map(r => ({ r, pace: walkers.some(w => w.rig === r), x: 99, z: 99 })), _shV = new THREE.Vector3();
    function shadesGo(film) {
      for (const a of SHADES) {
        const g = a.r.group, x = g.visible ? g.position.x : 99, z = g.visible ? g.position.z : 99; if (Math.abs(x - a.x) + Math.abs(z - a.z) < 0.02) continue;
        if (a.pace) { if (!film || !g.visible) continue; g.getWorldPosition(_shV).project(camera); if (_shV.z > 1 || Math.abs(_shV.x) > 1.15 || Math.abs(_shV.y) > 2) continue; }
        a.x = x; a.z = z; redoShadows();
      }
    }
    function walkReset() {
      for (const w of walkers) {
        w.x = 1.2; w.dir = 1; w.t = 0;
        w.rig.group.position.set(w.x, 0, w.z); w.rig.group.rotation.y = Math.PI / 2;
      }
    }

    /* v14.5: HE TURNS TO YOU. Chad: "the encik doesnt turn his whole body to
       face the player when talking". He stood at one fixed heading, aimed back
       down the apron, for the whole chapter — including the whole
       conversation, so the man you are speaking to talked past your
       shoulder. Now his BODY turns to the player once the player is close
       enough to be spoken to, and for the whole of the talk and the decision,
       and back to his own heading when the player walks off. It is DERIVED
       every frame from where the player stands (the v11.6 law), eased on WALL
       time (the v9.3 law), shortest arc, at most 2.2 rad/s; a turn of more than
       ~20 degrees steps his feet round on the walk take at a slow rate — a
       man turning on the spot, not a statue on a turntable — and a talk take
       is never interrupted for it. The cutscenes start from this heading and
       finish the turn onto the lens (encFace below). */
    const ENC_NEAR = 6.5, ENC_TURN = 2.2;
    let encStep = false;
    const wrapA = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
    function encFaceTick(wdt) {
      const g = encik.group;
      const dx = yaw.position.x - g.position.x, dz = yaw.position.z - g.position.z;
      const d = Math.hypot(dx, dz);
      const engaged = phase === 'talk' || phase === 'decide' || d < ENC_NEAR;
      const want = engaged && d > 0.3 ? Math.atan2(dx, dz) : ENC.ry;
      const diff = wrapA(want - g.rotation.y);
      const turn = Math.sign(diff) * Math.min(Math.abs(diff) * (1 - Math.exp(-wdt * 5)), ENC_TURN * wdt);
      g.rotation.y = wrapA(g.rotation.y + turn);
      if (!encik.acts) return;
      const idle = encik.cur === 'Idle_9' || (encStep && encik.cur === 'Walking');
      if (!idle) { encStep = false; return; }
      if (!encStep && Math.abs(diff) > 0.35) { encik.play('Walking', 0.55, 0.25); encStep = true; }
      else if (encStep && Math.abs(diff) < 0.08) { encik.play('Idle_9', 1, 0.35); encStep = false; }
    }

