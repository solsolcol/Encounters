    /* ================================================================== */
    /* v4.7 · THE BOUGHT MODELS                                            */
    /* ================================================================== */
    /* Chad's uploads, all Sketchfab (the credits panel carries the four
       attributions): the plastic chair, the low-poly cars, the EinScan
       Guan Gong, and Encik Lim Cheng Teck sitting, who is the audience now.

       All four load the way the block model always has — async, with the
       primitives standing in until the bytes land, so nothing here is ever
       on the first frame's critical path and a failed download costs a
       nicer prop, never the chapter. Each loader HIDES what it replaces
       rather than removing it: the primitives stay in `world`, so the one
       dispose() traverse still frees everything however far the downloads
       got, which is the contract leaktest holds this chapter to.

       Sizing is never trusted from the file (the arms rig's lesson): every
       model is measured and scaled to the real-world size of the thing it
       is, and orientation corrections are baked into GEOMETRY so that the
       code that places things keeps thinking in position + yaw only.     */
    const loadGLB = (key, fn) => {
      assetBytes(key).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
        if (!alive) return;                    // disposed while the bytes flew
        rescueTextures(gltf, BUF);
        if (unifySkeletons) unifySkeletons(gltf.scene);   // v15.2: before any clone or draw (main.js)
        fn(gltf);
        redoShadows();
      }, (err) => console.warn(key + ' failed to load', err)))
        .catch(err => console.warn(key + ' failed to load', err));
    };

    /* v14.7: Chad's amulet on the auntie's table (built with the table, above) */
    loadGLB('phiboon', g => amuletModelLanded(g, false));
    loadGLB('phiboonhd', g => amuletModelLanded(g, true));   // v14.14: full detail, close up

    /* THE CHAIR — one 710-triangle mesh, instanced over every seat, and the
       three primitive instanced-meshes go dark. placeChair() already drives
       the fourth matrix set, so the odd chair, the turned chair and every
       scene that touches one keep working unchanged. */
    loadGLB('seat', (gltf) => {
      let src = null;
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
      if (!src) return;
      const geo = src.geometry.clone();
      geo.applyMatrix4(src.matrixWorld);       // the FBX wrapper's Z-up fix etc.
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const s = 0.88 / (bb.max.y - bb.min.y);  // a real plastic chair's height
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, 0);
      geo.scale(s, s, s);
      /* centre z on the SEAT PAN, not the bounding box: the pan is where a
         sitter goes, so the instance point keeps meaning "where you sit"
         whichever way the shell leans over it */
      { const pp = geo.attributes.position; let cz = 0, pn = 0;
        for (let i = 0; i < pp.count; i++) {
          const py = pp.getY(i);
          if (py > 0.32 && py < 0.48) { cz += pp.getZ(i); pn++; }
        }
        if (pn) geo.translate(0, 0, -cz / pn); }
      geo.rotateY(SEAT_YAW);                   // face -z at rotation 0, like the old ones
      chairIM = new THREE.InstancedMesh(geo, src.material, N_CHAIR);
      chairIM.castShadow = !LOW;
      chairIM.receiveShadow = true;
      chairIM.frustumCulled = false;
      world.add(chairIM);
      chairIMs.push(chairIM);
      { const N = 96, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N), W = 0.86;
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = ((i + 0.5) / N - 0.5) * W, v = ((j + 0.5) / N - 0.5) * W, dx = Math.max(0, Math.abs(u) - 0.13), dz = Math.max(0, Math.abs(v) - 0.13), r = Math.min(1, Math.hypot(dx, dz) / 0.28), a = 0.46 * (1 - r) * (1 - r) * (1 + 2 * r), q = Math.hypot(Math.abs(u) - 0.21, Math.abs(v) - 0.2); im.data[(j * N + i) * 4 + 3] = 255 * Math.min(0.72, a + 0.4 * Math.exp(-(q * q) / 0.0016)); }
        x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c), g = new THREE.PlaneGeometry(W, W); g.rotateX(-Math.PI / 2); g.translate(0, 0.016, 0);
        chairShade = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: t, color: 0x0a0c10, transparent: true, depthWrite: false }), N_CHAIR); chairShade.frustumCulled = false; chairShade.renderOrder = -1; chairShade.name = 'chairShade'; world.add(chairShade); chairIMs.push(chairShade); }
      for (let i = 0; i < N_CHAIR; i++) placeChair(i);
      chairIM.instanceMatrix.needsUpdate = true; chairShade.instanceMatrix.needsUpdate = true;
      for (const im of [seatIM, backIM, legIM]) im.visible = false;
    });

    /* THE CARS — four in the file; each is re-centred onto its own origin,
       scaled to a sedan's length, and parked where the boxes were plus two
       more spots, nose-in and nose-out so the row reads parked rather than
       placed. All outside the player's bounds, same as the boxes.        */
    loadGLB('cars', (gltf) => {
      gltf.scene.updateMatrixWorld(true);
      const bodies = [];
      gltf.scene.traverse(o => { if (o.isMesh) bodies.push(o); });
      const spots = [[-9.6, 3.2, 0.10], [9.9, 6.4, 3.05],
                     [-10.4, 9.8, -0.06], [10.3, -1.6, 3.18]];
      bodies.slice(0, spots.length).forEach((m, i) => {
        const geo = m.geometry.clone();
        geo.applyMatrix4(m.matrixWorld);
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        const s = 4.35 / Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
        geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        geo.scale(s, s, s);
        const car = new THREE.Mesh(geo, m.material);
        car.castShadow = !LOW;
        car.receiveShadow = true;
        car.position.set(spots[i][0], 0, spots[i][1]);
        car.rotation.y = spots[i][2];
        world.add(car);
      });
      for (const c of boxCars) c.visible = false;
    });

    /* GUAN GONG — the scan, standing where the paper effigy stood, behind
       the altar and over it, facing the crowd. The effigy goes dark the
       moment he lands. */
    loadGLB('guangong', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b1 = new THREE.Box3().setFromObject(g);
      if ((b1.max.z - b1.min.z) > (b1.max.y - b1.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b1 = new THREE.Box3().setFromObject(g);
      }
      const s = 2.05 / (b1.max.y - b1.min.y);  // effigy height, statue's dignity
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      const holder = new THREE.Group();
      holder.rotation.y = GG_YAW;              // face the crowd; tuned by eye
      holder.position.set(0, 0, -0.75);        // exactly the effigy's spot
      holder.add(g);
      altar.add(holder);
      /* On a plinth, the way a deity statue stands at one of these events —
         and for the same reason here as there: the altar table is 0.94 m of
         occlusion, and a floor-standing figure is legs-first furniture from
         every seat. 0.72 m of red box puts his head above the old effigy's
         shoulders and the whole statue above the tabletop. */
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.72, 0.85), matCloth);
      plinth.position.y = 0.36;
      plinth.castShadow = !LOW; plinth.receiveShadow = true;
      holder.add(plinth);
      const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.09, 0.89), matGold);
      plinthTrim.position.y = 0.045;
      holder.add(plinthTrim);
      g.position.y += 0.72;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; } });
      effigy.visible = false;
    });

    /* THE AUDIENCE — since v4.8 ALIVE, and since v5.21 THREE PEOPLE. One
       skeleton per person would be thirty; instead N_POSE skeletons per
       KIND run that kind's own clip offstage at staggered phases, and every
       sitter's mesh POINTS AT one of them. In 'detached' bind mode a clone
       renders  its own transform · (pose in world) — the live clip, seated
       wherever its group is, one draw call per person and no skeleton of
       his own. Tints, mirroring, the seating plan (TAKEN + SEAT_KIND),
       `userData.head` and the crowdLife freeze all carry over exactly.

       Each kind hides ONLY ITS OWN seats' placeholders when it lands, so
       whichever order the three downloads arrive in — or if one never does
       — no chair is ever empty. */
    function seatKind(key) {
      loadGLB(key, (gltf) => {
        let src = null;
        gltf.scene.traverse(o => { if (o.isSkinnedMesh && !src) src = o; });
        if (!src || !gltf.animations.length) return;
        const clip = gltf.animations[0];
        const N_POSE = LOW ? 2 : 4;
        /* poseMeshes[j] is EVERY skinned mesh of pose clone j, not the first.
           The encik is one mesh, so v4.8 could take the first and be done;
           sitclap and sitangry are several (body, head, hair, eyes), and a
           clone of the first alone seats a floating head with no body under
           it — which is exactly what the first v5.21 render showed. */
        const poseMeshes = [], poseRoots = [], mixers = [];
        for (let j = 0; j < N_POSE; j++) {
          const sc = cloneSkinned(gltf.scene);
          sc.visible = false;                  // bones update; nothing draws
          world.add(sc);
          const mx = new THREE.AnimationMixer(sc);
          const act = mx.clipAction(clip);
          act.play();
          act.time = (clip.duration * j) / N_POSE;
          mx.update(0);
          const sms = [];
          sc.traverse(o => { if (o.isSkinnedMesh) sms.push(o); });
          poseMeshes.push(sms);
          poseRoots.push(sc);
          mixers.push(mx);
          sc.updateMatrixWorld(true);          // matrixWorld is copied below
        }
        /* size and seat from POSED BONES — the rule with two notches in
           it. Named feet and crown when the rig names them; the full bone
           span as the fallback when it does not. The loose /Head/ is the
           crowd's own measure (v5.05): on a Mixamo rig it catches
           HeadTop_End, the top of the skull.
           Over the WHOLE clone (v5.22). v5.21 walked down from the first
           skin's first bone's parent — on the encik's one-skin file that is
           the rig root; on the two Mixamo sitters, whose first skin starts
           at Spine2, it is the spine: no feet, no hips, `lo` a hand's
           height off the floor, and every one of them scaled up and sunk a
           metre into the tarmac. */
        const v = new THREE.Vector3();
        const hip = new THREE.Vector3();
        let footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
        let hipN = 0;
        poseRoots[0].traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v);
          loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
          if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
          if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
          if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
        });
        const lo = isFinite(footY) ? footY : loA;
        const hi = crownY > -Infinity ? crownY : hiA;
        if (!isFinite(lo) || hi <= lo) return;
        if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
        const s2 = 1.30 / (hi - lo);           // a seated person, floor to crown
        for (const i of TAKEN) {
          if (SEAT_KIND[i] !== key) continue;  // and this seat was dealt to another kind
          const at = chairAt[i];
          const srcMeshes = poseMeshes[(i * 7) % N_POSE];  // neighbours differ
          const inner = new THREE.Group();
          for (const srcMesh of srcMeshes) {
          const body = srcMesh.clone();        // shares geometry AND skeleton
          /* the encik is one scan tinted per seat, or thirty of him read as
             thirty of him; the other two have faces and a tint would muddy
             them, so they keep the file's material */
          if (key === 'encik') {
            const mat = src.material.clone();
            const k = 0.74 + ((i * 37) % 7) * 0.045;       // per-person light
            mat.color.setRGB(k, k * (0.95 + ((i * 13) % 3) * 0.028), k * (0.97 + ((i * 5) % 2) * 0.03));
            body.material = mat;
          }
          body.castShadow = !LOW;
          body.frustumCulled = false;          // its bounds live at the source
          /* In the default 'attached' bind mode the renderer rewrites
             bindMatrixInverse from the mesh's own matrixWorld every update —
             which is exactly why "moving a skinned mesh does nothing": the
             node transform cancels out and every clone drew the pose at the
             armature's origin, stacked into one giant. 'detached' keeps the
             node transform, so the clone renders
                 group · inner · bindMatrixInverse · (pose) · bindMatrix · v
             and with BOTH bind matrices identity that is  group · inner ·
             (pose in world)  — the live take, seated wherever the group is.
             Identity is right for EVERY file, not only the encik's: the
             pose Σ B·v is built from the BONES' world matrices, which
             already carry the whole node chain above them, so the mesh
             node's own transform M has no business in it. v5.21 believed
             otherwise and folded M in (bindMatrix = M) — and on the encik,
             whose M is a Sketchfab root scaled 0.018, that multiplied every
             bone translation by 55 and put six men in the sky over the car
             park. Derived and measured; LEARNINGS has the write-up. */
          body.bindMode = 'detached';
          body.bindMatrix.identity();
          body.bindMatrixInverse.identity();
          inner.add(body);
          }
          const hs = s2 * (0.96 + ((i * 11) % 5) * 0.02);
          // every other one mirrored: the pose's asymmetry flips, which does
          // more against a crowd of copies than any tint can (the materials
          // are double-sided in the files, so the flipped winding costs nothing)
          const mir = (i * 7) % 3 === 0 ? -1 : 1;
          inner.scale.set(mir * hs, hs, hs);
          inner.position.set(-mir * hip.x * hs, -lo * hs, -hip.z * hs + ENCIK_Z);
          const f = new THREE.Group();
          f.add(inner);
          f.position.set(at.x, 0, at.z);
          f.rotation.y = chairRot[i] + Math.PI;  // facing the altar, like the chair
          f.userData.ph = (i * 1.37) % 6.28;
          f.userData.head = inner;             // the sway loop turns this
          f.userData.seat = i;
          f.userData.kind = key;
          crowdRoot.add(f);
          /* v15: a sitter is drawn only while a generous sphere round him is
             in view — floor to crown is 1.30 m and a clap reaches ~0.6 m, so
             1.6 m about his middle is twice what he can fill (SPHERE CULLING
             in main.js; he is posed from a skeleton elsewhere, so three
             cannot cull him itself) */
          if (cullBySphere) cullBySphere(f, 0, 0.75, 0, 1.6);
          /* only now does THIS seat's placeholder go: the chair is never empty */
          for (let k = crowd.length - 1; k >= 0; k--) {
            if (crowd[k].userData.seat === i) { crowd[k].visible = false; crowd.splice(k, 1); }
          }
          crowd.push(f);
        }
        encikMixers.push(...mixers);
      });
    }
    for (const key of KINDS) seatKind(key);

    /* THE TANG-KI — Chad's rigged Taoist master (v5.06, replacing the
       praying man), animated; the clip is the whole point ("his animations
       must be preserved and shown"). He
       joins the `medium` group, so every scene that leans, stills or
       borrows the medium keeps working; the primitive body stays as the
       invisible control proxy those scenes drive, and updateNotes re-lays
       the proxy head's motion onto the model's head bone every frame. */
    loadGLB('tangki', (gltf) => {
      const g = gltf.scene;
      let headB = null;
      g.traverse(o => {
        if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; }
      });
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let lo = Infinity, hi = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
        if (HEAD_RE.test(o.name) && !headB) headB = o;
      });
      if (isFinite(lo) && hi > lo) {
        const s = PRAY_H / (hi - lo);
        g.scale.setScalar(s);
        g.position.y = -lo * s;
      }
      medHead = headB;
      for (const c of [...medium.children]) c.visible = false;
      stool.visible = false;                   // he STANDS; a stool under nobody floats the eye
      medium.add(g);

      /* His clips arrive in a SEPARATE file, because the model ships none of
         its own — `tangkianim` is two Mixamo takes retargeted onto this
         skeleton offline, the v5.02 bake pointed at a second rig. Until they
         land he stands in his bind pose, arms out, which is exactly why the
         mixer's rate stays tied to `drumBeat` below: what the ceremony
         quickens has to be a real clip, not a pose. */
      loadGLB('tangkianim', (an) => {
        if (!an.animations.length) return;
        medMixer = new THREE.AnimationMixer(g);
        medActs = {};
        for (const clip of an.animations) medActs[clip.name] = medMixer.clipAction(clip);
        /* v5.07: his rest state is Chad's Standing Idle 03 — "idle for at
           the medium event before pressing options" — and the two-handed
           magic take is the scenes' to call (v5.06 ran the talking take
           here for its 99 degrees of swing; that job is the magic take's
           now). The drum still sets his rate. */
        const rest = medActs.idle3 ? 'idle3' : (medActs.talk ? 'talk' : Object.keys(medActs)[0]);
        medPlay(rest, 1, 0);
        medMixer.update(0.001);
        /* RE-GROUND: the pose just changed under him, and the law is to
           ground from the POSED bones, so the measurement is taken again. */
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let lo2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          lo2 = Math.min(lo2, v2.y);
        });
        if (isFinite(lo2)) g.position.y -= lo2;
      });
    });

    /* THE BOY — Chad's chinese boy, standing in for the front-left
       stander, where the walkable lane passes closest. A static scan; the
       wrapper keeps the stander's sway contract, so the crowd loop drives
       him like everyone else. */
    loadGLB('boy', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      if ((b.max.z - b.min.z) > (b.max.y - b.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b = new THREE.Box3().setFromObject(g);
      }
      const s = 1.24 / (b.max.y - b.min.y);    // a boy, not a man
      g.scale.setScalar(s);
      g.rotation.y = BOY_YAW;
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      g.traverse(o => { if (o.isMesh) o.castShadow = !LOW; });
      const old = standers[0];
      if (!old) return;
      const inner = new THREE.Group();
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      f.rotation.y = old.rotation.y;
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;                 // the sway loop turns this
      crowdRoot.add(f);
      old.visible = false;
      standers[0] = f;
    });

    /* THE AUNTIE — v5.22, Chad's granny: "Use this granny animated rigged
       glb file to become the woman who talks in option 3." She replaces
       kana at the paper table, and by the v5.20 rule — reach for a
       character's OWN clips first — she is the better fit, because she
       brings two, authored against her own rest pose: `Stand_and_Chat`, a
       calm standing idle that turns the body slowly, and
       `Talk_Passionately`, ten seconds of gesturing. Idle and talking are
       two takes, not one take frozen and unfrozen. 597k triangles and a
       4.7 MB sheet shrunk to 17.9k and a 1024 JPEG by tools/prepwoman.mjs
       (which learned two things from her; its header says what).

       She joins the `auntie` group as kana did, so scene C's turn to the
       boy and snap/restore/reset carry her. MEASURED, never trusted: her
       height from posed bones to AUNT_H (the loose /Head/ catches
       `head_end`, her crown), with `lo` the lowest the feet go ACROSS the
       idle take rather than on one frame of it — the take lifts her a
       hand's width and settles, and grounding on the high frame would sink
       her on the low ones; and the ROOT of each take, because the two were
       authored half a metre apart (feet at 0.54, -0.42 in one, at the
       origin in the other) and a plain crossfade would walk her through
       the table. */
    loadGLB('granny', (gltf) => {
      const g = gltf.scene;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      const idleClip = gltf.animations.find(a => a.name === 'Stand_and_Chat') || gltf.animations[0];
      const talkClip = gltf.animations.find(a => a.name === 'Talk_Passionately') || gltf.animations[1] || idleClip;
      if (!idleClip) return;
      const mx = new THREE.AnimationMixer(g);
      const v = new THREE.Vector3();
      /* the foot centre of a take at its first frame, in the model's own
         space — the feet do not travel within either take, so one frame is
         the whole answer */
      const footOf = (clip) => {
        const a = mx.clipAction(clip);
        a.reset().setEffectiveWeight(1).play(); mx.update(0); g.updateMatrixWorld(true);
        const c = new THREE.Vector3(); let n = 0;
        g.traverse(o => { if (o.isBone && /Foot$/i.test(o.name)) { o.getWorldPosition(v); c.add(v); n++; } });
        a.stop();
        return n ? c.divideScalar(n) : c;
      };
      auntRoot.idle.copy(footOf(idleClip));
      auntRoot.talk.copy(footOf(talkClip));
      /* floor and crown from POSED BONES, sampled across the idle take */
      let lo = Infinity, hi = -Infinity;
      {
        const a = mx.clipAction(idleClip);
        a.reset().setEffectiveWeight(1).play();
        for (let k = 0; k < 8; k++) {
          mx.setTime((idleClip.duration * k) / 8); g.updateMatrixWorld(true);
          let footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
          g.traverse(o => {
            if (!o.isBone) return;
            o.getWorldPosition(v);
            loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
            if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
            if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
          });
          lo = Math.min(lo, isFinite(footY) ? footY : loA);
          hi = Math.max(hi, crownY > -Infinity ? crownY : hiA);
        }
        a.stop();
      }
      if (!(hi > lo)) return;                  // a collapsed rig gets no chance to explode
      auntMixer = mx;
      auntIdleAct = mx.clipAction(idleClip);
      auntTalkAct = mx.clipAction(talkClip);
      auntModel = g;
      const hs = AUNT_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.y = -lo * hs;
      inner.add(g);
      auntIdle();                              // idle, weight 1, feet on her spot
      for (const c of [...auntie.children]) c.visible = false;
      auntie.add(inner);
    });

    /* THE WOMAN AT THE BRAZIER — v5.29: the SCOLDING GRANNY. Chad: "The
       file 'granny scolding' is to replace kana model, as the woman who
       tells you to not go up there in one of the options."

       She is the right casting and kana never was: kana's one take is a
       pleasant talking loop, and the line delivered here is a shout at a
       boy who has walked somewhere he should not have. This model's single
       clip is literally `Stand_Talking_Angry`.

       Everything about the contract is kana's, unchanged, because it was
       right: she takes standers[2] — the one at [4.6, -3.9] feeding the
       fire — the primitive stays until her bytes land, and then the model
       takes its place, facing and sway phase. One take, so idle is its
       first frame held (a woman standing, hands down) and the take runs
       only while a scene sets `stage.brazierTalk`. Scene B does: the shout
       at 15.0 is delivered with the camera on the brazier, so it is hers.
       Her line was re-voiced with her (v5.29) — the take that was the
       auntie's is now an old woman's. */
    let brazMixer = null, brazAct = null, brazTalk = false;
    const brazIdle = () => {
      brazTalk = false;
      if (brazAct) { brazAct.reset(); brazAct.play(); brazMixer.update(0.001); }
    };
    loadGLB('scold', (gltf) => {
      const old = standers[2];
      if (!old) return;
      const g = gltf.scene;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      if (gltf.animations.length) {
        brazMixer = new THREE.AnimationMixer(g);
        brazAct = brazMixer.clipAction(gltf.animations[0]);
        brazIdle();                            // frame 0, held — and posed for measuring
      }
      g.updateMatrixWorld(true);
      /* POSED BONES, to a woman's height beside the standers' 1.74, with
         the crowd's loose /Head/ — on her Mixamo rig it catches
         HeadTop_End, the crown — and hips centred over the spot */
      const BRAZ_H = 1.66;
      const v = new THREE.Vector3();
      const hip = new THREE.Vector3();
      let hipN = 0, footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
        if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
        if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
        if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
      });
      const lo = isFinite(footY) ? footY : loA;
      const hi = crownY > -Infinity ? crownY : hiA;
      if (!(hi > lo)) return;                  // a collapsed rig gets no chance to explode
      if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
      const hs = BRAZ_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.set(-hip.x * hs, -lo * hs, -hip.z * hs);
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      /* facing the FIRE, computed from where it is rather than inherited:
         the primitive's yaw looked past the drum at the car park, which a
         featureless figure got away with and a face does not */
      f.rotation.y = Math.atan2(BRAZ.x - f.position.x, BRAZ.z - f.position.z);
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;
      crowdRoot.add(f);
      /* only now does the primitive go: a download that never finishes
         costs a nicer woman and never an empty patch of tarmac */
      old.visible = false;
      standers[2] = f;
    });

    /* THE STANDING MAN — v5.16, Chad's Sketchfab standing man, taking the
       RIGHT-edge stander opposite the boy: the two ends of the back of the
       tent, which is where the walkable lane brings you closest to a face.
       He is a whole character with his own 3 s idle, so unlike the boy he
       gets a skeleton and a mixer, joining the two sitters of v5.05 in
       `specialMixers` — three mixers is three, and the shared-pose trick the
       encik crowd needs buys nothing at this count.

       standers[1] and not [2]: that one is down at the brazier feeding it
       (the woman at the burner: kana at v5.22, the scolding granny
       since v5.29). [1] is the one you walk past
       on the way in.                                                      */
    loadGLB('standman', (gltf) => {
      const old = standers[1];
      if (!old) return;
      const g = gltf.scene;
      g.traverse(o => {
        if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; }
      });
      if (gltf.animations.length) {
        const mx = new THREE.AnimationMixer(g);
        mx.clipAction(gltf.animations[0]).play();
        mx.update(0.001);                      // pose him before measuring
        specialMixers.push(mx);
      }
      g.rotation.y = STAND_YAW;
      g.updateMatrixWorld(true);
      /* Sized and grounded from POSED BONES, never a box — and with the
         crowd's own loose /Head/ rather than HEAD_RE, which on a Mixamo rig
         catches HeadTop_End and so measures the top of the skull. That is
         the v5.05 lesson: among existing things, the measure that matters is
         the one the existing things used. STAND_H is the primitive
         standers' own floor-to-crown, so he is the height of the men he is
         standing between.                                                */
      const v = new THREE.Vector3();
      const hip = new THREE.Vector3();
      let hipN = 0, footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
        if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
        if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
        if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
      });
      const lo = isFinite(footY) ? footY : loA;
      const hi = crownY > -Infinity ? crownY : hiA;
      if (!isFinite(lo) || hi <= lo) return;
      if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
      const hs = STAND_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.set(-hip.x * hs, -lo * hs, -hip.z * hs);
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      f.rotation.y = old.rotation.y;
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;                 // the sway loop turns this
      crowdRoot.add(f);
      /* only now does the primitive go: a download that never finishes
         costs a nicer man and never an empty patch of tarmac */
      old.visible = false;
      standers[1] = f;
    });

    /* THE SHRINE FIGURES — the seated Thai figure with the sword, one on
       EACH side of Guan Gong on his own lower plinth (v4.81, Chad's call),
       the way attendant deities flank the principal one — and a pair reads
       as an arrangement where a single one read as a spare. A 770k-triangle
       scan cut to 27k; it ships
       WITHOUT normals (flat ones would triple the vertex count), so
       smooth ones are grown here, and the flat-shading flag the loader
       sets for a normal-less mesh is cleared with them. */
    loadGLB('shrine', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      g.traverse(o => {
        if (!o.isMesh) return;
        if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
        if (o.material) { o.material.flatShading = false; o.material.needsUpdate = true; }
        o.castShadow = !LOW;
      });
      let b = new THREE.Box3().setFromObject(g);
      if ((b.max.z - b.min.z) > (b.max.y - b.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b = new THREE.Box3().setFromObject(g);
      }
      const s = 1.12 / (b.max.y - b.min.y);    // subordinate to the 2.05 m principal
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      g.position.y += 0.60;
      /* One each side, mirrored about the principal: the second is a plain
         clone (static scan — geometry and material are shared, so it costs
         a draw call and nothing else), and each angles its own way inward,
         which is what makes them read as a pair attending him rather than
         two copies of one prop. */
      for (const side of [1, -1]) {
        const holder = new THREE.Group();
        holder.rotation.y = SHRINE_YAW * side;
        holder.position.set(0.98 * side, 0, -0.72);   // beside the principal's plinth
        altar.add(holder);
        const pl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.60, 0.55), matCloth);
        pl.position.y = 0.30;
        pl.castShadow = !LOW; pl.receiveShadow = true;
        holder.add(pl);
        const plTrim = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.59), matGold);
        plTrim.position.y = 0.04;
        holder.add(plTrim);
        holder.add(side === 1 ? g : g.clone());
      }
    });

