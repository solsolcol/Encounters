    /* ---------------------------------------------------------- the people of this chapter
       Sized from POSED BONES and grounded on the lowest (the v3.8/v4.7 law), each take's foot centre measured so a
       crossfade between two takes authored apart never walks her through her counter (ch3's granny, v5.22), culled by
       a sphere round the posed skin (v18.5's law), the head's look laid on after the mixer and put back before it runs
       again (the v11.5 law). A failed download leaves the place empty, never a block of a person (v21.16). */
    const people = [];
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _hp = new THREE.Vector3(), _cp = new THREE.Vector3();
    function mkPerson(key, o) {
      /* (CP7: `o.parent` — a person may stand in another world's group, World H's at x +250; `wx` is where he stands in the
         world, which peopleTick compares with the player's x, so a world he is not in is not animated. `o.at` parks the
         idle take on one frame — a man who stands still on a take that walks; `o.then(P)` once he has landed; and
         `o.armFix`, chapter 3's stand-in shoulders, armsPost) */
      const parent = o.parent || worldY;
      const group = new THREE.Group(); group.position.set(o.x, 0, o.z); group.rotation.y = o.ry || 0; parent.add(group);
      let wx = o.x; for (let p = parent; p && p !== world; p = p.parent) wx += p.position.x;
      let wz = o.z; for (let p = parent; p && p !== world; p = p.parent) wz += p.position.z;   // (v22.3, L8-3: the pockets stand off in z)
      const P = { key, group, wx, wz, model: null, mixer: null, idle: null, talk: null, head: null, headWrote: null, ready: false, o,
                  talkUntil: 0, talkW: 0, lookYaw: 0, lookPitch: 0, look: o.look || 0, rootIdle: new THREE.Vector3(), rootTalk: new THREE.Vector3(),
                  inner: null, alpha: o.hidden ? 0 : 1, mats: [] };
      if (o.hidden) group.visible = false;
      /* a STILL figure (`o.still`): a scan with no rig — Chad's ghost (tools/prepstatic.mjs: one mesh, in metres, the
         face to +z, the hem on y 0). As a ghost she is drawn in TWO passes, both in the transparent queue so the shop
         behind her is already painted: her depth first (no colour), then her colour on that depth only — so at 0.72
         she is one pale figure with her own hair in front of her own face, never a blend of her back through her
         front (v12.4: one baked mesh through the plain transparent path lost whole parts of the cyclist) */
      if (o.still) {
        parseOnce(key).then((gltf) => {
          if (!alive) return;
          const g = gltf.scene.clone(true);
          const bb = new THREE.Box3().setFromObject(g), s = o.height / Math.max(0.01, bb.max.y - bb.min.y);
          const inner = new THREE.Group(); inner.scale.setScalar(s); inner.position.y = -bb.min.y * s + 0.004; inner.add(g); group.add(inner);
          const pres = [];
          g.traverse(m => { if (!m.isMesh) return;
            m.castShadow = !LOW && !o.ghost; m.receiveShadow = false;
            for (const mm of [].concat(m.material)) { const t = mm && mm.map;       // a generated scan's atlas: no mipmaps (v19.8)
              if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } }
            if (o.ghost) {
              const col = m.material.clone(); col.transparent = true; col.depthWrite = false; col.depthFunc = THREE.LessEqualDepth; col.opacity = 1;
              m.material = col; m.renderOrder = 41; P.mats.push(col); mats.push(col);
              const pre = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true, opacity: 1,
                polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }); mats.push(pre);   // a hair behind: her colour always passes it
              const pm = new THREE.Mesh(m.geometry, pre); pm.renderOrder = 40;
              pm.position.copy(m.position); pm.quaternion.copy(m.quaternion); pm.scale.copy(m.scale); pres.push([m.parent, pm]);
            } });
          for (const [par, pm] of pres) par.add(pm);
          P.inner = inner; P.model = g; P.mixer = null; P.scale = s; P.ready = true;
          if (o.then) o.then(P);                                   // (v23.1: ending A's reflection recolours her, as the rigged ones are)
        }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); });
        people.push(P);
        return P;
      }
      parseOnce(key).then((gltf) => {
        if (!alive) return;
        const g = cloneSkinned(gltf.scene);
        g.traverse(m => { if (m.isMesh) { m.castShadow = !LOW && !o.ghost; m.receiveShadow = false;
          /* these are Meshy scans (Chad's people): black hair packed flush against white cloth in the atlas, so every
             shrunken copy of the sheet greys the hair — drawn without mipmaps, e3c2's v19.8 law (zavNoMip, v5.11);
             the photographs had the girl as a grey mannequin at the edge of the frame */
          for (const mm of [].concat(m.material)) { const t = mm && mm.map;
            if (t && t.generateMipmaps !== false) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; } }
          if (o.ghost) { m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false; m.material.opacity = 1; P.mats.push(m.material); mats.push(m.material); } } });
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
          const ts = o.at != null ? [o.at] : [0, 1, 2, 3, 4, 5].map(k => idleC.duration * k / 6);   // a parked take: sized and grounded on its one frame
          for (const tt of ts) {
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
        if (idleC) { P.idle = mx.clipAction(idleC); P.idle.reset().setEffectiveTimeScale(o.idleRate || 1).setEffectiveWeight(1).play();
                     if (o.at != null) { P.idle.time = o.at; P.idle.setEffectiveTimeScale(0); } }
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
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); });
      people.push(P);
      return P;
    }
    /* CHAPTER 3's STAND-IN SHOULDERS (its armsPre/armsPost, v21.1): a take retargeted onto a rig from another carries
       the source's shoulders a little shrugged and its arms ~14° out — each shoulder and upper arm is turned toward the
       body's own down by a few degrees after the mixer, and put back before it writes again (the v11.5 law) */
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
    /* she speaks: the talking take eased in over her idle for the line's length, on WALL time */
    function personTalk(P, secs) { if (P) P.talkUntil = performance.now() / 1000 + secs; }
    function peopleTick(wdt) {
      for (const P of people) {
        if (!P.ready || !P.group.visible || Math.abs(P.wx - yaw.position.x) > 80 || Math.abs(P.wz - yaw.position.z) > 80) continue;
        if (P.head && P.headWrote) P.head.quaternion.copy(P.headWrote);
        armsPre(P);
        const want = performance.now() / 1000 < P.talkUntil ? (P.o.talkWeight || 1) : 0;
        P.talkW += (want - P.talkW) * (1 - Math.exp(-wdt * 3.2));
        if (P.talk) { P.talk.setEffectiveWeight(P.talkW); P.idle && P.idle.setEffectiveWeight(1 - P.talkW * 0.85); }
        if (P.mixer) P.mixer.update(wdt);                         // (a still figure has none)
        // the two takes stand her in different places: keep her feet where the idle puts them
        if (P.talk) { _pv.copy(P.rootTalk).sub(P.rootIdle).multiplyScalar(P.talkW); P.model.position.set(-_pv.x, 0, -_pv.z); }
        armsPost(P);
        if (P.head) {
          if (!P.headWrote) P.headWrote = new THREE.Quaternion();
          P.headWrote.copy(P.head.quaternion);
          let ty = 0, tp = 0;
          const filmLook = (hLive.look && P.wx > 100) || (endLive.on && P.wx < -100)    // CP7: the run-out film's stares; CP9: the endings;
                        || (oLive.on && oLive.where === 'mall' && Math.abs(P.wx) < 100);   // CP10: the keeper, as he comes in
          if (P.look > 0 && (getState() === 'play' || filmLook)) {
            P.head.getWorldPosition(_hp); camera.getWorldPosition(_cp);
            const dx = _cp.x - _hp.x, dz = _cp.z - _hp.z, dy = _cp.y - _hp.y;
            const a = Math.atan2(dx, dz) - P.group.rotation.y, yawTo = Math.atan2(Math.sin(a), Math.cos(a));
            if (Math.abs(yawTo) < 1.7 && Math.hypot(dx, dz) < (filmLook ? 12 : 7)) { ty = THREE.MathUtils.clamp(yawTo, -0.9, 0.9); tp = THREE.MathUtils.clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.35, 0.3); }
          }
          const k = 1 - Math.exp(-wdt * 2.4);
          P.lookYaw += (ty * P.look - P.lookYaw) * k; P.lookPitch += (tp * P.look - P.lookPitch) * k;
          if (Math.abs(P.lookYaw) + Math.abs(P.lookPitch) > 1e-4) { _pe.set(P.lookPitch, P.lookYaw, 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
          // CP10: a head shaken "no" (the opening film's Golden Mile owner), on the film's own clock
          if (P.shakeAmp > 1e-4) { _pe.set(0, P.shakeAmp * Math.sin((P.shakeT || 0) * 11.0), 0, 'YXZ'); _pq.setFromEuler(_pe); P.head.quaternion.multiply(_pq); }
        }
      }
    }

