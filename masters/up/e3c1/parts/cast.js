    /* ------------------------------------------------------------- the cast
       One parse per asset, every rig a clone (e2c5's v14.1 law). A rig is
       sized STANDING on its own idle (the v5.05 law: the measure that matters
       is the one the others used), then handed its real take and re-grounded
       on that take's own lowest bone. A SEATED rig then has its SEAT moved
       under its measured hips, rather than the man moved onto a seat: the
       seats are ours, the take's hip height is the file's. */
    const CULL_SPHERE = {
      admintee: { x: 0.067, y: 0.870, z: 0.011, r: 1.376 },
      botak:    { x: 0.041, y: 0.860, z: 0.020, r: 1.320 }
    };
    function wideBounds(root, key) {
      const d = CULL_SPHERE[key];
      root.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = true;
        if (!o.isSkinnedMesh) return;
        const sp = d ? new THREE.Sphere(new THREE.Vector3(d.x, d.y, d.z), d.r * 1.25)
                     : new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.9);
        o.boundingSphere = sp.clone();
        if (o.geometry) o.geometry.boundingSphere = sp.clone();
      });
    }
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      return parsedGlb.get(key);
    }
    const _v = new THREE.Vector3();
    /* v19.1 · EVERY RIG'S CULLING SPHERE FROM ITS POSED SKIN, in world space
       and then in each mesh's own frame — v18.5's law (e3c2's congregation),
       met here by Chad: "When player walks close to the standing male model
       in the main temple hall, he disappears immediately, and reappears when
       walking away." His file is quantized: every mesh's positions are
       normalised shorts in [-1, 1] under a 0.01 armature, so wideBounds'
       default sphere — (0, 0.9, 0), r 1.9, in MESH units — was a ball under
       two centimetres across at his feet. Drawn while his feet were in
       frame; dropped the moment the player came close enough to look him in
       the face. One sphere round the whole body (eyes, teeth and lashes go
       with it), generous on purpose — a take moves the body and a walk
       carries it — and each mesh's own (clones share their geometry). A rig
       with a measured table entry keeps it; a rig whose `then` already did
       this (the plane's passengers, fitSeat) is not done twice. */
    const _cv = new THREE.Vector3(), _cm = new THREE.Matrix4();
    function skinCull(r, pad = 1.35, minR = 0) {
      if (!r.model) return;
      r.model.updateMatrixWorld(true);
      const bb = new THREE.Box3();
      r.model.traverse(o => {
        if (!o.isSkinnedMesh) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count, step = Math.max(1, Math.floor(n / 4000));
        for (let i = 0; i < n; i += step) { o.getVertexPosition(i, _cv); _cv.applyMatrix4(o.matrixWorld); bb.expandByPoint(_cv); }
      });
      if (bb.isEmpty()) return;
      const sph = bb.getBoundingSphere(new THREE.Sphere()), R = Math.max(sph.radius * pad, minR);
      r.model.traverse(o => {
        if (!o.isSkinnedMesh) return;
        _cm.copy(o.matrixWorld).invert();
        const k = o.matrixWorld.getMaxScaleOnAxis() || 1;
        o.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(_cm), R / k);
      });
      r.culled = true;
    }
    function lowestBone(g) {
      let lo = Infinity;
      g.traverse(o => { if (o.isBone) { o.getWorldPosition(_v); lo = Math.min(lo, _v.y); } });
      return lo;
    }
    function mkRig(key, opts) {
      const group = new THREE.Group();
      group.position.set(opts.x, opts.y || 0, opts.z); group.rotation.y = opts.ry || 0;
      world.add(group);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, (opts.seated ? 1.1 : opts.height) - 0.4, 4, 8), matProxy);
      /* (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does,
         the place stands empty: Chad's rule, no block figures anywhere) */
      proxy.position.y = (opts.seated ? 1.1 : opts.height) / 2 + (opts.seated ? 0.1 : 0); proxy.castShadow = false; proxy.visible = false; group.add(proxy);
      const rig = { key, group, proxy, model: null, mixer: null, acts: null, cur: null, head: null, hips: null,
                    ready: false, height: opts.height, idle: opts.idle || null, floor: opts.y || 0,
                    headRest: null, headWrote: null, nod: 0, nodT: 0, lookYaw: 0, lookPitch: 0 };
      rig.play = (name, ts = 1, fade = 0.34, once = false, at) => {
        if (!rig.mixer || !rig.acts || !rig.acts[name]) return false;
        if (rig.cur === name && at === undefined) { rig.acts[name].setEffectiveTimeScale(ts); return true; }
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
        if (opts.recolor) opts.recolor(g);
        group.add(g); rig.model = g;
        if (gltf.animations && gltf.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          /* v17.4: `anims` names a second file of takes for this rig (no mesh,
             bound to the clone by bone name — the motheranim precedent) */
          if (opts.anims) parseOnce(opts.anims).then(a => {
            if (!alive || !rig.mixer) return;
            for (const clip of a.animations || []) if (!rig.acts[clip.name]) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          }).catch(err => { console.warn(opts.anims + ' failed to load', err); ctx.loadFail && ctx.loadFail(opts.anims, err); });
          const sizeOn = opts.sizeOn || opts.idle;
          if (sizeOn && rig.acts[sizeOn]) { rig.play(sizeOn, 1, 0, false, opts.sizeAt ?? opts.at); rig.mixer.update(0.001); }
        }
        g.updateMatrixWorld(true);
        let lo = Infinity, hi = -Infinity, crown = false;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(_v); lo = Math.min(lo, _v.y); hi = Math.max(hi, _v.y);
          if (/HeadTop_End/.test(o.name)) crown = true;
          if (HEAD_RE.test(o.name) && !rig.head) rig.head = o;
          if (/Hips$/.test(o.name) && !rig.hips) rig.hips = o;
        });
        if (isFinite(lo) && hi > lo) {
          const span = (hi - lo) / (crown ? 1 : 0.935);
          g.scale.setScalar(opts.height / span); g.updateMatrixWorld(true);
          g.position.y += -(lowestBone(g) - group.position.y);
        }
        if (rig.acts && opts.idle && opts.sizeOn && opts.sizeOn !== opts.idle) {
          rig.play(opts.idle, opts.rate || 1, 0, false, opts.at);
          rig.mixer.update(0.0001); g.updateMatrixWorld(true);
          const lo3 = lowestBone(g);
          if (isFinite(lo3)) g.position.y += -(lo3 - group.position.y);
        }
        if (opts.then) opts.then(rig);
        g.updateMatrixWorld(true);
        if (!CULL_SPHERE[key] && !rig.culled) skinCull(rig, 1.35, (opts.height || 1.7) * 0.8);
        proxy.visible = false; rig.ready = true; redoShadows();
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      return rig;
    }
    /* THE HEAD, and why it is put back before the mixer runs: three.js's
       PropertyMixer writes a bone only when the value differs from the one it
       saved, so on a frame where a take holds the head still the mixer leaves
       our offset in place and the next frame's stacks on it (v11.5's spinning
       head). The bone goes back to what the mixer last wrote first. */
    const _q = new THREE.Quaternion(), _e = new THREE.Euler();
    function headPre(rig) { if (rig.head && rig.headWrote) rig.head.quaternion.copy(rig.headWrote); }
    function headPost(rig, wdt) {
      if (!rig.head) return;
      if (!rig.headWrote) rig.headWrote = new THREE.Quaternion();
      rig.headWrote.copy(rig.head.quaternion);
      // a nod while he speaks: a slow emphatic dip, eased in and out
      rig.nodT += wdt;
      const target = rig.nod > 0 ? 1 : 0;
      rig.nodW = (rig.nodW || 0) + (target - (rig.nodW || 0)) * (1 - Math.exp(-wdt * 5));
      if (rig.nod > 0) rig.nod = Math.max(0, rig.nod - wdt);
      const dip = rig.nodW * (0.07 * Math.sin(rig.nodT * 4.2) + 0.05 * Math.sin(rig.nodT * 1.7 + 1));
      if (Math.abs(dip) + Math.abs(rig.lookYaw) + Math.abs(rig.lookPitch) < 1e-4) return;
      _e.set(dip + rig.lookPitch, rig.lookYaw, 0, 'YXZ');
      _q.setFromEuler(_e);
      rig.head.quaternion.multiply(_q);
    }

    /* THE AJARN — the admin tee's rig, SITTING, in a white shirt and white
       trousers. The olive of the tee and the trousers is recoloured on a copy
       of its own texture (every pixel whose hue is the olive's goes to a warm
       white at its own brightness), so the face and the hands are untouched
       and no other admin tee in the game changes. */
    function whiten(g) {
      const seen = new Map();
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const out = mats.map(m => {
          if (seen.has(m)) return seen.get(m);
          const c = m.clone();
          const img = m.map && m.map.image;
          if (img && img.width) {
            try {
              const W = img.width, H = img.height, cv = document.createElement('canvas');
              cv.width = W; cv.height = H;
              const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
              const d = x.getImageData(0, 0, W, H), p = d.data;
              for (let i = 0; i < p.length; i += 4) {
                const r = p[i], gg = p[i + 1], b = p[i + 2];
                const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
                // olive and green: green leads, blue trails, and it is not skin
                if (gg >= r * 0.92 && gg > b * 1.12 && mx - mn > 10) {
                  const L = 0.30 * r + 0.59 * gg + 0.11 * b;
                  const v = Math.min(255, 150 + L * 1.25);
                  p[i] = v; p[i + 1] = v * 0.985; p[i + 2] = v * 0.95;
                }
              }
              x.putImageData(d, 0, 0);
              const t = new THREE.CanvasTexture(cv);
              t.colorSpace = m.map.colorSpace; t.flipY = m.map.flipY; t.wrapS = m.map.wrapS; t.wrapT = m.map.wrapT;
              t.anisotropy = 4; madeTex.push(t);
              c.map = t;
            } catch (err) { console.warn('ajarn recolour failed', err); }
          }
          owned.push({ dispose: () => c.dispose() });
          seen.set(m, c);
          return c;
        });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
    }
    const DAIS_TOP = SALA.floor + DAIS.h;
    const HELP_RY = Math.atan2(MON.x - HELP.x, MON.z - HELP.z);   // at rest he faces across the hall, toward the monk
    /* HE SITS RAISED — on a lacquered block on the dais, so the man in front
       of him looks UP at him when he turns round (CP3: level with the stool,
       the decision opened on the top of his head) */
    const AJ_RISE = 0.38;          // v17.1: the footrest's gilt top (seatOnSkin puts his soles on it)
    /* v16.8: CHAD'S AJARN (tools/prepmonk.mjs, as the monk: his skin weights
       diffused, normals shared across the seams) — tattooed, in white, a
       top-knot and beads. His own takes (Chad's direction): Sitting_Answering_
       Questions while he works on the man before you, the rod in his right
       hand; Sit_Thumbs_Up_Right once when he is done — the slap on the back
       and the blessing; Chair_Sit_Idle_M at rest and when he speaks to you. */
    const AJ_WORK = 'Sitting_Answering_Questions', AJ_BLESS = 'Sit_Thumbs_Up_Right', AJ_REST = 'Chair_Sit_Idle_M';
    const ajarn = mkRig('ajarn', { x: AJ.x, y: DAIS_TOP + AJ_RISE, z: AJ.z, ry: 0, height: 1.68,
                                   sizeOn: 'Walking', sizeAt: 0, idle: AJ_WORK, seated: true,
                                   then: (r) => {
                                     seatOnSkin(r, ajSeat, [AJ_WORK, AJ_BLESS, AJ_REST], () => r.play(AJ_WORK, 1, 0));
                                     r.model.traverse(o => { if (o.isBone && /RightHand(_\d+)?$/.test(o.name) && !r.hand) r.hand = o;
                                                             if (o.isBone && /RightHandMiddle\d/.test(o.name) && !r.tip) r.tip = o; });
                                   } });
    const ajSeat = dais.children.find(c => c.geometry && c.geometry.parameters && c.geometry.parameters.width === 0.62);
    /* v19.1 (Chad: "the red backseat of the sakyant ajahn is colliding into
       the masks behind. just remove this red backseat"): his throne is built
       without its back — the masks hang on the wall right behind him. The
       monk's throne keeps its own. */
    if (ajSeat) ajSeat.userData.noBack = true;
    /* the seat goes under the hips: its top 0.10 below the hip joint, centred
       under it in x and z, in the dais's own frame (both daises: mkDais marks
       the seat with the height it stands on and its cushion) */
    function seatUnder(r, seat) {
      if (!r.hips || !seat) return;
      r.model.updateMatrixWorld(true);
      r.hips.getWorldPosition(_v);
      const local = seat.parent.worldToLocal(_v.clone());
      const top = local.y - 0.10, h = Math.max(0.12, top - (seat.userData.base || 0));
      seat.scale.y = h / seat.geometry.parameters.height;
      seat.position.set(local.x, top - h / 2, local.z);
      if (seat.userData.cushion) seat.userData.cushion.position.set(local.x, top + 0.03, local.z);
      r.seatTop = top;
    }

    /* v16.8 · SEATED ON THE BODY, NOT THE BONES (Chad: "both the monk and
       ajahn sinks into their seats, look at the leg area"). seatUnder puts
       the seat's top 10 cm under the HIP JOINT and the rig is grounded on its
       LOWEST JOINT — right for the stand-ins, wrong for two men in thick
       robes: the underside of a robed thigh hangs well below 10 cm under the
       joint, and a sole is below the toe joint. So for Chad's two, the POSED
       SKIN is measured (the v5.21 law: a rig with a real body is measured from
       its skin): the soles are put on the floor, and the seat's top is put at
       the underside of the thighs, in a box round the hips. */
    const _sv = new THREE.Vector3();
    function skinLow(r, keep) {
      let lo = Infinity;
      r.model.updateMatrixWorld(true);
      r.model.traverse(o => {
        if (!o.isSkinnedMesh) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i += 5) {
          o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld);
          if ((!keep || keep(_sv)) && _sv.y < lo) lo = _sv.y;
        }
      });
      return lo;
    }
    /* v17.1 · THE THRONE, BUILT ROUND HIM (Chad: "the monk is floating and
       his feet cutting into the platform, cant you redesign the chair or
       platform to fit him properly?" — and the same of the Ajarn). Two
       measures were wrong. The seat's height was read from the LOWEST skin
       near his hips, and on a man in a robe that is the cloth hanging
       between his knees — 15 cm under where he actually sits, so the seat
       stood a hand's width under him and he hovered over it. And the
       footrest's gold lip stood 2 cm over the height his soles were put at,
       and was only as deep as a stand-in's feet. Now every take he sits in
       is measured (posed skin, every frame of a few): the soles go on the
       footrest's top; the seat's cushion top is the middle of the takes'
       SEAT (the skin behind the hip joint, where he sits — the
       cushion takes the few centimetres between them, as a cushion does);
       the seat runs from behind him to a hand short of his knees; the
       footrest from behind the seat to past his toes; and a back stands
       just clear of his back. */
    /* each take's recorded seat offset cancelled, weighted by the takes now
       playing (a take not measured counts as no offset — the old behaviour) */
    function rootComp(r) {
      if (!r.rootOff || !r.model || !r.acts) return;
      let wx = 0, wz = 0, ws = 0;
      for (const [name, a] of Object.entries(r.acts)) {
        if (!a.isScheduled()) continue;                    // playing, fading or parked on a frame
        const w = a.getEffectiveWeight(); if (!(w > 0)) continue;
        const o = r.rootOff[name]; ws += w;
        if (o) { wx += o[0] * w; wz += o[1] * w; }
      }
      if (ws <= 0) return;
      /* the offset is in the group's frame; the model is the group's child, so
         its position is in that frame too — scaled by nothing (the model's own
         scale applies below it) */
      r.model.position.x = r.rootBase.x - wx / ws;
      r.model.position.z = r.rootBase.z - wz / ws;
    }
    function seatOnSkin(r, seat, takes, restore) {
      if (!r.hips || !seat) return;
      const U = seat.userData, P = seat.parent;
      const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(r.group.quaternion);
      const sides = new THREE.Vector3(fwd.z, 0, -fwd.x);
      const sample = () => {
        r.model.updateMatrixWorld(true);
        r.hips.getWorldPosition(_v);
        const hx = _v.x, hy = _v.y, hz = _v.z;
        const m = { sole: Infinity, seat: Infinity, toe: -Infinity, side: 0, back: Infinity, hx, hz };
        const pts = [];
        r.model.traverse(o => {
          if (!o.isSkinnedMesh) return;
          o.skeleton.update();
          const n = o.geometry.attributes.position.count;
          for (let i = 0; i < n; i += 6) {
            o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld);
            const dx = _sv.x - hx, dz = _sv.z - hz, along = dx * fwd.x + dz * fwd.z, side = dx * sides.x + dz * sides.z;
            pts.push(_sv.y, along, side);
            if (_sv.y < m.sole) m.sole = _sv.y;
            // where he sits: the skin under and just behind the hip joint
            if (Math.abs(side) < 0.2 && along > -0.22 && along < 0.04 && _sv.y < hy + 0.05 && _sv.y > hy - 0.45 && _sv.y < m.seat) m.seat = _sv.y;
          }
        });
        for (let i = 0; i < pts.length; i += 3) {
          const y = pts[i], along = pts[i + 1], side = pts[i + 2];
          if (y < m.sole + 0.14) { if (along > m.toe) m.toe = along; m.side = Math.max(m.side, Math.abs(side)); }
          if (Math.abs(side) < 0.24 && y > m.seat + 0.14 && y < m.seat + 0.62 && along < m.back) m.back = along;
        }
        return m;
      };
      const all = [], seats = [], hipAt = {};
      const hipLocal = () => { r.model.updateMatrixWorld(true); r.hips.getWorldPosition(_v); return r.group.worldToLocal(_v.clone()); };
      for (const take of (takes || []).filter(t => r.acts && r.acts[t])) {
        const s = []; let hx = 0, hz = 0;
        for (const k of [0, 0.2, 0.4, 0.6, 0.8]) {
          r.play(take, 1, 0, false, k); r.mixer.update(0);
          const hl = hipLocal(); hx += hl.x / 5; hz += hl.z / 5;
          const m = sample(); s.push(m.seat); all.push(m);
        }
        seats.push(s.reduce((a, b) => a + b, 0) / s.length);
        hipAt[take] = [hx, hz];
      }
      if (restore) { r.cur = null; restore(); r.mixer.update(0); }
      const cur = sample(); if (!all.length) { all.push(cur); seats.push(cur.seat); }
      /* v17.1b (Chad: "When the monk speaks, he moves, and causes his legs to
         collide into the seat"): the takes were not recorded in one chair.
         Measured in the group's frame, Sitting_Answering_Questions sits his
         hips 0.30 m further BACK and 0.14 m to one side of where
         Sit_Thumbs_Up_Right sits them (and the Ajarn's Chair_Sit_Idle_M 0.31
         back and 0.17 the other way), so every change of take slid the whole
         man across the throne and his legs through the seat. Each take's
         offset from the take the seat was built on is kept, and rootComp()
         cancels it every frame, weighted by the takes playing — so he sits in
         the same place whatever he is doing, and a crossfade glides nothing. */
      const ref0 = takes && hipAt[takes[0]];                   // the take the seat is built round
      const ref = ref0 ? { x: ref0[0], z: ref0[1] } : hipLocal();
      r.rootOff = {};
      for (const [take, [hx, hz]] of Object.entries(hipAt)) r.rootOff[take] = [hx - ref.x, hz - ref.z];
      r.rootBase = { x: r.model.position.x, z: r.model.position.z };
      // the soles on the footrest he sits over (the group's height IS its top)
      if (isFinite(cur.sole)) {
        const dy = r.group.position.y - cur.sole; r.model.position.y += dy;
        for (const m of all) { m.sole += dy; m.seat += dy; }
        for (let i = 0; i < seats.length; i++) seats[i] += dy;
      }
      const cushTop = (Math.min(...seats) + Math.max(...seats)) / 2;
      const toe = Math.max(...all.map(m => m.toe)), wide = Math.max(...all.map(m => m.side));
      const back = Math.min(...all.map(m => m.back));
      const hx = cur.hx, hz = cur.hz;
      const toL = (along, y) => P.worldToLocal(new THREE.Vector3(hx + fwd.x * along, y, hz + fwd.z * along));
      const base = U.base || 0, CU = 0.08;
      // the seat: from 0.10 behind his back's line to a hand short of his knees
      const knee = Math.max(...all.map(m => m.toe)) - 0.2;
      const s0 = Math.max(isFinite(back) ? back - 0.03 : -0.28, -0.32), s1 = Math.min(0.42, Math.max(0.2, knee - 0.12));
      const top = P.worldToLocal(new THREE.Vector3(hx, cushTop - CU, hz)).y;
      const h = Math.max(0.12, top - base), mid = toL((s0 + s1) / 2, 0);
      const depth = s1 - s0;
      seat.scale.set(1, h / seat.geometry.parameters.height, depth / seat.geometry.parameters.depth);
      seat.position.set(mid.x, base + h / 2, mid.z);
      if (U.seatLip) { U.seatLip.scale.set(1, 1, (depth + 0.02) / U.seatLip.geometry.parameters.depth); U.seatLip.position.set(mid.x, top - 0.012, mid.z); }
      if (U.cushion) {
        U.cushion.scale.set(1, CU / U.cushion.geometry.parameters.height, (depth - 0.02) / U.cushion.geometry.parameters.depth);
        U.cushion.position.set(mid.x, top + CU / 2, mid.z);
      }
      // the footrest: the group's height, under the seat and past his toes
      if (U.riser) {
        const fy = P.worldToLocal(new THREE.Vector3(hx, r.group.position.y, hz)).y;
        const f0 = s0 - 0.04, f1 = Math.max(s1 + 0.1, toe + 0.14), fm = toL((f0 + f1) / 2, 0), W = Math.max(1.0, wide * 2 + 0.16);
        const rh = fy - 0.04 - base;
        U.riser.scale.set(W / 1.0, rh / U.riser.geometry.parameters.height, (f1 - f0) / U.riser.geometry.parameters.depth);
        U.riser.position.set(fm.x, base + rh / 2, fm.z);
        U.riserTop.scale.set((W + 0.04) / 1.04, 1, (f1 - f0 + 0.04) / U.riserTop.geometry.parameters.depth);
        U.riserTop.position.set(fm.x, fy - 0.02, fm.z);
      }
      // the back, just clear of his own
      if (U.back && isFinite(back) && !U.noBack) {
        const bp = toL(s0 - 0.03, 0), bh = 0.6;
        U.back.position.set(bp.x, top + CU + bh / 2 - 0.04, bp.z);
        U.backTop.position.set(bp.x, top + CU + bh - 0.02, bp.z);
        U.back.visible = U.backTop.visible = true;
      }
      r.seatTop = top;
      r.seatInfo = { cushTop: +cushTop.toFixed(3), seats: seats.map(v => +v.toFixed(3)), toe: +toe.toFixed(3), back: +back.toFixed(3), s0: +s0.toFixed(3), s1: +s1.toFixed(3) };
    }

    /* THE MONK (v16.1) — on the dais that was the Ajarn's: the botak recruit,
       shaven-headed, in saffron (every pixel of his clothes recoloured on a
       copy of his own texture, the skin untouched), SITTING STILL: the upright
       frame of his sitting take, parked (v8.0 measured the window: the head
       is over the hips for the first eighth). He does not doze. When he
       blesses, his right arm is lifted and flicks the whisk (monkArm). */
    function saffron(g) {
      const seen = new Map();
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        const out = mats.map(m => {
          if (seen.has(m)) return seen.get(m);
          const c = m.clone();
          const img = m.map && m.map.image;
          if (img && img.width) {
            try {
              const W = img.width, H = img.height, cv = document.createElement('canvas');
              cv.width = W; cv.height = H;
              const x = cv.getContext('2d'); x.drawImage(img, 0, 0);
              const d = x.getImageData(0, 0, W, H), px = d.data;
              for (let i = 0; i < px.length; i += 4) {
                const r = px[i], gg = px[i + 1], b = px[i + 2];
                const L = 0.30 * r + 0.59 * gg + 0.11 * b;
                const warm = r >= gg && gg >= b * 0.85 && r - b > 10;
                /* his hair is a dark warm brown in this atlas (looked at, CP6):
                   a monk's head is shaven, so it goes to the colour of stubble
                   on skin; the lighter warm pixels are his skin and stay */
                if (warm && L < 88) { px[i] = r * 0.4 + 150 * 0.6; px[i + 1] = gg * 0.4 + 112 * 0.6; px[i + 2] = b * 0.4 + 92 * 0.6; continue; }
                if (warm && r > 80 && r - gg < 95) continue;          // skin
                const v = Math.min(1, 0.35 + L / 210);
                px[i] = 222 * v; px[i + 1] = 118 * v; px[i + 2] = 26 * v;
              }
              x.putImageData(d, 0, 0);
              const t = new THREE.CanvasTexture(cv);
              t.colorSpace = m.map.colorSpace; t.flipY = m.map.flipY; t.wrapS = m.map.wrapS; t.wrapT = m.map.wrapT;
              t.anisotropy = 4; madeTex.push(t);
              c.map = t;
            } catch (err) { console.warn('monk recolour failed', err); }
          }
          owned.push({ dispose: () => c.dispose() });
          seen.set(m, c);
          return c;
        });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
    }
    const MD_TOP = SALA.floor + MD.h;
    /* v16.8: CHAD'S MONK (tools/prepmonk.mjs — his skin weights diffused, so
       the robe no longer shears into a staircase under the arms when he
       moves), sized standing on his own Walking take and seated on his own
       chair-sit takes: at rest on the first frame of Sit_Thumbs_Up_Right
       (seated, hands on his knees), `Sitting_Answering_Questions` while he
       talks, the thumbs-up take itself while he blesses (Chad's direction).
       The procedural arm lift is the stand-in's and is not given to him
       (no `arm`); the whisk still rides his right hand through the chant. */
    /* v19.1 (Chad: "The monk's blessing bowl is colliding into his seat
       base"): the bowls were set on the dais at v16.1, beside a 0.62 m seat
       block. Since v17.1 the throne is BUILT ROUND HIM once he lands
       (seatOnSkin) — its red footrest as wide as his knees and as deep as
       his toes, with a gilt top a little wider — and it reached over both
       spots. So the bowls go out to the footrest's own sides, a hand's width
       clear of its gilt edge, on the dais; the whisk's resting place and
       bowlPos follow the silver one. Never nearer in than v16.1 put them. */
    function placeBowl() {
      const R = monkD.seat.userData.riser;
      if (!R || !bowlG || !almsG) return;
      const half = R.scale.x * R.geometry.parameters.width / 2 + 0.02;   // the gilt top is 4 cm wider than the base
      bowlL.x = Math.max(MONL.x + 0.42, R.position.x + half + 0.14 + 0.06);
      bowlG.position.x = bowlL.x;
      almsG.position.x = Math.min(MONL.x - 0.72, R.position.x - half - 0.14 - 0.06);
      const w = mdW(bowlL.x, bowlL.z); bowlPos.set(w.x, bowlPos.y, w.z);
    }
    const MONK_REST = 'Sit_Thumbs_Up_Right', MONK_TALK = 'Sitting_Answering_Questions', MONK_BLESS = 'Sit_Thumbs_Up_Right';
    const monk = mkRig('monk', { x: MON.x, y: MD_TOP + AJ_RISE, z: MON.z, ry: MD.ry, height: 1.68,   // v16.9: facing the hall from the east wall
                                  sizeOn: 'Walking', sizeAt: 0, idle: MONK_REST, at: 0, seated: true,
                                  then: (r) => {
                                    seatOnSkin(r, monkD.seat, [MONK_REST, MONK_TALK], () => r.play(MONK_REST, 1, 0, false, 0));
                                    placeBowl();
                                    r.model.traverse(o => {
                                      if (!o.isBone) return;
                                      if (/RightHand(_\d+)?$/.test(o.name) && !r.hand) r.hand = o;
                                      if (/RightHandMiddle\d/.test(o.name) && !r.tip) r.tip = o;
                                    });
                                  } });
    /* a take for the length of a line, then back to rest. The rest IS the
       thumbs-up take's first frame, so a blessing cannot "go back to rest" by
       switching takes: it is let finish the cycle it is in — the take begins
       and ends on the same seated pose, hands on the knees — and holds. */
    let monkBack = null;
    function monkDo(take, secs) {
      if (!monk.play(take, 1, 0.45)) return;
      if (monkBack) monkBack.cancel = true;
      const tok = monkBack = { cancel: false };
      after(Math.max(0.5, secs), () => {
        if (tok.cancel || monkBack !== tok) return;
        monkBack = null;
        if (take === MONK_REST) { const a = monk.acts[take]; a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
        else monk.play(MONK_REST, 0, 0.6);
      });
    }

    /* THE MAN UNDER THE NEEDLE — v18.7: Chad's Sak Yant customer (was the
       botak recruit), on the yant stool, facing out, with the Ajarn behind
       him. Chad's direction: SIT_DODGE while the yant goes in (the flinch of a
       man in a trance — "is he just acting it out?"), SIT_TO_STAND when he is
       done, WALKING out. His file was prepped like the monk (prepmonk.mjs: the
       auto-rig's blocky weights diffused — the saw-tooth tearing under his
       raised arms is gone — and the normals shared across the seams).
       SEATED ON HIS SKIN (seatOnSkin's law, v16.8): the dodge is sampled at
       several frames and his soles go on the dais, the stool's top under his
       thighs at the lowest the take sits him, his hips over the stool. */
    const C_DODGE = 'Sit_Dodge', C_STAND = 'Sit_to_standTransition_Female_2', C_WALK = 'Walking';
    const C_STRIDE = 1.43;          // m/s his planted foot travels at rate 1 (measured off the walk take, v18.7)
    /* he sits 0.30 m nearer the Ajarn than the player's stool spot: the dodge
       leans him forward, away from the rod, and his feet must land on the dais
       (and its step). The stool goes with him, and back to CUSH when the
       player takes it (putOther), so the player's seat is v18.6's exactly. */
    const C_BACK = 0.30;
    let STOOL_TOP = SALA.floor + DAIS.h + 0.465;
    function skinStats(r, take, ks) {
      const m = { sole: Infinity, seat: Infinity, hx: 0, hz: 0 };
      for (const k of ks) {
        r.play(take, 1, 0, false, k); r.mixer.update(0);
        r.model.updateMatrixWorld(true); r.hips.getWorldPosition(_v);
        const hx = _v.x, hy = _v.y, hz = _v.z; m.hx += hx / ks.length; m.hz += hz / ks.length;
        r.model.traverse(o => {
          if (!o.isSkinnedMesh) return;
          o.skeleton.update();
          const n = o.geometry.attributes.position.count;
          for (let i = 0; i < n; i += 5) {
            o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld);
            if (_sv.y < m.sole) m.sole = _sv.y;
            /* where he sits (he faces +z): the skin under and just behind the hip joint */
            const dx = _sv.x - hx, dz = _sv.z - hz;
            if (Math.abs(dx) < 0.2 && dz > -0.22 && dz < 0.04 && _sv.y < hy + 0.05 && _sv.y > hy - 0.45 && _sv.y < m.seat) m.seat = _sv.y;
          }
        });
      }
      return m;
    }
    const other = mkRig('customer', { x: CUSH.x, y: SALA.floor + DAIS.h, z: CUSH.z, ry: 0, height: 1.72,
                                      sizeOn: C_WALK, sizeAt: 0, idle: C_DODGE, seated: true,
                                      then: (r) => {
                                        r.model.traverse(o => { if (o.isBone && /Spine2$/.test(o.name) && !r.spine) r.spine = o; });
                                        if (!r.hips || !stool || !r.acts || !r.acts[C_DODGE]) return;
                                        const base = SALA.floor + DAIS.h;
                                        /* standing: the stand take's last frame, soles on the dais */
                                        if (r.acts[C_STAND]) {
                                          const st = skinStats(r, C_STAND, [1]);
                                          r.standDy = base - st.sole;
                                        }
                                        const d = skinStats(r, C_DODGE, [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9]);
                                        /* the hips over the stool (the player sits there too), the soles on the dais */
                                        r.group.position.x += CUSH.x - d.hx; r.group.position.z += (CUSH.z - C_BACK) - d.hz;
                                        const dy = base - d.sole; r.model.position.y += dy;
                                        r.seatY = r.model.position.y; r.standY = r.model.position.y - dy + (r.standDy ?? dy);
                                        const top = d.seat + dy, h = Math.max(0.2, top - 0.05 - base);   // the cushion (0.05) tops out at his seat
                                        stool.scale.y = h / 0.42; stool.position.y = base + h / 2;
                                        if (stoolTop) stoolTop.position.y = base + h + 0.025;
                                        STOOL_TOP = base + h + 0.05;
                                        if (r.group.visible) { stool.position.z = CUSH.z - C_BACK; if (stoolTop) stoolTop.position.z = stool.position.z; }
                                        r.seatGroup = { x: r.group.position.x, z: r.group.position.z };
                                        r.seatInfo = { sole: +d.sole.toFixed(3), seat: +(d.seat + dy).toFixed(3), stoolTop: +STOOL_TOP.toFixed(3) };
                                        r.cur = null; r.play(C_DODGE, 1, 0);
                                      } });
    const putOther = (on) => {
      other.group.visible = !!on;
      if (stool) stool.position.z = on ? CUSH.z - C_BACK : CUSH.z;
      if (stoolTop) stoolTop.position.z = stool ? stool.position.z : CUSH.z;
      if (!on) return;
      if (other.seatGroup) other.group.position.set(other.seatGroup.x, SALA.floor + DAIS.h, other.seatGroup.z);
      other.group.rotation.y = 0;
      if (other.model && other.seatY !== undefined) other.model.position.y = other.seatY;
      if (other.acts) other.play(C_DODGE, 1, 0);
    };

    /* v19.1: the man who dozed on the bench (the admin tee, episode 2's army
       shirt) is gone — Chad: "in the ep3 chp1 main temple hall, remove the
       army admin shirt guy". The bench stays. */

    /* THE STALL AUNTIE — v17.4: the pink-shirt woman from the tang-ki's
       audience (Chad: "i dont want to repeat the same granny" — the granny is
       episode 1 chapter 3's auntie), SITTING on a wooden stool behind her
       counter on her own take, turned to the path. Her file carries no
       talking take, so she TALKS on the monk's seated one, retargeted onto
       her rig (`sitwomantalk`, masters/v17.4: tools/retarget.mjs … meshy, then
       talkonly.mjs), and nods with it. The stool is built round her, under her
       hips, once she has landed. */
    const auntie = mkRig('sitwoman', { x: STALL.x - 1.15, y: 0.15, z: STALL.z + 0.2, ry: Math.PI / 2, height: 1.30,
                                       seated: true, idle: 'Armature|Sit_Cross_Legged|baselayer', anims: 'sitwomantalk',
                                       then: (r) => {
                                         if (!r.hips) return;
                                         r.model.updateMatrixWorld(true); r.hips.getWorldPosition(_v);
                                         r.group.worldToLocal(_v);
                                         const top = Math.max(0.3, _v.y - 0.11);
                                         /* she sits 15 cm up (group y) so more of her clears the
                                            counter; the stool's legs reach down to the paving */
                                         const st = new THREE.Group(); st.position.set(_v.x, 0, _v.z); r.group.add(st);
                                         const foot = -r.group.position.y, legH = top - 0.05 - foot;
                                         cyl(0.2, 0.2, 0.05, 0, top - 0.025, 0, matWoodL, 14, st);
                                         for (let k = 0; k < 4; k++) {
                                           const a = k * Math.PI / 2 + Math.PI / 4;
                                           cyl(0.022, 0.022, legH, Math.cos(a) * 0.14, foot + legH / 2, Math.sin(a) * 0.14, matWoodL, 6, st);
                                         }
                                         /* a stretcher between the front legs */
                                         box(0.36, 0.03, 0.03, 0, 0.015, 0.16, matWoodL, st);
                                         st.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
                                       } });
    /* THE MAN BY THE WALKWAY (v16.1; v16.0's assistant, who stood by the
       Ajarn's dais watching the work) — standing at the sala's north-west
       corner, where the walkway leaves it. When the blessing is done he turns
       to the player and tells him where the Ajarn is (helperTick). */
    const assistant = mkRig('standman', { x: HELP.x, y: SALA.floor, z: HELP.z, ry: HELP_RY, height: 1.70,
                                          idle: 'mixamo.com', rate: 0.8 });

    /* v16.8: the SWEEPING MONK is gone (Chad: "remove the sweeping monk from
       the temple to save render costs") — a second skinned man, a broom and a
       per-frame walk, for someone beyond the player's reach. */

    /* v16.4 · PIGEONS on the paving by the path. They peck; walk within 3.2 m
       and the flock goes up with a burst of wings and away over the wall;
       some time later, when he is well away, they come back down. On wall
       time; only in play. */
    const PIG = { x: -3.3, z: 8.0 };                  // (v16.9: out from the new staircase's foot)
    const pigeons = [];
    let pigState = 'ground', pigT = 0;
    {
      const n = LOW ? 5 : 9;
      const grey = new THREE.MeshStandardMaterial({ color: 0x8e939e, roughness: 0.8 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x5e6470, roughness: 0.6, metalness: 0.15 });
      const beakM = new THREE.MeshStandardMaterial({ color: 0x3a3230, roughness: 0.6 });
      const bodyG = new THREE.SphereGeometry(0.09, 10, 8), headG = new THREE.SphereGeometry(0.045, 8, 6);
      const beakG = new THREE.ConeGeometry(0.012, 0.035, 5), tailG = new THREE.ConeGeometry(0.035, 0.1, 4);
      const wingG = new THREE.PlaneGeometry(0.16, 0.08); wingG.translate(0.08, 0, 0);
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group(), a = hash(i, 31) * Math.PI * 2, r = 0.25 + hash(i, 33) * 0.85;
        const home = new THREE.Vector3(PIG.x + Math.cos(a) * r, 0, PIG.z + Math.sin(a) * r);
        g.position.copy(home); g.rotation.y = hash(i, 35) * Math.PI * 2; world.add(g);
        const body = new THREE.Mesh(bodyG, grey); body.scale.set(0.8, 0.75, 1.3); body.position.y = 0.1; g.add(body);
        const head = new THREE.Group(); head.position.set(0, 0.17, 0.1); g.add(head);
        head.add(new THREE.Mesh(headG, dark));
        const bk = new THREE.Mesh(beakG, beakM); bk.rotation.x = Math.PI / 2; bk.position.z = 0.05; head.add(bk);
        const tl = new THREE.Mesh(tailG, dark); tl.rotation.x = -Math.PI / 2 - 0.3; tl.position.set(0, 0.1, -0.15); tl.scale.z = 0.3; g.add(tl);
        const wings = [];
        for (const sd of [-1, 1]) {
          const w = new THREE.Mesh(wingG, new THREE.MeshStandardMaterial({ color: 0x9aa0ab, roughness: 0.8, side: THREE.DoubleSide }));
          w.position.set(sd * 0.04, 0.14, 0); w.rotation.set(0, sd > 0 ? 0 : Math.PI, 0); w.rotation.z = -1.35; g.add(w); wings.push(w);
        }
        g.traverse(o => { if (o.isMesh) o.castShadow = !LOW; });
        pigeons.push({ g, home, head, wings, ph: hash(i, 37) * 10, vel: new THREE.Vector3(), hop: 0 });
      }
    }
    function pigeonTick(wdt, t) {
      const px = yaw.position.x, pz = yaw.position.z, dMe = Math.hypot(px - PIG.x, pz - PIG.z);
      pigT += wdt;
      if (pigState === 'ground') {
        for (const b of pigeons) {
          b.head.rotation.x = Math.max(0, Math.sin(t * 3.1 + b.ph)) * 0.9;              // pecking
          b.hop -= wdt;
          if (b.hop < 0) { b.hop = 1.5 + hash(b.ph, t | 0) * 3; b.g.rotation.y += (hash(b.ph, 7 + (t | 0)) - 0.5) * 1.6; }
          for (const w of b.wings) w.rotation.z = -1.35;
        }
        if (getState() === 'play' && dMe < 3.2) {
          pigState = 'up'; pigT = 0;
          sfxAt('wingflap', PIG.x, PIG.z, 0.9, 2, 16);
          for (const b of pigeons) {
            const ax = b.g.position.x - px, az = b.g.position.z - pz, al = Math.hypot(ax, az) || 1;
            b.vel.set(ax / al * (2.2 + hash(b.ph, 3)), 3.2 + hash(b.ph, 5) * 1.5, az / al * (2.2 + hash(b.ph, 3)) - 1.2);
            b.g.rotation.y = Math.atan2(b.vel.x, b.vel.z);
          }
        }
      } else if (pigState === 'up') {
        for (const b of pigeons) {
          b.vel.y += wdt * 0.8;
          b.g.position.addScaledVector(b.vel, wdt);
          const f = Math.sin(t * 34 + b.ph); for (const [i, w] of b.wings.entries()) w.rotation.z = (i ? -1 : 1) * 0 + f * 0.9 * (i ? 1 : -1);
          b.head.rotation.x = 0;
        }
        if (pigT > 4.5) { pigState = 'away'; pigT = 0; for (const b of pigeons) b.g.visible = false; }
      } else if (pigState === 'away') {
        if (pigT > 22 && dMe > 8) {
          pigState = 'down'; pigT = 0;
          for (const b of pigeons) { b.g.visible = true; b.g.position.set(b.home.x - 3, 7, b.home.z + 4); b.g.rotation.y = Math.atan2(3, -4); }
        }
      } else if (pigState === 'down') {
        const k = Math.min(1, pigT / 3.0), e = 1 - (1 - k) * (1 - k);
        for (const b of pigeons) {
          b.g.position.set(b.home.x - 3 * (1 - e), 7 * (1 - e), b.home.z + 4 * (1 - e));
          const f = Math.sin(t * 30 + b.ph) * (1 - k); for (const [i, w] of b.wings.entries()) w.rotation.z = k > 0.95 ? -1.35 : f * 0.9 * (i ? 1 : -1);
        }
        if (k >= 1) { pigState = 'ground'; pigT = 0; }
      }
    }
    function pigeonReset() {
      pigState = 'ground'; pigT = 0;
      for (const b of pigeons) { b.g.visible = true; b.g.position.copy(b.home); for (const w of b.wings) w.rotation.z = -1.35; }
    }

    /* v16.4 · THE EAVE BELLS' sound: a tinkle from the nearest stretch of eave
       every few seconds while he is near the sala (a one-shot — wind chimes
       ring when the wind moves, not in a loop) */
    let bellNext = 2;
    function bellSoundTick(wdt) {
      if (getState() !== 'play') return;
      bellNext -= wdt;
      if (bellNext > 0) return;
      bellNext = 3.5 + Math.random() * 5;
      let best = null, bd = 1e9;
      for (const h of bellHang) { const d = Math.hypot(h.x - yaw.position.x, h.z - yaw.position.z); if (d < bd) { bd = d; best = h; } }
      if (best) sfxAt('eavebells', best.x, best.z, 0.55, 3, 20, 0.9 + Math.random() * 0.2);
    }

    /* THE TRAY IN HIS HANDS: the offering set, carried low in front of him
       from the stall to the Ajarn. It lives on the camera, like chapter 1's
       note, and only in play. */
    const handTray = mkTray(m => m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.renderOrder = 2; } }));
    /* carried low and to the left, the hand beside it: at 1.15x and 0.62 m it
       filled the lower half of the frame (CP3). v18.8: the sangkathan set is a
       bucket, taller than the tray, so it is held lower and nearly upright (a
       tray tilted 0.62 to show its flowers; a bucket tilted so looks spilt).
       Chad: "needs to be slightly bigger, and bring it downwards by abit so
       that it doesn't look like its floating in mid air" — x0.85, its base
       below the frame's bottom edge, carried rather than hovering */
    handTray.scale.setScalar(0.85);
    handTray.position.set(-0.17, -0.58, -0.72); handTray.rotation.set(0.22, 0.3, 0);
    handTray.traverse(o => { if (o.isMesh) { o.castShadow = false; o.renderOrder = 2; } });
    handTray.visible = false;
    camera.add(handTray); owned.push(handTray);
    const myTray = mkTray(); myTray.position.set(0.9, 0, -0.1); myTray.visible = false; offerPile.add(myTray);

