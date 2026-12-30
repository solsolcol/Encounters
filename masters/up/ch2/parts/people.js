    /* ---------------------------------------------------------- the mother --
       The other person in this chapter, and the whole of its best answer. She
       waits out here from the moment the room is built, hidden, and only
       scene B ever shows her — which is why she is built and not spawned: a
       cutscene borrows props, it does not create them (and anything created
       inside a scene would outlive the scene and leak on rebuild).

       She is deliberately plain. For most of her time on screen she is a
       silhouette in a warm doorway with the corridor behind her, and a
       silhouette is the one thing a shape like this does well.

       Her scale is a person's: hem at knee height, shoulders at 1.36, the
       top of her head at 1.64 — a little shorter than the eye she is talking
       to, which is the difference between a mother and a figure.         */
    /* Where she waits, and it is not a free choice: it is 0.99 m from the
       door's hinge, outside the 0.86 m the leaf sweeps. Any nearer and the
       door OPENS THROUGH HER on its way — which the first pass did, by 1 cm,
       for a sixth of a second. Same reason her step back out ends where it
       does (1.16 m from the hinge): the door has to be able to shut in front
       of her without passing through her shoulder.                       */
    const MUM = { x: 1.36, z: 2.86 };            // in the corridor, at the door
    const matCoat = new THREE.MeshStandardMaterial({ color: 0x7d6f78, roughness: 0.94 });
    const matSkin = new THREE.MeshStandardMaterial({ color: 0xc9a184, roughness: 0.86 });
    const matHair = new THREE.MeshStandardMaterial({ color: 0x1c1a1c, roughness: 0.82 });
    const mother = new THREE.Group();
    {
      // the housecoat every auntie of this generation sleeps in
      const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.245, 0.94, 8), matCoat);
      coat.position.y = 0.89;
      coat.scale.set(1.06, 1, 0.86);
      coat.castShadow = !LOW;
      const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.355, 0.12, 0.19), matCoat);
      shoulders.position.y = 1.365;
      const armGeo = new THREE.BoxGeometry(0.075, 0.50, 0.105);
      const armL = new THREE.Mesh(armGeo, matCoat);
      armL.position.set(-0.205, 1.06, 0.01);
      const armR2 = new THREE.Mesh(armGeo, matCoat);
      armR2.position.set(0.205, 1.06, 0.01);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.085, 6), matSkin);
      neck.position.y = 1.455;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.098, 12, 10), matSkin);
      head.position.y = 1.556;
      head.castShadow = !LOW;
      // hair: a cap tipped back off the face, and the bun it is gathered into
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10,
        0, Math.PI * 2, 0, Math.PI * 0.58), matHair);
      hair.position.set(0, 1.556, -0.012);
      hair.rotation.x = -0.36;
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), matHair);
      bun.position.set(0, 1.545, -0.112);
      const calves = new THREE.Mesh(new THREE.BoxGeometry(0.235, 0.36, 0.135), matSkin);
      calves.position.y = 0.22;
      const slippers = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.30),
        new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.9 }));
      slippers.position.set(0, 0.025, 0.035);
      mother.add(coat, shoulders, armL, armR2, neck, head, hair, bun, calves, slippers);
      /* v21.16: NEVER DRAWN. She stood only until her model landed (v4.7) — scene B's mother, made of a cylinder,
         boxes and balls, if the download failed. Chad's rule is no block figures anywhere: every part is hidden from
         the start and stays as the handle the nod fallback turns, so a missing file leaves the doorway empty */
      for (const c of mother.children) c.visible = false;
      mother.userData.head = head;
    }
    mother.position.set(MUM.x, 0, MUM.z);
    mother.rotation.y = Math.PI;                 // facing the room, as she will be
    mother.visible = false;                      // until scene B says otherwise
    world.add(mother);

    /* v4.7: the REAL her — a bought rigged model with an idle animation
       ("Casual Woman in brown dress", Sketchfab; the credits panel carries
       the attribution). It loads beside the primitive figure and swaps in
       when the bytes land; the primitives stay as the instant fallback, so
       a resume straight into the decision can never put an empty doorway on
       screen. The GROUP is the contract: every scene, snap and reset drives
       `mother`, and none of them knows or cares which body is inside it.

       Two lessons from the arms rig apply verbatim (see CLAUDE.md): the
       model's units are not to be trusted — this one comes through an FBX
       armature a hundred times life size — so it is scaled from its own
       measured bind-pose height to hers; and a skinned mesh's bounding box
       reports the BIND pose forever after, which is exactly why it is
       measured once now and never again, and why the meshes give up frustum
       culling (the bind-pose box is not where she is standing).          */
    let mumMixer = null, mumHead = null, mumTalk = 0;
    /* v35.0 (R238 to R242): MA WALKS, STOPS AND TURNS AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. Her feet are her take's own (`feet: false`): she goes back from the door on a walk that stops, played backwards, and with her feet held under it she stood half a second in a lunge */
    if (ctx.lib) { const her2 = { group: mother, get mixer() { return mumMixer; }, get ready() { return !!mumMixer; } };
      ctx.lib.people(THREE, { who: { mother: { P: () => (mumNew ? null : her2), /* (the new mother walks, stops and looks by herself: src/people/mum.mjs) */ not: ['play'], rock: true, seed: 53, leg: 0.6, feet: false } } }); }
    /* v5.02: the four RETARGETED clips (idle, talk, walkstart, walkstop),
       baked onto her own skeleton offline so playing one costs nothing but
       a mixer. Until they land she keeps the model's built-in idle and the
       procedural head-nod below — a failed download costs her walk, never
       the scene. `mumPlay` is the whole interface a cutscene needs.     */
    let mumActs = null, mumCur = null, mumIdleBuiltin = null, mumNew = null;      // (mumNew: v35.0, Chad's R356, 30 Dec 2026: "The mother model needs to be replaced with a better one": src/people/mum.mjs)
    const mumLook = { x: 0, y: 0 };
    const _lookP = new THREE.Vector3(), _lookH = new THREE.Vector3();
    function mumPlay(name, ts = 1, fade = 0.34) {
      if (mumNew) return mumNew.play(name, fade);
      const nx = mumActs && mumActs[name];
      if (!nx || (nx === mumCur && nx.timeScale === ts)) return;
      nx.reset();
      nx.timeScale = ts;
      /* a reversed clip has to START at its end, or it plays one frame and
         sits on the clamp — this is how she walks BACKWARDS out of the room
         with her face still to camera, off a forwards take. */
      if (ts < 0) nx.time = nx.getClip().duration;
      nx.play();
      if (mumCur && mumCur !== nx) mumCur.crossFadeTo(nx, fade, false);
      else nx.setEffectiveWeight(1);
      mumCur = nx;
    }
    const mumPrims = [...mother.children];       // the fallback body
    const herOld = () => assetBytes('mother').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;                        // disposed while the bytes flew
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      // a first guess at scale, from the bind box; corrected from bones below
      const box = new THREE.Box3().setFromObject(g);
      const s = 1.60 / (box.max.y - box.min.y);
      g.scale.setScalar(s);
      g.traverse(o => {
        if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; }
      });

      /* The idle clip's first second and a half is a LEAD-IN: the pose
         easing out of the bind, with the root at a different offset. Played
         whole, she starts on the floor and then rides 0.8 m into the air
         the moment the real idle begins — and drops back every time the
         loop wraps. So the loop is CUT past the lead-in (mixamo's 30 fps,
         8.33 s take -> keep 1.6 s to 8.2 s), and it never plays.        */
      if (gltf.animations && gltf.animations.length) {
        const fps = 30;
        const clip = THREE.AnimationUtils.subclip(
          gltf.animations[0], 'idle', Math.round(1.6 * fps), Math.floor(8.2 * fps), fps);
        mumMixer = new THREE.AnimationMixer(g);
        mumIdleBuiltin = mumMixer.clipAction(clip);
        mumIdleBuiltin.play();
        mumMixer.update(0.001);                  // pose her before measuring
      }

      /* Ground and size her from BONES IN THE POSED SKELETON — the arms
         rig's lesson, which struck twice today: a skinned mesh's bounding
         box reports the bind pose forever, and this file's bind stands
         0.8 m below where its own idle stands. Feet to the terrazzo, and
         the crown (the Head match includes mixamo's HeadTop_End, the top
         of the skull) to 1.56 — a small, real woman.                    */
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let toeY = Infinity, headY = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        if (/Toe|Foot/.test(o.name)) toeY = Math.min(toeY, v.y);
        if (/Head/.test(o.name)) headY = Math.max(headY, v.y);
      });
      if (isFinite(toeY) && headY > toeY) {
        const s2 = s * (1.56 / (headY - toeY));
        g.scale.setScalar(s2);
        g.position.y = -toeY * (s2 / s);
      }

      /* HEAD_RE, not /Head$/: glTF sanitizes `mixamorig:Head_06` to
         `mixamorigHead_06`, so an anchored match finds NOTHING and her nods
         silently never happen. The optional _NN keeps a clean `...Head`
         working too, and the anchor still excludes HeadTop_End. */
      g.traverse(o => { if (o.isBone && HEAD_RE.test(o.name) && !mumHead) mumHead = o; });
      for (const c of mumPrims) c.visible = false;
      mother.add(g);
      redoShadows();

      /* Her clips ride on the SAME mixer and the same skeleton, and they
         arrive after her grounding has already been measured against the
         built-in idle — which is exactly why the block below measures it
         again. */
      assetBytes('motheranim').then(AB => new GLTFLoader().parse(AB, '', (an) => {
        if (!alive || !mumMixer) return;
        const acts = {};
        for (const clip of an.animations) acts[clip.name] = mumMixer.clipAction(clip);
        if (!acts.idle) return;                  // nothing usable; keep the built-in
        mumActs = acts;
        if (mumIdleBuiltin) mumIdleBuiltin.stop();
        mumPlay('idle');

        /* RE-GROUND, because the pose just changed under her. Her grounding
           was measured from the model's OWN idle, and that clip rides ~0.8 m
           above its bind (the lead-in note above is the same quirk seen from
           the other end). These takes are ordinary Mixamo and stand at bind
           height, so the old offset overshot and buried her to the neck —
           measured, not guessed: toes came out at -0.79 m.
           The law from CLAUDE.md holds either way: ground from the POSED
           bones. The pose is new, so the measurement is taken again.     */
        mumMixer.update(0.001);
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let toe2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          if (/Toe|Foot/.test(o.name)) toe2 = Math.min(toe2, v2.y);
        });
        if (isFinite(toe2)) g.position.y -= toe2;
      }, () => {})).catch(() => {});
    }, (err) => console.warn('mother failed to load', err)))
      .catch(err => console.warn('mother failed to load', err));
    /* (R356) the new mother, in the same group, on the same marks, with the same four words; where her files are not, or do not come, the one that stood here */
    if (ctx.lib && ctx.lib.mum && ctx.lib.mum.ready) ctx.lib.mum.make(THREE, { host: mother, tall: 1.56, shadows: redoShadows, alive: () => alive }).then(M => { if (!M) return; mumNew = M; mumMixer = M.mixer; mumActs = M.acts; mumHead = M.head; for (const c of mumPrims) c.visible = false; mumPlay('idle'); }).catch(err => { console.warn('the new mother did not come', err); herOld(); });
    else herOld();

