    /* ------------------------------------------------------------------ THE MERIT FILM, driven
       Everything the film shows is a function of its own clock (meritFrame(t)), so a seek, a skip, a replay and a
       one-frame-a-second phone all land on the same picture (v19.5's yantAt). The film itself (meritFilm, below)
       holds only its cues, its words, its fades and one track that calls this. Shots, film seconds:
         S1  0.85–8.6   the courtyard at sunset from low by the bodhi: the hall's three gables against the glow, the bell
         S2  8.6–12.0   his eyes just inside the door: down the hall to the Buddha, then to the donation box, his
                        envelope in his hand
         S2b 12.0–14.0  the slot, low across the lid: the envelope going in
         S3  14.0–22.2  kneeling before the monk, his hands joined; the dedication, whispered
         S4  22.2–26.6  the pour: the brass vessel's thin stream into the silver bowl as the monk begins the verse
         S4b 26.6–30.6  the monk chanting, his head dipping with each line
         S4c 30.6–35.7  the bowl filling, the stream thinning to drops; black
         S6  35.7–50.9  the bodhi's roots: the bowl's water poured on the earth, the breeze, leaves falling, a pale light
                        rising from the wet earth and the lens rising with it into the dusk; black */
    const M_DUSK = {
      stops: [[0.00, '#f4ad74'], [0.10, '#e48c6a'], [0.30, '#b86e7c'], [0.60, '#433f74'], [1.00, '#131a38']],
      bg: 0x6a4458, fog: [0xc88c78, 0.0055],
      hemi: [0xffc8b0, 0x3a2a30, 0.92], key: [0xffa458, 1.25, -6.2, 1.1, -7.8], fill: [0x8a90c8, 0.32],
      stars: 0, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xffd4b8, 0x3a2a30, 0.95], vmKey: [0xffb070, 0.8]
    };
    const M_HALL = {
      stops: [[0.00, '#f4ad74'], [0.30, '#b86e7c'], [1.00, '#131a38']],
      bg: 0x2a1c18, fog: [0x2a2018, 0.008],
      hemi: [0xffe2c4, 0x4a3426, 0.95], key: [0xffc08a, 0.8, -6, 2.4, -2.5], fill: [0xffd8b0, 0.38],
      stars: 0, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xffe2c8, 0x4a3426, 1.0], vmKey: [0xffc890, 0.85]
    };
    const MF = { s1: 0.85, s2: 8.6, s2b: 12.0, s3: 14.0, s4: 22.2, s4b: 26.6, s4c: 30.6, s6: 35.7, end: 50.9,   // (v23.1: the climb held 2.5 s longer, Chad's ask)
                 chant: 22.4, pour0: 22.6, pour1: 34.5, earth0: 36.4, earth1: 39.4, breeze: 39.4, mote: 40.4 };
    /* (v23.1, Chad: "As it flies up into the sky, have the scene extend for about 2-3 more seconds, so the music has more
       time to swell up". The lens rises with the light for 8.1 s where it rose for 5.6, and the picture goes 2.5 s later) */
    const MF_CLIMB = 8.1, MF_GONE = MF.end - 2.2;              // the climb's length; when the light and the picture start to go
    const _mp = new THREE.Vector3(), _mt = new THREE.Vector3(), _ms = new THREE.Vector3(), _mw = new THREE.Vector3(), _mqa = new THREE.Quaternion();
    const wz = (z) => z + MZ;                                   // pocket-local z to the world's
    function camLook(px, py, pz, tx, ty, tz) {                  // put the lens at p (local), aimed at t (local)
      yaw.position.set(px, py, wz(pz));
      const dx = tx - px, dy = ty - py, dz = tz - pz;
      yaw.rotation.y = Math.atan2(-dx, -dz);
      pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
    }
    function lerp3(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    /* (v22.3, L8-4: the stream was a new TubeGeometry every frame of both pours — new buffers on the GPU sixty times a
       second; it is ONE tube now, made once, its rings re-laid along the fall in place) */
    const ST_K = 28, ST_R = 6;
    const _qsP = new THREE.Vector3(), _qsT = new THREE.Vector3(), _qsN = new THREE.Vector3(), _qsB = new THREE.Vector3(), _qsZ = new THREE.Vector3(0, 0, 1), _qsX = new THREE.Vector3(1, 0, 0);
    function mStreamGeo() {
      if (mLive.streamGeo) return mLive.streamGeo;
      const n = ST_K * (ST_R + 1), g = new THREE.BufferGeometry(), uv = new Float32Array(n * 2), idx = [];
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
      for (let i = 0; i < ST_K; i++) for (let j = 0; j <= ST_R; j++) { const k = i * (ST_R + 1) + j; uv[k * 2] = i / (ST_K - 1); uv[k * 2 + 1] = j / ST_R; }   // TubeGeometry's layout
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      for (let i = 0; i < ST_K - 1; i++) for (let j = 0; j < ST_R; j++) {
        const a = i * (ST_R + 1) + j, b = (i + 1) * (ST_R + 1) + j, c = (i + 1) * (ST_R + 1) + j + 1, d = i * (ST_R + 1) + j + 1;
        idx.push(a, b, d, b, c, d);
      }
      g.setIndex(idx);
      mLive.streamGeo = g; mLive.stream.geometry = g;
      return g;
    }
    function mStreamTo(p0, dir, speed, yEnd, radius) {           // a falling stream's tube, from p0 to the level yEnd (the pocket's own coordinates: the tube is its child)
      const pts = []; let x = p0.x, y = p0.y, z = p0.z, vx = dir.x * speed, vy = dir.y * speed, vz = dir.z * speed;
      for (let i = 0; i < 40 && y > yEnd; i++) { pts.push(new THREE.Vector3(x, y, z)); const h = 0.012; x += vx * h; y += vy * h; z += vz * h; vy -= 9.8 * h; }
      pts.push(new THREE.Vector3(x, Math.max(yEnd, y), z));
      if (pts.length < 2) pts.push(new THREE.Vector3(x, yEnd, z));
      // the fall's polyline, cut into ST_K rings evenly by length, each ring round the tangent there
      const g = mStreamGeo(), pos = g.attributes.position.array, nor = g.attributes.normal.array, L = [0];
      for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const total = Math.max(1e-6, L[L.length - 1]);
      let seg = 0;
      for (let i = 0; i < ST_K; i++) {
        const sl = total * i / (ST_K - 1);
        while (seg < pts.length - 2 && L[seg + 1] < sl) seg++;
        const a = pts[seg], b = pts[Math.min(seg + 1, pts.length - 1)], f = cl01((sl - L[seg]) / Math.max(1e-6, L[seg + 1] - L[seg]));
        _qsP.lerpVectors(a, b, f); _qsT.subVectors(b, a); if (_qsT.lengthSq() < 1e-12) _qsT.set(0, -1, 0); _qsT.normalize();
        _qsN.crossVectors(_qsT, _qsZ); if (_qsN.lengthSq() < 1e-6) _qsN.crossVectors(_qsT, _qsX);
        _qsN.normalize(); _qsB.crossVectors(_qsT, _qsN);
        for (let j = 0; j <= ST_R; j++) {
          const th = j / ST_R * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th), k = (i * (ST_R + 1) + j) * 3;
          const nx = c * _qsN.x + sn * _qsB.x, ny = c * _qsN.y + sn * _qsB.y, nz = c * _qsN.z + sn * _qsB.z;
          nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz;
          pos[k] = _qsP.x + radius * nx; pos[k + 1] = _qsP.y + radius * ny; pos[k + 2] = _qsP.z + radius * nz;
        }
      }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
      return pts[pts.length - 1];
    }
    let mShotWas = '', mHolding = false, mLit = null;
    /* what was chosen by photograph (a probe may try others: stage.merit.tune, then rehold()) — the clasp's height
       kneeling before the monk, how far his fingers relax round the envelope, and where it sits in his hand */
    const mTune = { s3y: -0.30, relax: 0.8, envPos: [0.02, -0.01, -0.2], envRot: [-0.3, 0.12, 0] };
    function mLight(p) { if (mLit !== p && kit && kit.daylight) { kit.daylight(p, 0); mLit = p; } }
    function meritShot(t) {
      return t < MF.s2 ? 'S1' : t < MF.s2b ? 'S2' : t < MF.s3 ? 'S2b' : t < MF.s4 ? 'S3' : t < MF.s4b ? 'S4' : t < MF.s4c ? 'S4b' : t < MF.s6 ? 'S4c' : 'S6';
    }
    function meritBegin() {
      mLive.on = true; worldM.visible = true; mShotWas = ''; mLit = null;
      if (kit && kit.captions) kit.captions(null);
    }
    function meritEnd() {
      mLive.on = false; worldM.visible = false; mShotWas = ''; mLit = null;
      if (mHolding && kit && kit.hold) { if (!kit.holding || kit.holding() === mLive.envelope) kit.hold(null); }
      mHolding = false;
      if (kit && kit.captions) kit.captions(null);
      if (mLive.stream) mLive.stream.visible = false;
      for (const d of mLive.drops) d.s.visible = false;
      camera.fov = 72; camera.updateProjectionMatrix();
    }
    function meritFrame(t, api) {
      if (!mLive.on) meritBegin();
      const shot = meritShot(t), F = MHALL.F, ss = smooth;
      const hr = api && api.handsRoot;
      mLive.t = t;
      // the light, the hands and the lens follow the shot
      mLight(shot === 'S1' || shot === 'S6' ? M_DUSK : M_HALL);
      mLive.duskTo = shot === 'S1' || shot === 'S6' ? 1 : 0.32;
      const handsOn = shot === 'S2' || shot === 'S3';
      if (hr) hr.visible = handsOn;
      if (api && api.armR) api.armR.visible = handsOn;
      const wantHold = shot === 'S2';
      if (wantHold !== mHolding && kit && kit.hold) {
        if (wantHold) { mLive.envelope.visible = true; kit.hold(mLive.envelope, { pos: mTune.envPos, rot: [ARM_INV.x + mTune.envRot[0], ARM_INV.y + mTune.envRot[1], ARM_INV.z + mTune.envRot[2]] }); }
        else if (!kit.holding || kit.holding() === mLive.envelope) kit.hold(null);
        mHolding = wantHold;
      }
      const fov = shot === 'S2b' ? 40 : shot === 'S4' ? 36 : shot === 'S4b' ? 46 : shot === 'S4c' ? 34 : shot === 'S6' ? 46 + 10 * ss(cl01((t - (MF.mote + 0.2)) / MF_CLIMB)) : 72;
      if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
      if (shot !== mShotWas) { mShotWas = shot; if (shot === 'S3' && api && api.dirtyShadows) api.dirtyShadows(2); }

      /* ---- the shots' lenses */
      if (shot === 'S1') {
        const k = ss(cl01((t - MF.s1) / (MF.s2 - MF.s1)));
        const p = lerp3([7.6, 0.55, 13.0], [6.7, 0.72, 11.6], k), q = lerp3([-0.6, 6.2, -2.0], [-0.6, 7.5, -2.0], k);
        camLook(p[0], p[1], p[2], q[0], q[1], q[2]);
      } else if (shot === 'S2') {
        /* just inside the door: down the hall to the Buddha, then (an eased pan of the angles themselves, so it sweeps
           evenly) down to the donation box by the door, a step nearer; the envelope in his hand, his fingers round it */
        const pan = ss(cl01((t - (MF.s2 + 1.0)) / 1.6)), push = ss(cl01((t - MF.s2) / (MF.s2b - MF.s2)));
        const P = [MBOX.x + 1.05 - 0.4 * push, F + 1.62, MBOX.z + 1.0 - 0.32 * push];
        const aim = (q) => [Math.atan2(-(q[0] - P[0]), -(q[2] - P[2])), Math.atan2(q[1] - P[1], Math.hypot(q[0] - P[0], q[2] - P[2]))];
        const A = aim([0, F + 2.0, MALT.z]), B = aim([MBOX.x, F + 1.12, MBOX.z]);
        yaw.position.set(P[0], P[1], wz(P[2])); yaw.rotation.y = A[0] + (B[0] - A[0]) * pan; pitch.rotation.x = A[1] + (B[1] - A[1]) * pan;
        if (api && api.handsPose) api.handsPose(0, 0, { from: 'rest', relax: mTune.relax });
      } else if (shot === 'S2b') {
        // low across the lid, the box's words below the slot; a phone's narrow frame stands further back
        const k = ss(cl01((t - MF.s2b) / (MF.s3 - MF.s2b))), back = camera.aspect < 1 ? 1.35 : 1;
        camLook(MBOX.x + 0.16 * back, F + 1.33 + 0.02 * back, MBOX.z + (0.62 - 0.05 * k) * back, MBOX.x, F + 1.13, MBOX.z + 0.06);
      } else if (shot === 'S3') {
        const k = ss(cl01((t - MF.s3) / (MF.s4 - MF.s3)));
        camLook(MKNEEL.x + 0.04 * k, F + 0.95, MKNEEL.z, MDAIS.x + 0.05, F + 1.27 - 0.03 * k, MDAIS.z);
        if (api && api.handsPose) api.handsPose(0, 0, { y: mTune.s3y });
      } else if (shot === 'S4' || shot === 'S4c') {
        const c4 = shot === 'S4', k = ss(cl01((t - (c4 ? MF.s4 : MF.s4c)) / (c4 ? MF.s4b - MF.s4 : MF.s6 - MF.s4c)));
        // the vessel held from above the frame: its spout and the curve of its belly in, the rest cut by the top edge
        if (c4) camLook(MBOWL.x + 0.03, F + 0.16 - 0.015 * k, MBOWL.z + 0.44 - 0.05 * k, MBOWL.x - 0.02, F + 0.065, MBOWL.z);
        else camLook(MBOWL.x + 0.27 - 0.03 * k, F + 0.17, MBOWL.z + 0.27 - 0.03 * k, MBOWL.x, F + 0.07, MBOWL.z);
      } else if (shot === 'S4b') {
        const k = ss(cl01((t - MF.s4b) / (MF.s4c - MF.s4b)));
        camLook(MDAIS.x - 1.3 + 0.18 * k, F + 1.2, MDAIS.z + 0.62 - 0.08 * k, MDAIS.x + 0.06, F + 1.27, MDAIS.z);
      } else {
        /* S6: down on the earth of the plinth, S4's language (the vessel held from above the frame): the bowl comes in
           at the top edge, tipped, the water onto the roots in the middle of the frame, the trunk's foot beyond — then
           the lens rises and turns up with the light, up the trunk, through the canopy, into the dusk. (The first cut
           stood two metres back with the whole bowl in the air and no one holding it, the trunk a dark mass behind) */
        const L6 = s6Lens(t);
        yaw.position.set(L6.cam[0], L6.cam[1], wz(L6.cam[2]));
        yaw.rotation.y = L6.yaw; pitch.rotation.x = L6.pitch;
      }
      mLive.monkNod = 0;
      if (t >= MF.chant && t < MF.chant + 12.5) {
        // his head dips with each of the verse's four lines (measured on the shipped take: 0, 3.56, 6.71, 9.73 s)
        const u = t - MF.chant;
        for (const p of [0, 3.56, 6.71, 9.73]) { const d = u - p; if (d > 0 && d < 2.4) mLive.monkNod = Math.max(mLive.monkNod, Math.sin(Math.PI * d / 2.4) * 0.11); }
      }
      meritFx(t);
    }
    /* S6's lens at any moment of its clock, as a value (v24.6: the falling leaves are let go against the frame it holds
       at their own moment, so the shot and they share this one function) — (from the trunk's side: looking down at the
       spot with the trunk off to the right of the frame — on a phone's narrow frame out of it — where the first insert
       stood across the spot from the trunk and filled the top of the picture with a dark mass); its tilt held at 1.2 */
    function s6Lens(t) {
      const spot = { x: MTREE.x - 0.62, y: MTREE.h, z: MTREE.z + 0.42 }, ss = smooth;      // (meritFrame's own name for it)
      const rk = ss(cl01((t - (MF.mote + 0.2)) / MF_CLIMB)), push = ss(cl01((t - MF.s6) / (MF.mote - MF.s6)));
      const mote = moteAt(t, spot);
      const cam = lerp3(lerp3([spot.x - 0.17, spot.y + 0.64, spot.z + 0.76], [spot.x - 0.14, spot.y + 0.6, spot.z + 0.7], push),
                        [spot.x - 1.5, spot.y + 1.15, spot.z + 1.7], rk);
      const tgt = lerp3([spot.x + 0.05, spot.y + 0.04, spot.z - 0.05], [mote.x, mote.y, mote.z], ss(cl01((t - (MF.mote + 0.6)) / 2.0)));
      const dx = tgt[0] - cam[0], dy = tgt[1] - cam[1], dz = tgt[2] - cam[2];
      return { cam, yaw: Math.atan2(-dx, -dz), pitch: Math.min(1.2, Math.atan2(dy, Math.hypot(dx, dz))), fov: 46 + 10 * rk };
    }
    /* (v24.6) THE LEAVES THE LIGHT PASSES THROUGH. Leaf i of 150 is let go at its own moment of the climb (one every
       0.05 s), from the frame the lens holds at that moment (`s6Lens`) — two in five just above its top, three in five
       from the canopy in its upper part — 2.2–9.7 m out and anywhere across that frame's width on THIS screen (a phone's
       is a narrow slice); it falls at 0.75–1.2 m/s, drifting and swaying, faces the lens and tumbles about it as a leaf
       does, grows in over a quarter second and is put away at the earth. All from the clock */
    const _fF = new THREE.Vector3(), _fR = new THREE.Vector3(), _fU = new THREE.Vector3(), _fP = new THREE.Vector3(), _fL = new THREE.Vector3();
    const M_FALL_T0 = MF.mote + 0.3, M_FALL_DT = (MF_GONE - 0.4 - (MF.mote + 0.3)) / M_FALL_N, mFallFrom = [];
    function mFallFrame(t, out) {
      const fall = mLive.fall; if (!fall) return;
      fall.visible = out && t > M_FALL_T0;
      if (!fall.visible) return;
      const aspect = camera.aspect || 1;
      _fL.set(yaw.position.x, yaw.position.y, yaw.position.z - MZ);         // the lens now, in the pocket's own coordinates
      for (let i = 0; i < M_FALL_N; i++) {
        const t0 = M_FALL_T0 + i * M_FALL_DT, u = t - t0;
        if (u <= 0) { fall.setMatrixAt(i, _mFallZero); continue; }
        /* where it is let go depends on its own moment and this screen's shape alone: worked out once and kept */
        let P0 = mFallFrom[i];
        if (!P0 || P0.aspect !== aspect) {
          const L = s6Lens(t0), cy = Math.cos(L.pitch);
          _fF.set(-Math.sin(L.yaw) * cy, Math.sin(L.pitch), -Math.cos(L.yaw) * cy);
          _fR.set(Math.cos(L.yaw), 0, -Math.sin(L.yaw));
          _fU.crossVectors(_fR, _fF);
          const va = THREE.MathUtils.degToRad(L.fov) / 2, ha = Math.atan(Math.tan(va) * aspect);
          const d = 2.2 + 7.5 * Math.pow(hash(i, 51), 1.3);
          /* two in five let go from just above the frame's top, three in five from the canopy inside its upper part (a
             leaf coming away among the leaves it hung with) */
          const hi = hash(i, 57), lx = (hash(i, 53) * 2 - 1) * 0.9 * d * Math.tan(ha);
          const ly = (hash(i, 97) < 0.4 ? 1.04 + 0.3 * hi : -0.15 + 1.1 * hi) * d * Math.tan(va);
          _fP.set(L.cam[0], L.cam[1], L.cam[2]).addScaledVector(_fF, d).addScaledVector(_fR, lx).addScaledVector(_fU, ly);
          P0 = mFallFrom[i] = { x: _fP.x, y: _fP.y, z: _fP.z, aspect };
        }
        _fP.set(P0.x, P0.y, P0.z);
        const v = 0.75 + 0.45 * hash(i, 59), ph = hash(i, 67) * 6.283, w = 1.3 + 0.8 * hash(i, 71);
        const x = _fP.x + (hash(i, 73) - 0.5) * 0.5 * u + Math.sin(u * w + ph) * 0.3;
        const y = _fP.y - v * u;
        const z = _fP.z + (hash(i, 79) - 0.5) * 0.5 * u + Math.cos(u * w * 0.8 + ph) * 0.24;
        if (y < 0.05) { fall.setMatrixAt(i, _mFallZero); continue; }
        _mFallD.position.set(x, y, z); _mFallD.lookAt(_fL);
        _mFallD.rotateZ(ph + Math.sin(u * (1.2 + hash(i, 83))) * 1.3 + u * 0.7);
        const s = (0.1 + 0.07 * hash(i, 61)) * Math.min(1, u / 0.25);
        _mFallD.scale.set(s * Math.max(0.22, Math.abs(Math.cos(u * (1.6 + hash(i, 89)) + ph))), s, 1);
        _mFallD.updateMatrix(); fall.setMatrixAt(i, _mFallD.matrix);
      }
      fall.instanceMatrix.needsUpdate = true;
    }
    /* the pale light that rises from the wet earth: slow first, then up through the canopy into the dusk, turning a
       little as it climbs */
    function moteAt(t, spot) {
      const u = Math.max(0, t - MF.mote);
      _mp.set(spot.x + Math.sin(u * 1.8) * 0.14 * Math.min(1, u), spot.y + 0.06 + 1.55 * Math.pow(u, 1.38), spot.z + Math.cos(u * 1.8) * 0.12 * Math.min(1, u) - u * 0.25);
      return _mp;
    }
    function meritFx(t) {
      const F = MHALL.F, sh = meritShot(t);
      /* ---- the bell, struck at 4.6 s: it swings and settles */
      { const b = mLive.bell, d = t - 4.6;
        b.swing.rotation.z = d > 0 ? Math.sin(d * 4.2) * 0.16 * Math.exp(-d * 0.7) : 0; }
      /* ---- the envelope in the slot (S2b) */
      { const e = mLive.envIn, k = smooth(cl01((t - (MF.s2b + 0.25)) / 1.6));   // its foot already in the slot; pushed home
        e.visible = sh === 'S2b';
        e.position.set(MBOX.x, F + 1.235 + 0.045 - 0.105 * k, MBOX.z); }
      /* ---- the pour (S4, S4c): the vessel tips, the stream falls, the bowl fills, rings run out from where it lands */
      const pouring = sh === 'S4' || sh === 'S4c', inside = sh === 'S2' || sh === 'S2b' || sh === 'S3' || sh === 'S4' || sh === 'S4b' || sh === 'S4c';
      const fillK = cl01((t - MF.pour0) / (MF.pour1 - MF.pour0));
      const flow = t < MF.pour0 ? 0 : t < MF.pour1 - 0.6 ? 1 : t < MF.pour1 ? 1 - (t - (MF.pour1 - 0.6)) / 0.6 : 0;
      { const v = mLive.vessel, tip = smooth(cl01((t - (MF.pour0 - 0.5)) / 0.7)) * (1 - smooth(cl01((t - MF.pour1) / 0.8)));
        v.visible = inside && t > MF.s4 - 0.1 && t < MF.s6;
        v.position.set(MBOWL.x - 0.15, F + 0.155 + 0.03 * (1 - tip), MBOWL.z + 0.004);
        v.rotation.set(0, 0, -0.35 - 0.62 * tip);
        mLive.water.visible = inside && fillK > 0.01;
        const lvl = 0.02 + 0.042 * fillK;
        mLive.water.position.y = lvl;
        /* (v22.3, L6-5: its radius is the bowl's INSIDE at that level — the lathe's own inner profile, a hair in — where
           it grew from 6.8 cm at the bottom, through the wall, 6.4 cm there) */
        { const y = lvl, ir = y <= 0.016 ? 0 : y < 0.026 ? 0.06 * (y - 0.016) / 0.01 : y < 0.05 ? 0.06 + 0.02 * (y - 0.026) / 0.024
                       : y < 0.074 ? 0.08 + 0.008 * (y - 0.05) / 0.024 : 0.088 + 0.006 * Math.min(1, (y - 0.074) / 0.008);
          mLive.water.scale.setScalar(Math.max(0.01, ir * 0.996 - 0.0015) / 0.08); }
        const st = mLive.stream;
        if (pouring && flow > 0.02) {
          v.updateMatrix();
          _ms.copy(v.userData.spout).applyMatrix4(v.matrix);         // the spout's tip, in the pocket's coordinates
          _mw.set(Math.cos(v.rotation.z), Math.sin(v.rotation.z), 0).normalize();
          const end = mStreamTo(_ms, _mw, 0.32 + 0.1 * flow, F + lvl, 0.0028 * (0.45 + 0.55 * flow));
          st.visible = true; mLive.streamMat.opacity = 0.62 * Math.min(1, flow * 1.5);
          mLive.streamMat.map.offset.y = -t * 2.6;
          mLive.hit = end;
        } else st.visible = false;
        // the rings on the water, from the stream's foot
        mLive.ripples.forEach((rp, i) => {
          const live = pouring && flow > 0.05 && mLive.hit;
          const ph = ((t * 1.25 + i / mLive.ripples.length) % 1);
          rp.r.visible = !!live;
          if (!live) return;
          rp.r.position.set(mLive.hit.x - MBOWL.x, lvl + 0.0008, mLive.hit.z - MBOWL.z);
          const sc = 0.4 + ph * 2.2; rp.r.scale.set(sc, sc, sc);
          rp.r.material.opacity = (1 - ph) * 0.55 * flow;
        });
        // glints thrown up where the water lands, and catching the light on the stream
        mLive.drops.forEach((d, i) => {
          const live = pouring && flow > 0.05 && mLive.hit;
          d.s.visible = !!live; if (!live) return;
          const ph = ((t * 1.7 + i * 0.137) % 1), a = i * 2.4;
          d.s.position.set(mLive.hit.x + Math.cos(a) * 0.012 * ph, mLive.hit.y + 0.018 * Math.sin(Math.PI * ph), mLive.hit.z + Math.sin(a) * 0.012 * ph);
          d.s.material.opacity = 0.85 * Math.sin(Math.PI * ph) * flow; const s = 0.006 + 0.006 * Math.sin(Math.PI * ph); d.s.scale.set(s, s, 1);
        });
      }
      /* ---- S6: the bowl tipped over the roots, the earth darkening, the breeze and its petals, the light rising */
      { const out = sh === 'S6', b2 = mLive.bowl2, spot = { x: MTREE.x - 0.62, y: MTREE.h, z: MTREE.z + 0.42 };
        const tilt = smooth(cl01((t - (MF.earth0 - 0.2)) / 1.0)) * (1 - smooth(cl01((t - MF.earth1) / 0.6)));
        const lift = smooth(cl01((t - (MF.earth1 + 0.4)) / 0.8));
        b2.visible = out && lift < 0.98;
        // its foot at the top edge of the low frame (S6's lens): held from above, the rest of it out of the picture
        b2.position.set(spot.x - 0.07, spot.y + 0.46 + 0.6 * lift, spot.z + 0.09);   // (v22.3, L6-2: 9 cm up — at 0.37 a desktop saw 88–100 % of it, pouring, held by no one; now its lip pours from the top fifth and the rest is above the frame)
        b2.rotation.set(0, Math.PI / 4, 0); b2.rotateOnAxis(_mt.set(1, 0, 0), -1.25 * tilt);
        const eflow = out && t > MF.earth0 && t < MF.earth1 ? Math.min(1, (t - MF.earth0) * 3) * Math.min(1, (MF.earth1 - t) * 2) : 0;
        if (out && eflow > 0.02) {
          b2.updateMatrix();
          let lo = null;                                            // the rim's lowest point as it tips: where the water leaves it
          for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; _mt.set(Math.cos(a) * 0.098, 0.082, Math.sin(a) * 0.098).applyMatrix4(b2.matrix); if (!lo || _mt.y < lo.y) lo = _mt.clone(); }
          _mw.set(spot.x - lo.x, -0.3, spot.z - lo.z).normalize();
          // (thinner and fainter than the vessel's stream: at the insert's 0.9 m the first one read as a white rod)
          const end = mStreamTo(lo, _mw, 0.5, spot.y + 0.004, 0.0035 * eflow + 0.0015);
          mLive.stream.visible = true; mLive.streamMat.opacity = 0.5 * eflow; mLive.streamMat.map.offset.y = -t * 3.2;
          mLive.hit = end;
          mLive.drops.forEach((d, i) => { const ph = ((t * 1.9 + i * 0.137) % 1), a = i * 2.4;
            d.s.visible = true; d.s.position.set(end.x + Math.cos(a) * 0.05 * ph, end.y + 0.06 * Math.sin(Math.PI * ph), end.z + Math.sin(a) * 0.05 * ph);
            d.s.material.opacity = 0.9 * Math.sin(Math.PI * ph) * eflow; const s = 0.01 + 0.01 * Math.sin(Math.PI * ph); d.s.scale.set(s, s, 1); });
        } else if (out) { mLive.stream.visible = false; mLive.drops.forEach(d => { d.s.visible = false; }); }
        const wet = smooth(cl01((t - MF.earth0) / (MF.earth1 - MF.earth0)));
        mLive.wet.visible = out; mLive.wet.material.opacity = 0.7 * wet; mLive.wet.scale.setScalar(0.35 + 0.75 * wet);
        // the glow the light is born in: up as the water settles, gone as the light lifts away
        { const gk = smooth(cl01((t - (MF.mote - 0.5)) / 0.8)) * (1 - smooth(cl01((t - (MF.mote + 1.5)) / 2.0)));
          mLive.groundGlow.visible = out && gk > 0.01; mLive.groundGlow.material.opacity = 0.55 * gk; }
        // the leaves, let go by the breeze, tumbling down out of the canopy through the frame
        mLive.petals.forEach((p) => {
          const t0 = MF.breeze + p.i * 0.3, u = t - t0;
          p.s.visible = out && u > 0 && u < 8;
          if (!p.s.visible) return;
          const a = hash(p.i, 31) * Math.PI * 2, rr = 0.4 + hash(p.i, 37) * 1.8;
          const x0 = spot.x + Math.cos(a) * rr - 0.5, z0 = spot.z + Math.sin(a) * rr + 0.3, y0 = spot.y + 2.2 + hash(p.i, 41) * 2.4;
          p.s.position.set(x0 + Math.sin(u * 1.5 + p.i) * 0.28 + u * 0.12, Math.max(spot.y + 0.02, y0 - u * 0.55), z0 + Math.cos(u * 1.2 + p.i) * 0.2);
          const s = 0.11 + hash(p.i, 43) * 0.05; p.s.scale.set(s, s, 1);
          p.s.material.rotation = Math.sin(u * (1.4 + hash(p.i, 47))) * 1.2 + p.i;
          p.s.material.opacity = Math.min(1, u * 2) * (p.s.position.y <= spot.y + 0.03 ? Math.max(0, 1 - (u - 5.5) * 0.6) : 1);
        });
        // the light from the earth
        const m = mLive.mote, h = mLive.moteHalo, mu = t - MF.mote;
        m.visible = h.visible = out && mu > 0;
        if (m.visible) {
          const p = moteAt(t, spot);
          m.position.set(p.x, p.y, p.z); h.position.copy(m.position);
          const born = cl01(mu / 1.2), fadeTop = 1 - cl01((t - MF_GONE) / 1.6);
          const pulse = 0.85 + 0.15 * Math.sin(mu * 5.2);
          // held at a constant size on screen (a degree and a half, its halo eight and a half), however far it has climbed
          // (v23.1, Chad: "have the glowing orb effects be slightly more prominent" — a quarter larger, its halo brighter)
          const dcam = Math.hypot(yaw.position.x - p.x, yaw.position.y - p.y, yaw.position.z - wz(p.z));
          const sc = Math.max(0.038, dcam * 0.028) * (0.55 + 0.45 * born) * pulse; m.scale.set(sc, sc, 1); h.scale.set(sc * 8.5, sc * 8.5, 1);
          m.material.opacity = born * fadeTop; h.material.opacity = 0.55 * born * fadeTop * pulse;
          mLive.trail.forEach((tr, i) => {
            const tt = t - (i + 1) * 0.11; tr.s.visible = tt > MF.mote + 0.2;
            if (!tr.s.visible) return;
            const q = moteAt(tt, spot); tr.s.position.set(q.x + Math.sin(i * 2.1 + t) * 0.03, q.y, q.z + Math.cos(i * 1.7 + t) * 0.03);
            const s = Math.max(0.015, Math.hypot(yaw.position.x - q.x, yaw.position.y - q.y, yaw.position.z - wz(q.z)) * 0.010) * (1 - i / mLive.trail.length); tr.s.scale.set(s, s, 1);
            tr.s.material.opacity = 0.9 * (1 - i / mLive.trail.length) * born * fadeTop;
          });
        } else mLive.trail.forEach(tr => { tr.s.visible = false; });
        // (v24.6) and the leaves the light passes through, let go above the top of the climb's frame
        mFallFrame(t, out);
      }
      /* ---- flames, and the incense's smoke on the altar */
      for (const f of mLive.flames) { const fl = 0.85 + 0.15 * Math.sin(t * 11 + f.k) * Math.sin(t * 7.3 + f.k * 2);
        f.fl.scale.set(0.05 * fl, 0.11 * (0.9 + 0.2 * fl), 1); f.halo.material.opacity = 0.3 + 0.08 * fl; }
      for (const sm of mLive.smoke) { const u = (sm.t + t / 5.5) % 1, a = mLive.smokeAt;
        sm.sp.position.set(a.x + Math.sin(u * 5 + sm.k) * 0.04 * u, a.y + u * 1.1, a.z + Math.cos(u * 4 + sm.k) * 0.03 * u);
        const sc = 0.05 + u * 0.35; sm.sp.scale.set(sc, sc, 1); sm.sp.material.opacity = Math.sin(Math.PI * u) * 0.2; sm.sp.material.rotation = u * 1.5 + sm.k; }
      /* ---- the monk's head, dipping with the verse (absolute from his rest, never stacked: v11.5) */
      { const mk = merit.monk;
        if (mk.ready && mk.head && mk.rest) {
          if (!mk.restW) { mk.head.updateWorldMatrix(true, false); mk.restW = mk.head.getWorldQuaternion(new THREE.Quaternion()); mk.parW = mk.head.parent.getWorldQuaternion(new THREE.Quaternion()).invert(); }
          _mqa.setFromAxisAngle(_mt.set(0, 0, 1), mLive.monkNod || 0);
          mk.head.quaternion.copy(mk.parW).multiply(_mqa.multiply(mk.restW));
        } }
    }
    const meritCtl = { begin: meritBegin, end: meritEnd, frame: meritFrame, F: MF, tune: mTune, rehold: () => { mHolding = false; } };
    /* the merit film's dusk bed: the temple's evening (birds settling, a far road, the trees) under its outdoor shots,
       held low inside the hall; nothing at all outside the film. The film's own sounds are its cues */
    let duskK = 0;
    function mixBedsM(wdt) {
      const B = DATA.ambience.beds, to = mLive.on ? 0.55 * mLive.duskTo : 0;
      duskK += (to - duskK) * (1 - Math.exp(-wdt / 0.8));
      B[3][1] = duskK;
    }

