    /* ------------------------------------------------------------ the cast */
    /* only the safety officer is skinned now, so this is his sphere alone
       (v8.4: a SkinnedMesh keeps its own, computed once from whatever pose
       the file loads in, so a rig that raises its arms pops out of frame) */
    const CULL_SPHERE = { fbosling: { x: 0.056, y: 0.837, z: 0.212, r: 1.439 } };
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

    function mkRig(key, opts) {
      const group = new THREE.Group();
      group.position.set(opts.x, 0, opts.z); group.rotation.y = opts.ry || 0;
      (opts.parent || world).add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, opts.height - 0.4, 4, 8), matProxy);
      proxy.position.y = opts.height / 2; proxy.castShadow = false; group.add(proxy);
      proxy.visible = false;   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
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
        } else if (fade > 0) { nx.paused = false; nx.fadeIn(fade).play(); if (old) old.fadeOut(fade); }
        else { nx.paused = false; nx.play(); for (const a of Object.values(rig.acts)) if (a !== nx) a.stop(); rig.mixer.update(0.0001); }
        rig.cur = name;
        return true;
      };
      loadGltf(key).then(gltf => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        wideBounds(g, key);
        group.add(g); rig.model = g;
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
          for (const c of gltf.animations) rig.acts[c.name] = rig.mixer.clipAction(c);
          rigs.push(rig);
        }
        proxy.visible = false;
        rig.ready = true;
        if (opts.onReady) opts.onReady(rig);
        if (rig.idle) rig.play(rig.idle, opts.rate || 1, 0);
        if (opts.pose) rig.play(opts.pose, 1, 0, false, opts.at ?? 0.12);
      }).catch(err => { ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      return rig;
    }

    /* ------------------------------------------- v13.1 THE AMMO POINT, REAL
       Chad: "Also use a mix of these 2 models, one is ammo crate, one is a
       bunch of magazines and bullets."

       Both arrive from `tools/prepammo.mjs` in REAL METRES with their origin
       on the base centre, so every number here is a place on the table and
       nothing is a scale factor: the crate is 0.620 long x 0.365 deep x
       0.167 high and the magazine pair 0.353 x 0.150 x 0.112, both measured
       off the shipped files. The crate's length is on its own Z, so a
       quarter turn lays it along the table's long axis — a NODE rotation,
       which quantization permits where a write to the vertices would not
       (the v9.0 law, used the other way round).

       TWO CRATES, STACKED, because that is what an ammo point looks like and
       because the top one's lid carries the model's own loose rounds where
       the film's second shot can see them. The upper is skewed 0.09 rad:
       nobody stacks a crate square.

       The primitives they supersede are HIDDEN, never removed (v9.0) — and
       hidden as ONE GROUP rather than as a list of meshes, because the list
       is what v9.1 and v9.2 each missed a piece of. They also stay standing
       until the bytes actually land, so a failed download costs a nicer prop
       and never the chapter (v4.7). */
    {
      const CRATE_H = 0.167;                      // the shipped crate's own height
      const placeAmmo = (key, x, y, z, ry) => loadGltf(key).then(gltf => {
        if (!alive) return null;
        const g = gltf.scene.clone(true);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; o.frustumCulled = true; } });
        g.position.set(x, y, z); g.rotation.y = ry;
        world.add(g);
        return g;
      });
      Promise.all([
        /* the two crates, at the -x end where the steel boxes stood */
        placeAmmo('ammocrate', AMMO.x - 0.62, AMMO_TOP, AMMO.z - 0.08, Math.PI / 2),
        placeAmmo('ammocrate', AMMO.x - 0.58, AMMO_TOP + CRATE_H, AMMO.z - 0.06, Math.PI / 2 + 0.09),
        /* and two sets of magazines along the near half, where a man draws
           them: 0.353 m long on their own x, so a small turn each keeps them
           inside the table's 2.2 x 0.9 and off each other */
        placeAmmo('ammomags', AMMO.x + 0.28, AMMO_TOP, AMMO.z + 0.02, 0.16),
        placeAmmo('ammomags', AMMO.x + 0.70, AMMO_TOP, AMMO.z - 0.12, -0.42),
      ]).then(g => {
        /* only once EVERY piece is standing — a half-dressed table with the
           primitives already gone is worse than either state */
        if (alive && g.every(Boolean) && ammoOld) ammoOld.visible = false;
      }).catch(e => { console.error('ammo point models failed', e); ctx.loadFail && ctx.loadFail('ammocrate', e); });
    }

    /* ------------------------------------------------------- THE FIRING LINE
       v12.2, Chad: "i thought i previously provided a static standing soldier
       who is in an aiming pose with rifle pointing outwards? All the shooters
       should use this model."

       He did, at v7.0, and docs/E2-SOLDIER-MODELS.md §107 specified it as
       `fboaim` and cast it at exactly this position — "the only figures in the
       set that show a shouldered weapon; on a firing line nobody moves, so a
       statue is not a compromise, it is correct." It was never prepped, so
       v12.1 dressed the line with `fbosling` and `admintee`: men standing
       about on a live range with their rifles slung, which is the one thing a
       range never looks like. `tools/prepaim.mjs` ships it now.

       It has NO RIG and NO CLIPS, and nothing on this line ever needed one —
       not one scene drove `buddy`, `safety` or `detail`, so the six of them
       have been standing still since v12.1 anyway, just in the wrong pose.
       Being static also makes them nearly free: one parse, seven clones that
       SHARE the geometry and the material.

       The prep's contract is what makes the placement trivial: boots on
       y = 0, the origin under the BODY (never under the box — a rifle held
       out in front pushes the bounding box a quarter of a metre downrange and
       a line is spaced by shoulders), and the RIFLE AIMING DOWN -Z, which is
       where the targets are, so every man is placed at ry = 0.

       Seven of them, one per lane except his own: the line is full now where
       it used to stop at lane four. Height, yaw and depth are dealt from the
       chapter's own stream so the row is not a photocopy — at night, with one
       model, that is the whole of the variation available and it is enough. */
    const AIM_H = 1.900;                       // the prepped model's own height, measured
    const aimKit = { geo: null };
    function mkAim(x, z, opts = {}) {
      const height = opts.height || 1.74;
      const group = new THREE.Group();
      group.position.set(x, 0, z); group.rotation.y = opts.ry || 0;
      world.add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, height - 0.4, 4, 8), matProxy);
      proxy.position.y = height / 2; proxy.castShadow = false; proxy.visible = false; group.add(proxy);   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
      const man = { group, proxy, model: null, ready: false, height };
      loadGltf('fboaim').then(gltf => {
        if (!alive) return;
        /* a plain clone: with no skin, three.js shares the geometry and the
           material across every copy, which is the whole reason seven men on
           the line cost one man's memory */
        const g = gltf.scene.clone(true);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; o.frustumCulled = true; } });
        g.scale.setScalar(height / AIM_H);     // boots stay on y = 0: the prep grounded him
        group.add(g); man.model = g;
        proxy.visible = false; man.ready = true;
      }).catch(() => { man.ready = true; });
      return man;
    }

    /* every lane but his own, and lane five is the buddy who speaks */
    const LINE_LANES = [1, 2, 3, 4, 5, 7, 8];
    const lineMen = LINE_LANES.map((n, i) => mkAim(
      LANE(n), 0.20 + (hash(i, 19) - 0.5) * 0.16,
      { ry: (hash(i, 23) - 0.5) * 0.05, height: 1.70 + hash(i, 7) * 0.08 }));
    const buddy = lineMen[4];                  // lane five, the man who talks in the stag
    /* the safety officer keeps a RIG: he is the only man behind the line and
       the only one not shooting, so a slung rifle and a breathing idle are
       right on him and wrong on everybody else */
    /* ry = pi/2 faces +x (a Mixamo rig at 0 faces +z), so he looks along the
       table at whoever is drawing from it; 0.85 of it turns him a little
       toward the man in front of it. */
    const safety = mkRig('fbosling', { x: SAFETY.x, z: SAFETY.z, ry: Math.PI * 0.425, height: 1.76, idle: 'Idle_3' });
    /* v13.0: and a man ON the tower, at the downrange rail, looking out over
       the range — Chad's "add a fbo soldier standing on top of it". Same
       asset as the safety officer, so `loadGltf` parses it once and this
       costs one `cloneSkinned`; `CULL_SPHERE.fbosling` already covers every
       pose he can take. The GROUP carries the deck height rather than a
       `lift`, because mkRig grounds the model to `group.position.y` and the
       primitive proxy rides the group too — with a lift the placeholder
       would stand on the ground under the tower until the bytes landed. */
    const towerMan = mkRig('fbosling', { x: TOWER.x - 0.05, z: TOWER.z - 0.85, ry: Math.PI, height: 1.76, idle: 'Idle_3' });
    towerMan.group.position.y = TOWER_DECK;

    /* -------------------------------------------------- THE GHOST CYCLIST
       Chad's model: a soldier on a bicycle, one baked mesh, NO rig and no
       clips (measured: 0 bones, 0 animations). That is the beat rather than
       a limitation — a rider who does not pedal is more wrong than one who
       does. It is prepped facing −z with its wheels on y = 0, so it is
       aimed with a plain rotation.y and placed with nothing to correct. */
    const GHOST_A = 0.62, LAMP_AT = new THREE.Vector3(0.95, 0.85, -1.8), LAMP_K = 1.5, hisLamp = { value: new THREE.Vector3() }, _lq = new THREE.Quaternion();
    const cyc = { group: new THREE.Group(), model: null, mats: [], meshes: [], a: 0, ready: false };
    cyc.group.position.set(0, 0, -45); cyc.group.visible = false; world.add(cyc.group);
    const cycGlow = new THREE.PointLight(0xbcd0ff, 0, 14, 1.6); cycGlow.position.set(0, 1.1, 0); cyc.group.add(cycGlow);
    function cycAlpha(k) {
      cyc.a = k;
      /* v12.4: OPAQUE whenever he is actually being looked at. This model is
         not drawn correctly as a transparent object (see the loader), and he
         stands at full strength for the whole of play — only one scene fades
         him out at its end, and a figure on its way to nothing is the one
         moment the loss does not read. So the flag follows k rather than
         being set once, and it is only re-compiled when it actually flips. */
      /* v14.3, A CORRECTION, MEASURED. v12.4's note below says this model
         "will not survive being made transparent", and on the shipped build
         it does. Photographed on one frame with one property changed at a
         time, the rider side-on and lit: `transparent: false` and
         `transparent: true` at opacity 1 are IDENTICAL (whole rider), and
         opacity 0.5 draws the whole rider with `depthWrite` either on or
         off. So a FADE is safe here — which matters, because the scene
         fades this release added run him through exactly that path, and an
         audit called them a regression on the strength of the old note.
         The v12.4 behaviour stays anyway: it costs nothing, and holding a
         fully-visible figure opaque is right whether or not the alternative
         is broken. What is retired is the CLAIM, not the code. */
      const see = k < 0.999;
      for (const m of cyc.mats) {
        if (m.transparent !== see) { m.transparent = see; m.needsUpdate = true; }
        m.opacity = see ? k : 1;
      }
      cycGlow.intensity = 2.6 * k;
      const on = k > 0.002;
      if (cyc.group.visible !== on) cyc.group.visible = on;
    }
    loadGltf('ghostcyclist').then(gltf => {
      if (!alive) return;
      const g = gltf.scene;
      g.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false; o.frustumCulled = false;
        o.onBeforeRender = (r, sc, cam) => { hisLamp.value.copy(LAMP_AT).applyQuaternion(cyc.group.getWorldQuaternion(_lq)).applyQuaternion(cam.getWorldQuaternion(_lq).invert()); };
        o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone();
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          /* v12.4, Chad: "why cant u just use the ghost cyclist model the way
             i gave it to you?" — and he is right, because the ghost treatment
             was DESTROYING the model. Proven by changing ONE property on one
             material in one frame, with opacity at 1.0 in both:
               transparent: false -> the whole rider, head, torso, arms, legs
               transparent: true  -> the head and the torso are not drawn
             Alpha is not involved (it is 1.0 either way). Ruled out one render
             at a time: the model itself (solid it is perfect), lighting and
             normals (an UNLIT copy has the identical hole; all 14,463 normals
             are unit length), back-face culling (DoubleSide is the same), the
             base colour map (there is none — this file ships no maps at all),
             depth writing, depth precision (polygonOffset changes nothing),
             and anything behind him (lifted against open sky the torso is
             still simply absent). So this file will not survive being made
             transparent, and the fix is to stop making it transparent: it
             keeps the materials it was delivered with.
             The v12.3 depth pre-pass that used to sit below this is GONE with
             it — rendered in red on its own it draws a complete, correct
             silhouette, which proves it was never occluding anything. It was
             a no-op, and it was reported as a fix; it is not one. */
          /* (v35.0) HIS LAMP (cycGlow) STANDS INSIDE HIM, a hand's width behind his chest: it burnt what faced it to plain white and left the rest clay, in torn patches, no
             cloth and no face left of the model as it was given. For his own body alone it stands LAMP_AT before him, so his own pale light lies on him as light does; on the
             ground, the lane and the men it falls exactly as before, from where it always stood. */
          m.onBeforeCompile = (sh) => {
            sh.uniforms.uHisLamp = hisLamp;
            const is = 'abs( pointLight.decay - 1.6 ) < 0.001 && abs( pointLight.distance - 14.0 ) < 0.01', was = THREE.ShaderChunk.lights_pars_begin;
            const now = ('uniform vec3 uHisLamp;\n' + was).replace('vec3 lVector = pointLight.position - geometryPosition;', 'bool his = ' + is + '; vec3 lVector = pointLight.position + ( his ? uHisLamp : vec3( 0.0 ) ) - geometryPosition;')
              .replace('light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );', 'light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay ) * ( his ? ' + LAMP_K.toFixed(2) + ' : 1.0 );');
            if (!/bool his/.test(now) || !/his \? [0-9]/.test(now)) { console.warn('e2c4: the cyclist is lit as before (three.js words its lamps another way)'); return; }
            sh.fragmentShader = sh.fragmentShader.replace('#include <lights_pars_begin>', now);
          };
          m.customProgramCacheKey = () => 'cyclist-lamp-' + LAMP_K;
          cyc.mats.push(m);
        }
      });
      cyc.group.add(g); cyc.model = g; cyc.ready = true;
      /* v12.2: the shootable list gets the MESHES, not the group. The engine's
         plain ray is recursive and finds either, but the aim-assist cone
         measures a bounding sphere and a Group has no geometry to measure —
         so the one thing in the chapter the player most needs to be able to
         hit would have been the one thing assist could not help him hit. */
      g.traverse(o => { if (o.isMesh) cyc.meshes.push(o); });
      if (ctx.props) ctx.props.roll(g, 'ghostcyclist');      /* (Chad's R387: what rides turns its wheels; hung on the mesh that is shot at, which stays the one in the list) */
      cycAlpha(cyc.a);
    }).catch(() => { cyc.ready = true; });
    /* the primitive fallback under it (v4.7's rule: a failed download costs
       a nicer prop, never the chapter) — two wheels and a rider's column */
    {
      const fb = new THREE.Group(); cyc.group.add(fb);
      const matFb = nfm({ color: 0xb0bcd8, emissive: 0x8fa6d8, emissiveIntensity: 0.5, transparent: true, opacity: 0.0 });
      for (const dz of [-0.62, 0.62]) {
        const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 6, 16), matFb);
        w.position.set(0, 0.34, dz); w.rotation.y = Math.PI / 2; fb.add(w);
      }
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.66, 4, 8), matFb);
      body.position.set(0, 1.02, 0.1); fb.add(body);
      cyc.fallback = fb; cyc.fbMat = matFb;
      cyc.fbMeshes = fb.children.filter(o => o.isMesh);   // v12.3: what the assist cone can measure
    }

