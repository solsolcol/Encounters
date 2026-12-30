    /* ------------------------------------------------------- the extras ---
       One model, many copies: the admin-tee recruit is loaded ONCE and the
       copies share his skeleton's clips through the engine's `cloneSkinned`
       (v4.8's law, the crowd of chapter 3). Each copy carries its own mixer
       so a pose can be PARKED per copy — a seated man on a ferry does not
       breathe in step with the man across the aisle. */
    const crowds = [];
    /* ---- v8.4: CULLING BACK ON, WITH BOUNDS THAT COVER THE ANIMATION ----

       Every skinned mesh in this chapter carried `frustumCulled = false`
       from v7.1, so all ten characters were submitted on EVERY frame
       whichever way the player faced. Measured on the shipped build at
       eight headings from his bed: a mean of 16% of the character
       triangles were actually on screen, so 84% of 475,210 triangles a
       frame — the chapter's single biggest cost, and the reason the phone
       cooks (661k tris a frame against chapter 1's 251k).

       The flag was hiding a real hazard rather than being lazy. three.js
       culls a skinned mesh by a bounding sphere, and `SkinnedMesh` carries
       its OWN `boundingSphere` which `Frustum.intersectsObject` prefers —
       computed ONCE, from whatever pose the man happens to be in at that
       first test, and then cached for ever. A push-up, a walk cycle or an
       arm swing then reaches outside it and the man BLINKS OUT at the edge
       of the screen. Setting only `geometry.boundingSphere` would not help:
       the object's own takes precedence.

       So the sphere is MEASURED, exhaustively and offline:
       `tools/clipbounds.mjs` loads each rig, plays every clip it owns,
       steps it across the whole length and skins the vertices at each
       step, reporting the sphere that contains every pose of every clip
       plus the bind pose. Those are the numbers below, each in ITS OWN
       FILE'S UNITS — `sleepanim` arrives through Mixamo's FBX path at
       x100, so its sphere is in centimetres, which is correct because
       three.js scales the sphere by the mesh's own matrixWorld.

       Measured, animated radius against what the bind pose alone claims:
         admintee 1.376 (bind 1.008, 1.36x)   fbosling 1.379 (1.052, 1.31x)
         encik2   1.253 (bind 1.034, 1.21x)   botak    1.176 (1.026, 1.15x)
         ghostsoldier 1.045 (bind 1.053)      sleepanim 130.851 (cm)

       MARGIN is deliberately generous. A bigger sphere culls very slightly
       less often — at six metres the difference is negligible — while a
       sphere a centimetre too small is a man vanishing in front of the
       player. It covers the vertex stride the tool samples at and any
       crossfade between two takes landing a hair outside both.            */
    const CULL_SPHERE = {
      admintee:     { x: 0.067, y: 0.870, z: 0.011, r: 1.376 },
      fbosling:     { x: 0.056, y: 0.833, z: 0.121, r: 1.439 },   // v11.2: the nine-take file (clipbounds, the sitting and sleeping takes in)
      botak:        { x: 0.003, y: 0.858, z: -0.050, r: 1.176 },
      encik2:       { x: 0.015, y: 0.832, z: -0.037, r: 1.253 },
      ghostsoldier: { x: 0.001, y: 0.850, z: -0.010, r: 1.045 },
      sleepanim:    { x: 0.582, y: 85.062, z: 19.032, r: 130.851 },
    };
    const CULL_MARGIN = 1.25;
    /* A rigid mesh needs no table: its geometry sphere is already right and
       its node transform carries it. Only a SKINNED one has to be told. */
    function wideBounds(root, key) {
      const d = CULL_SPHERE[key];
      root.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = true;
        if (!d || !o.isSkinnedMesh) return;
        const sp = new THREE.Sphere(new THREE.Vector3(d.x, d.y, d.z), d.r * CULL_MARGIN);
        o.boundingSphere = sp.clone();            // the one the renderer reads
        if (o.geometry) o.geometry.boundingSphere = sp.clone();
      });
    }

    /* v15: ONE PARSE PER CHARACTER. The chapter used to parse `botak` three
       times, `encik2` twice, `admintee` three times and `fbosling` four —
       twelve parses of four files — and every parse made its own copy of the
       file's 2048² sheet on the GPU: eight duplicate textures, ~22 MB each
       with mips, ~179 MB of a phone's graphics memory holding the same
       texels. Each file is parsed ONCE now and every crowd copy and every rig
       is a clone of that untouched original (e2c3's and e2c5's shape since
       v11.0 and v14.1): the same bytes, the same geometry, the same materials
       — a clone shares them — so nothing drawn changes; only the copies go.
       Whatever a user changes it changes on its OWN clone (the shadow flags,
       the culling sphere, the pose), and the one user that changes MATERIALS
       — `ghostify` — clones them first, so the sergeant is never turned into
       a ghost by the three men who share his file. */
    const parsed = new Map();
    function parseOnce(key) {
      let p = parsed.get(key);
      if (!p) {
        p = assetBytes(key).then(BUF => new Promise((res, rej) => new GLTFLoader().parse(BUF, '', (gltf) => {
          rescueTextures(gltf, BUF);
          res({ scene: gltf.scene, animations: gltf.animations });
        }, rej)));
        parsed.set(key, p);
      }
      return p;
    }
    function mkCrowd(key, spots, clip, opts = {}) {
      const c = { group: new THREE.Group(), rigs: [], ready: false, key };
      (opts.parent || world).add(c.group);
      parseOnce(key).then((src) => {
        if (!alive) return;
        /* the height is measured ONCE, from the POSED bones of the source —
           the original, which nobody poses or draws */
        src.scene.updateMatrixWorld(true);
        const v = new THREE.Vector3(); let lo = Infinity, hi = -Infinity, crown = false;
        src.scene.traverse(o => { if (!o.isBone) return; o.getWorldPosition(v); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); if (/HeadTop_End/.test(o.name)) crown = true; });
        const span = (hi - lo) / (crown ? 1 : 0.935);
        const s = (opts.height || 1.70) / (span || 1.7);
        spots.forEach((sp, i) => {
          const g = new THREE.Group();
          g.position.set(sp.x, 0, sp.z); g.rotation.y = sp.ry || 0; g.scale.setScalar(s);
          const m = cloneSkinned(src.scene);
          m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
          wideBounds(m, key);                     // v8.4: cull by the widest pose
          g.add(m); c.group.add(g);
          const mixer = new THREE.AnimationMixer(m);
          const cl = src.animations.find(a => a.name === (sp.clip || clip)) || src.animations[0];
          const act = mixer.clipAction(cl);
          act.play();
          const parkAt = sp.at !== undefined ? sp.at : opts.at;
          if (parkAt !== undefined) { act.time = cl.duration * parkAt; act.paused = true; }
          else act.time = cl.duration * hash(i, 2);
          mixer.update(0.0001);
          /* ground the copy: on its own posed feet, or — for a SEATED take,
             whose legs fold under because a retarget carries rotations and
             not the hips' translation — by putting the HIPS on the seat pan */
          m.updateMatrixWorld(true);
          if (opts.hipY !== undefined) {
            let hip = null; m.traverse(o => { if (o.isBone && !hip && /Hips/.test(o.name)) hip = o; });
            if (hip) { hip.getWorldPosition(v); m.position.y += (opts.hipY - (v.y - g.position.y)) / s; }
          } else {
            let lo2 = Infinity; m.traverse(o => { if (o.isBone) { o.getWorldPosition(v); lo2 = Math.min(lo2, v.y); } });
            if (isFinite(lo2)) m.position.y += -(lo2 - g.position.y) / s;
          }
          /* v8.2: a copy could only ever hold the ONE action it was built
             with, which is why v8.1 said the six bunk recruits must stand:
             a man parked on a take has nothing to switch to. The clips and
             the built action are kept now, so `crowdPlay` can put the whole
             crowd on a different take and back — which is what lets them
             RUN out to the fall-in rather than be teleported to it. */
          c.rigs.push({ g, m, mixer, act, rest: act, dur: cl.duration, parkAt, acts: { [cl.name]: act } });
        });
        c.clips = src.animations;
        c.ready = true;
      }).catch(err => { console.warn(key + ' crowd failed', err); ctx.loadFail && ctx.loadFail(key, err); c.ready = true; });
      crowds.push(c);
      return c;
    }
    /* the recruits in the other seats — the pose PARKED, each at his own
       frame; the seat in front hides the legs the sitting take folds under.
       v8.0: Chad's BOTAK recruit, and his file's own two sitting takes rather
       than one retargeted `Sit` — `Chair_Sit_Idle_M` sits up with the hands
       on the knees, `Sit_and_Doze_Off` slumps, so a cabin of ten reads as ten
       men and not one man copied. Dealt alternately down the rows. */
    /* WHERE IN A SITTING TAKE A MAN IS ACTUALLY SITTING UP, measured rather
       than assumed — and the first pass got it wrong, which is the lesson.
       `Chair_Sit_Idle_M` is not an idle: sampled 40 times, the head sits
       0.58 m above the hips for the first eighth and the last sixth of it and
       COLLAPSES to 0.27 in between — he folds right over, head down at his
       knees, for more than half the clip. Ten riders parked on evenly spread
       fractions therefore put seven of them face-down below the seat backs,
       and the cabin rendered empty. `Sit_and_Doze_Off` has no such fold: it
       holds 0.53-0.55 the whole way through. So each take carries its own
       UPRIGHT WINDOW and a rider is parked inside his take's, never across
       the clip at large. */
    const SIT_TAKES = [
      { name: 'Chair_Sit_Idle_M', win: [[0.00, 0.12], [0.83, 1.00]] },
      { name: 'Sit_and_Doze_Off', win: [[0.00, 1.00]] },
    ];
    const sitAt = (take, k) => {                 // k in 0..1 across the take's own upright time
      const w = take.win, span = w.reduce((n, [a, b]) => n + (b - a), 0);
      let want = k * span;
      for (const [a, b] of w) { if (want <= b - a) return a + want; want -= b - a; }
      return w[w.length - 1][1];
    };
    const ferryRiders = mkCrowd('botak', [
      { x: SEAT_X[2], z: SEAT_Z[6] }, { x: SEAT_X[0], z: SEAT_Z[5] },
      { x: SEAT_X[1], z: SEAT_Z[5] }, { x: SEAT_X[3], z: SEAT_Z[6] },
      { x: SEAT_X[0], z: SEAT_Z[7] }, { x: SEAT_X[2], z: SEAT_Z[7] },
      { x: SEAT_X[1], z: SEAT_Z[8] }, { x: SEAT_X[3], z: SEAT_Z[9] },
      { x: SEAT_X[0], z: SEAT_Z[3] }, { x: SEAT_X[1], z: SEAT_Z[2] },
    ].map((s, i) => {
      const take = SIT_TAKES[i % 2];
      return { ...s, ry: 0, clip: take.name, at: sitAt(take, hash(i, 4)) };
    }), SIT_TAKES[0].name, { parent: ferryRoot, height: 1.70, hipY: 0.60 });
    /* the file walking in under the sign — the walk take runs, and the whole
       group is carried forward by the film (jettyWalk) */
    const jettyWalkers = mkCrowd('botak', [
      { x: -0.9, z: 1.0 }, { x: 0.5, z: 2.2 }, { x: -1.6, z: 3.6 }, { x: 1.2, z: 4.4 },
      { x: -0.4, z: 5.8 }, { x: 1.7, z: 7.0 }, { x: -1.9, z: 8.2 }, { x: 0.8, z: 9.4 },
      { x: -1.1, z: 10.8 }, { x: 1.5, z: 12.2 },
    ].map(s => ({ ...s, ry: 0 })), 'Walking', { parent: jettyRoot, height: 1.70 });
    /* the ranks on the square, standing still, facing the encik */
    /* v8.0: the botak recruit has no standing idle — his file carries a walk,
       a run and two sittings, and its `restpose` is an A-pose with the arms
       held out, which is not a man standing on a parade square. So the STAND
       is a PARKED frame of his walk, and which frame is measured rather than
       picked: sampling the 1.04 s cycle sixty times, t = 0.122 puts his feet
       0.136 m apart (the closest they come) with his hands at their lowest
       (0.880 m) — a man standing with his feet together and his arms down.
       0.122 / 1.04 = 0.117 as a fraction of the clip. Every rank stands on the
       SAME frame, because men at attention are meant to match; the life comes
       from a few centidegrees of yaw, not from four rows of different strides. */
    const STAND_AT = 0.117;
    const paradeRanks = [];
    for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++)
      paradeRanks.push({ x: -6.6 + i * 2.2, z: 2.0 + r * 2.0,
                         ry: Math.PI + (hash(r * 7 + i, 9) - 0.5) * 0.06, at: STAND_AT });
    const paradeCrowd = mkCrowd('botak', paradeRanks, 'Walking', { parent: paradeRoot, height: 1.70 });
    /* v8.2 (Chad): "He should also be at the parade square in the intro
       cutscene". Until now the man facing the ranks was `fbosling` — the
       SERGEANT's model in full battle order — because `encik2` was registered
       in build.py and never loaded by anything. Chad's encik is in No. 4s with
       a green beret, which is what a man taking a parade actually wears, and
       he is TALKING here rather than standing: the take loops (no `at`), so
       the shot of the square is a man addressing a company, not a statue in
       front of one. `Talk_with_Left_Hand_on_Hip` is his, and only his — the
       sergeant talks with the other take, so the two men never share a
       gesture. */
    const paradeEncik = mkCrowd('encik2', [{ x: 0.0, z: -3.2, ry: 0 }], 'Talk_with_Left_Hand_on_Hip',
                                { parent: paradeRoot, height: 1.74 });
    let walkT = 0;
    const jettyWalk = (dt) => {                    // the file carried up the walkway
      walkT += dt;
      for (const r of jettyWalkers.rigs) { r.g.position.z += dt * 1.25; if (r.g.position.z > 16) r.g.position.z -= 17; }
    };
    /* v8.2: put every copy of a crowd on a named take, or (name null) back on
       the one it was built with — the parked frame and the pause included, so
       the botak row returns to exactly the standing frame it holds. */
    function crowdPlay(c, name, fade = 0.25) {
      if (!c || !c.ready) return;
      for (const r of c.rigs) {
        let want = r.rest;
        if (name) {
          want = r.acts[name];
          if (!want) {
            const cl = (c.clips || []).find(a => a.name === name);
            if (!cl) continue;
            want = r.acts[name] = r.mixer.clipAction(cl);
          }
        }
        if (want === r.act) { want.paused = false; continue; }
        want.reset(); want.paused = false; want.enabled = true;
        want.setEffectiveTimeScale(1);      // v9.3: the march writes this; a switch gives it back
        want.setEffectiveWeight(1).fadeIn(fade).play();
        r.act.fadeOut(fade);
        r.act = want;
        /* the rest take may be a PARKED frame; put it back on its frame and
           stop it again once the fade has had its time */
        if (!name && r.parkAt !== undefined) setTimeout(() => {
          if (r.act === r.rest) { r.rest.time = r.dur * r.parkAt; r.rest.paused = true; }
        }, fade * 1000 + 40);
      }
    }
    const crowdTick = (dt, root) => {
      for (const c of crowds) {
        if (!c.ready || !c.group.parent || !c.group.visible) continue;
        let vis = c.group, on = true;
        while (vis) { if (!vis.visible) { on = false; break; } vis = vis.parent; }
        if (!on) continue;
        for (const r of c.rigs) if (!r.act.paused) r.mixer.update(dt);
      }
    };

    // the block far off, the same model every chapter has stood under
    let hdbReady = false;
    assetBytes('hdb').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const blk = gltf.scene;
      blk.scale.setScalar(0.001);
      blk.position.set(52, -4.0, 6);
      blk.rotation.y = Math.PI / 2 + 0.12;
      blk.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false; o.receiveShadow = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) { m.roughness = 0.95; m.metalness = 0; }
      });
      world.add(blk);
      /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [52, -4.0, 6], turn: Math.PI / 2 + 0.12, hour: 'dusk', old: () => [blk] }); if (nb && nb.then) nb.then(done, done); else done();
    }, (err) => console.warn('HDB failed to load', err)))
      .catch(err => console.warn('HDB failed to load', err));

    /* --------------------------------------------------------- the cast --- */
    /* One loader for every rigged human in the room. A model is SIZED AND
       GROUNDED FROM ITS POSED BONES (the arms rig's law, twice over) to a
       named crown height, never from a box or the file's units; a proxy
       stands in until the bytes land, so a slow download costs a nicer
       recruit and never a chapter. `play(name, ts, fade, once, at)` is
       chapter 5's take player, verbatim in shape. */
    function mkRig(key, opts) {
      const group = new THREE.Group();
      group.position.set(opts.x, 0, opts.z);
      group.rotation.y = opts.ry || 0;
      world.add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, opts.height - 0.4, 4, 8), matProxy);
      proxy.position.y = opts.height / 2; proxy.castShadow = false; proxy.visible = false;   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
      group.add(proxy);
      const rig = { key, group, proxy, model: null, mixer: null, acts: null, cur: null, head: null,
                    ready: false, height: opts.height, tint: opts.tint || null,
                    idle: opts.idle || null };        // v7.5: each rig's own rest take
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
      parseOnce(key).then((src) => {
        if (!alive) return;
        const g = cloneSkinned(src.scene);        // v15: a clone of the one parse, never the original
        g.traverse(o => {
          if (!o.isMesh) return;
          o.castShadow = !LOW; o.receiveShadow = false;
          if (opts.tint) {                        // its OWN materials: the file's are shared by every clone
            o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone();
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            for (const m of mats) { if (m.color) m.color.multiply(opts.tint); }
          }
        });
        wideBounds(g, key);                       // v8.4: cull by the widest pose
        group.add(g);
        rig.model = g;
        if (src.animations && src.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of src.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          if (opts.idle && rig.acts[opts.idle]) { rig.play(opts.idle, opts.idleRate || 1, 0); rig.mixer.update(0.001); }
        }
        /* size and ground from the POSED bones */
        g.updateMatrixWorld(true);
        const v = new THREE.Vector3();
        let lo = Infinity, hi = -Infinity, crown = false;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v);
          lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
          if (/HeadTop_End/.test(o.name)) crown = true;
          if (HEAD_RE.test(o.name) && !rig.head) rig.head = o;
        });
        if (isFinite(lo) && hi > lo) {
          // a rig with no crown bone tops out at the head JOINT, ~11 cm under the crown
          const span = (hi - lo) / (crown ? 1 : 0.935);
          const s = opts.height / span * (group.scale.x || 1);
          g.scale.setScalar(s);
          g.updateMatrixWorld(true);
          let lo2 = Infinity;
          g.traverse(o => { if (o.isBone) { o.getWorldPosition(v); lo2 = Math.min(lo2, v.y); } });
          g.position.y += -(lo2 - group.position.y);
        }
        proxy.visible = false;
        rig.ready = true;
        redoShadows();
        if (opts.onReady) opts.onReady(rig);
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      return rig;
    }

    /* the sergeant by the entrance, rifle slung; the buddy beside the next
       bed; a bunkmate reading the board. Their heights are the plan's (a
       sergeant of 1.74, recruits of 1.70). */
    /* v7.9 (Chad): "The 2 sergeants should both face the POV of the player."
       Both rigs are aimed at where the film's camera watches them from —
       AISLE_MID (1.234, 0.724), the point the yaw holds on while the
       sergeant speaks. A MODEL's facing is faceFrom(...) + PI (the v5.0
       law), which from his spot comes out at -0.018: square down the room,
       into the lens. Play sees the same thing, which is what a sergeant
       standing at the entrance should look like anyway. */
    const sergeant = mkRig('fbosling', { x: 1.3, z: -2.9, ry: -0.02, height: 1.74, idle: 'Idle_3' });   // square down the room, at the camera
    const buddy = mkRig('admintee', { x: -3.05, z: 1.15, ry: 1.2, height: 1.70, idle: 'Idle_9' });
    /* THE BUNKMATE IS A RECRUIT, so he wears what a recruit wears (Chad,
       v8.3: "bunkmate is green admin tshirt not the fbo one"). He was the FBO
       without a rifle from v7.5, which put a man in full battle order —
       helmet, vest, field pack — standing about his own bunk at ten to ten at
       night; the sergeant wears it because he is on duty, and the bunkmate is
       not. The admin tee also carries `idle_to_push_up` / `push_up` /
       `push_up_to_idle` as its OWN takes, which is what lets him drop with
       the rest of the section (v8.3's punishment beat) — the FBO has no
       push-up take at all, and a retarget was measured and thrown away:
       `tools/retarget.mjs` carries rotations, not the hips' translation, so
       he would have done press-ups standing upright in mid-air.
       v7.9 (Chad): "The other sergeant should not be looking at the notice
       board." He stood at PI, nose to the board; he faces the room now,
       aimed at the same point the sergeant is. He also moved 0.8 m along
       the wall: at x 1.75 the two of them overlapped in the film's own
       shot of the pair (rendered at 52 s), one half behind the other. */
    const bunkmate = mkRig('admintee', { x: 2.55, z: -3.05, ry: -0.32, height: 1.70, idle: 'Idle_9' });
    /* v8.2 (Chad): "and also in the bunk alongside with the 2 soldiers in
       FBO, and also for the fall in. He will be used regularly throughout
       this entire episode." He stands on the other side of the entrance from
       the sergeant, facing down the room — clear of the notice board (x 2.0),
       the centre table (x ±1.80 at z 2.55, the far half) and both bed rows
       (|x| 3.65 and out). His own `Idle_9` is the rest take; his talk take is
       `Talk_with_Left_Hand_on_Hip`, which no other rig in the chapter has. */
    const ENC_DOOR = { x: -1.5, z: -3.05, ry: 0.16 };
    const ENC_LINE = { x: SQ.enc, z: -0.9, ry: -Math.PI / 2,            // v9.2: in front of the rank, beside the sergeant
                       via: [{ x: 9.6, z: -6.4 }, { x: SQ.enc, z: -6.4 }] };
    const encik = mkRig('encik2', { x: ENC_DOOR.x, z: ENC_DOOR.z, ry: ENC_DOOR.ry, height: 1.72, idle: 'Idle_9' });
    /* v8.2: he has TWO talking takes and uses both, alternating line by line —
       he is the one man in this episode who will do most of the talking, and a
       character who gestures the same way every time he opens his mouth reads
       as a loop rather than a person. Reset with the run so a replay tells it
       the same way. */
    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];
    let encTalkN = 0;
    const encSay = (name) => castSay(encik, name, ENC_TALK[encTalkN++ % ENC_TALK.length], 'Idle_9');
    /* the figure at the corridor's end — scene A's one frame. A stand-in
       (Chad supplies the ghost); the ghost treatment is the engine's own:
       grey, transparent, no shadow. */
    /* THE GHOST TREATMENT, in one place since v9.5. It was written inline for
       the figure at the corridor's end and the tenth man on the line (below)
       needs exactly the same thing — grey, half there, no shadow, and no
       depth write, so the wall behind him draws through him rather than being
       cut away by a man who is not solid.
       The one thing the second use needs that the first did not is a HANDLE:
       a ghost who fades away in his spot has to write his own alpha every
       frame, and a material list gathered once is the only way to do that
       without walking the model on each of them. `mkRig` parses the file
       afresh per call, so these materials are this rig's own — treating them
       cannot reach the sergeant, who is the same asset. */
    const GHOST_A = 0.55;
    /* the defaults ARE v4.9's inline numbers, so the corridor figure and the
       tenth man on the line are untouched; only the shower man passes a look
       of his own (v9.6, and the reason is in `ghostWC` below) */
    function ghostify(rig, look) {
      const grey = look && look.grey !== undefined ? look.grey : 0.35;
      const glow = look && look.glow !== undefined ? look.glow : 0x0a0c14;
      const mats = [];
      rig.model.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;
        /* v15: his OWN materials first — the file is parsed once and the
           sergeant is a clone of the same original, sharing every material */
        o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone();
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          m.transparent = true; m.opacity = GHOST_A; m.color.setScalar(grey);
          m.emissive?.setHex(glow); m.depthWrite = false;
          mats.push(m);
        }
      });
      rig.ghostMats = mats;
      /* a rig that was already being faded when its bytes landed keeps the
         alpha the fade had reached, rather than snapping to full */
      if (rig.ghostA !== undefined) ghostAlpha(rig, rig.ghostA);
    }
    /* 0 is gone and 1 is the treatment's own alpha. At 0 the GROUP is hidden
       outright, so a ghost who has faded away costs nothing to draw; the
       proxy capsule is hidden at construction, so a fade that starts before
       the model has landed shows an empty group rather than a green pill. */
    function ghostAlpha(rig, k) {
      rig.ghostA = k;
      if (rig.ghostMats) for (const m of rig.ghostMats) m.opacity = GHOST_A * k;
      const on = k > 0.002;
      if (rig.group.visible !== on) rig.group.visible = on;
    }
    /* v9.7, Chad: scene A's figure "should be like the semi-transparent one",
       and he should RUN. `ghostsoldier.glb` — the stand-in this chapter has
       carried since v7.1 — ships exactly one clip, `Idle_6`, so it cannot run
       at all; `fbosling` ships `Running`. So all three ghosts in this chapter
       are now one asset and one look: the tenth man on the line, the man in
       the shower, and the figure at the corridor's end. When Chad's own ghost
       model arrives it replaces this key in three places instead of one.
       (`ghostsoldier` leaves the chapter's asset list with this change — it is
       a download nobody was going to fetch for a pose nobody can use.) */
    const GHOST_FIG_HOME = { x: BLOCK.x0 + 0.45, z: 5.3, ry: Math.PI / 2 };
    const ghostFig = mkRig('fbosling', { x: GHOST_FIG_HOME.x, z: GHOST_FIG_HOME.z, ry: GHOST_FIG_HOME.ry,
      height: 1.72, idle: 'Idle_3',
      onReady: (r) => ghostify(r, { grey: 0.62, glow: 0x2c3a54 }) });
    ghostFig.group.visible = false;
    ghostFig.proxy.visible = false;

    /* ------------------------------------------- THE TENTH MAN ON THE LINE
       v9.5, Chad: "at fall in, add another FBO soldier who is semi-transparent
       (set opacity) who's a ghost, next to the line of bunkmates."

       He is `fbosling` — the sergeant's own asset, so he costs no download
       (`assetBytes` caches by key) and `CULL_SPHERE.fbosling` already covers
       every pose he can hold. He stands at the +z END of the rank, 1.2 m past
       the last man, which is the rank's own spacing: the section runs from
       z -4.2 to 4.2 and he closes it at 5.4. That end is also the one the
       seniors do NOT use — their route in goes round the -z flank — so
       nobody walks through him on the way to the inspection.

       He does not run out with the section. He is simply there when they
       form up: the fade runs at the WHISTLE, while the player is still on
       his way out of the bunk, so the rank has ten men in it and nobody saw
       the tenth arrive. */
    const GHOST_LINE = { x: SQ.line, z: 5.4, ry: Math.PI / 2 };
    const ghostLine = mkRig('fbosling', { x: GHOST_LINE.x, z: GHOST_LINE.z, ry: GHOST_LINE.ry,
                                          height: 1.72, idle: 'Idle_3', onReady: ghostify });
    ghostLine.ghostA = 0;
    ghostLine.group.visible = false;
    ghostLine.proxy.visible = false;
    /* ------------------------------------------- THE MAN IN THE SHOWER (v9.6)
       Chad: "If the player enters the toilet during the free interaction time,
       make it obvious that the semi-transparent FBO soldier is standing at the
       shower area that is the same one that will be turned on later at 3am.
       The soldier fades away after being seen."

       Which is the chapter's whole premise put where the player can walk into
       it: the shower that turns itself on at three in the morning has someone
       standing in it at ten at night, and the game never says so again. Same
       asset and same treatment as the tenth man on the line.

       He stands in the FAR cubicle — `WATER_AT` is the shower, so this is the
       one place in the block that cannot be a coincidence later — a third of a
       metre out from the wall, TURNED TO THE DOOR, because a figure facing you
       is obvious and a figure facing away is a detail. The facing is computed
       rather than typed: `camFace` aims a camera, so a MODEL facing a point is
       that plus PI (the v5.0 law), and `camFace` itself is declared further
       down this file, so the arithmetic is written out here rather than called.

       He is ARMED at the doorway and SEEN inside, which are two different
       moments on purpose: by the time the player is far enough in to see down
       the cubicle lane he is already standing there, so nothing pops into
       existence in front of an eye that was already pointed at it. */
    /* AT THE MOUTH OF THE CUBICLE, not inside it. Photographed from the
       doorway with him at `WATER_AT.z - 0.32` he was a grey smudge behind a
       partition: the three partitions are 1.1 m DEEP centred at
       `BLOCK.z1 - 0.55`, so they span z 6.40 to 7.50 and he was standing in
       the middle of that, hidden at the grazing angle every approach uses.
       0.35 m clear of their front edge puts him in the open, still directly
       under his own shower head (the x is `WATER_AT.x`, which is the one that
       turns itself on at three), and visible from the door. */
    const WC_GHOST = { x: WATER_AT.x, z: 6.05 };
    const WC_DOOR = { x: DOOR_WC.x, z: R.z + 0.2 };        // where the player comes in
    /* v10.3, Chad: "the soldier should also face the shower tap, so his face
       is facing away from the player. He's standing there at the shower tap
       in an eerie manner." The tap is straight down +z from him (`WATER_AT`
       shares his x), and a Mixamo rig at ry 0 faces +z — so his back is to
       the door and the lane. `WC_FACE_TAP` is the number the film borrows. */
    const WC_FACE_TAP = Math.atan2(WATER_AT.x - WC_GHOST.x, WATER_AT.z - WC_GHOST.z);
    const ghostWC = mkRig('fbosling', {
      x: WC_GHOST.x, z: WC_GHOST.z,
      ry: WC_FACE_TAP,
      height: 1.72, idle: 'Idle_3',
      /* and PALER and faintly self-lit, because "make it obvious" is a
         lighting problem here: the block's one tube runs at 1.6 and the
         standard treatment (0.35 grey, a near-black glow) rendered him as a
         smudge against white tile. A cold blue-grey glow also reads as the
         wrong kind of thing rather than as a soldier standing in the dark. */
      onReady: (r) => ghostify(r, { grey: 0.62, glow: 0x2c3a54 }) });
    ghostWC.ghostA = 0;
    ghostWC.group.visible = false;
    ghostWC.proxy.visible = false;
    function ghostWCShow(on, secs) {
      const to = on ? 1 : 0;
      if (!secs) { ghostAlpha(ghostWC, to); return; }
      tween(() => (ghostWC.ghostA || 0), v => ghostAlpha(ghostWC, v), to, secs);
    }
    /* 0 nobody there · 1 standing · 2 seen, saying his line · 3 gone. It runs
       once a run and `reset()` puts it back to 0 (the v8.1 law). */
    let wcStage = 0;
    const WC_ARM = 2.6;          // metres from the doorway: he is there before you are
    function ghostWCTick() {
      if (phase !== 'free' || wcStage >= 3) return;
      const px = yaw.position.x, pz = yaw.position.z;
      const inBlock = px > BLOCK.x0 + 0.3 && px < BLOCK.x1 - 0.3 && pz > BLOCK.z0 + 0.7;
      if (wcStage === 0) {
        if (Math.hypot(px - WC_DOOR.x, pz - WC_DOOR.z) < WC_ARM || inBlock) {
          wcStage = 1;
          ghostWCShow(true, 0.5);
        }
        return;
      }
      if (wcStage === 1 && inBlock) {
        wcStage = 2;
        seen.add('wcghost');
        /* v10.3, Chad: "the ghost soldier should immediately start fading
           away, making the player feel as if they saw it wrongly, but it was
           clearly there." He goes on the frame he is seen — 1.4 s from full
           to nothing, long enough to be certain of, too short to look at
           twice — and the line follows, waiting its turn like every other
           line in this chapter. (v9.6 held him through the whole line and
           faded after it.) */
        ghostWCShow(false, 1.4);
        after(0.7, () => { if (wcStage === 2) sayLine('n1ghost'); });
        after(1.5, () => { if (wcStage === 2) wcStage = 3; });
      }
    }

    function ghostLineShow(on, secs) {
      const to = on ? 1 : 0;
      if (!secs) { ghostAlpha(ghostLine, to); return; }
      tween(() => (ghostLine.ghostA || 0), v => ghostAlpha(ghostLine, v), to, secs);
    }

    /* ------------------------------------------------- A MAN AT EVERY BED
       v8.1 (Chad): "there needs to be a bunkmate for every bed in the bunk."
       The room says twenty of us and had three men in it — the sergeant at
       the door, the buddy and the bunkmate — with six made beds nobody
       owned. Every bed but HIS now has a recruit standing at its foot.

       They STAND, all six, which at v8.1 was a constraint — `mkCrowd` gave a
       copy ONE action, so there was nothing to switch a man to. v8.2's
       `crowdPlay` lifted that (they run out to the fall-in now) and v8.3
       spends it: the whole section drops for push-ups on one order.

       ONE model, the admin tee on its own `Idle_9`. `mkCrowd` seeds a
       looping idle at its own phase per copy, so six men do not breathe in
       step. Nothing new is downloaded: the file is already in this chapter.

       x = ±3.25 is the foot of the bed and 0.26 m clear of the blocker
       column `solid()` puts round the mattress (±3.51), so a recruit stands
       where the player can see him without standing in the walking lane;
       `walktest` is unchanged by them, since a rig is not a blocker.

       v8.9 (Chad: "why there are missing bunkmates now?"). Two of them
       carried `low: false` and a `.filter(m => !LOW || m.low)` dropped them
       on every PHONE — which is the only device he plays on, so the bunk he
       saw had four men in it and two made beds nobody owned. The filter is
       gone. It was written at v8.1 when a rig in this chapter was never
       culled at all; v8.4 gave every rig a real `CULL_SPHERE` covering every
       pose of every clip it can play, so a man the lens is NOT pointed at
       now costs nothing at all. Priced, rather than assumed: one of them in
       shot is 44,539 triangles, and the bunk looking straight down the −x
       bed row with all six built peaks at **255,161** — under the 297,872
       v8.6 already left this chapter at. The room did not get dearer than
       its own worst frame; it only stopped being half empty.

       v8.9, second half (Chad: "there are also 2 bunkmates facing the wrong
       way different from everyone else"). He was reading the room correctly:
       every other man in it turns toward the aisle, and the pair at z −3.00
       and −1.50 faced each OTHER along the room — v8.1's "conversation, told
       by where they stand". Measured on the shipped build, their world
       forward was (0.13, 1.04) and (0.15, −1.04) against the aisle-facing
       (±1.02, ~0.2) of the other four. The conversation survives as a LEAN:
       both are on the aisle now, each canted 0.35 rad toward the other, so
       they read as two men talking rather than as two men who have been
       stood the wrong way round. */
    /* v9.2: `line` is each man's place in the SINGLE RANK on the square, and
       the eight slots are dealt in the order the men STAND IN THE BUNK — the
       v8.2 law, which is what keeps two paths from crossing. Sorted by z the
       eight are: bunkmate −3.05, [0] −3.00, [3] −2.20, [1] −1.50, [2] 0.00,
       buddy 1.15, [4] 2.20, [5] 3.35 — so the slots run −4.2 … +4.2 in that
       order and the whole section fans out of one doorway without a swap. */
    const BUNK_MEN = [
      { x: -3.25, z: -3.00, ry: Math.PI / 2 - 0.35, kind: 'admintee', line: -3.0 },
      { x: -3.25, z: -1.50, ry: Math.PI / 2 + 0.35, kind: 'admintee', line: -0.6 },
      { x: -3.25, z:  0.00, ry: 1.35,               kind: 'admintee', line:  0.6 },
      { x:  3.25, z: -2.20, ry: -1.32,              kind: 'admintee', line: -1.8 },
      { x:  3.25, z:  2.20, ry: -1.78,              kind: 'admintee', line:  3.0 },
      { x:  3.25, z:  3.35, ry: -2.15,              kind: 'admintee', line:  4.2 },
    ];
    /* ONE MODEL, the green admin tee (Chad, v8.3: "i want all the bunkmates
       to be the same green admin tshirt one, not the blue botak one"). It is
       also what makes the punishment beat possible: the tee is the only rig
       in the chapter carrying `idle_to_push_up` / `push_up` /
       `push_up_to_idle`, so a bunk of six of him can all drop together. The
       botak keeps the ferry seats, the jetty and the parade square, where a
       different face in every chair is the point.
       (The FBO was in the mix for one pass at v8.1 and the photographs threw
       it out: full battle order in a bunk at ten to ten reads as a
       deployment. The sergeant wears it because he is on duty.) */
    const BUNK_KIND = {
      admintee: { clip: 'Idle_9',  height: 1.72 },
    };
    const bunkCrowds = Object.keys(BUNK_KIND).map(kind => {
      const men = BUNK_MEN.filter(m => m.kind === kind);
      if (!men.length) return null;
      const k = BUNK_KIND[kind];
      const c = mkCrowd(kind, men.map(m => ({ x: m.x, z: m.z, ry: m.ry, at: k.at })),
                        k.clip, { height: k.height });
      c.men = men;
      return c;
    }).filter(Boolean);
    /* where each of them is, on the two occasions the chapter moves them:
       at his bed, and in the rank on the balcony's yellow line */
    /* v8.2: and they RUN it, rather than being teleported. A crowd copy is
       driven through `crowdMarch` (the same legs and the same lane as a rig's
       `marchTo`, over `r.g` instead of `rig.group`), and the whole crowd is
       put on `Running` for the length of the move and back on its own rest
       take when the last man arrives. `snap` is the resume and the reset:
       be there, no run. */
    const crowdRuns = new Set();
    function bunkCrowdPlace(onLine, snap, party) {
      for (const c of bunkCrowds) {
        if (!c.ready) continue;
        let moving = 0;
        c.rigs.forEach((r, i) => {
          const m = c.men[i]; if (!m) return;
          const to = onLine ? { x: SQ.line, z: m.line, ry: Math.PI / 2 }
                            : { x: m.x, z: m.z, ry: m.ry };
          crowdMarchStop(r);
          if (snap) { r.g.position.set(to.x, 0, to.z); r.g.rotation.y = to.ry; return; }
          party.push({ r, c, from: { x: r.g.position.x, z: r.g.position.z }, to, spd: RUN_SPD });
          moving++;
        });
        if (snap) { crowdRuns.delete(c); crowdPlay(c, null, 0); }
        else if (moving) { crowdRuns.add(c); crowdPlay(c, 'Running', 0.2); }
      }
    }
    const crowdMarchers = [];
    function crowdMarchStop(r) {
      for (let i = crowdMarchers.length - 1; i >= 0; i--) if (crowdMarchers[i].r === r) crowdMarchers.splice(i, 1);
    }
    function crowdMarchTick(d) {
      for (let i = crowdMarchers.length - 1; i >= 0; i--) {
        const m = crowdMarchers[i];
        if (m.wait > 0) { m.wait -= d; continue; }
        const g = m.r.g, leg = m.legs[m.i];
        if (m.r.act) m.r.act.setEffectiveTimeScale(strideRate('Running', m.spd, d));   // v9.3
        const dx = leg.x - g.position.x, dz = leg.z - g.position.z, dist = Math.hypot(dx, dz);
        if (dist > 0.02) g.rotation.y = mixAngle(g.rotation.y, Math.atan2(dx, dz), Math.min(1, d * 6));
        const step = m.spd * d;
        if (step >= dist) {
          g.position.set(leg.x, 0, leg.z);
          if (++m.i >= m.legs.length) { g.rotation.y = m.to.ry; crowdMarchers.splice(i, 1); }
        } else { g.position.x += dx / dist * step; g.position.z += dz / dist * step; }
      }
      // a crowd goes back to its own take once its last man has arrived
      for (const c of [...crowdRuns]) {
        if (crowdMarchers.some(m => m.c === c)) continue;
        crowdRuns.delete(c); crowdPlay(c, null, 0.3);
      }
    }
    const bunkCrowdShow = (on) => { for (const c of bunkCrowds) c.group.visible = on; };

    /* THE SLEEPERS: eight men in the eight other bottom bunks — shown at
       lights out, hidden by day. The bed beside his is the buddy's.

       v9.1, Chad, on v9.0: "the 3am scene, all the bunkmates are sleeping the
       wrong way. You have to flip them so their head is on the pillow. Also i
       previously provided 2 types of sleeping model ... You have to mix both
       and distribute them, vary between them. The bunkmate sleeping next to
       the player must be the animated one."

       Both halves were real and both were MEASURED on the shipped v9.0 build
       before anything moved:

       · THE STATUE lies along its own z, and its head is at that model's −z
         end. Sliced into ten bins along it, the −z end is 0.80 m across and
         0.32 m tall (shoulders, with the arms up behind the head) and the +z
         end is 0.24 m across and the lowest thing in the file (feet). v7.1
         turned it by `+π/2 (+π when head < 0)`, which puts −z at +x on the
         balcony row and at −x on the wall row — the OPPOSITE of the pillow in
         both, so every statue in this bunk has slept with its feet on the
         pillow since the chapter shipped.
       · THE RIG was worse and nobody had looked: measured, its world box was
         0.58 m on x by 1.60 m on z — it lay ACROSS the bed, sticking a third
         of a metre into the aisle at one end and into the next bed at the
         other, with the head bone sitting over the middle of the mattress.
         v7.1's `if (size.x > size.z) m.rotation.y += Math.PI / 2` is the test
         inverted (the body must be turned when it is long on Z, not on X) and
         it was applied AFTER the centring, which the turn then invalidated.

       So the facing is not guessed here any more. The statue takes the one
       angle its measurement gives; the rig is turned by its own HEAD BONE —
       long axis to the bed's length, head toward the pillow — and only then
       scaled, centred and grounded, in the bed group's own frame, where the
       pillow is always at +x (that is what `g.rotation.y` is for).

       And the mix is FOUR AND FOUR, dealt so no two rigs share a wall: the
       wall row alternates statue, rig, statue, rig and the balcony row runs
       statue, rig, rig, statue. Index 3 is the bed beside his — Chad's "must
       be the animated one" — and it is also scene C's neighbour, the man who
       rolls over when the player whispers, which is the one sleeper in the
       chapter a cutscene points the camera at. The four rigs come from ONE
       parse and three `cloneSkinned` copies (shared geometry, one upload),
       each with its own mixer, its own take out of the file's three and its
       own rate, so four breathing men are four different men. */
    const sleepers = [];              // { bed, obj, rig? }
    const sleepBeds = beds.filter(b => !b.his);
    const RIGGED = [1, 3, 5, 6];      // which of the eight breathe (3 is the bed beside his)
    const NEIGHBOUR = 3;              // the bed beside the player's, and scene C's man
    /* WHICH TAKE EACH BREATHING MAN IS ON, keyed by his BED rather than by his
       place in the list, so re-dealing `RIGGED` cannot silently move a man's
       character. Chad, v9.2: "use the other sleeping animation for the
       bunkmate who is closest to the player's bed."
       Which one is "the other" was measured off the file rather than guessed —
       the summed spread of every rotation track across each clip:
         Sleep_Normally                 0.22   (a man breathing, and nothing else)
         Cough_While_Sleeping           2.29
         Groan_Holding_Stomach_in_Sleep 4.36   (twenty times Sleep_Normally)
       The neighbour was on `Cough`, which at 2.29 against 0.22 is a real
       difference on paper and a small one across a dark room. He takes the
       GROAN now — the most distinct take in the file, on the one sleeper the
       chapter ever puts a camera on, and the man scene C has roll over when
       the player whispers to him. */
    /* v9.6, Chad: "for the sleeping bunkmate right next to the player, during
       the cutscene of talking to him, he should at first be in the more idle
       animated sleeping animation, and only change to the groaning or moving
       one when he starts speaking."
       So the groan is no longer his RESTING state — it is his ANSWER. He
       breathes like everyone else all night and scene C hands him
       `Groan_Holding_Stomach_in_Sleep` on the frame his line starts, which is
       also the frame the whole point of the shot lands on. A man groaning
       through the whole night is noise; a man who starts the moment you
       whisper at him is the beat. `sleepTake()` below is how a scene says so,
       and `sleepTakeReset()` puts every man back on his own take, because a
       take a SCENE set must be cleared by whatever ends that scene (the
       v8.1 law, in its animation form). */
    const SLEEP_TAKE = { 1: 'Sleep_Normally', [NEIGHBOUR]: 'Sleep_Normally',
                         5: 'Sleep_Normally', 6: 'Cough_While_Sleeping' };
    const NB_WAKE = 'Groan_Holding_Stomach_in_Sleep';   // what scene C gives him
    const SLEEP_RATE = { 1: 0.85, [NEIGHBOUR]: 0.90, 5: 1.00, 6: 0.72 };
    const REST_TAKE = 'Sleep_Normally';   // the take every copy is measured on (see below)
    const sleeperRoot = new THREE.Group(); sleeperRoot.visible = false; world.add(sleeperRoot);
    assetBytes('sleeper').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const src = gltf.scene;
      src.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
      src.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(src);
      const size = box.getSize(new THREE.Vector3());
      /* the statue lies along its z with its HEAD at −z (measured, above); a
         bed's length is x and its pillow is at `b.head`. Turning local −z
         onto world +b.head·x is a quarter turn of −b.head. */
      const long = size.z >= size.x ? 'z' : 'x';
      const len = Math.max(size.x, size.z), sc = Math.min(1, (BED.len - 0.25) / len);
      sleepBeds.forEach((b, i) => {
        if (i >= 8 || RIGGED.includes(i)) return;
        const m = src.clone();
        m.scale.setScalar(sc);
        m.rotation.y = long === 'z' ? -b.head * Math.PI / 2 : (b.head > 0 ? Math.PI : 0);
        m.position.set(b.x, 0, b.z);
        sleeperRoot.add(m);
        lieOn(b, m, -box.min.y * sc - LIE_SINK);   // v9.2 put him ON it; v9.3 sinks him INTO it
        sleepShade(sleeperRoot, m, b);           // v9.3: the contact the phone's shadows cannot draw
        sleepers.push({ bed: b, obj: m });
      });
      redoShadows();
    }, (err) => console.warn('sleeper failed to load', err)))
      .catch(err => console.warn('sleeper failed to load', err));
    /* the breathing ones: ONE parse, three clones. `cloneSkinned` is the
       engine's SkeletonUtils clone (v4.8), so the four share geometry and
       material and each carries its own skeleton — which is what lets each
       run its own take on its own clock. */
    const sleepRigs = [];
    for (const i of RIGGED) {
      const b = sleepBeds[i]; if (!b) continue;
      const g = new THREE.Group();
      g.position.set(b.x, 0, b.z);
      g.rotation.y = (b.head < 0 ? Math.PI : 0);
      sleeperRoot.add(g);
      lieOn(b, g, -LIE_SINK);            // v9.2: the group's origin IS the mattress top; v9.3 sinks it
      const rig = { bed: b, group: g, mixer: null, acts: null, ready: false,
                    take: SLEEP_TAKE[i] || REST_TAKE, rate: SLEEP_RATE[i] || 0.85 };
      sleepRigs.push(rig);
    }
    assetBytes('sleepanim').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      /* EVERY COPY IS MADE BEFORE ANY OF THEM IS TOUCHED. `cloneSkinned`
         copies transforms as well as bones, so cloning inside the loop would
         have taken each copy from the previous one AFTER it had been scaled,
         turned and grounded. */
      const copies = sleepRigs.map((_, n) => n === 0 ? gltf.scene : cloneSkinned(gltf.scene));
      const v = new THREE.Vector3();
      const skinBox = (m, g) => {
        m.updateMatrixWorld(true); g.updateMatrixWorld(true);
        const bb = new THREE.Box3();
        m.traverse(o => { if (o.isSkinnedMesh) {
          const p = o.geometry.attributes.position;
          for (let k = 0; k < p.count; k += 7) { o.getVertexPosition(k, v); v.applyMatrix4(o.matrixWorld); g.worldToLocal(v); bb.expandByPoint(v); }
        } });
        return bb;
      };
      const REST = REST_TAKE;
      copies.forEach((m, n) => {
        const rig = sleepRigs[n];
        m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        wideBounds(m, 'sleepanim');             // v8.4: cull by the widest pose
        rig.group.add(m);
        m.rotation.y = 0;
        if (!gltf.animations.length) return;
        rig.mixer = new THREE.AnimationMixer(m);
        rig.acts = {};
        for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
        /* EVERY COPY IS PUT ON THE SAME TAKE FIRST, and it has to be: this
           rig's BIND pose is a Mixamo T-POSE STANDING UP, so a body measured
           before any take has been applied is 1.7 m TALL and half a metre
           wide — `max(size.x, size.z)` then reads a shoulder span as the
           length of a sleeping man and scales him to three times the bed.
           (Measured: widths of 2.9–3.1 m across a 0.9 m mattress. v7.1's code
           happened to avoid this by measuring after its own mixer update; the
           trap is in the order, not the arithmetic.) */
        (rig.acts[REST] || Object.values(rig.acts)[0]).play();
        rig.mixer.update(0.2);
      });
      /* THE SCALE AND THE TURN ARE MEASURED ONCE, on the first copy on the
         SHARED take, and given to all four. Measuring each man on his own
         take would scale them differently — a curled-up cough take is a
         shorter box, which asks for a bigger man — and the v5.05 law is that
         when new things are placed among existing things, the measure that
         matters is the one the existing things used. This rig is centimetres
         (the FBX family) and has no crown bone, so it is measured from the
         POSED SKIN (the v5.21 trap), in the bed group's own frame, which is
         the frame the pillow is always at +x in. */
      const g0 = sleepRigs[0].group, m0 = copies[0];
      const boxA = skinBox(m0, g0), sizeA = boxA.getSize(new THREE.Vector3());
      const SC = (BED.len - 0.3) / Math.max(sizeA.x, sizeA.z, 0.01);
      m0.scale.setScalar(SC);
      const boxB = skinBox(m0, g0), cB = boxB.getCenter(new THREE.Vector3()), sizeB = boxB.getSize(new THREE.Vector3());
      let headBone = null;
      m0.traverse(o => { if (!headBone && HEAD_RE.test(o.name)) headBone = o; });
      const hp = new THREE.Vector3();
      if (headBone) { headBone.getWorldPosition(hp); g0.worldToLocal(hp); } else { hp.copy(cB); hp.z -= 1; }
      const alongX = sizeB.x >= sizeB.z;
      const sign = Math.sign((alongX ? hp.x - cB.x : hp.z - cB.z)) || 1;
      // the long axis onto the bed's length, the HEAD toward the pillow at +x
      const TURN = alongX ? (sign > 0 ? 0 : Math.PI) : (sign > 0 ? Math.PI / 2 : -Math.PI / 2);
      sleepRigs.forEach((rig, n) => {
        const g = rig.group, b = rig.bed, m = copies[n];
        m.scale.setScalar(SC);
        m.rotation.y = TURN;
        // now each man takes his own take, at his own rate, at his own breath
        if (rig.acts) {
          const take = rig.acts[rig.take] || rig.acts[REST] || Object.values(rig.acts)[0];
          for (const k in rig.acts) if (rig.acts[k] !== take) rig.acts[k].stop();
          take.reset();
          take.setEffectiveTimeScale(rig.rate);
          take.play();
          rig.mixer.update(0.2 + n * 0.7);
        }
        // and only now centre him on the mattress and lay his back on it
        const boxC = skinBox(m, g), cC = boxC.getCenter(new THREE.Vector3());
        m.position.x -= cC.x; m.position.z -= cC.z;
        m.position.y -= boxC.min.y;             // g's own origin IS the mattress top
        m.position.x -= LIE_DOWN;
        sleepShade(sleeperRoot, m, b);  // v9.3: the contact the phone's shadows cannot draw
        rig.ready = true;
        sleepers.push({ bed: b, obj: m, rig });
      });
      redoShadows();
    }, (err) => console.warn('sleepanim failed to load', err)))
      .catch(err => console.warn('sleepanim failed to load', err));

    /* THE BLANKET OVER HIS HEAD (scene D): a weave 11 cm from the lens — the
       world's near plane is 8 cm (v6.12) — on the camera itself, hidden
       until the scene pulls it up. A chapter prop, like chapter 1's note. */
    const weaveTex = makeWeave(THREE, cnv);
    const blanketCam = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.42),
      new THREE.MeshBasicMaterial({ map: weaveTex, color: 0x5e6e62, transparent: true, opacity: 0, fog: false, depthTest: false }));
    blanketCam.position.set(0, -0.02, -0.11);
    blanketCam.renderOrder = 990;
    blanketCam.visible = false;
    camera.add(blanketCam); owned.push(blanketCam);

