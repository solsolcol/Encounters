    /* ---------------------------------------------------------- the owner (CP5)
       Chapter 4's mkPerson — its rigged path, by its own code and numbers (e3c4.js at v22.5): sized from POSED BONES and
       grounded on the lowest (the v3.8/v4.7 law), each take's foot centre measured so his talking take never walks him
       through his counter (ch3's granny, v5.22), culled by a sphere round the posed skin (v18.5's law), the head's look
       laid on after the mixer and put back before it runs again (the v11.5 law), and chapter 3's stand-in shoulders eased
       toward his body (armsPre / armsPost). A failed download leaves his place empty, never a block of a person (v21.16). */
    const people = [];
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _hp = new THREE.Vector3(), _cp = new THREE.Vector3();
    function mkPerson(key, o) {
      const parent = o.parent;
      const group = new THREE.Group(); group.position.set(o.x, 0, o.z); group.rotation.y = o.ry || 0; parent.add(group);
      let wx = o.x; for (let p = parent; p && p !== world; p = p.parent) wx += p.position.x;
      let wz = o.z; for (let p = parent; p && p !== world; p = p.parent) wz += p.position.z;
      const P = { key, group, wx, wz, model: null, mixer: null, idle: null, talk: null, head: null, headWrote: null, ready: false, o,
                  talkUntil: 0, talkW: 0, lookYaw: 0, lookPitch: 0, look: o.look || 0, rootIdle: new THREE.Vector3(), rootTalk: new THREE.Vector3(),
                  inner: null };
      parseOnce(key).then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW; m.receiveShadow = false;
          /* a Meshy scan (Chad's owner): black cloth flush against white in the atlas, so every shrunken copy of the sheet
             greys it — drawn without mipmaps (v19.8, v21.32) */
          for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } } } });
        g.traverse(b => { if (b.isBone && HEAD_RE.test(b.name) && !P.head) P.head = b; });
        const mx = new THREE.AnimationMixer(g);
        const clip = (n) => gltf.animations.find(a => a.name === n);
        const idleC = clip(o.idle) || gltf.animations[0], talkC = o.talk ? clip(o.talk) : null;
        const footOf = (c) => {
          const a = mx.clipAction(c); a.reset().setEffectiveWeight(1).play(); mx.update(0); g.updateMatrixWorld(true);
          const s = new THREE.Vector3(); let n = 0;
          g.traverse(b => { if (b.isBone && /Foot(_\d+)?$/i.test(b.name)) { b.getWorldPosition(_pv); s.add(_pv); n++; } });
          a.stop(); return n ? s.divideScalar(n) : s;
        };
        if (idleC) P.rootIdle.copy(footOf(idleC));
        if (talkC) P.rootTalk.copy(footOf(talkC)); else P.rootTalk.copy(P.rootIdle);
        // height from the posed bones across the idle take; the floor from its lowest frame
        let lo = Infinity, hi = -Infinity;
        if (idleC) {
          const a = mx.clipAction(idleC); a.reset().setEffectiveWeight(1).play();
          for (const tt of [0, 1, 2, 3, 4, 5].map(k => idleC.duration * k / 6)) {
            mx.setTime(tt); g.updateMatrixWorld(true);
            g.traverse(b => { if (!b.isBone) return; b.getWorldPosition(_pv); lo = Math.min(lo, _pv.y); hi = Math.max(hi, _pv.y); });
          }
          a.stop();
        }
        if (!(hi > lo)) { console.warn(key + ': no bones to size by'); return; }
        const crown = (() => { let c = false; g.traverse(b => { if (b.isBone && /HeadTop_End|head_end|headtop/i.test(b.name)) c = true; }); return c; })();
        const s = o.height / ((hi - lo) / (crown ? 1 : 0.935));
        const inner = new THREE.Group(); inner.scale.setScalar(s); inner.position.y = -lo * s + 0.005; inner.add(g); group.add(inner);
        P.inner = inner; P.model = g; P.mixer = mx; P.scale = s;
        if (idleC) { P.idle = mx.clipAction(idleC); P.idle.reset().setEffectiveTimeScale(o.idleRate || 1).setEffectiveWeight(1).play(); }
        g.traverse(b => { if (b.isBone && /Hips(_\d+)?$/.test(b.name) && !P.hips) P.hips = b; });
        if (talkC) { P.talk = mx.clipAction(talkC); P.talk.reset().setEffectiveTimeScale(o.talkRate || 1).setEffectiveWeight(0).play(); }
        mx.update(0.0001);
        P.ready = true;
        // the culling sphere round the posed skin, world space, generous
        group.updateMatrixWorld(true);
        const bb = new THREE.Box3();
        g.traverse(m => { if (!m.isSkinnedMesh) return; m.skeleton.update(); const n = m.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
          for (let i = 0; i < n; i += st) { m.getVertexPosition(i, _pv); _pv.applyMatrix4(m.matrixWorld); bb.expandByPoint(_pv); } });
        if (!bb.isEmpty()) {
          const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius = Math.max(sph.radius * 1.4, 1.2);
          g.traverse(m => { if (!m.isSkinnedMesh) return; m.frustumCulled = true; const inv = m.matrixWorld.clone().invert(), k = m.matrixWorld.getMaxScaleOnAxis() || 1;
            m.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); });
        }
        owned.push({ dispose: () => mx.stopAllAction() });
        if (o.then) o.then(P);
        redoShadows();
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      people.push(P);
      return P;
    }
    /* CHAPTER 3's STAND-IN SHOULDERS (its armsPre/armsPost, v21.1): a take retargeted onto a rig from another carries the
       source's shoulders a little shrugged and its arms ~14° out — each shoulder and upper arm is turned toward the body's
       own down by a few degrees after the mixer, and put back before it writes again (the v11.5 law) */
    const _amA = new THREE.Vector3(), _amB = new THREE.Vector3(), _amD = new THREE.Vector3(), _amQ = new THREE.Quaternion(), _amP = new THREE.Quaternion();
    function armsPre(P) { if (P.armWrote) P.armBones.forEach((b, i) => b.quaternion.copy(P.armWrote[i])); }
    function armsPost(P) {
      const F = P.o.armFix; if (!F || !P.model || !P.hips) return;
      if (!P.armBones) {
        const find = (re) => { let q = null; P.model.traverse(b => { if (!q && b.isBone && re.test(b.name)) q = b; }); return q; };
        P.armBones = [find(/LeftShoulder(_\d+)?$/), find(/RightShoulder(_\d+)?$/), find(/LeftArm(_\d+)?$/), find(/RightArm(_\d+)?$/)];
        P.armNeck = find(/Neck(_\d+)?$/);
        if (P.armBones.some(b => !b) || !P.armNeck) { P.o.armFix = null; P.armBones = null; return; }
        P.armWrote = P.armBones.map(b => b.quaternion.clone());
      }
      P.armBones.forEach((b, i) => P.armWrote[i].copy(b.quaternion));
      P.model.updateMatrixWorld(true);
      P.hips.getWorldPosition(_amA); P.armNeck.getWorldPosition(_amB); _amD.subVectors(_amA, _amB).normalize();   // the body's own down
      P.armBones.forEach((b, i) => {
        const ch = b.children.find(c => c.isBone); if (!ch) return;
        b.getWorldPosition(_amA); ch.getWorldPosition(_amB);
        _amB.sub(_amA).normalize(); _amA.crossVectors(_amB, _amD);
        if (_amA.lengthSq() < 1e-8) return;
        _amA.normalize(); b.parent.getWorldQuaternion(_amP); _amA.applyQuaternion(_amP.invert());
        b.quaternion.premultiply(_amQ.setFromAxisAngle(_amA, THREE.MathUtils.degToRad(i < 2 ? F.sh : F.arm)));
        b.updateMatrixWorld(true);
      });
    }
    /* THE BECKON (CP13, the films' second vision review: his talking take and a nod, seen from the corridor, read as
       nothing — no hand came up). His near hand comes up over his counter toward the corridor, palm down, and flaps toward
       him three times — the Thai "come". After the mixer and his shoulders' ease, each of the arm's three bones laid
       along its aim in his own body's frame (a Mixamo bone's length is its +y), and put back before the mixer writes again
       (the v11.5 law: beckonPre runs before armsPre, beckonPost after armsPost); on wall time */
    const BK_SECS = 2.1;
    const _bkQ = new THREE.Quaternion(), _bkP = new THREE.Quaternion(), _bkR = new THREE.Quaternion(), _bkI = new THREE.Quaternion(), _bkId = new THREE.Quaternion();
    const _bkV = new THREE.Vector3(), _bkU = new THREE.Vector3(0, 1, 0), _bkF = new THREE.Vector3(), _bkL = new THREE.Vector3(), _bkAx = new THREE.Vector3();
    const _bkD = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    function beckonPre(P) { if (P.bkOn) { P.bkBones.forEach((b, i) => b.quaternion.copy(P.bkWrote[i])); P.bkOn = false; } }
    function beckonPost(P) {
      if (!P.model || (P.bkU == null && !P.bkT)) return;
      /* (a film poses it by its own clock, `bkU`, so a seek, a pause and a slow phone land on the same arm — the v6.4 law;
         a beat in play by wall time, `bkT`) */
      const u = P.bkU != null ? P.bkU : (performance.now() / 1000 - P.bkT) / BK_SECS;
      if (u < 0 || (P.bkU != null && u >= 1)) return;
      if (u >= 1) { P.bkT = 0; return; }
      if (!P.bkBones) {
        const find = (re) => { let q = null; P.model.traverse(b => { if (!q && b.isBone && re.test(b.name)) q = b; }); return q; };
        P.bkBones = [find(/LeftArm(_\d+)?$/), find(/LeftForeArm(_\d+)?$/), find(/LeftHand(_\d+)?$/)];
        if (P.bkBones.some(b => !b)) { P.bkT = 0; P.bkBones = null; return; }
        P.bkWrote = P.bkBones.map(b => b.quaternion.clone());
      }
      P.bkBones.forEach((b, i) => P.bkWrote[i].copy(b.quaternion));
      P.bkOn = true;
      const W = smooth(cl01(u / 0.2)) * (1 - smooth(cl01((u - 0.8) / 0.2)));        // up over 0.4 s, down over 0.4 s
      const flap = -0.15 - 0.6 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * cl01((u - 0.2) / 0.6)));   // the fingers' edge down, three times
      P.group.getWorldQuaternion(_bkQ);
      _bkF.set(0, 0, 1).applyQuaternion(_bkQ); _bkF.y = 0; _bkF.normalize(); _bkL.crossVectors(_bkU, _bkF);   // his forward, his left
      /* (half toward the corridor at his left, where the one he calls stands, and raised: photographed straight out over the
         counter it read as a man showing his stock, and pointed AT the lens it was foreshortened to a bar across his
         belly — 45° off the line to the glass, the hand at his shoulder, it reads at any of the film's lenses) */
      _bkD[0].set(0, 0, 0).addScaledVector(_bkU, -0.65).addScaledVector(_bkF, 0.45).addScaledVector(_bkL, 0.62).normalize();   // the upper arm: down, forward, out
      _bkD[1].set(0, 0, 0).addScaledVector(_bkF, 0.55).addScaledVector(_bkL, 0.55).addScaledVector(_bkU, 0.45).normalize();    // the forearm: up, half toward the glass
      _bkAx.crossVectors(_bkD[1], _bkU).normalize();
      _bkD[2].copy(_bkD[1]).applyAxisAngle(_bkAx, flap);                                                                      // the hand, flapping down from it
      P.model.updateMatrixWorld(true);
      P.bkBones.forEach((b, i) => {
        b.getWorldQuaternion(_bkQ);
        _bkV.set(0, 1, 0).applyQuaternion(_bkQ);
        _bkI.setFromUnitVectors(_bkV, _bkD[i]);
        _bkR.slerpQuaternions(_bkId, _bkI, W);
        _bkQ.premultiply(_bkR);
        b.parent.getWorldQuaternion(_bkP);
        b.quaternion.copy(_bkP.invert().multiply(_bkQ));
        b.updateMatrixWorld(true);
      });
    }
    /* he speaks: the talking take eased in over his idle for the line's length, on WALL time */
    function personTalk(P, secs) { if (P) P.talkUntil = performance.now() / 1000 + secs; }
    function peopleTick(wdt) {
      for (const P of people) {
        if (!P.ready || !P.group.visible || Math.abs(P.wx - yaw.position.x) > 80 || Math.abs(P.wz - yaw.position.z) > 80) continue;
        if (P.head && P.headWrote) P.head.quaternion.copy(P.headWrote);
        beckonPre(P); armsPre(P);
        const want = performance.now() / 1000 < P.talkUntil ? (P.o.talkWeight || 1) : 0;
        P.talkW += (want - P.talkW) * (1 - Math.exp(-wdt * 3.2));
        if (P.talk) { P.talk.setEffectiveWeight(P.talkW); P.idle && P.idle.setEffectiveWeight(1 - P.talkW * 0.85); }
        if (P.mixer) P.mixer.update(wdt);
        // the two takes stand him in different places: keep his feet where the idle puts them
        if (P.talk) { _pv.copy(P.rootTalk).sub(P.rootIdle).multiplyScalar(P.talkW); P.model.position.set(-_pv.x, 0, -_pv.z); }
        armsPost(P); beckonPost(P);
        if (P.head) {
          if (!P.headWrote) P.headWrote = new THREE.Quaternion();
          P.headWrote.copy(P.head.quaternion);
          let ty = 0, tp = 0;
          const filmLook = cntLive.ownerLook > 0 && P.wx > 100;            // film K: he looks straight at him
          if (P.look > 0 && (getState() === 'play' || filmLook)) {
            P.head.getWorldPosition(_hp); camera.getWorldPosition(_cp);
            if (filmLook && cntLive.lookPt) _cp.copy(cntLive.lookPt);       // (v24.7: film K's side shots — at the player, not the lens)
            const dx = _cp.x - _hp.x, dz = _cp.z - _hp.z, dy = _cp.y - _hp.y;
            const a = Math.atan2(dx, dz) - P.group.rotation.y, yawTo = Math.atan2(Math.sin(a), Math.cos(a));
            if (Math.abs(yawTo) < 1.7 && Math.hypot(dx, dz) < (filmLook ? 12 : 7)) { ty = THREE.MathUtils.clamp(yawTo, -0.9, 0.9); tp = THREE.MathUtils.clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.35, 0.3); }
          }
          const k = 1 - Math.exp(-wdt * 2.4);
          P.lookYaw += (ty * P.look - P.lookYaw) * k; P.lookPitch += (tp * P.look - P.lookPitch) * k;
          if (Math.abs(P.lookYaw) + Math.abs(P.lookPitch) > 1e-4) { _pe.set(P.lookPitch, P.lookYaw, 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
          /* a nod, twice — "come in" (CP13, the films' vision review: the opening film's beckon was his talking take alone,
             his hands below the glass case from the corridor, and read as nothing). On wall time; a positive pitch is down */
          if (P.nodT || P.nodU != null) {
            const u = P.nodU != null ? P.nodU : (performance.now() / 1000 - P.nodT) / 1.4;   // (a film's by its own clock, as the beckon)
            if (u < 0 || u >= 1) { if (P.nodU == null) P.nodT = 0; }
            else { _pe.set(0.2 * Math.sin(u * Math.PI * 2) ** 2, 0, 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
          }
        }
      }
    }
    /* CHAD'S owner behind his counter, turned to the player (chapter 4's World H numbers: v21.32's model on its
       retargeted standing idle and his own talking take, his shoulders eased toward his body) */
    cntLive.owner = mkPerson('owner', { parent: SH.shopG, x: SH.OWN.x, z: SH.OWN.z, ry: -Math.PI / 2, height: 1.66, idle: 'Idle_9',
      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });

    /* a sound at a place in the world, panned by where it is against his look (the lens's right, in the ground's plane) */
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z, d = Math.hypot(dx, dz) || 1, a = yaw.rotation.y;
      return cl01(((dx * Math.cos(a) - dz * Math.sin(a)) / d + 1) / 2) * 2 - 1;
    }
    function sfxAt(name, vol, x, z) { return worldSfx && !(soundOff && soundOff()) ? worldSfx(name, vol, 1, x == null ? 0 : panAt(x, z) * 0.7) : null; }
    /* a one-shot brought down, not cut dead (the engine's worldSfx hands back the source and its gain, `__g`) */
    function sfxDown(src, secs = 0.3) {
      if (!src) return;
      try { const t = src.context.currentTime, g = src.__g && src.__g.gain;
            if (g) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + secs); }
            src.stop(t + secs + 0.02); } catch { /* already over */ }
    }
    /* v24.5 (R1-3, R1-4): a LOOP the chapter starts on its own moment — from its head, at its level at once — and brings
       down with sfxDown. A bed is started the first frame it is raised and then runs on at gain 0 for the rest of the
       chapter, so the box's tune at the counter faded in under its first notes (the bed's ease on top of the engine's) and,
       on a replay, came in wherever its source had got to. The engine's loop window, [0.06, d − 0.06]: the files are padded
       for it (masters/v24.5/padloop.py) */
    function loopAt(name, vol, x, z) {
      const src = sfxAt(name, vol, x, z); if (!src) return null;
      try { src.loop = true; src.loopStart = 0.06; src.loopEnd = Math.max(0.2, src.buffer.duration - 0.06); } catch { /* a stub */ }
      src.addEventListener('ended', () => { src.__ended = true; });   // (the engine brings a world sound down at the title)
      return src;
    }
    const LULL_RUNDOWN = 20.226;                                   // k5lullroom: where its run-down begins (fates3.py)
    if (warmSounds) warmSounds(['k5bundle', 'k5figset', 'k5set', 'k5wind', 'k5lullaby', 'k5bellsfaint', 'k5slip', 'k5bag', 'k5boxloop']);

