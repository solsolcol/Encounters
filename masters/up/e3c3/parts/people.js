    /* ============================================== THE PEOPLE
       Stand-ins until Chad's models land (docs/V21.0-E3C3-PLAN.md §3, each a
       one-line swap). One parse per asset, every rig a clone. A STANDING rig
       is sized on its own idle (the v5.05 law); a SEATED one on its seated
       take, its plastic stool then put under its measured hips (the seat is
       ours, the hip height is the take's); a KNEELING one sized on its bind
       pose and grounded on its posed skin (e3c2's congregation). Culling
       spheres from the posed skin (v18.5 / v19.1). */
    const _v = new THREE.Vector3(), _cv = new THREE.Vector3(), _cm = new THREE.Matrix4();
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
        o.frustumCulled = true;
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
    function skinLow(g) {
      let lo = Infinity;
      g.updateMatrixWorld(true);
      g.traverse(o => {
        if (!o.isSkinnedMesh) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i += 5) { o.getVertexPosition(i, _cv); _cv.applyMatrix4(o.matrixWorld); if (_cv.y < lo) lo = _cv.y; }
      });
      return lo;
    }
    /* a red or blue plastic stool, its top at `top` (group-local) */
    function plasticStool(parent, x, z, top, color) {
      const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.45 });
      owned.push({ dispose: () => m.dispose() });
      cyl(0.17, 0.15, 0.03, 0, top - 0.015, 0, m, 20, g);
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4;
        const l = cyl(0.018, 0.024, top - 0.03, Math.cos(a) * 0.13, (top - 0.03) / 2, Math.sin(a) * 0.13, m, 6, g);
        l.rotation.z = Math.cos(a) * 0.08; l.rotation.x = -Math.sin(a) * 0.08; }
      return g;
    }
    const rigs = [];
    const kopiRigs = [];            // v21.14: the kopitiam's three, across the road from the shrine
    const HIM3 = { r: null, d1: 0 }; const mallCars = [], mallWalkers = [], mallSitters = [];   // v21.15: the film's street — its traffic, its two walking, its two sitting
    function mkRig(key, opts) {
      const parent = opts.parent || shopG;
      const group = new THREE.Group();
      group.position.set(opts.x, opts.y || 0, opts.z); group.rotation.y = opts.ry || 0;
      parent.add(group);
      const ph = opts.seated ? 1.1 : opts.kneel ? 0.95 : opts.height;
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, Math.max(0.1, ph - 0.4), 4, 8), matProxy);
      /* (v21.16: never drawn — until the model lands, and for good if it never does, the place is empty: a capsule
         stood there before, a block of a person, and Chad's rule is no block figures anywhere) */
      proxy.position.y = ph / 2 + 0.05; proxy.castShadow = false; proxy.visible = false; group.add(proxy);
      const rig = { key, group, proxy, model: null, mixer: null, acts: null, cur: null, head: null, hips: null,
                    ready: false, height: opts.height, idle: opts.idle || null, floor: opts.y || 0,
                    headWrote: null, nod: 0, nodT: 0, nodW: 0, lookYaw: 0, lookPitch: 0, look: opts.look || 0, lookK: 0,
                    talkUntil: 0, stool: null, opts };
      rig.play = (name, ts = 1, fade = 0.34, once = false, at) => {
        if (!rig.mixer || !rig.acts || !rig.acts[name]) return false;
        /* asked to RUN the take already current: it runs. A take parked by
           the sizing (or by an earlier `at`) is paused, and keeping that
           pause left the owner's staff, the shrine's wife and father and
           the auntie's prayer standing as statues (the v21.0 review) */
        if (rig.cur === name && at === undefined && rig.acts[name].isScheduled()) {
          const a = rig.acts[name]; a.paused = false; a.setEffectiveTimeScale(ts); return true; }
        /* (a split talk still on — splitPlay — goes with whatever is asked for next) */
        if (rig.splitOn && rig.splitOn.size) { for (const k of rig.splitOn) if (k !== name && rig.acts[k]) rig.acts[k].fadeOut(fade > 0 ? fade : 0.01); rig.splitOn.clear(); }
        const nx = rig.acts[name], old = rig.cur && rig.cur !== name && rig.acts[rig.cur];
        nx.reset(); nx.setEffectiveTimeScale(ts); nx.setEffectiveWeight(1);
        nx.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
        nx.clampWhenFinished = once;
        /* (an update here runs outside peopleTick's head/spine/arm bracket: the take's new pose is written, the next
           frame's pre-pass then put back LAST frame's capture, and a parked take — whose values no longer change —
           was never written again: the youth's head stayed 33° wrong for 21 s of the trance film. So the bracket is
           kept here too — the v11.5 law from the other side, the v21.1 review) */
        const mixNow = (dt) => { headPre(rig); spinePre(rig); armsPre(rig); rig.mixer.update(dt); recapture(rig); };
        if (at !== undefined) {
          nx.play(); nx.time = nx.getClip().duration * at; nx.paused = true;
          for (const a of Object.values(rig.acts)) if (a !== nx) a.stop();
          mixNow(0);
        } else if (fade > 0) {
          nx.paused = false; nx.fadeIn(fade).play();
          if (old) old.fadeOut(fade);
        } else {
          nx.paused = false; nx.play();
          for (const a of Object.values(rig.acts)) if (a !== nx) a.stop();
          mixNow(0.0001);
        }
        rig.cur = name;
        return true;
      };
      parseOnce(key).then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false;
          /* v21.32: a Meshy scan (opts.noMip — Chad's owner) packs black cloth flush against white in its atlas, and
             every shrunken copy of the sheet lays white specks along the trousers' seams: its colour draws without
             mipmaps, e3c2's v19.8 law (zavNoMip, v5.11); the normal map keeps its own */
          if (opts.noMip) for (const mm of [].concat(o.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } } });
        group.add(g); rig.model = g;
        g.traverse(o => {
          if (!o.isBone) return;
          if (HEAD_RE.test(o.name) && !rig.head) rig.head = o;
          if (/Hips(_\d+)?$/.test(o.name) && !rig.hips) rig.hips = o;
          if (/RightHand(_\d+)?$/.test(o.name) && !rig.handR) rig.handR = o;
          if (/LeftHand(_\d+)?$/.test(o.name) && !rig.handL) rig.handL = o;
        });
        /* the spine by HIERARCHY, lowest first (e3c2's v19.2: by name the
           Meshy rigs give their chest the bow's big share) */
        { const s0 = rig.hips && rig.hips.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          const s1 = s0 && s0.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          rig.spine = [s0, s1].filter(Boolean); }
        if (gltf.animations && gltf.animations.length) {
          rig.mixer = new THREE.AnimationMixer(g);
          rig.acts = {};
          for (const clip of gltf.animations) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          owned.push({ dispose: () => rig.mixer && rig.mixer.stopAllAction() });
          /* takes from other files, bound by bone name (e3c1's v17.4; a list here) */
          for (const ak of [].concat(opts.anims || [])) parseOnce(ak).then(a => {
            if (!alive || !rig.mixer) return;
            for (const clip of a.animations || []) if (!rig.acts[clip.name]) rig.acts[clip.name] = rig.mixer.clipAction(clip);
          }).catch(err => { console.warn(ak + ' failed to load', err); ctx.loadFail && ctx.loadFail(ak, err); });
        }
        // size: on the bind pose (a kneeler), else on its own take
        const sizeOn = opts.kneel ? null : (opts.sizeOn || opts.idle);
        if (sizeOn && rig.acts && rig.acts[sizeOn]) { rig.play(sizeOn, 1, 0, false, opts.sizeAt ?? opts.at ?? 0); rig.mixer.update(0.001); }
        g.updateMatrixWorld(true);
        let lo = Infinity, hi = -Infinity, crown = false;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(_v); lo = Math.min(lo, _v.y); hi = Math.max(hi, _v.y);
          if (/HeadTop_End|head_end/.test(o.name)) crown = true;
        });
        if (isFinite(lo) && hi > lo) {
          const span = (hi - lo) / (crown ? 1 : 0.935);
          g.scale.multiplyScalar(opts.height / span); g.updateMatrixWorld(true);
        }
        if (rig.acts && opts.idle && rig.acts[opts.idle]) {
          if (opts.at !== undefined) rig.play(opts.idle, 1, 0, false, opts.at);
          else rig.play(opts.idle, opts.rate || 1, 0);
          rig.mixer.update(0.0001);
        }
        g.updateMatrixWorld(true);
        if (opts.kneel) {
          const sl = skinLow(g);
          if (isFinite(sl)) g.position.y += group.position.y - 0.004 - sl;
        } else {
          const lb = lowestBone(g);
          if (isFinite(lb)) g.position.y += group.position.y - lb + (opts.footLift ?? 0.02);
        }
        g.updateMatrixWorld(true);
        rig.baseY = g.position.y; rig.yOff = 0; rig.yTo = 0;
        if (opts.seated && rig.hips) {
          rig.hips.getWorldPosition(_v);
          const local = group.worldToLocal(_v.clone());
          rig.stool = plasticStool(group, local.x, local.z - 0.02, Math.max(0.3, local.y - 0.1), opts.stool || 0xc8261c);
        }
        if (opts.then) opts.then(rig);
        g.updateMatrixWorld(true);
        skinCull(rig, 1.35, (opts.height || 1.7) * 0.8);
        proxy.visible = false; rig.ready = true; redoShadows();
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); rig.ready = true; });
      rigs.push(rig);
      return rig;
    }
    /* THE HEAD (e3c1's law): put back what the mixer last wrote before it
       runs again, so a turn never stacks on the frame a take holds still */
    const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _hp = new THREE.Vector3(), _cp = new THREE.Vector3();
    function headPre(rig) { if (rig.head && rig.headWrote) rig.head.quaternion.copy(rig.headWrote); }
    /* what a take wrote OUTSIDE peopleTick is what the next frame's pre-pass puts back (rig.play, seatMedium) */
    function recapture(r) {
      if (r.head && r.headWrote) r.headWrote.copy(r.head.quaternion);
      if (r.spine && r.spineWrote) r.spine.forEach((b, i) => r.spineWrote[i].copy(b.quaternion));
      if (r.armBones && r.armWrote) r.armBones.forEach((b, i) => r.armWrote[i].copy(b.quaternion));
    }
    function headPost(rig, wdt) {
      if (!rig.head) return;
      if (!rig.headWrote) rig.headWrote = new THREE.Quaternion();
      rig.headWrote.copy(rig.head.quaternion);
      // the look: toward the lens, within a neck's reach, eased
      let ty = 0, tp = 0;
      if (rig.look > 0 && rig.group.visible) {
        rig.head.getWorldPosition(_hp);
        if (rig.lookAt) _cp.set(rig.lookAt.x, rig.lookAt.y, rig.lookAt.z); else camera.getWorldPosition(_cp);
        const dx = _cp.x - _hp.x, dz = _cp.z - _hp.z, dy = _cp.y - _hp.y;
        const fwd = rig.group.rotation.y, a = Math.atan2(dx, dz) - fwd;
        const yawTo = Math.atan2(Math.sin(a), Math.cos(a));
        if (Math.abs(yawTo) < 1.6 && Math.hypot(dx, dz) < 7) { ty = THREE.MathUtils.clamp(yawTo, -1.0, 1.0); tp = THREE.MathUtils.clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.4, 0.35); }
      }
      const k = 1 - Math.exp(-wdt * 3.0);
      rig.lookYaw += (ty * rig.look - rig.lookYaw) * k; rig.lookPitch += (tp * rig.look - rig.lookPitch) * k;
      rig.nodT += wdt;
      const target = rig.nod > 0 ? 1 : 0;
      rig.nodW += (target - rig.nodW) * (1 - Math.exp(-wdt * 5));
      if (rig.nod > 0) rig.nod = Math.max(0, rig.nod - wdt);
      const dip = rig.nodW * (0.06 * Math.sin(rig.nodT * 4.2) + 0.04 * Math.sin(rig.nodT * 1.7 + 1));
      if (Math.abs(dip) + Math.abs(rig.lookYaw) + Math.abs(rig.lookPitch) < 1e-4) return;
      _e.set(dip + rig.lookPitch, rig.lookYaw, 0, 'YXZ');
      _q.setFromEuler(_e);
      rig.head.quaternion.multiply(_q);
    }
    /* a line said with the talking take under it, then back to rest — on
       WALL time, so a line said under a splash ends when its words do; a man
       sitting (or walking) only nods, since the talking take stands him up */
    function talk(rig, secs, take = 'Talk_with_Hands_Open') {
      if (!rig) return;
      if (rig.sitting || rig.path || !rig.acts || !rig.acts[take]) { rig.nod = secs; return; }
      if (rig.opts.splitTalk && rig.acts[rig.idle]) {               // made when first asked: the talk's file lands after the model
        if (!rig.acts[take + '^up']) splitTake(rig, take, false, '^up');
        if (!rig.acts[rig.idle + '^low']) splitTake(rig, rig.idle, true, '^low');
      }
      if (rig.acts[take + '^up'] && rig.acts[rig.idle + '^low']) splitPlay(rig, take, 0.3);
      else rig.play(take, 1, 0.3);
      rig.talkUntil = performance.now() / 1000 + secs;
    }
    /* v21.1: a talking take on a SEATED body, under its own legs — the
       medium's ^up/^low split given to anyone who carries it. The wife talks
       on the monk's seated take retargeted onto her, and that take uncrosses
       her legs and puts both toes 11–12 cm through the tiles for her whole
       line (FK over the shipped files): her legs stay on her own sitting
       take, the talk is laid over her upper body only. The legs' tracks hand
       over to themselves (the idle and its ^low in step), so they never move. */
    function splitPlay(r, name, fade) {
      const on = r.splitOn || (r.splitOn = new Set());
      const idle = r.acts[r.idle];
      const want = name === r.idle ? [r.idle] : [r.idle + '^low', name + '^up'];
      const sync = on.has(r.idle + '^low') ? r.acts[r.idle + '^low'].time : (idle && idle.isRunning() ? idle.time : 0);
      if (r.cur && !on.has(r.cur) && !want.includes(r.cur) && r.acts[r.cur]) r.acts[r.cur].fadeOut(fade);
      for (const k of [...on]) if (!want.includes(k)) { r.acts[k].fadeOut(fade); on.delete(k); }
      for (const k of want) {
        const a = r.acts[k]; if (!a || on.has(k)) continue;
        a.reset(); a.setEffectiveTimeScale(1); a.setEffectiveWeight(1);
        if (k === r.idle || k === r.idle + '^low') a.time = sync;
        a.play(); if (fade > 0) a.fadeIn(fade);
        on.add(k);
      }
      if (name === r.idle) on.clear();
      r.cur = name === r.idle ? r.idle : name + '^up';
    }
    let shadowAt = 0;
    function peopleTick(wdt) {
      const now = performance.now() / 1000;
      let moving = false;
      const inB = shrPeople.visible;
      for (const r of rigs) {
        if (!r.group.visible || (r.opts.parent === shrPeople) !== inB) continue;
        if (r.path) { walkTick(r, wdt); moving = true; }
        rigTurn(r, wdt);
        if (r.model && r.baseY !== undefined && r.yOff !== r.yTo) {
          r.yOff += (r.yTo - r.yOff) * (1 - Math.exp(-wdt * 5));
          if (Math.abs(r.yTo - r.yOff) < 0.002) r.yOff = r.yTo;
          r.model.position.y = r.baseY + r.yOff;
        }
        if (!r.mixer) continue;
        if (r.talkUntil && now > r.talkUntil) { r.talkUntil = 0; if (r.idle && !r.path) { if (r.splitOn && r.splitOn.size) splitPlay(r, r.idle, 0.4); else r.play(r.idle, r.opts.rate || 1, 0.4); } }
        if (r === medium) medRestTick(wdt);
        headPre(r); spinePre(r); armsPre(r); recoilPre(r);
        r.mixer.update(wdt);
        if (r.rootOff) rootComp(r);
        spinePost(r); armsPost(r); recoilPost(r); headPost(r, wdt);
        if (r.bow > 0.001 || r.recoil > 0.001) moving = true;
      }
      if (inB) toolsTick();                       // the sword and the bell, after his take has posed his hands
      if (inB) talTick(wdt);                      // v21.30: the talisman in the endings, after his hand is posed
      if (inB) kopiTick(now);                     // v21.14: the kopitiam's two, talking across their tables
      if (!inB) { passerTick(wdt); phoneTick(); monkTick(wdt); }
      /* the shadow maps are drawn on demand (v2.x): while someone walks or
         bows, a few times a second (e3c2's v18.5), desktop only */
      if (!LOW && moving && now - shadowAt > 0.25) { shadowAt = now; redoShadows(); }
    }
    /* THE KOPITIAM'S TWO (v21.14): the uncle at the middle table and the young man at the next talk across them —
       each turned toward the other as far as a neck goes (headPost's look, at a fixed point: the other's head), the
       one speaking nodding, the turn passing every few seconds on the WALL clock, since ending C (a film) is a look
       at them. The auntie at the first table sits over her kopi; the other two are behind her shoulder. */
    let kopiTalkAt = 0, kopiWho = 0;
    function kopiTick(now) {
      const a = kopiRigs[1], b = kopiRigs[2];
      if (!a || !b || !a.ready || !b.ready || !a.head || !b.head) return;
      if (!a.lookAt) { a.lookAt = b.head.getWorldPosition(new THREE.Vector3()); b.lookAt = a.head.getWorldPosition(new THREE.Vector3()); a.look = b.look = 0.85; }
      if (now >= kopiTalkAt) { kopiWho ^= 1; const t = kopiWho ? b : a; t.nod = 2.2; t.nodT = 0; kopiTalkAt = now + (kopiWho ? 3.4 : 4.6); }
    }
    /* THE BOW (the krap) on a kneeler: about the rig's own right axis, laid
       on what the take wrote and put back before it writes again (the v11.5
       law — a take that holds still is not rewritten, and a bow would stack) */
    const _ax = new THREE.Vector3(), _ax2 = new THREE.Vector3(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();
    /* THE STAND-INS' SHOULDERS: the owner and the staff man play takes
       retargeted onto them from another rig, and those carry the source's
       shoulders a little shrugged and its arms ~14° out (measured: upper arm
       13.9° / 14.7° off the body's down) — a mannequin at the counter. Each
       shoulder and upper arm is turned toward the body's down by a few degrees
       after the mixer (and put back before it runs again, the v11.5 law),
       weighted off whenever the scan's OWN seated take is playing. */
    const _amA = new THREE.Vector3(), _amB = new THREE.Vector3(), _amD = new THREE.Vector3(), _amQ = new THREE.Quaternion(), _amP = new THREE.Quaternion();
    function armsPre(r) { if (r.armWrote) r.armBones.forEach((b, i) => b.quaternion.copy(r.armWrote[i])); }
    function armsPost(r) {
      const F = r.opts.armFix; if (!F || !r.model || !r.hips || !r.acts) return;
      if (!r.armBones) {
        const find = (re) => { let o = null; r.model.traverse(b => { if (!o && b.isBone && re.test(b.name)) o = b; }); return o; };
        r.armBones = [find(/LeftShoulder(_\d+)?$/), find(/RightShoulder(_\d+)?$/), find(/LeftArm(_\d+)?$/), find(/RightArm(_\d+)?$/)];
        r.armNeck = find(/Neck(_\d+)?$/);
        if (r.armBones.some(b => !b) || !r.armNeck) { r.opts.armFix = null; r.armBones = null; return; }
        r.armWrote = r.armBones.map(b => b.quaternion.clone());
      }
      r.armBones.forEach((b, i) => r.armWrote[i].copy(b.quaternion));
      const own = r.acts[SIT_W], w = 1 - (own && own.isScheduled() ? own.getEffectiveWeight() : 0);
      if (w < 0.01) return;
      r.model.updateMatrixWorld(true);
      r.hips.getWorldPosition(_amA); r.armNeck.getWorldPosition(_amB); _amD.subVectors(_amA, _amB).normalize();   // the body's own down
      r.armBones.forEach((b, i) => {
        const ch = b.children.find(c => c.isBone); if (!ch) return;
        b.getWorldPosition(_amA); ch.getWorldPosition(_amB);
        _amB.sub(_amA).normalize(); _amA.crossVectors(_amB, _amD);
        if (_amA.lengthSq() < 1e-8) return;
        _amA.normalize(); b.parent.getWorldQuaternion(_amP); _amA.applyQuaternion(_amP.invert());
        b.quaternion.premultiply(_amQ.setFromAxisAngle(_amA, THREE.MathUtils.degToRad(i < 2 ? F.sh : F.arm) * w));
        b.updateMatrixWorld(true);
      });
    }
    function spinePre(r) { if (r.spineWrote && r.spine) r.spine.forEach((b, i) => b.quaternion.copy(r.spineWrote[i])); }
    /* v21.8 · TAKEN ABACK (Chad: "The medium upon seeing it, should appear shocked and taken aback, before he stands
       up to respond with his deity tongue"): none of his takes starts, so it is laid on after the mixer and put back
       before it writes again (the v11.5 law) — the trunk thrown back (spinePost, his `recoil`), and both upper arms
       swung up before him with the forearms bent up, palms out: each bone turned, by `recoil`, from where the take
       has it toward where a startled man's goes, measured in the world (his forward and his left from his facing) */
    const _rcA = new THREE.Vector3(), _rcB = new THREE.Vector3(), _rcT = new THREE.Vector3(), _rcQ = new THREE.Quaternion(),
          _rcP = new THREE.Quaternion(), _rcL = new THREE.Quaternion(), _rcI = new THREE.Quaternion();
    /* v21.9 · A LITTLE (Chad: "The medium should be taken aback a little, but not look like he entirely collapsed
       backwards. Also, his collapse backwards made him collide into the seat"). Measured in his chair's own frame
       (dbg-e3c3recoil2): at rest his back sits ~1 cm off the chair's back, and v21.8's 0.42 rad of lean drove his
       shoulder blades 6–10 cm and his neck 21 cm into it. So the trunk may lean back `lean` (2.6°) and no more, and
       the startle is the rest of him: his shoulders jump (`sh`), his elbows come forward and his forearms up before
       his chest, palms out — `arms` of the way to where a startled man's go (`upper`, `fore`: out, forward, up).
       Chosen from three photographed at the peak (hands by the face read as a collapse, hands half-raised as
       covering his face). A probe may change these live (stage.film.RECOIL) */
    const RECOIL = { lean: 0.045, arms: 0.85, sh: 0.2, upper: [0.3, 0.55, -0.75], fore: [0.15, 0.75, 0.6] };
    function recoilPre(r) { if (r.rcWrote) r.rcBones.forEach((b, i) => b.quaternion.copy(r.rcWrote[i])); }
    function recoilPost(r) {
      if (!r.model || (!r.rcBones && !(r.recoil > 0.001))) return;
      if (!r.rcBones) {
        const find = (re) => { let o = null; r.model.traverse(b => { if (!o && b.isBone && re.test(b.name)) o = b; }); return o; };
        /* (parents first — each is turned from where its parent has just put it: the shoulders, the upper arms, the
           forearms) */
        r.rcBones = [find(/LeftShoulder(_\d+)?$/), find(/RightShoulder(_\d+)?$/), find(/LeftArm(_\d+)?$/), find(/RightArm(_\d+)?$/),
                     find(/LeftForeArm(_\d+)?$/), find(/RightForeArm(_\d+)?$/)];
        if (r.rcBones.some(b => !b)) r.rcBones = [];
        r.rcWrote = r.rcBones.map(b => b.quaternion.clone());
      }
      r.rcBones.forEach((b, i) => r.rcWrote[i].copy(b.quaternion));
      const w = r.recoil || 0; if (w < 0.001 || !r.rcBones.length) return;
      const ry = r.group.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);   // his forward; his left is (fz, 0, -fx)
      r.model.updateMatrixWorld(true);
      r.rcBones.forEach((b, i) => {
        const ch = b.children.find(c => c.isBone); if (!ch) return;
        b.getWorldPosition(_rcA); ch.getWorldPosition(_rcB); _rcB.sub(_rcA).normalize();
        let k = w * RECOIL.arms;
        if (i < 2) { _rcT.copy(_rcB); _rcT.y += RECOIL.sh; _rcT.normalize(); k = w; }        // the shoulders: up, from where the take has them
        else {
          const side = i % 2 ? -1 : 1, [out, fwd, up] = i < 4 ? RECOIL.upper : RECOIL.fore;
          _rcT.set(fz * side * out + fx * fwd, up, -fx * side * out + fz * fwd).normalize();
        }
        _rcQ.setFromUnitVectors(_rcB, _rcT).slerp(_rcI, 1 - k);
        b.parent.getWorldQuaternion(_rcP);
        _rcL.copy(_rcP).invert().multiply(_rcQ).multiply(_rcP);
        b.quaternion.premultiply(_rcL);
        b.updateMatrixWorld(true);
      });
    }
    function spinePost(r) {
      if (!r.spine || !r.spine.length) return;
      if (!r.spineWrote) r.spineWrote = r.spine.map(b => b.quaternion.clone());
      else r.spine.forEach((b, i) => r.spineWrote[i].copy(b.quaternion));
      const bow = (r.bow || 0) - RECOIL.lean * (r.recoil || 0);   // (a recoil leans the trunk BACK — the medium, taken aback: v21.9, a little)
      if (Math.abs(bow) < 0.001) return;
      const ry = r.group.rotation.y;
      _ax.set(Math.cos(ry), 0, -Math.sin(ry));
      r.spine.forEach((b, i) => {
        b.parent.getWorldQuaternion(_q2);
        _ax2.copy(_ax).applyQuaternion(_q2.invert());
        b.quaternion.premultiply(_q3.setFromAxisAngle(_ax2, bow * (i === 0 ? 0.62 : 0.38)));
      });
    }
    /* WALKING THE CAST: a rig on a path, its walk take at the rate the ground
       covered asks for (v9.3 — the take's own speed, ~1.38 m/s for a 1.75 m
       man, so it never glides), the body turning toward where it goes on an
       ease (a corner is WALKED, v5.07); at the end it turns to `face` and
       `then` decides what it does. A path obeys no collision (v5.03): every
       one below is laid clear of the counters, the mats' people and the
       altar's bowls, and was walked in the photographs. */
    const WALK_NAT = 1.38 / 1.75;
    function walkTo(r, pts, o = {}) {
      if (!r) return;
      r.path = { pts: pts.map(q => ({ x: q.x, z: q.z })), i: 0, v: o.v || 0.95, face: o.face, then: o.then || null };
      r.talkUntil = 0; r.turnTo = null; r.look = 0;
      /* (a seated rig is sized on its seated span, and that span is not its standing height: the stride ran 16–36 %
         fast and the feet skated — standH is its height on its own walk, walkDy the walk's toes on the floor; FK over
         the shipped files, the v21.1 review) */
      if (r.acts && r.acts.Walking) r.play('Walking', (o.v || 0.95) / (WALK_NAT * (r.opts.standH || r.height || 1.7)), 0.35);
      if (r.opts.walkDy) r.yTo = r.opts.walkDy;
    }
    function walkTick(r, wdt) {
      const P = r.path, g = r.group, tgt = P.pts[P.i];
      const dx = tgt.x - g.position.x, dz = tgt.z - g.position.z, d = Math.hypot(dx, dz), step = P.v * wdt;
      if (d <= step) {
        g.position.x = tgt.x; g.position.z = tgt.z;
        if (++P.i < P.pts.length) return;
        r.path = null;
        if (P.face !== undefined) r.turnTo = P.face;
        if (P.then) P.then(r);
        else if (r.idle && r.acts && r.acts[r.idle]) r.play(r.idle, r.opts.rate || 1, 0.4);
        if (!r.path && r.cur === 'Walking' && r.idle && r.acts && r.acts[r.idle]) r.play(r.idle, r.opts.rate || 1, 0.4);
        return;
      }
      g.position.x += dx / d * step; g.position.z += dz / d * step;
      let a = Math.atan2(dx, dz) - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
      g.rotation.y += a * (1 - Math.exp(-wdt * 6));
    }
    function rigTurn(r, wdt) {
      if (r.turnTo === undefined || r.turnTo === null) return;
      let a = r.turnTo - r.group.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
      if (Math.abs(a) < 0.004) { r.group.rotation.y = r.turnTo; r.turnTo = null; return; }
      r.group.rotation.y += a * (1 - Math.exp(-wdt * 4));
    }
    /* where a seated take puts a man's hips, in his own group's frame (so a
       stool can be built under them wherever he sits — the v17.1 seat law:
       the seat is ours, the hip height is the take's) */
    function measureSeat(r, take, at) {
      if (!r.acts || !r.acts[take] || !r.hips) return null;
      const keep = r.cur;
      r.play(take, 1, 0, false, at);
      r.group.updateMatrixWorld(true);
      r.hips.getWorldPosition(_v);
      const out = r.group.worldToLocal(_v.clone());
      /* and how far its feet hang above the floor: a seated take that keeps
         the hips at standing height sits a man in the air, so his soles are
         put on the floor (the v17.1 law) and the seat goes under him there */
      const lb = lowestBone(r.model);
      out.drop = isFinite(lb) ? Math.max(0, lb - r.group.position.y - 0.02) : 0;
      if (keep && r.acts[keep]) { r.play(keep, r.opts.rate || 1, 0); r.mixer.update(0.0001); }
      return out;
    }
    /* THE GLOW ON THE FLOOR where he is to kneel (e3c2's zone, in gold).
       On this WHITE tile an additive gold sums to white (the v8.8 law), so
       the hue is a normal-blended tint and the glow a faint additive layer
       over it (the first photographs showed a white ring) */
    function mkZone(x, z, parent = shopG) {
      const g = new THREE.Group(); g.position.set(x, 0.02, z); g.visible = false; parent.add(g);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32),
        new THREE.MeshBasicMaterial({ color: 0xd99a1a, transparent: true, opacity: 0.3, depthWrite: false, fog: false }));
      disc.rotation.x = -Math.PI / 2; g.add(disc);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.54, 40),
        new THREE.MeshBasicMaterial({ color: 0xc07a08, transparent: true, opacity: 0.85, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; g.add(ring);
      const glow = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.6, 40),
        new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0.3, depthWrite: false, fog: false,
                                      blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      glow.rotation.x = -Math.PI / 2; glow.position.y = 0.005; g.add(glow);
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.54, 40), ring.material.clone());
      wave.rotation.x = -Math.PI / 2; wave.position.y = 0.006; wave.userData.moves = true; g.add(wave);
      g.userData = { disc, ring, wave, glow };
      return g;
    }
    function zoneTick(g, t) {
      if (!g.visible) return;
      const { disc, ring, wave } = g.userData;
      const k = (t % 2.0) / 2.0;
      wave.scale.setScalar(1 + k * 0.9); wave.material.opacity = 0.75 * (1 - k);
      ring.material.opacity = 0.7 + 0.2 * Math.sin(t * 3.1);
      disc.material.opacity = 0.24 + 0.08 * Math.sin(t * 3.1);
      if (g.userData.glow) g.userData.glow.material.opacity = 0.22 + 0.12 * Math.sin(t * 3.1);
    }
    const zone = mkZone(MAT.x, MAT.z);
    /* THE GIRL'S PHONE, raised to film him: held up in front of her joined
       hands, its back (the lens) turned to him and its lit screen to her —
       placed in the world every frame, so no bone's axes are guessed */
    const girlPhone = new THREE.Group(); girlPhone.visible = false; shopG.add(girlPhone);
    box(0.072, 0.15, 0.009, 0, 0, 0, matBlack, girlPhone, false);
    { const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.138), new THREE.MeshBasicMaterial({ color: 0xcfe8ff }));
      sc.position.z = -0.0052; sc.rotation.y = Math.PI; girlPhone.add(sc);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.006, 12), new THREE.MeshBasicMaterial({ color: 0x222830 }));
      lens.position.set(-0.022, 0.058, 0.0052); girlPhone.add(lens);
      const rec = new THREE.Mesh(new THREE.CircleGeometry(0.003, 8), new THREE.MeshBasicMaterial({ color: 0xff3020 }));
      rec.position.set(-0.008, 0.058, 0.0052); girlPhone.add(rec); }
    const _ph = new THREE.Vector3(), _ph2 = new THREE.Vector3();
    function phoneTick() {
      if (!girlPhone.visible || !girl.handR || !girl.handL) return;
      girl.handR.getWorldPosition(_ph); girl.handL.getWorldPosition(_ph2);
      _ph.add(_ph2).multiplyScalar(0.5);
      camera.getWorldPosition(_cp);
      _ph2.copy(_cp).sub(_ph).setY(0).normalize();
      girlPhone.position.set(_ph.x + _ph2.x * 0.11, _ph.y + 0.07, _ph.z + _ph2.z * 0.11);   // (in front of her fingers: 0.16 up it floated over her joined hands — VT-10)
      girlPhone.lookAt(_cp.x, girlPhone.position.y, _cp.z);
      girlPhone.rotateY(0.42);                          // a little edge-on, so the lit screen shows
    }
    let passerHeld = false, danceHalt = false;

    /* THE SHOP'S PEOPLE, before the chant */
    const SIT_W = 'mixamo.com', SHOUT = 'Armature|Sit_Shout_Hands_on_Mouth|baselayer';
    let ownerStool = null;
    /* v21.32: the owner is CHAD'S model (an older Chinese man in a white shirt; "Replace cleanly") — his own walk, run and
       talking take, a retargeted standing idle, and his own seated take's upright stretch under the stand-in's take name
       (SIT_W), so every beat that drives him still finds what it asks for (masters/v22.0/owners/make.sh) */
    const owner  = mkRig('owner', { x: OWN.x, z: OWN.z, ry: -Math.PI / 2, height: 1.66, idle: 'Idle_9', look: 1, armFix: { sh: 6, arm: 7 }, noMip: true,
      then: (r) => {
        const hl = measureSeat(r, SIT_W, 0.05);
        if (!hl) return;
        /* his own seated take's hips, carried to the stool's spot and turn */
        const c = Math.cos(OWN_SIT.ry), sn = Math.sin(OWN_SIT.ry);
        r.seatDrop = hl.drop;
        ownerStool = plasticStool(shopG, OWN_SIT.x + hl.x * c + hl.z * sn, OWN_SIT.z - hl.x * sn + hl.z * c, Math.max(0.3, hl.y - hl.drop - 0.1), 0xc8261c);
        ownerStool.visible = true;                 // (his stool is always there: it used to appear under him as he sat — GF-3)
        if (r.sitting) { r.yTo = r.yOff = -r.seatDrop; r.model.position.y = r.baseY + r.yOff; }
      } });
    const staff  = mkRig('staffman', { x: STAFF.x, z: STAFF.z, ry: Math.PI / 2, height: 1.73, idle: 'Idle_9', look: 0.6, armFix: { sh: 6, arm: 7 } });
    /* v35.0 (R238 to R242): THE OWNER, HIS STAFF MAN, THE MAN WHO PASSES AND THE MEDIUM STAND, WALK AND TURN AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. The owner's feet are his walk's own (`feet: false`): up from his stool and off in one second, his place put 35 cm aside under him, he was given one step flung a metre ahead of him with a stiff leg. The owner swung round on the spot in one picture of thirty as he left his counter, and he and the medium went from foot to foot while they spoke */
    if (ctx.lib) { const OWN = { not: ['play'], rock: true }; ctx.lib.people(THREE, { who: {
      owner: { ...OWN, P: () => owner, seed: 29, leg: 0.5, feet: false }, staff: { ...OWN, P: () => staff, seed: 43, leg: 0.5 }, passer: { ...OWN, P: () => passer, seed: 59 }, medium: { ...OWN, P: () => medium, seed: 71, leg: 0.4 } } }); }
    /* the girl's two takes root her ~22 cm apart (each retargeted from its own
       Mixamo file — e3c2's v19.7 finding), so her turn to him at the rise
       skated her across her mat on her knees: each take's knee midpoint is
       read once in her group's frame and rootComp moves the model by the
       weighted difference, the knees staying where the kneel put them */
    function kneelComp(r) {
      if (!r.acts || !r.acts.kneel || !r.acts.pray) return;
      const legs = [];
      r.model.traverse(o => { if (o.isBone && /(Left|Right)Leg(_\d+)?$/.test(o.name)) legs.push(o); });
      if (legs.length !== 2) return;
      const mid = () => {
        r.group.updateWorldMatrix(true, true);
        const m = new THREE.Vector3();
        for (const b of legs) m.add(r.group.worldToLocal(b.getWorldPosition(new THREE.Vector3())));
        return m.multiplyScalar(0.5);
      };
      r.play('pray', 1, 0, false, 0.5); const kp = mid();
      r.play('kneel', 1, 0, false, 0.5); const kk = mid();
      r.play('kneel', 1, 0);
      r.rootBase = { x: r.model.position.x, z: r.model.position.z };
      r.rootOff = { kneel: [0, 0], pray: [kp.x - kk.x, kp.z - kk.z] };
    }
    /* (on the front row's left mat: on the next one in she knelt exactly in his line to the Buddha — 21.3° against
       21.6° from his mat — and her head and back filled a phone's frame through the whole chant and every bow —
       GF-9, VP-3. From here his line passes between her and the man in white, a metre clear of each) */
    const GIRL_AT = { x: -1.6, z: FRONT };                // (v21.8: the front row is behind the monk now, 0.7 m back)
    const girl   = mkRig('cg_woman2hd', { x: GIRL_AT.x, z: GIRL_AT.z, ry: Math.PI, height: 1.6, idle: 'kneel', kneel: true, then: kneelComp });
    const manW   = mkRig('cg_man2hd', { x: 0.55, z: FRONT, ry: Math.PI, height: 1.72, idle: 'pray', kneel: true });
    const auntie = mkRig('sitclap', { x: -2.45, z: -4.85, ry: Math.PI * 0.82, height: 1.22, idle: SIT_W, at: 0.0, sizeAt: 0.15, seated: true, stool: 0xc8261c });   // parked with her hands in her lap: the take's every palms-together frame is at or over her head, wrists crossed (FK, VT-8/VF-10a); sized on the frame she always was, so she stands no bigger
    const youth  = mkRig('sitshout', { x: 2.42, z: -4.85, ry: -Math.PI * 0.82, height: 1.27, idle: SHOUT, at: 0.0, seated: true, stool: 0x2a64b4 });
    /* (built at PASS.z 2.35: at 2.9 a Continue mid-run walked him through the mall's two columns — GF-5) */
    const passer = mkRig('botak', { parent: mallG, x: -10, z: 2.35, ry: Math.PI / 2, height: 1.72, idle: 'Walking',
      then: (r) => r.model.traverse(o => { if (o.isMesh) o.castShadow = false; }) });   // a walker's shadow would redraw the maps forever
    /* v21.8 · THE MONK WHO LEADS THE CHANT (Chad: "Add a monk to the front
       of the altar area, the monk should be in the same praying position used
       in ep 3 chp 2. The monk should lead the chanting with his own
       voiceline, when the chanting starts"; and his pick: FACING THE ALTAR,
       his back to the room). Chad's monk at full detail (e3c1's file, the
       same rig and the same take as e3c2's row), sitting cross-legged on his
       own Sit_Cross_Legged_on_Floor parked on one frame, grounded on the SEAT
       (the skin his hips carry, e3c2's v19.2) on a saffron cushion, and his
       hands brought into añjali by e3c2's v20.0 solve — each palm measured
       off his own skin, turned on the hand's long axis to face the other, the
       wrists as far apart as the two palms are thick — so the palms press
       together exactly as the monks' in the ordination hall. No mixer runs
       after that: the pose is the bones' own locals, and his breath, the
       nod of his head with each phrase of the chant, his bows and a turn of
       the head are laid on it ABSOLUTELY, from the rest it was left in
       (never stacked on last frame's — the v11.5 law). */
    const monk = { group: null, model: null, bones: [], head: null, neck: null, spine: [], rest: null,
                   bow: 0, chantT0: -1, look: 0, lookK: 0, ready: false };
    passer.group.userData.stay = 1;      // (he walks on in the corridor as modelled: insideAsItWas lays only the old walls aside)
    const _mq = new THREE.Quaternion(), _mq2 = new THREE.Quaternion(), _mv = new THREE.Vector3(), _mv2 = new THREE.Vector3(), _mAx = new THREE.Vector3();
    const MONK_H = 1.70, MONK_TAKE = 'Sit_Cross_Legged_on_Floor', CUSH_TOP = 0.05, MPALM_GAP = 0.002;
    const mBone = (re) => monk.bones.find(b => re.test(b.name)) || null;
    // turn a bone so that a world direction `from` (its child, now) becomes `to` (e3c2's aimBone)
    function mAim(bone, from, to) {
      _mq.setFromUnitVectors(from, to);
      bone.getWorldQuaternion(_mq2); _mq2.premultiply(_mq);
      const pq = bone.parent ? bone.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      bone.quaternion.copy(pq.invert().multiply(_mq2));
    }
    /* a hand's own palm, in the hand bone's frame (e3c2's palmOf: the knuckles' line by the widest spread across the
       finger axis, the palm's side by the thumb's skew and the handedness — checked there against the scan's A-pose) */
    function mPalmOf(hand, tip, S) {
      monk.model.updateMatrixWorld(true);
      const pts = [];
      monk.model.traverse(o => {
        if (!o.isSkinnedMesh || !o.skeleton) return;
        const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1;
        const sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight;
        if (bi < 0 || !sI || !sW) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i++) {
          let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); }
          if (w < 0.6) continue;
          o.getVertexPosition(i, _mv); _mv.applyMatrix4(o.matrixWorld);
          pts.push(hand.worldToLocal(_mv.clone()));
        }
      });
      if (pts.length < 30) return null;
      const f = (tip ? tip.position.clone() : new THREE.Vector3(0, 1, 0)).normalize();
      const m = new THREE.Vector3(); for (const q of pts) m.add(q); m.multiplyScalar(1 / pts.length);
      const e1 = new THREE.Vector3(1, 0, 0); if (Math.abs(e1.dot(f)) > 0.9) e1.set(0, 0, 1);
      e1.addScaledVector(f, -e1.dot(f)).normalize();
      const e2 = new THREE.Vector3().crossVectors(f, e1), d = new THREE.Vector3();
      let saa = 0, sab = 0, sbb = 0;
      for (const q of pts) { d.subVectors(q, m); const a = d.dot(e1), b = d.dot(e2); saa += a * a; sab += a * b; sbb += b * b; }
      const th = 0.5 * Math.atan2(2 * sab, saa - sbb);
      const w = e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th));
      let s3 = 0; for (const q of pts) { const x = d.subVectors(q, m).dot(w); s3 += x * x * x; }
      const thumb = w.clone().multiplyScalar(s3 < 0 ? -1 : 1);
      const palm = S === 'Left' ? new THREE.Vector3().crossVectors(f, thumb) : new THREE.Vector3().crossVectors(thumb, f);
      return { pts: pts.filter((_, i) => i % 2 === 0), f, palm: palm.normalize() };
    }
    function mPalmTo(hand, pl, inward) {
      const hq = hand.getWorldQuaternion(new THREE.Quaternion());
      const F = pl.f.clone().applyQuaternion(hq).normalize();
      const N = pl.palm.clone().applyQuaternion(hq), T = inward.clone();
      N.addScaledVector(F, -N.dot(F)); T.addScaledVector(F, -T.dot(F));
      if (N.lengthSq() < 1e-8 || T.lengthSq() < 1e-8) return;
      N.normalize(); T.normalize();
      const ang = Math.atan2(new THREE.Vector3().crossVectors(N, T).dot(F), N.dot(T));
      _mq.setFromAxisAngle(F, ang);
      hand.getWorldQuaternion(_mq2); _mq2.premultiply(_mq);
      const pq = hand.parent ? hand.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      hand.quaternion.copy(pq.invert().multiply(_mq2));
    }
    function mPalmReach(hand, pl, inward) {
      hand.updateWorldMatrix(true, false);
      const wr = hand.getWorldPosition(new THREE.Vector3()), q = [];
      for (const pt of pl.pts) q.push(_mv.copy(pt).applyMatrix4(hand.matrixWorld).sub(wr).dot(inward));
      q.sort((x, y) => x - y);
      return Math.max(0.005, q[Math.floor(q.length * 0.97)] || 0);
    }
    /* AÑJALI by a two-bone solve, once, in world space (e3c2's prayArms, for a rig with its finger tip bones): each
       hand before the chest, the elbow falling down and out, the fingers up and a little forward, the palm turned to
       the other hand, and the arms solved a second time with the wrists exactly the palms' thickness apart */
    function monkPray() {
      const g = monk.model; g.updateMatrixWorld(true);
      const fwd = new THREE.Vector3(Math.sin(MONK.ry), 0, Math.cos(MONK.ry)), side = new THREE.Vector3(fwd.z, 0, -fwd.x), up = new THREE.Vector3(0, 1, 0);
      const chestB = mBone(/LeftShoulder(_\d+)?$/), chest = chestB && chestB.parent;
      if (!chest) return;
      const C = chest.getWorldPosition(new THREE.Vector3());
      for (const sd of [1, -1]) {
        const S = sd > 0 ? 'Left' : 'Right';
        const arm = mBone(new RegExp(S + 'Arm(_\\d+)?$')), fore = mBone(new RegExp(S + 'ForeArm(_\\d+)?$')), hand = mBone(new RegExp(S + 'Hand(_\\d+)?$'));
        if (!arm || !fore || !hand) continue;
        const tip = hand.children.find(ch => ch.isBone);
        const pl = mPalmOf(hand, tip, S), inward = side.clone().multiplyScalar(-sd);
        const solve = (spread) => {
          const sh = arm.getWorldPosition(new THREE.Vector3()), el = fore.getWorldPosition(new THREE.Vector3()), wr = hand.getWorldPosition(new THREE.Vector3());
          const a = sh.distanceTo(el), b = el.distanceTo(wr);
          const T0 = C.clone().addScaledVector(fwd, 0.10 + a * 0.55).addScaledVector(up, -0.09).addScaledVector(side, sd * spread);
          const dvec = T0.clone().sub(sh); let dl = dvec.length();
          dl = Math.min(Math.max(dl, Math.abs(a - b) + 0.01), a + b - 0.005);
          const dir = dvec.normalize();
          const pole = up.clone().multiplyScalar(-1).addScaledVector(side, sd * 0.55).addScaledVector(fwd, -0.15).normalize();
          const n = pole.addScaledVector(dir, -pole.dot(dir)).normalize();
          const cosA = (a * a + dl * dl - b * b) / (2 * a * dl), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const elbow = sh.clone().addScaledVector(dir, a * cosA).addScaledVector(n, a * sinA);
          mAim(arm, el.clone().sub(sh).normalize(), elbow.clone().sub(sh).normalize());
          g.updateMatrixWorld(true);
          const el2 = fore.getWorldPosition(new THREE.Vector3()), wr2 = hand.getWorldPosition(new THREE.Vector3());
          const T1 = sh.clone().addScaledVector(dir, dl);
          mAim(fore, wr2.clone().sub(el2).normalize(), T1.clone().sub(el2).normalize());
          g.updateMatrixWorld(true);
          const el3 = fore.getWorldPosition(new THREE.Vector3()), wr3 = hand.getWorldPosition(new THREE.Vector3());
          const hdir = tip ? tip.getWorldPosition(new THREE.Vector3()).sub(wr3).normalize() : wr3.clone().sub(el3).normalize();
          mAim(hand, hdir, up.clone().multiplyScalar(0.92).addScaledVector(fwd, 0.25).addScaledVector(side, pl ? 0 : -sd * 0.12).normalize());
          g.updateMatrixWorld(true);
          if (pl) { mPalmTo(hand, pl, inward); g.updateMatrixWorld(true); }
        };
        solve(0.035);
        if (pl) solve(mPalmReach(hand, pl, inward) + MPALM_GAP);
      }
    }
    {
      const g0 = new THREE.Group(); g0.position.set(MONK.x, 0, MONK.z); g0.rotation.y = MONK.ry; shopG.add(g0); monk.group = g0;
      // his seat: a saffron cushion, a little forward of his hips, under the crossed legs (group-local +z is his front)
      const cushM = new THREE.MeshStandardMaterial({ color: 0xa65218, roughness: 0.93 });
      box(0.7, CUSH_TOP, 0.66, 0, CUSH_TOP / 2, 0.07, cushM, g0);
      box(0.72, 0.012, 0.68, 0, 0.006, 0.07, matGold, g0, false);
      const proxy = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.42, 4, 8), matProxy); proxy.position.y = 0.55; proxy.castShadow = false; proxy.visible = false; g0.add(proxy);   // (v21.16: never drawn)
      solids.push(hidBox(0.95, 1.0, 0.78, MONK.x, 0.5, MONK.z - 0.07));      // nobody walks through the monk (world coords: his front is -z)
      /* (his scan at 0.28 — 50k of 179k, every take kept, tools/permcut.mjs: photographed side by side at 1.4 m the two
         faces are the same face, and the full one was 179k triangles in every view of the shop) */
      parseOnce('monkshop').then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(o => { if (o.isBone) monk.bones.push(o); if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
        g0.add(g); monk.model = g;
        // sized from the BIND pose (standing), e3c2's monks' height
        g.updateMatrixWorld(true);
        let lo = Infinity, hi = -Infinity;
        for (const b of monk.bones) { b.getWorldPosition(_mv); lo = Math.min(lo, _mv.y); hi = Math.max(hi, _mv.y); }
        const crown = monk.bones.some(b => /HeadTop_End|head_end/.test(b.name));
        if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(MONK_H / ((hi - lo) / (crown ? 1 : 0.935)));
        // his own floor take, parked on one frame (no mixer runs after this)
        const clip = (gltf.animations || []).find(c => c.name === MONK_TAKE);
        if (clip) { const mixer = new THREE.AnimationMixer(g), act = mixer.clipAction(clip);
          act.play(); act.time = clip.duration * 0.3; act.paused = true; mixer.update(0);
          owned.push({ dispose: () => mixer.stopAllAction() }); }
        g.updateMatrixWorld(true);
        /* grounded on the SEAT: the lowest skin his hips carry rests a few mm into the cushion, the crossed ankles at
           most 4.5 cm under it (e3c2's v19.2) */
        let sl = Infinity, seat = Infinity;
        g.traverse(o => {
          if (!o.isSkinnedMesh) return;
          o.skeleton.update();
          const hb = o.skeleton.bones.map(b => /hips|pelvis/i.test(b.name));
          const sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight;
          const n = o.geometry.attributes.position.count;
          for (let i = 0; i < n; i += 7) {
            o.getVertexPosition(i, _mv); _mv.applyMatrix4(o.matrixWorld); if (_mv.y < sl) sl = _mv.y;
            if (sI && sW) { let w = 0; for (let k = 0; k < 4; k++) if (hb[sI.getComponent(i, k)]) w += sW.getComponent(i, k); if (w > 0.5 && _mv.y < seat) seat = _mv.y; }
          }
        });
        if (isFinite(sl)) g.position.y += isFinite(seat) ? Math.max(CUSH_TOP - 0.008 - seat, CUSH_TOP - 0.045 - sl) : CUSH_TOP + 0.012 - sl;
        g.updateMatrixWorld(true);
        // the head stood up from its crown bone, a little bowed — a chanting monk looks down, not at the roof (e3c2's)
        monk.head = mBone(/(^|[^A-Za-z])Head(_\d+)?$|mixamorigHead(_\d+)?$/);
        if (monk.head) {
          const top = monk.head.children.find(ch => ch.isBone && /HeadTop|head_end/i.test(ch.name)) || monk.head.children.find(ch => ch.isBone);
          if (top) {
            const fwd = new THREE.Vector3(Math.sin(MONK.ry), 0, Math.cos(MONK.ry));
            const hp = monk.head.getWorldPosition(new THREE.Vector3()), tp = top.getWorldPosition(new THREE.Vector3());
            mAim(monk.head, tp.sub(hp).normalize(), new THREE.Vector3(0, 1, 0).multiplyScalar(Math.cos(0.22)).addScaledVector(fwd, Math.sin(0.22)).normalize());
            g.updateMatrixWorld(true);
          }
          if (monk.head.parent && monk.head.parent.isBone && /neck/i.test(monk.head.parent.name)) monk.neck = monk.head.parent;
        }
        // the spine by HIERARCHY, lowest first (e3c2's v19.2)
        { const hips = monk.bones.find(b => b.children.some(ch => ch.isBone && /spine/i.test(ch.name)));
          const s0 = hips && hips.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          const s1 = s0 && s0.children.find(ch => ch.isBone && /spine/i.test(ch.name));
          monk.spine = [s0, s1].filter(Boolean); }
        monkPray();
        monk.rest = new Map();
        for (const b of [monk.head, monk.neck, ...monk.spine]) if (b) monk.rest.set(b, b.quaternion.clone());
        g.updateMatrixWorld(true);
        skinCull(monk, 1.4, 1.1);
        proxy.visible = false; monk.ready = true; redoShadows();
      }).catch(err => { console.warn('monk failed to load', err); ctx.loadFail && ctx.loadFail('monkshop', err); monk.ready = true; });
    }
    /* the chant's eight phrases, measured on the shipped take (silence at -26 dB: Imina sakkarena / Buddham pujemi,
       twice more for the Dhamma and the Sangha, Araham samma-sambuddho bhagava / Buddham bhagavantam abhivademi): his
       head dips a little on each */
    const CHANT_PH = [0.08, 4.26, 7.90, 11.86, 15.30, 18.98, 22.48, 26.72];
    function monkTick(wdt) {
      if (!monk.ready || !monk.rest || !monk.group.visible) return;
      const t = wallNow(), ry = MONK.ry;
      _mAx.set(Math.cos(ry), 0, -Math.sin(ry));            // his right: a positive turn about it bows him forward
      const lay = (b, axisWorld, ang) => {
        if (Math.abs(ang) < 1e-6) return;
        b.parent.getWorldQuaternion(_mq2);
        _mv2.copy(axisWorld).applyQuaternion(_mq2.invert());
        b.quaternion.premultiply(_mq.setFromAxisAngle(_mv2, ang));
      };
      // breath, and the bow (the krap and the bow on "abhivademi" — bowTick's b, with the room)
      const breath = 0.011 * Math.sin(t * 1.3);
      monk.spine.forEach((b, i) => { b.quaternion.copy(monk.rest.get(b)); lay(b, _mAx, monk.bow * (i === 0 ? 0.36 : 0.22) + breath * (i === 0 ? 1 : 0.5)); });
      if (!monk.head) return;
      monk.head.quaternion.copy(monk.rest.get(monk.head));
      if (monk.neck) monk.neck.quaternion.copy(monk.rest.get(monk.neck));
      // his head with the chant: a slow dip on each phrase, a little sway between
      let nod = 0;
      if (monk.chantT0 >= 0) {
        const ct = dayClock.t - monk.chantT0;
        if (ct >= 0 && ct < SECS.mk3chant + 0.5) {
          for (const p0 of CHANT_PH) { const u = (ct - p0) / 2.2; if (u > 0 && u < 1) nod += 0.07 * Math.sin(u * Math.PI); }
          nod += 0.012 * Math.sin(ct * 2.1);
        }
      }
      // and turned (a little — the man behind him is at his back), eased; shared with the neck
      let want = 0;
      if (monk.look > 0) {
        camera.getWorldPosition(_cp);
        monk.head.getWorldPosition(_mv);
        let a = Math.atan2(_cp.x - _mv.x, _cp.z - _mv.z) - ry; a = Math.atan2(Math.sin(a), Math.cos(a));
        want = THREE.MathUtils.clamp(a, -0.85, 0.85) * monk.look;
      }
      monk.lookK += (want - monk.lookK) * (1 - Math.exp(-wdt * 2.6));
      _mv.set(0, 1, 0);
      if (monk.neck) lay(monk.neck, _mv, monk.lookK * 0.4);
      lay(monk.head, _mAx, nod);
      lay(monk.head, _mv.set(0, 1, 0), monk.lookK * (monk.neck ? 0.6 : 1));
    }
    /* everyone back where the day began (a Retry, a replay) */
    function castHome() {
      for (const r of rigs) { r.path = null; r.turnTo = null; r.talkUntil = 0; r.nod = 0; r.bow = 0; }
      owner.sitting = false; owner.idle = 'Idle_9'; owner.look = 1; owner.yTo = owner.yOff = 0;
      if (owner.model && owner.baseY !== undefined) owner.model.position.y = owner.baseY;
      owner.group.position.set(OWN.x, 0, OWN.z); owner.group.rotation.y = -Math.PI / 2;
      if (owner.acts && owner.acts.Idle_9) owner.play('Idle_9', 1, 0);
      if (ownerStool) ownerStool.visible = true;
      staff.look = 0.6; staff.group.position.set(STAFF.x, 0, STAFF.z); staff.group.rotation.y = Math.PI / 2;
      if (staff.acts && staff.acts.Idle_9) staff.play('Idle_9', 1, 0);
      for (const r of [girl, manW, auntie, youth]) { r.look = 0; r.nod = 0; }
      monk.bow = 0; monk.look = 0; monk.lookK = 0; monk.chantT0 = -1;     // (v21.8)
      // the shrine's people back where the night found them
      for (const [r, at, idle, park] of [[wife, WIFE_AT, WIFE_SIT], [father, FATHER_AT, 'Chair_Sit_Idle_M', 0.06]]) {   // (v21.8: the botak father, parked upright)
        r.group.visible = true; r.group.position.set(at.x, 0, at.z);
        r.group.rotation.y = r === wife ? Math.PI : Math.atan2(MED_AT.x - FATHER_AT.x, MED_AT.z - FATHER_AT.z);
        r.look = 0; r.lookAt = null; r.nod = 0;
        if (r.splitOn) r.splitOn.clear();                // (the fade-0 play below stops every other action, the split's too)
        r.yTo = r.yOff = 0; if (r.model && r.baseY !== undefined) r.model.position.y = r.baseY;   // (the walk's drop, undone)
        if (r.acts && r.acts[idle]) r.play(idle, 1, 0, false, park);
      }
      nextOneShow(false);                                  // (v21.30: ending B's next one gone again, her stool's place the plain stool's)
      asst.look = 0; asst.lookAt = null; asst.nod = 0;
      medium.look = 0; medium.lookAt = null; medium.nod = 0;
      if (medium.acts) { medium.standK = medium.standTo = 0; medium.group.position.z = MED_AT.z; medStand(false, 0); }
      talismanGiven(false); urnLight(false); roarFx.flash(0); roarFx.hanu(0, MED_AT, MED_AT); roarFx.off(); lidSet(false);
      medium.recoil = 0;
      // the endings' things put away: the doorway open, no bus, nothing in his hand, the lanterns still
      entShutterK(0); busK(0); shrLife.gust = 0; starsK(0);
      for (const o of [cupProp]) { o.visible = false; o.userData.warmHeld = false; if (o.parent) o.parent.remove(o); }
      // the kneelers and the two on stools back as the day found them (the film moves and turns them)
      girl.group.position.set(GIRL_AT.x, 0, GIRL_AT.z); girl.group.rotation.y = Math.PI;
      if (girl.acts && girl.acts.kneel) girl.play('kneel', 1, 0);
      manW.group.rotation.y = Math.PI;
      auntie.group.rotation.y = Math.PI * 0.82;
      if (auntie.acts && auntie.acts[SIT_W]) auntie.play(SIT_W, 1, 0, false, 0.0);
      youth.group.rotation.y = -Math.PI * 0.82;
      if (youth.acts && youth.acts[SHOUT]) youth.play(SHOUT, 1, 0, false, 0.0);
      /* the passer-by back on his beat, walking (the trance film stops him at
         the glass on a parked frame), and the shop's clock back to the morning
         the chapter opens on (the trance film runs it on fifteen minutes) */
      passerHeld = false; PASS.dir = 1;
      passer.group.position.set(-10, 0, PASS.z); passer.group.rotation.y = Math.PI / 2;
      if (passer.acts && passer.acts.Walking) passer.play('Walking', 1, 0);
      clockTo(12, 6);
      /* v21.30: ending C's next morning undone — the celebration's people and the monk back at the altar — and the
         endings' talismans put away, the sword and the bell no longer on their way down */
      for (const r of [girl, manW, auntie, youth]) r.group.visible = true;
      if (monk.group) monk.group.visible = true;
      talSet('off'); talAsst.visible = false; toolsFly = null;
      for (const r of kopiRigs) { r.lookAt = null; r.look = 0; }
    }
    const PASS = { x0: -12.2, x1: 12.2, z: 2.35, v: 1.3, dir: 1 };   // (at 2.9 he walked along the columns' near faces, half of him through each)
    function passerTick(wdt) {
      if (!passer.ready || !passer.group.visible || passerHeld) return;
      const g = passer.group;
      g.position.x += PASS.dir * PASS.v * wdt;
      if (g.position.x > PASS.x1) { PASS.dir = -1; g.rotation.y = -Math.PI / 2; }
      if (g.position.x < PASS.x0) { PASS.dir = 1; g.rotation.y = Math.PI / 2; }
    }

