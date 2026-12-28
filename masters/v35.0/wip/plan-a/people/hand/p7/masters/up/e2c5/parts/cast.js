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
    /* v35.0 (R238 to R242): the encik stands, walks and turns as the finale's people do, in the films alone: laid over his takes and his path for the one picture and taken off again (src/people/index.mjs). `rock`: his talking takes went from foot to foot without stopping, a seventh of a phone's picture; `knee`: his walk's standing leg was bent 22 degrees (a real one: under ten); and he turned round in four tenths of a second on straight legs held together: now in steps. His arms are his own takes' */
    if (ctx.lib) ctx.lib.people(THREE, { who: { encik: { P: () => encik, not: ['play'], least: 0.006, rock: true, knee: true, seed: 23 } } });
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
    /* (v35.0, 25 Dec 2026: the motion check stopped the build on them, at another moment every run) EACH COMES TO A STOP, TURNS ON HIS OWN FEET AND SETS OFF AGAIN. He went round at full stride in nine tenths of a second, three hundred degrees a second in the middle of it, his feet dragged under him; and his take stands
       still for a fifteenth of a second at the end of every round (its first key is two pictures late and its last does not come back to it), so his head and hips were thrown on once a second. Now the whole way is ONE FUNCTION OF HIS OWN CLOCK: he gathers his pace, walks at the one he always had, spends it, steps
       round toward the man beside him, and goes back. How far his legs swing goes with how fast he goes, over the way he stands. He is where he was, and as fast, when play begins */
    const WALK = { x0: -3.8, x1: 6.4, spd: 1.15, up: 0.8, turn: 2.0, round: 1.43, steps: 0.30 };
    const WLEG = (WALK.x1 - WALK.x0) / WALK.spd + WALK.up, WAY = 2 * (WLEG + WALK.turn), BEGIN = WALK.up / 2 + (1.2 - WALK.x0) / WALK.spd;      // one way in seconds, there and back, and where he is as play begins
    const walkers = [{ z: -5.95, rig: extras[1], u: BEGIN, side: 1, foot: 0 }];
    if (!LOW) walkers.push({ z: -6.65, rig: mkRig('botak', { x: 1.2, z: -6.65, ry: Math.PI / 2, height: 1.74, idle: 'Walking' }), u: BEGIN, side: -1, foot: 0.37 });
    for (const w of walkers) { w.rig.group.position.set(1.2, 0, w.z); w.rig.group.rotation.y = Math.PI / 2; }
    /* a walk's round closed on itself: from its first key to its last, and one picture more back to the first */
    function roundOf(c) {
      const many = c.tracks.filter(t => t.times.length > 2), t0 = Math.min(...many.map(t => t.times[0])), t1 = Math.max(...many.map(t => t.times[t.times.length - 1])), T = t1 - t0 + 1 / 30;
      return new THREE.AnimationClip(c.name + ' round', T, c.tracks.map(t => {
        const n = t.getValueSize(), a = Array.from(t.values.slice(0, n)); if (t.times.length < 3) return new t.constructor(t.name, [0], a);
        return new t.constructor(t.name, [...Array.from(t.times, q => q - t0), T], [...Array.from(t.values), ...a]);
      }));
    }
    /* how he stands: the file's own standing pose (its knees straight, 4 and 5 degrees, which they are at no moment of a walk: the frame that stood for it before has one at 65), the arms as they hang in that frame of the walk (0.117 of the take: the hands lowest, e2c1's), the feet on the ground the walk's come down on */
    function standOf(rest, walk) {
      return new THREE.AnimationClip('stands', 1, rest.tracks.map(t => {
        const n = t.getValueSize(), w = /quaternion$/.test(t.name) && /Shoulder|Arm|Hand/.test(t.name) && walk.tracks.find(o => o.name === t.name), k = w ? Math.min(w.times.length - 1, 2) * n : 0;
        return new t.constructor(t.name, [0], Array.from((w || t).values.slice(k, k + n)));
      }));
    }
    function wayOf(r) {
      const c = roundOf(r.acts.Walking.getClip()), v = new THREE.Vector3(), B = []; r.model.traverse(o => { if (o.isBone) B.push(o); }); r.mixer.stopAllAction();
      const A = [r.mixer.clipAction(c).play(), r.mixer.clipAction(standOf(r.acts.restpose.getClip(), c)).play()], low = (m, at) => { A[0].time = at * c.duration; A[0].setEffectiveWeight(m); A[1].setEffectiveWeight(1 - m); r.mixer.update(0); r.group.updateMatrixWorld(true); return Math.min(...B.map(o => o.getWorldPosition(v).y)); };
      for (const a of A) a.timeScale = 0; const L = Array.from({ length: 12 }, (_, i) => low(1, i / 12)).sort((a, b) => a - b); return { A, T: c.duration, lift: (L[5] + L[6]) / 2 - low(0, 0) };
    }
    /* his pace is a smoothstep of `up` seconds at either end, his swing and his step both the root of it: how much ground such a start covers, and how many rounds his legs go in it, in shares of what full pace would */
    const coverOf = (k) => k * k * k - k * k * k * k / 2, roundsOf = (k) => { const w = 3 - 2 * k; return (4.156922 - 2 * Math.pow(w, 1.5) + 0.4 * Math.pow(w, 2.5)) / 4; };
    function wayAt(u, side) {
      const f = WALK.spd / WALK.round, q = ((u % WAY) + WAY) % WAY, back = q >= WLEG + WALK.turn, t = back ? q - WLEG - WALK.turn : q, one = f * (2 * roundsOf(1) * WALK.up + WLEG - 2 * WALK.up);
      const face = back ? -Math.PI / 2 : Math.PI / 2; let s, m, r, ry = face;
      if (t < WLEG) {
        const a = Math.min(1, t / WALK.up), z = Math.min(1, (WLEG - t) / WALK.up), cruise = Math.max(0, Math.min(t, WLEG - WALK.up) - WALK.up), last = t > WLEG - WALK.up;
        s = WALK.spd * (WALK.up * coverOf(a) + cruise + (last ? WALK.up * (0.5 - coverOf(z)) : 0)); m = Math.sqrt(Math.min(a * a * (3 - 2 * a), z * z * (3 - 2 * z)));
        r = f * (WALK.up * roundsOf(a) + cruise + (last ? WALK.up * (roundsOf(1) - roundsOf(z)) : 0));
      } else { const k = (t - WLEG) / WALK.turn; s = WALK.x1 - WALK.x0; m = WALK.steps * Math.sin(Math.PI * k); r = one + 0.8 * f * WALK.turn * k; ry = face + (back ? -side : side) * Math.PI * (k * k * (3 - 2 * k)); }
      return { x: back ? WALK.x1 - s : WALK.x0 + s, ry, m, r };
    }
    function walkTick(dt) {
      for (const w of walkers) {
        const r = w.rig; if (!r.acts) continue;
        if (!r.way) r.way = wayOf(r);
        w.u += dt; const p = wayAt(w.u, w.side);
        r.group.position.set(p.x, r.way.lift * (1 - p.m), w.z); r.group.rotation.y = p.ry;
        r.way.A[0].time = ((p.r + w.foot) % 1) * r.way.T; r.way.A[0].setEffectiveWeight(p.m); r.way.A[1].setEffectiveWeight(1 - p.m); r.mixer.update(0);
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
        w.u = BEGIN;
        w.rig.group.position.set(1.2, 0, w.z); w.rig.group.rotation.y = Math.PI / 2;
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

