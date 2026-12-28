    /* ----------------------------------------------------------- the encik */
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
      assetBytes(key).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
        if (!alive) return;
        rescueTextures(gltf, BUF);
        const g = gltf.scene;
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        wideBounds(g, key);
        group.add(g); rig.model = g;
        if (gltf.animations && gltf.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          if (opts.idle && rig.acts[opts.idle]) { rig.play(opts.idle, 1, 0); rig.mixer.update(0.001); }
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
        proxy.visible = false; rig.ready = true; redoShadows();
        if (opts.onReady) opts.onReady(rig);                 // v10.8: the flagpole ghost takes its treatment the moment its bytes land
      }, (err) => { console.warn(key + ' failed to load', err); rig.ready = true; }))
        .catch(err => { console.warn(key + ' failed to load', err); rig.ready = true; });
      return rig;
    }
    const encik = mkRig('encik2', { x: ENC.x, z: ENC.z, ry: ENC.ry, height: 1.72, idle: 'Idle_9' });
    /* v35.0 (R238 to R242): THE SERGEANT STANDS, TURNS AND WALKS AS A MAN DOES, laid over his takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm his own take's. He came round by fifty degrees in one picture as he set off for the stairs, and his talking take leapt each time it began again */
    if (ctx.lib) ctx.lib.people(THREE, { who: { encik: { P: () => encik, not: ['play'], least: 0.006, rock: true, knee: true, seed: 23 } } });
    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];
    const putEncik = () => {
      encik.group.position.set(ENC.x, 0, ENC.z); encik.group.rotation.y = ENC.ry;
      if (encik.acts && encik.idle) encik.play(encik.idle, 1, 0);
    };

    /* ------------------------------------------- the ghost at the flagpole
       v10.8 (Chad): "add the ghostly soldier at the parade square flag pole,
       standing alone and looking into the cookhouse." The tenth man from
       chapter 1 — the same asset (`fbosling`, so no new download) and the
       same v9.6 look — stands on the tarmac 0.55 m in front of the flag
       stand's kerb (the kerb's front edge is z 36.75), just off the flag's
       own pole line, turned to face DOWN the square at the hall (a Mixamo rig
       faces +z at ry 0; the hall is at −z). He is simply there, all day, at
       the treatment's own alpha: a ghost who fades in under your eye is a
       special effect, one who is already there is the beat (v9.5). */
    /* At thirty metres a 1.74 m man is three degrees of a 72° lens — about
       twenty-five pixels on a phone — and the chapter 1 treatment (grey 0.62,
       alpha 0.55) photographed as a smudge against the block. This one is
       PALER and MORE OPAQUE (`look.alpha`), self-lit in the same cold blue-grey,
       so what survives the distance is a pale upright figure and not a stain. */
    const GHOST_A = 0.55;
    function ghostify(rig, look) {
      const grey = look && look.grey !== undefined ? look.grey : 0.35;
      const glow = look && look.glow !== undefined ? look.glow : 0x0a0c14;
      rig.ghostBase = look && look.alpha !== undefined ? look.alpha : GHOST_A;
      const mats = [];
      rig.model.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;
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
    const FLAG_GHOST = { x: 0.9, z: 36.2, ry: Math.PI };
    const ghostFlag = mkRig('fbosling', { x: FLAG_GHOST.x, z: FLAG_GHOST.z, ry: FLAG_GHOST.ry, height: 1.74, idle: 'Idle_3',
      onReady: (r) => ghostify(r, { grey: 0.92, glow: 0x4a5c80, alpha: 0.82 }) });
    ghostFlag.proxy.visible = false;                     // never a green pill on the square while the bytes are in flight
    ghostFlag.ghostA = 1;

