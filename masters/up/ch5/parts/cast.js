    /* ================================================================== */
    /* THE MEMORY SETS — scene A's flashbacks, offstage at x -40           */
    /* Three small dressed stages in the dark: a patch of the void deck, a
       corner of the bedroom, one red chair from the tent. Each owns its
       lights, all at zero until the montage raises them; between films
       they are forty metres of night and fog away and never seen.       */
    /* ================================================================== */
    /* ------------------------------------------------ the morning's cast --
       THE TANG-KI (Chad's rigged Taoist master — ch3's load recipe
       verbatim: size and ground from POSED BONES, never a box; his clips
       come in a second file and the grounding is taken again) stands
       mid-room at the interact anchor; his clip runs at half rate — a
       quiet standing sway, a man listening to a house. MA (ch2's mother
       recipe verbatim: the idle cut past its 1.6 s lead-in) waits by the
       kitchen doorway. Both are the film's actors; scenes glide the
       groups. Invisible proxies stand in while the GLBs fly and give the
       interact raycast something to hit.                                */
    /* v5.07: floor to HEAD JOINT (his topmost bone); 1.68 there made a
       2.09 m man once the topknot was counted — measured, with Ma's mesh
       top at 1.585 beside him. 1.50 lands his skull at ~1.63 and the
       hairpin at ~1.88. The same number as ch3's PRAY_H, on purpose. */
    const TANG_H = 1.50;
    const tangki = new THREE.Group();
    tangki.position.set(SHRINE.x, 0, SHRINE.z);
    /* the models are +z-forward: visual front = (sin ry, cos ry). -0.85
       faces him at the spawn/door corner — he greets the player's approach.
       (`faceFrom` is CAMERA-convention (-z forward); a model facing set
       from it needs + Math.PI. Every scene below does this.)            */
    tangki.rotation.y = -0.85;
    world.add(tangki);
    const tangProxy = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 1.66, 10),
      new THREE.MeshStandardMaterial({ color: 0x6a5c4a, roughness: 0.9 }));
    tangProxy.position.y = 0.83;
    /* (v21.16: invisible from the start, as the comment above has always said it was — it was drawn, a grey column
       for a man, until his model landed; Chad's rule is no block figures anywhere. It stays for the interact ray and
       the blocker, both of which read a hidden mesh exactly as a drawn one) */
    tangProxy.visible = false;
    tangki.add(tangProxy);
    let tangMixer = null, tangHead = null;
    let tangBow = 0;                             // scenes add this to the head, post-mixer
    let tangActs = null, tangCur = '';
    let tangHand = null;                         // v5.07: his right hand bone, for the note
    /* the model carries its own props — a signboard and paper talismans on
       a second material — skinned to the same hands. The insert holds the
       NOTE up in that hand, so the props step out of it for the shot. */
    const tangProps = [];
    const setTangProps = (v) => { for (const m of tangProps) m.visible = v; };
    /* `fade` 0 is a HARD CUT that bakes the pose at once (the ch3 precedent);
       `once` plays a take through and holds its last frame — the torch grab
       ends on the hand raised, and that is the pose the burning holds. */
    const tangPlay = (name, ts = 1, fade = 0.34, once = false, at) => {
      if (!tangMixer || !tangActs || !tangActs[name]) return;
      if (tangCur === name && at === undefined) return;
      const nx = tangActs[name], old = tangCur && tangCur !== name && tangActs[tangCur];
      nx.reset(); nx.setEffectiveTimeScale(ts); nx.setEffectiveWeight(1);
      nx.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
      nx.clampWhenFinished = once;
      if (at !== undefined) {
        /* a FROZEN FRAME: the take parked at a fraction of its length and
           held there — the insert holds the note up on one frame of the
           magic take, where the hand is exactly where the shot wants it */
        nx.play(); nx.time = nx.getClip().duration * at; nx.paused = true;
        for (const a of Object.values(tangActs)) if (a !== nx) a.stop();
        tangMixer.update(0);
      } else if (fade > 0) {
        nx.paused = false;
        nx.fadeIn(fade).play();
        if (old) old.fadeOut(fade);
      } else {
        nx.paused = false;
        nx.play();
        /* a HARD cut stops every other take, not only the current one: a
           crossfade still running from two steps ago would otherwise keep
           its weight through the cut, and a pose read on the same frame
           (the insert aims the note from the hand) would be a blend */
        for (const a of Object.values(tangActs)) if (a !== nx) a.stop();
        tangMixer.update(0.0001);
      }
      tangCur = name;
    };
    assetBytes('tangki').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      if (unifySkeletons) unifySkeletons(gltf.scene);   // v15.2: three skeletons -> one, exactly (main.js)
      const g = gltf.scene;
      g.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = !LOW; o.frustumCulled = false;
        /* the prop material is the file's second one ('df397071'); the
           mesh name is the fallback if a re-export renames it */
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        if ((mat && mat.name === 'df397071') || /1bbfac30/.test(o.name)) tangProps.push(o);
      });
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let lo = Infinity, hi = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
        if (HEAD_RE.test(o.name) && !tangHead) tangHead = o;
        if (/RightHand$/.test(o.name) && !tangHand) tangHand = o;
      });
      if (isFinite(lo) && hi > lo) {
        const s = TANG_H / (hi - lo);
        g.scale.setScalar(s);
        g.position.y = -lo * s;
      }
      tangProxy.visible = false;
      tangki.add(g);
      redoShadows();

      /* His clips arrive in a SEPARATE file — the model ships none, so
         without them he stands in his bind pose with his arms out. Same
         two-file dance as the mother, re-grounding included: the law is to
         ground from the POSED bones, and the pose changes when they land. */
      assetBytes('tangkianim').then(AB => new GLTFLoader().parse(AB, '', (an) => {
        if (!alive || !an.animations.length) return;
        tangMixer = new THREE.AnimationMixer(g);
        const acts = {};
        for (const clip of an.animations) acts[clip.name] = tangMixer.clipAction(clip);
        if (!acts.idle) return;
        tangActs = acts;
        tangPlay('idle');
        tangMixer.update(0.001);
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let lo2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          lo2 = Math.min(lo2, v2.y);
        });
        if (isFinite(lo2)) g.position.y -= lo2;
      }, () => {})).catch(() => {});
    }, () => {})).catch(() => {});

    const ma = new THREE.Group();
    ma.position.set(-2.45, 0, -0.85);            // by the kitchen doorway
    ma.rotation.y = 1.2;                         // half toward the room
    world.add(ma);
    const maProxy = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.5, 10),
      new THREE.MeshStandardMaterial({ color: 0x7a5c50, roughness: 0.9 }));
    maProxy.position.y = 0.75;
    maProxy.visible = false;                     // (v21.16: never drawn — the same as his)
    ma.add(maProxy);
    let maMixer = null;
    /* v35.0 (R238 to R242): THE TANG-KI AND MA STAND, WALK AND TURN AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. He set off, stopped and came round in one picture, eight times in the four endings and the opening */
    if (ctx.lib) { const him = { group: tangki, get mixer() { return tangMixer; }, get ready() { return !!tangMixer; } }, her1 = { group: ma, get mixer() { return maMixer; }, get ready() { return !!maMixer; } };
      ctx.lib.people(THREE, { who: { tangki: { P: () => him, not: ['play'], rock: true, seed: 31, leg: 0.5 }, mother: { P: () => (maNew ? null : her1), /* (the new mother walks, stops and looks by herself: src/people/mum.mjs) */ not: ['play'], rock: true, seed: 53, leg: 0.6 } } }); }
    /* her four retargeted clips (see ch2 for the bake). Same tiny interface:
       a scene names a clip, a negative rate runs it backwards. */
    let maActs = null, maCur = null, maIdleBuiltin = null, maHead = null, maNew = null;      // (maNew: v35.0, Chad's R356: src/people/mum.mjs)
    function maPlay(name, ts = 1) {
      if (maNew) return maNew.play(name, 0.28);
      const nx = maActs && maActs[name];
      if (!nx || (nx === maCur && nx.timeScale === ts)) return;
      nx.reset();
      nx.timeScale = ts;
      if (ts < 0) nx.time = nx.getClip().duration;
      nx.play();
      if (maCur && maCur !== nx) maCur.crossFadeTo(nx, 0.28, false);
      else nx.setEffectiveWeight(1);
      maCur = nx;
    }
    const herOld = () => assetBytes('mother').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      const box = new THREE.Box3().setFromObject(g);
      const s = 1.60 / (box.max.y - box.min.y);  // first guess; bones correct it
      g.scale.setScalar(s);
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      if (gltf.animations && gltf.animations.length) {
        const fps = 30;                          // the ch2 lesson: cut past the lead-in
        const clip = THREE.AnimationUtils.subclip(
          gltf.animations[0], 'idle', Math.round(1.6 * fps), Math.floor(8.2 * fps), fps);
        maMixer = new THREE.AnimationMixer(g);
        maIdleBuiltin = maMixer.clipAction(clip);
        maIdleBuiltin.play();
        maMixer.update(0.001);                   // pose her before measuring
      }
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
      maProxy.visible = false;
      ma.add(g);
      redoShadows();

      /* v5.02: her four retargeted clips, same as ch2 — and the same
         RE-GROUNDING with them, because the model's built-in idle rides
         ~0.8 m above bind and the offset just measured is tuned to it.
         Skip that and she is buried to the neck (ch2 measured -0.79 m). */
      assetBytes('motheranim').then(AB => new GLTFLoader().parse(AB, '', (an) => {
        if (!alive || !maMixer) return;
        const acts = {};
        for (const clip of an.animations) acts[clip.name] = maMixer.clipAction(clip);
        if (!acts.idle) return;
        maActs = acts;
        if (maIdleBuiltin) maIdleBuiltin.stop();
        maPlay('idle');
        maMixer.update(0.001);
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let toe2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          if (/Toe|Foot/.test(o.name)) toe2 = Math.min(toe2, v2.y);
        });
        if (isFinite(toe2)) g.position.y -= toe2;
        g.traverse(o => { if (o.isBone && HEAD_RE.test(o.name) && !maHead) maHead = o; });
      }, () => {})).catch(() => {});
    }, () => {})).catch(() => {});
    /* (R356) the new mother, in the same group, on the same marks; where her files are not, or do not come, the one that stood here */
    if (ctx.lib && ctx.lib.mum && ctx.lib.mum.ready) ctx.lib.mum.make(THREE, { host: ma, tall: 1.56, shadows: redoShadows, alive: () => alive }).then(M => { if (!M) return; maNew = M; maMixer = M.mixer; maActs = M.acts; maHead = M.head; maProxy.visible = false; maPlay('idle'); }).catch(err => { console.warn('the new mother did not come', err); herOld(); });
    else herOld();

    /* THE NOTE — the found thing itself. build() puts it ON THE TABLE
       (play state = after the film's discovery; the film starts it under
       the chair seat and the engine's restore reseats it here). The drawn
       texture ships immediately; the photographed art arrives through
       setNoteTexture and swaps in brightened — the v3.8 lesson.         */
    const noteMat = new THREE.MeshStandardMaterial({
      map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
    const note = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.09), noteMat);
    const NOTE_HOME = {
      parent: table,
      /* -0.28, not 0.18: the note sits at the tang-ki's END of the table.
         He stands at the head of it, and at the old spot he had to WALK to
         the note — a walk with no clean lane, because the dining set is
         ringed by its own four chairs and every route clipped one. Moving
         the paper 46 cm is the fix that removes the problem instead of
         steering around it: he reaches it from where he already stands. */
      /* local (-0.32, +0.33) = world (0.98, -0.27): his end of the table AND
         its room-facing edge. Both matter. West so he reaches it from the
         head of the table without a walk the chairs leave no lane for;
         room-side so the player can SEE it — parked deeper in it sat behind
         the teapot from every angle anyone approaches from. Clear of the
         pot (0.23) and both cups (0.29). */
      /* +0.026, not +0.004. TABLE.top is the slab's CENTRE and the slab is
         45 mm thick, so its surface is at TABLE.top + 0.0225 — the note has
         been sitting 19 mm INSIDE the wood since this chapter shipped, which
         is why "the note lies on the table between you" was a line about an
         object nobody could see. The cups (+0.048) and the pot (+0.085)
         cleared it by luck of being taller things. */
      pos: new THREE.Vector3(-0.32, TABLE.top + 0.026, 0.33),
      rot: new THREE.Euler(-Math.PI / 2, 0, 0.5)
    };
    note.position.copy(NOTE_HOME.pos);
    note.rotation.copy(NOTE_HOME.rot);
    table.add(note);

