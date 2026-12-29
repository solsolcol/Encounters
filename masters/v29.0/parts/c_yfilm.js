    /* ================================================================ THE FILMS' PICTURES (masters/v29.0/parts/c_yfilm.js:
       FILMS-1's, M7: the opening, the keepsake, the cord and home; FILMS-2's c_yfilm2.js has the barrier, the endings and the
       dawn, and builds on what is here). masters/v29.0/FILMS.md is the record: every shot, every number and why.
       THE CLOCKS are z_tail.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15); here is what
       each frame of each film shows, a PURE FUNCTION of the film's clock (v6.4): people POSED at the moment the clock asks
       for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture.
       THE CAMERA'S GRAMMAR (the plan's 4.4): every shot is HIS EYES (the lens stands where he stands, turns and narrows, and
       never moves through the people); a film cuts away from his eyes only to an insert of a thing, or to a person who is
       looking at him (v21.30); the opening's crane down the street, before he steps out of the taxi, is the one exception.
       Evening: still and patient (slow pushes, held frames, eye level). Night: tight (handheld drift, a smooth function of the
       clock, never noise). A shot is a track of keys: each key's eye, its aim and its lens for a phone (fp) and a desk (fd),
       eased between keys (a smooth function of the clock: v25.5); a key marked `cut` is jumped to; a key may name what it
       must HOLD on this screen and the eye comes back along its line of sight for it (chapter 5's solve, R25), never
       through a solid. Each film ENDS where play keeps things (v5.25): its last picture is the view the phase it hands to
       begins in, the people at that phase's stations (c_cast.js worldPhase). */
    const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };
    const PLAYFOV1 = 72;
    /* his look D's face and hands unlit at the level the light asks (chapter 5's R33 measure: night 0.55, the evening 0.7,
       dusk 0.8, day 1), wherever a film sets the light; the play's own light is PLAY's (said in FILMS.md) */
    const PHO_LEVEL1 = { BLUE: 0.8, LAMP: 0.7, HOME: 0.55, NIGHT: 0.55, DAWN: 1 };
    function f1PhoLevel(name) { if (typeof phoLook === 'object' && phoLook && phoLook.level) phoLook.level.value = PHO_LEVEL1[name] != null ? PHO_LEVEL1[name] : 1; }
    function f1Look(name, secs = 0) { if (F1.lit !== name) { F1.lit = name; f1PhoLevel(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || LAMP, secs); } }
    function f1Lens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    /* the rig at an eye, aimed at a point (yaw turns, pitch tilts: a turn of 0 looks toward -z) */
    function f1Aim(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); camera.rotation.z = roll;
    }
    /* (the levels of the people and the things for THIS frame's lens, never the last one's: v24.22) */
    function f1Levels() { camera.updateMatrixWorld(true); lodTick(); peopleLevels(); }
    const f1v = (o) => (typeof o === 'function' ? o() : o);
    /* A SHOT SOLVED FOR THE SCREEN IT IS DRAWN ON (chapter 5's fmHold, R25; CLAUDE.md v21.8): a key's `hold` lists places
       [x, y, z, r] that must stand inside 0.86 of the half-width and F1BAND (0.74; 0.88 until v29.1) of the half-height of THIS screen; the eye is drawn
       back along its own line of sight until they do (at most `back`, 0.6 m unless said: these are his eyes, a lean, never a
       walk), never through a solid (it stops 0.3 m short and the lens widens for the rest, to `fmax`) */
    const _f1E = new THREE.Vector3(), _f1R = new THREE.Ray(), _f1H = new THREE.Vector3();
    /* (v29.1, R124: tools/probes/holdband.mjs) THE HEIGHT A HELD POINT MAY STAND AT, inside the film's black bars: they
       cover 11 % of the screen at the top and at the bottom (shell.html .cineBar), so 0.78 of the half-height is all that is
       seen, and a point held to 0.88 stood under a bar (Grace's hair through the cord film's shots of her); 0.74 keeps a
       held thing a little clear of the bar's edge */
    const F1BAND = 0.74;
    const f1Short = new WeakSet();                       // (the keys whose hold no lens within their fmax can keep: said once each)
    let f1Solids = null;
    function f1PullOf(K) {
      const H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return 0;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_f1E);
      const e = camera.matrixWorld.elements, th = Math.tan(camera.fov * Math.PI / 360), tw = th * camera.aspect;
      let d = 0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        d = Math.max(d, (Math.abs(x) + r) / (tw * 0.86) - z, (Math.abs(y) + r) / (th * (h[4] || K.band || F1BAND)) - z); }
      return Math.min(K.back != null ? K.back : 0.6, Math.max(0, d));
    }
    function f1NeedTh(K) {
      const th0 = Math.tan(camera.fov * Math.PI / 360), H = K && K.hold ? f1v(K.hold) : null; if (!H || !H.length) return th0;
      camera.getWorldPosition(_f1E); const e = camera.matrixWorld.elements; let th = th0;
      for (const h of H) { if (!h) continue; const dx = h[0] - _f1E.x, dy = h[1] - _f1E.y, dz = h[2] - _f1E.z, r = h[3] || 0;
        const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z <= 0.05) continue;
        const x = dx * e[0] + dy * e[1] + dz * e[2], y = dx * e[4] + dy * e[5] + dz * e[6];
        th = Math.max(th, (Math.abs(x) + r) / (z * 0.86 * camera.aspect), (Math.abs(y) + r) / (z * (h[4] || K.band || F1BAND))); }
      return th;
    }
    /* EACH KEY'S HOLD IS SOLVED AT THE KEY'S OWN POSE (its eye, its aim, its lens, on this screen), and a move between two
       keys eases from the one solved eye to the other: a pull re-solved from wherever a move has got to went there and back
       (the crane on a phone, 27 Nov: its eye 9.09 -> 9.31 -> 9.05 m along the street as the pull grew faster than the move,
       and on a desk 7.07 -> 7.82 -> 6.61 m across it), so the keys' own answers are what is eased (v25.5: a fit is a smooth
       function of the clock). Answers the world offset of the eye and the lens the key is drawn with */
    const _f1Sv = { p: new THREE.Vector3(), ry: 0, rx: 0, rz: 0, f: 0 };
    /* A KEY'S OWN AIM AND HOLD FOR A PHONE (`atP`, `holdP`; 27 Nov, photographed: on a phone, a third of a desk's width, the
       keepsake's first shot could hold his teacher's face or his open hand, never both, and held neither): a key that names
       them is aimed and held by them on a narrow screen, and by `at` and `hold` on a wide one */
    /* the aim point `a` seen from `e`, raised so the look tilts up by `deg` more (its distance kept) */
    function f1Tilt(e, a, deg) {
      const D = Math.hypot(a[0] - e[0], a[2] - e[2]), p0 = Math.atan2(a[1] - e[1], Math.max(1e-3, D));
      return [a[0], e[1] + D * Math.tan(p0 + deg * Math.PI / 180), a[2]];
    }
    const f1Shape = (K, nar) => (K && nar && (K.atP || K.holdP) ? Object.assign({}, K, { at: K.atP || K.at, hold: K.holdP || K.hold }) : K);
    function f1Solve(K0, nar) {
      const K = f1Shape(K0, nar), f0 = nar ? K.fp : K.fd, out = { x: 0, y: 0, z: 0, f: f0 };
      if (!K.hold) return out;
      _f1Sv.p.copy(yaw.position); _f1Sv.ry = yaw.rotation.y; _f1Sv.rx = pitch.rotation.x; _f1Sv.rz = camera.rotation.z; _f1Sv.f = camera.fov;
      f1Lens(f0);
      if (K.yaw != null || !K.at) { const p = f1v(K.eye), [yw, pt] = f1KeyYP(K); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = K.roll || 0; }
      else f1Aim(f1v(K.eye), f1v(K.at), K.roll || 0);
      camera.updateMatrixWorld(true);
      const d = f1PullOf(K);
      if (d > 1e-4) {
        camera.getWorldPosition(_f1E);
        const e = camera.matrixWorld.elements; _f1R.origin.copy(_f1E); _f1R.direction.set(e[8], e[9], e[10]).normalize();
        if (!f1Solids) { f1Solids = []; for (const s of solids) { s.updateWorldMatrix(true, false); f1Solids.push(new THREE.Box3().setFromObject(s)); } }
        let dd = d;
        for (const bb of f1Solids) { if (bb.containsPoint(_f1E)) continue; const hit = _f1R.intersectBox(bb, _f1H); if (hit) dd = Math.min(dd, Math.max(0, _f1E.distanceTo(hit) - 0.3)); }
        out.x = _f1R.direction.x * dd; out.y = _f1R.direction.y * dd; out.z = _f1R.direction.z * dd;
        /* (v29.1, R124: tools/probes/holdband.mjs) the lens widens for whatever the pull could not hold, wherever the pull
           stopped: at a solid, or at `back`. It widened only at a solid, so a pull that ran out at `back` held nothing more
           and the hold failed without a word (the cord film's shots of Grace: Marcus, standing behind the sofa, out of the
           top of a desk's frame to 1.19 of the half-height, the lens left at 40). Where the pull holds every point the lens
           asked for is kept exactly (f1NeedTh answers it unchanged) */
        yaw.position.addScaledVector(_f1R.direction, dd); camera.updateMatrixWorld(true);
        /* (and only where the widening HOLDS them, within the key's fmax: a lens widened to fmax that still cannot hold a point
           turned a clean single into a face cut by the edge (the keepsake's first desk shot, aimed at Grace, 44 -> 60 with his
           teacher's face still half out); such a key keeps the lens it asked for and says so once) */
        const fn = 2 * Math.atan(f1NeedTh(K)) * 180 / Math.PI;
        if (fn <= (K.fmax || 76) + 1e-6) { if (fn > out.f) out.f = fn; }
        /* (said once for each key as written: on a phone f1Shape hands a fresh copy each frame, and a note keyed on the copy
           was printed every frame of the shot, holdband on build 5) */
        else if (!f1Short.has(K0)) { f1Short.add(K0); console.warn('e5c1 film: the hold of shot "' + K.name + '" at ' + K.t.toFixed(1) + ' s needs ' + fn.toFixed(1) + ' degrees, past its fmax ' + (K.fmax || 76) + ': the lens left as asked'); }
      }
      yaw.position.copy(_f1Sv.p); yaw.rotation.y = _f1Sv.ry; pitch.rotation.x = _f1Sv.rx; camera.rotation.z = _f1Sv.rz; f1Lens(_f1Sv.f);
      camera.updateMatrixWorld(true);
      return out;
    }
    /* the eased offset of two keys' solved eyes laid on the eye a move has reached, and the lens drawn at least as wide as
       the two keys' solved lenses eased (u the move's own share) */
    function f1Hold(A, B, u, nar) {
      if (!(A && A.hold) && !(B && B.hold)) return;
      const sA = f1Solve(A, nar), sB = B ? f1Solve(B, nar) : sA, w = B ? u : 0;
      yaw.position.x += lp(sA.x, sB.x, w); yaw.position.y += lp(sA.y, sB.y, w); yaw.position.z += lp(sA.z, sB.z, w);
      const f = lp(sA.f, sB.f, w); if (f > camera.fov + 1e-3) f1Lens(f);
      camera.updateMatrixWorld(true);
    }
    function f1KeyYP(K) { if (K.yaw != null) return [K.yaw, K.pitch || 0];
      const p = f1v(K.eye), q = f1v(K.at), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return [Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))]; }
    const f1Bad = new Set();
    /* the track: `K` a list of keys { t, name, eye, at (or yaw, pitch), fp, fd, roll, cut, hold, back, fmax, band, flow, stop }.
       Between two keys the eye, the aim, the lens and the roll ease (smoothstep); a run of keys marked `flow` is ONE move,
       passing through each key at a speed taken from the keys either side (chapter 5's R169: a cubic with Catmull-Rom's
       tangents on the clock), resting only at a key marked `stop` and at the run's ends */
    function f1Track(t, K) {
      for (let j = 1; j < K.length; j++) if (K[j].t < K[j - 1].t) { const w = (K[j - 1].name || '') + '@' + K[j - 1].t.toFixed(2) + ' > ' + (K[j].name || '') + '@' + K[j].t.toFixed(2);
        if (!f1Bad.has(w)) { f1Bad.add(w); console.error('e5c1: a film\'s camera keys run backwards in time: ' + w); } }
      let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;
      { let c = i; while (c > 0 && !K[c].cut) c--; F1.seg = c; F1.segT = K[c].t; }      // (which of the film's pictures stands, and since when: c_zface.js)
      const nar = isNarrow(), A = f1Shape(K[i], nar), B = f1Shape(K[i + 1], nar);
      if (!B || B.cut) {
        f1Lens(nar ? A.fp : A.fd);
        if (A.yaw != null || !A.at) { const p = f1v(A.eye), [yw, pt] = f1KeyYP(A); yaw.position.set(p[0], p[1], p[2]); yaw.rotation.y = yw; pitch.rotation.x = pt; camera.rotation.z = A.roll || 0; }
        else f1Aim(f1v(A.eye), f1v(A.at), A.roll || 0);
        f1Hold(A, null, 1, nar);
        F1.shot = A.name || ''; return;
      }
      if (A.flow && B.flow && A.at && B.at && A.yaw == null && B.yaw == null) {
        const P0 = !A.cut && K[i - 1] && K[i - 1].flow ? f1Shape(K[i - 1], nar) : null, P3 = K[i + 2] && K[i + 2].flow && !K[i + 2].cut ? f1Shape(K[i + 2], nar) : null;
        /* (v35.0: `turn`: the run goes by where he looks, its yaw and pitch, and not along the line of the points he looks at: where that line passes close to his eye the whole turn went by in two or three pictures) */
        const byAngle = !!(A.turn && B.turn), yw0 = byAngle ? f1KeyYP(A)[0] : 0;
        const val = (X) => { const e = f1v(X.eye); if (byAngle) { const [yw, pt] = f1KeyYP(X); return [e[0], e[1], e[2], yw0 + angTo(yw0, yw), pt, 0, nar ? X.fp : X.fd, X.roll || 0]; } const a = f1v(X.at); return [e[0], e[1], e[2], a[0], a[1], a[2], nar ? X.fp : X.fd, X.roll || 0]; };
        const vA = val(A), vB = val(B), dt = Math.max(1e-3, B.t - A.t), n = vA.length;
        const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);
        if (P0 && !A.stop) { const v0 = val(P0), d = Math.max(1e-3, B.t - P0.t); for (let j = 0; j < n; j++) m0[j] = (vB[j] - v0[j]) / d; }
        if (P3 && !B.stop) { const v3 = val(P3), d = Math.max(1e-3, P3.t - A.t); for (let j = 0; j < n; j++) m1[j] = (v3[j] - vA[j]) / d; }
        const sx = c01((t - A.t) / dt), s2 = sx * sx, s3 = s2 * sx, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + sx, h01 = 3 * s2 - 2 * s3, h11 = s3 - s2;
        const v = vA.map((a, j) => h00 * a + h10 * dt * m0[j] + h01 * vB[j] + h11 * dt * m1[j]);
        f1Lens(v[6]); if (byAngle) { yaw.position.set(v[0], v[1], v[2]); yaw.rotation.y = v[3]; pitch.rotation.x = v[4]; camera.rotation.z = v[7]; camera.updateMatrixWorld(true); } else f1Aim([v[0], v[1], v[2]], [v[3], v[4], v[5]], v[7]);
        f1Hold(A, B, smo(sx), nar);
        F1.shot = (A.name || '') + '>' + (B.name || ''); return;
      }
      const x0 = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);
      f1Lens(lp(nar ? A.fp : A.fd, nar ? B.fp : B.fd, u));
      const pe = lp3(f1v(A.eye), f1v(B.eye), u);
      if (A.yaw != null || B.yaw != null || !A.at || !B.at) { const [ya, pa] = f1KeyYP(A), [yb, pb] = f1KeyYP(B);
        yaw.position.set(pe[0], pe[1], pe[2]); yaw.rotation.y = ya + angTo(ya, yb) * u; pitch.rotation.x = lp(pa, pb, u); camera.rotation.z = lp(A.roll || 0, B.roll || 0, u); }
      else f1Aim(pe, lp3(f1v(A.at), f1v(B.at), u), lp(A.roll || 0, B.roll || 0, u));
      f1Hold(A, B, u, nar);
      F1.shot = (A.name || '') + '>' + (B.name || '');
    }
    /* (v35.0) ONE LOOK LAID OVER THE TRACK: from t0 to t1 his look goes from wherever the track has it to `at`, by the angle, in one smooth movement, and stays there until t2, a key that looks there itself; his eye keeps to its own way under it (`at` as it is
       seen from `e1`, where he stands by then: a thing near him swings as he walks up to it) */
    function f1LookOver(t, t0, t1, t2, at, e1) {
      if (t <= t0 || t >= t2) return;
      const k = smo(c01((t - t0) / (t1 - t0))), q = f1v(at), dx = q[0] - e1[0], dy = q[1] - e1[1], dz = q[2] - e1[2];
      yaw.rotation.y += angTo(yaw.rotation.y, Math.atan2(-dx, -dz)) * k; pitch.rotation.x = lp(pitch.rotation.x, Math.atan2(dy, Math.hypot(dx, dz)), k); camera.updateMatrixWorld(true);
    }
    /* the view a phase begins in (the snapshot the engine restores at a film's end), as a key */
    const f1SnapKey = (t, name = 'play') => { const s = F1.s; return s && s.yawPos ? { t, name, eye: [s.yawPos.x, s.yawPos.y, s.yawPos.z], yaw: s.yawRot, pitch: s.pitchX, fp: PLAYFOV1, fd: PLAYFOV1 } : null; };
    const f1Run = (t, t0, t1, a, b) => lp(a, b, smo(c01((t - t0) / Math.max(1e-3, t1 - t0))));
    const f1Ping = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));
    /* a smooth bump: 0 before t0, up to 1 over `a`, held, down to 0 over `b` before t1 */
    const f1Env = (t, t0, t1, a = 0.4, b = 0.4) => smo(c01((t - t0) / Math.max(1e-3, a))) * (1 - smo(c01((t - t1 + b) / Math.max(1e-3, b))));
    /* (v35.0) how far down a walker's eye is at a step's moment (`s` in steps, 0 to 1): the bottom of a step is round. It had an edge there, a knock of 0.17 m a second in one picture at every footfall */
    const F1BOB = 0.3, f1Bob = (s) => (Math.hypot(Math.sin(s * Math.PI), F1BOB) - F1BOB) / (Math.hypot(1, F1BOB) - F1BOB);
    /* WHERE A PERSON'S HEAD IS, FOR A SHOT OR A LOOK: where the film stands him (his group) at the height named, never his
       LIVING head (v25.5: a shot whose aim rides a talking head sways with his take) */
    function f1Head(P, fb, h) { if (P && P.ready && P.group.visible) { const g = P.group.position; return [g.x, h != null ? g.y + h : (fb ? fb[1] : 1.55), g.z]; } return fb; }
    const f1Show = (P, on) => { if (!P) return; P.hidden = !on; if (P.ready) P.group.visible = on; };
    const f1Bone = (P, nm) => { if (!P || !P.bone) return null; const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
    /* A HAND'S FINGERS CURLED (R17, 30 Nov). The library's curlFingers turns each finger about cross(the hand's finger line, its
       palm's normal) laid on whatever the take wrote: measured at Marcus's knock (jointscan), his right fingers stood bent
       BACKWARD 44 to 67 degrees with it either way (+1.3 on 27 Nov, -1.3 since), and on a body whose bones keep glTF's
       mixamorig prefix (Grandmaster Pho standing) it finds no finger at all. So the films' hands are curled here: each finger
       bone set ABSOLUTE to its own bind turn (the straight finger of the file) and a flexion of `th` (bone 3 at 0.7 of it),
       about the finger's own flexion axis measured once from the bind (across the finger's line and the palm's normal), its
       sign checked by the fingertip going to the palm's side; the bones found with or without the prefix; nothing gathers
       frame on frame (set, never laid on). th 0 lays the straight bind finger; null leaves the take's fingers as they are */
    const _fcQ = new THREE.Quaternion(), _fcV = new THREE.Vector3(), _fcW = new THREE.Vector3();
    /* (each bone's share of a curl, the knuckle, the middle joint, the end joint, as a real hand closes, more at its middle
       joints than at its knuckles (a loose fist about 60 / 60 / 45 degrees, a resting hand about 30 / 20 / 10). Measured at
       Marcus's knock with one share for each (1 / 1 / 0.7): jointscan read his knuckles 57 to 82 degrees and his middle
       joints only 15 to 34, his file's straight fingers bent back at their middle and end joints, and the knuckles so
       steep that their palm-plane spread read 28 to 44 degrees) */
    const CURLW1 = [0.8, 1.6, 1.3];
    function f1Curl(P, sd, th) {
      if (th == null || !P || !P.ready) return 0;
      P.f1curl = P.f1curl || {};
      let C = P.f1curl[sd];
      if (!C) {
        C = P.f1curl[sd] = [];
        let sk = null; P.group.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton) sk = o.skeleton; }); if (!sk) return 0;
        const S0 = sd === 'L' ? 'Left' : 'Right', B = sk.bones;
        const idx = (nm) => B.findIndex(b => new RegExp('^(mixamorig:?)?' + S0 + 'Hand' + nm + '$').test(b.name));
        const bw = (i) => new THREE.Matrix4().copy(sk.boneInverses[i]).invert(), at = (i) => new THREE.Vector3().setFromMatrixPosition(bw(i));
        const iI = idx('Index1'), iP = idx('Pinky1'), iM = idx('Middle1'), iH = idx('');
        if ([iI, iP, iM, iH].some(i => i < 0)) return 0;
        /* (the palm's side as tools/probes/jointscan.mjs reads it: the hand's line to the middle finger's root, across it
           from the little finger to the index, and their cross turned by the hand's side (right: -1). 30 Nov, measured: taken
           as "the floor" from his bind, Marcus's right fingers curled BACKWARD, 85 to 95 degrees at the knock) */
        const fh = at(iM).sub(at(iH)).normalize(), ac = at(iI).sub(at(iP)); ac.addScaledVector(fh, -ac.dot(fh)).normalize();
        const n = new THREE.Vector3().crossVectors(fh, ac).multiplyScalar(sd === 'L' ? 1 : -1).normalize();
        /* (ONE hinge for the four fingers, the knuckles' line, so they close side by side: 30 Nov, measured at the knock, each
           finger turned about its own line fanned them 47 degrees apart; and each finger's first bone brought toward the
           middle finger's line by 0.6 of the spread the file holds it at, as a curling hand closes, splayed 31 degrees else) */
        const tipOf = (f) => { const i4 = idx(f + 4), i3 = idx(f + 3); return at(i4 >= 0 ? i4 : i3); };
        const cw = ac.clone(), dm = tipOf('Middle').sub(at(iM)).normalize();
        if (_fcV.crossVectors(cw, tipOf('Middle').sub(at(iM))).dot(n) < 0) cw.negate();   // (+th takes the tips to the palm's side)
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) {
          const ids = [1, 2, 3, 4].map(k => idx(f + k)); if (ids.slice(0, 3).some(i => i < 0)) continue;
          const d3 = tipOf(f).sub(at(ids[0])).normalize(), d = d3.clone(); d.addScaledVector(n, -d.dot(n)).normalize();
          const dmp = dm.clone().addScaledVector(n, -dm.dot(n)).normalize(), spread = Math.atan2(_fcV.crossVectors(dmp, d).dot(n), dmp.dot(d));
          /* (its hinge: the knuckles' line square to this finger's own line, so a bend stays a bend and never leans it sideways:
             30 Nov, measured, the one line for all bent the ring and little fingers' end joints 32 to 38 degrees sideways and
             opened the middle and ring 38 to 51 degrees apart) */
          const hw = cw.clone().addScaledVector(d3, -cw.dot(d3)).normalize();
          if (_fcV.crossVectors(hw, d3).dot(n) < 0) hw.negate();
          for (let k = 0; k < 3; k++) { const i = ids[k], b = B[i], pi = B.indexOf(b.parent);
            const m = pi >= 0 ? bw(pi).invert().multiply(bw(i)) : bw(i), q0 = new THREE.Quaternion(); m.decompose(_fcW, q0, new THREE.Vector3());
            const qb = new THREE.Quaternion(); bw(i).decompose(_fcW, qb, new THREE.Vector3()); const qi = qb.clone().invert();
            C.push({ b, q0, ax: hw.clone().applyQuaternion(qi).normalize(), nx: n.clone().applyQuaternion(qi).normalize(), add: k === 0 ? -spread : 0, w: CURLW1[k] }); } }
      }
      /* (the fingers drawn together whenever a curl is laid, as a resting hand holds them: 0.85 of the spread the file holds
         them at. Measured at the knock: at 0.6 Marcus's right middle and ring fingers stood 33 to 44 degrees apart, his file's
         right hand spread 47 between them; his left closed to 21) */
      const addK = 0.85;
      for (const F of C) { F.b.quaternion.copy(F.q0); if (F.add) F.b.quaternion.multiply(_fcQ.setFromAxisAngle(F.nx, F.add * addK)); F.b.quaternion.multiply(_fcQ.setFromAxisAngle(F.ax, th * F.w)); }
      return C.length;
    }
    /* (A FOREARM'S TURN SHARED between its two ends, for a hand handTo laid this frame: these rigs have no twist bone, so the
       hand carries the forearm's whole turn at the wrist (jointscan at Marcus's knock: wrung 52.7 there, its limit 50). The
       forearm turned about its own line by half the difference of the wrist's and the elbow's rolls and the hand turned back by
       as much, so the hand stays as laid: PLAY's rollSplit's numbers, kept to handTo's own bookkeeping (its turns, these with
       them, are given back before the mixer runs: armsBack)) */
    function f1RollHalf(P, sd, w) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !a.wrote || !(w > 0.01)) return;
      let sk = null; P.group.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton) sk = o.skeleton; }); if (!sk) return;
      const S0 = sd === 'L' ? 'Left' : 'Right', ar = f1Bone(P, S0 + 'Arm'), fa = f1Bone(P, S0 + 'ForeArm'), hd = f1Bone(P, S0 + 'Hand'), m1 = f1Bone(P, S0 + 'HandMiddle1');
      if (!ar || !fa || !hd || !m1) return;
      const bindQ = (b) => { const i = sk.bones.indexOf(b); if (i < 0) return null; const q = new THREE.Quaternion(); new THREE.Matrix4().copy(sk.boneInverses[i]).invert().decompose(_fcW, q, new THREE.Vector3()); return q; };
      const roll = (pa, ch, axis) => { const b0 = bindQ(pa), b1 = bindQ(ch); if (!b0 || !b1) return 0;
        const qb = b0.invert().multiply(b1), qn = pa.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(ch.getWorldQuaternion(new THREE.Quaternion())), dq = qb.invert().multiply(qn), x = axis.clone().normalize();
        let t = 2 * Math.atan2(dq.x * x.x + dq.y * x.y + dq.z * x.z, dq.w); if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI; return t; };
      fa.updateWorldMatrix(true, true);
      const ax = hd.position.clone().normalize(), e = roll(ar, fa, hd.position), wr = roll(fa, hd, m1.position), dd = (wr - e) / 2 * Math.min(1, w);
      fa.quaternion.multiply(_fcQ.setFromAxisAngle(ax, dd)); hd.quaternion.premultiply(_fcQ.setFromAxisAngle(ax, -dd));
      fa.updateWorldMatrix(false, true);
    }
    /* R20 (Chad, 30 Nov 2026: "Why dont the hands just sit flat on the thighs when you know damn well you suck at making
       fingers natural?"; CLAUDE.md, A RESTING HAND LIES FLAT, AND NO FINGER IS CURLED): EVERY HAND THESE FILMS DRAW IS FLAT,
       its fingers straight and together, its thumb at the body's own bind (the A pose it was made in: alongside, open). As
       PLAY's handsFlat lays a seated hand (c_play.js): every bone of every finger turned onto the line from the wrist to the
       middle finger's knuckle, in the palm's plane as jointscan reads it, so the fingers run parallel and no gap opens
       between them; and here each finger's line is also made square to the palm's facing as seen from that finger's own
       knuckle, so jointscan's knuckle joint reads 0 whatever the arch of the knuckles. The last bone of a finger with no
       end bone is laid by its own length (its Y), as jointscan reads it; an end bone at its bind. Laid on every body a film
       draws, every frame, after its takes and its hands are laid (f1FlatAll, at the end of each film's frame), from that
       frame's own take by the shortest turn: nothing gathers from one frame to the next. f1Curl stays in the file; nothing
       calls it (R20). A hand that would have to hold, close or knock is no longer drawn doing it */
    const _ffW = new THREE.Vector3(), _ffT = new THREE.Vector3(), _ffX = new THREE.Vector3(), _ffN = new THREE.Vector3(), _ffM = new THREE.Vector3(),
      _ffC = new THREE.Vector3(), _ffD = new THREE.Vector3(), _ffF = new THREE.Vector3(), _ffQ = new THREE.Quaternion(), _ffP = new THREE.Quaternion(), _ffR = new THREE.Quaternion();
    function f1TurnW(b, axis, ang) {
      b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_ffP);
      _ffQ.setFromAxisAngle(axis, ang); _ffR.copy(_ffP).multiply(b.quaternion).premultiply(_ffQ);
      b.quaternion.copy(_ffP.invert().multiply(_ffR)); b.updateWorldMatrix(false, true);
    }
    function f1Flat(P) {
      if (!P || !P.ready || !P.group.visible || P.hidden) return 0;
      const L = P.f1flat || (P.f1flat = ['Left', 'Right'].map(S0 => {
        const fs = []; for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) { const ch = []; for (let k = 1; k <= 4; k++) { const b = f1Bone(P, S0 + 'Hand' + f + k); if (b) ch.push(b); } if (ch.length >= 3) fs.push(ch.map((b, k) => [b, k >= 3 ? bindLocal(P, b) : null])); }
        const th = []; for (let k = 1; k <= 3; k++) { const b = f1Bone(P, S0 + 'HandThumb' + k); if (b) th.push([b, bindLocal(P, b)]); }
        return { side: S0 === 'Left' ? 1 : -1, hand: f1Bone(P, S0 + 'Hand'), i1: f1Bone(P, S0 + 'HandIndex1'), m1: f1Bone(P, S0 + 'HandMiddle1'), k1: f1Bone(P, S0 + 'HandPinky1') || f1Bone(P, S0 + 'HandRing1'), fs, th }; }));
      let laid = 0;
      for (const H of L) { if (!H.hand || !H.i1 || !H.m1 || !H.k1 || !H.fs.length) continue;
        for (const [b, q] of H.th) if (q) b.quaternion.copy(q);
        H.hand.updateWorldMatrix(true, true);
        /* (jointscan's palm: f the wrist to the middle knuckle, across it from the little finger's knuckle to the index's, n
           their cross by the hand's side: the way the palm faces) */
        H.hand.getWorldPosition(_ffW); H.m1.getWorldPosition(_ffT).sub(_ffW).normalize();
        H.i1.getWorldPosition(_ffX).sub(H.k1.getWorldPosition(_ffM)); _ffX.addScaledVector(_ffT, -_ffX.dot(_ffT)).normalize();
        _ffN.crossVectors(_ffT, _ffX).multiplyScalar(H.side).normalize();
        for (const ch of H.fs) {
          /* (this finger's line: the fingers' line square to the palm's facing as its own knuckle sees it) */
          ch[0][0].getWorldPosition(_ffC).sub(_ffW).normalize();
          _ffM.copy(_ffN).addScaledVector(_ffC, -_ffN.dot(_ffC)).normalize();
          _ffF.copy(_ffT).addScaledVector(_ffM, -_ffT.dot(_ffM)).normalize();
          /* (R20, the coordinator, 30 Nov, the play's lab: laid parallel to the fingers' line the little finger stands 23 to 27
             degrees across from its own knuckle's line; the line HALF way between the two halves the knuckles and the gaps) */
          /* (and 30 Nov, photographed full size: at half way the resting fingers stood apart like a spread hand from the front;
             two thirds of the way to the middle finger's line they lie closer, a relaxed hand's) */
          _ffC.addScaledVector(_ffM, -_ffC.dot(_ffM)); if (_ffC.lengthSq() > 1e-10) _ffF.multiplyScalar(2).add(_ffC.normalize()).normalize();
          for (let k = 0; k < ch.length; k++) { const [b, qb] = ch[k];
            if (qb) { b.quaternion.copy(qb); b.updateWorldMatrix(false, true); continue; }   // (an end bone: at its bind)
            const c = ch[k + 1] ? ch[k + 1][0] : b.children.find(q => q.isBone);
            if (c) { b.getWorldPosition(_ffC); c.getWorldPosition(_ffD).sub(_ffC); }
            else { const e = b.matrixWorld.elements; _ffD.set(e[4], e[5], e[6]); }
            if (_ffD.lengthSq() < 1e-12) continue; _ffD.normalize();
            if (!c && k > 0) { const pc = ch[k - 1][0]; b.getWorldPosition(_ffC).sub(pc.getWorldPosition(_ffX)); if (_ffD.dot(_ffC) < 0) _ffD.negate(); }
            _ffX.crossVectors(_ffD, _ffF); const sn = _ffX.length(); if (sn < 1e-6) continue; _ffX.divideScalar(sn);
            f1TurnW(b, _ffX, Math.atan2(sn, _ffD.dot(_ffF))); laid++; } }
        /* (R20, 30 Nov: the thumb as play lays it, in the palm's plane and 20 degrees from the index finger (c_play.js thumbLay):
           at its bind, as the films had it, it stood 60 to 90 degrees out and under the palm) */
        if (H.th.length) thumbLay(H.th.map(e => e[0]), H.fs[0].map(e => e[0]), _ffN, 1); }
      return laid;
    }
    /* (every body these films draw, flat-handed: called last in each film's frame.) R35/R36/R37 (Chad, 30 Nov 2026: "Why didnt
       you just use the models as is from meshy with the animations from meshy, instead of keep breaking the finger bones like
       that?"): NO FINGER OF ANYONE IS LAID BY CODE ANY MORE. Each body's fingers are its own Meshy take's; f1Flat is kept,
       unused, for the record */
    function f1FlatAll() { }
    const _f1S = new THREE.Vector3();
    function f1Palm(P, sd, out) { const hb = f1Bone(P, sd + 'Hand'), kb = f1Bone(P, sd + 'HandMiddle1'); if (!hb) return null; hb.getWorldPosition(out); if (kb) out.lerp(kb.getWorldPosition(_f1S), 0.5); return out; }
    /* THE PALM'S MIDDLE BY THE HAND'S OWN MEASURE (armsOf: the fingers' line and the palm's facing from the bind pose, a
       rig with no finger bones measured from its skin), `up` metres out of the palm: his teacher's seated body has no finger
       bones, and the packet laid at f1Palm sat on his wrist (photographed 27 Nov) */
    const _f1Pq = new THREE.Quaternion(), _f1Pv = new THREE.Vector3();
    function f1PalmOn(P, sd, out, up = 0) {
      const A = typeof armsOf === 'function' ? armsOf(P) : null, a = A && A[sd === 'Left' ? 'L' : 'R'];
      if (!a) return f1Palm(P, sd, out);
      a.hand.updateWorldMatrix(true, false); a.hand.getWorldPosition(out); a.hand.getWorldQuaternion(_f1Pq);
      const sc = a.hand.getWorldScale(_f1Pv).x;
      out.addScaledVector(_f1Pv.copy(a.fL).applyQuaternion(_f1Pq), a.palm * sc).addScaledVector(_f1Pv.copy(a.nL).applyQuaternion(_f1Pq), up);
      return out;
    }
    /* SPIRIT VISION held by a film's clock (the engine's curve, out from his eyes over `secs` from `t0`, full until `t1`, home
       over `back`), held only round the moments it is open */
    /* (the vision's whole reach, the play's own DATA.vision.rmax (200 m since PLAY's 75f0be6, as FILMS-2's F2VR): opened to it
       on the film's own clock, so nothing out of her windows past a shorter radius shows an edge) */
    const VR1 = (DATA && DATA.vision && DATA.vision.rmax) || 70, visCurve1 = (u) => 0.30 * u + 0.70 * u * u * u;
    function f1Vision(t, t0, secs = 2.2, t1 = Infinity, back = 1.6) {
      if (!kit || !kit.vision) return;
      let r = 0, mv = false;
      if (t >= t0 && t < t0 + secs) { r = VR1 * visCurve1((t - t0) / secs); mv = true; }
      else if (t >= t0 + secs && t < t1) r = VR1;
      else if (t >= t1 && t < t1 + back) { r = VR1 * visCurve1(1 - (t - t1) / back); mv = true; }
      if (r > 0.001 || mv) { kit.vision({ r, moving: mv }); F1.vis = true; }
      else if (F1.vis) { kit.vision(null); F1.vis = false; }
    }
    function f1VisionOff() { if (F1.vis && kit && kit.vision) kit.vision(null); F1.vis = false; }
    /* THE BEDS IN A FILM (PLAY.md 5): the play's loops (her flat's, his flat's, the room's two music beds M2 and M3) are 0 in a
       film unless the film writes how loud each is, every frame, as the play's own levels (flat 0.55, night 0.5, m2 0.3, m3
       0.26 are the play's): `stage.beds.film`. The street's, the stair's and the corridor's beds are these films' own cues */
    const BEDLV1 = { flat: 0.55, night: 0.5, m2: 0.55, m3: 0.7 };                // (R68: the play's, c_play.js BED_VOL)
    function f1Beds(o) { F1.beds = o; const B = S && S.beds; if (B) B.film = o ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, (BEDLV1[k] || 0.5) * v])) : null; }
    /* A WALK ALONG A PATH (pts [[x, z], ...]) from `t0` at `v` metres a second, the walking take's time read from the ground
       covered (P.pace: v26.0), eased out of its rest and into it at the end, turned along the path and at its end to `ryEnd`;
       `rest` [take, moment, rate, loop]. `o.y` a height to stand it at (the five-foot way's GY); answers whether it walks */
    function f1PathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
    function f1PathAt(pts, s) { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= l || i === pts.length - 1) { const u = l > 1e-6 ? Math.min(1, s / l) : 1; return [lp(a[0], b[0], u), lp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])]; } s -= l; } return [pts[0][0], pts[0][1], 0]; }
    const f1WalkSecs = (pts, v, ease = 0.45) => { const L = f1PathLen(pts), v1 = Math.max(0.1, v); return L / v1 + Math.min(ease, L / v1); };
    /* A WALKER'S FACING ROUNDS THE PATH'S CORNERS (R42, 1 Dec 2026, Grace's walk to the sofa read frame by frame: at the
       path's corner by the sofa's end her body turned 92 degrees in one frame, the facing taken from the segment she was
       on): the facing is the chord's, from 0.3 m behind to 0.3 m ahead along the path, so a corner is turned over the
       0.6 m round it; on a straight stretch it is the segment's own, as before */
    function f1PathHead(pts, s, d = 0.3) {
      const L = f1PathLen(pts), a = f1PathAt(pts, Math.max(0, s - d)), b = f1PathAt(pts, Math.min(L, s + d));
      return Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-4 ? Math.atan2(b[0] - a[0], b[1] - a[1]) : f1PathAt(pts, s)[2];
    }
    /* (v35.0) and his way rounds them too: the mean of the path over 0.2 m either side of him, so he walks round a corner; his feet changed direction there in one picture (Grace at the sofa's end, 74 degrees). On a straight stretch, and at both ends, it is the path itself */
    function f1PathRound(pts, s, r0 = 0.2) {
      const L = f1PathLen(pts), r = Math.min(r0, s, L - s); if (!(r > 1e-3)) return f1PathAt(pts, s);
      let x = 0, z = 0, at = 0; const a = s - r, b = s + r;
      for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u0 = Math.max(a, at), u1 = Math.min(b, at + l);
        if (l > 1e-6 && u1 > u0) { const k = ((u0 + u1) / 2 - at) / l, w = (u1 - u0) / (b - a); x += w * lp(p[0], q[0], k); z += w * lp(p[1], q[1], k); } at += l; }
      return [x, z];
    }
    function f1Walk(P, t, t0, pts, v, rest, ryEnd, o = {}) {
      if (!P || !P.ready) return false;
      const L = f1PathLen(pts), v1 = Math.max(0.1, v), ease = Math.min(o.ease || 0.45, L / v1), T = L / v1 + ease, tw = t - t0, pace = (P.pace && P.pace.Walking) || 1.29;
      const Y = (x, z) => (typeof o.y === 'function' ? o.y(x, z) : o.y != null ? o.y : flatGround(x, z));
      const restT = () => restTime1(rest, t);
      if (tw <= 0) { const a = pts[0]; put(P, a[0], a[1], o.ry0 != null ? o.ry0 : f1PathHead(pts, 0), Y(a[0], a[1])); pose(P, rest[0], restT(), !!rest[3]); return false; }
      if (tw >= T) { const b = pts[pts.length - 1]; const turnK = smo(c01((tw - T) / (o.turn || 0.6))), h = f1PathHead(pts, L);
        put(P, b[0], b[1], ryEnd != null ? h + angTo(h, ryEnd) * turnK : h, Y(b[0], b[1])); pose(P, rest[0], restT(), !!rest[3]); return false; }
      const s = !(ease > 0) ? L * tw / T : tw < ease ? 0.5 * v1 * tw * tw / ease : tw > T - ease ? L - 0.5 * v1 * (T - tw) * (T - tw) / ease : v1 * (tw - 0.5 * ease);
      const sc = Math.max(0, Math.min(L, s)), at = f1PathRound(pts, sc), hd = f1PathHead(pts, sc), r0 = o.ry0 != null ? o.ry0 : hd;
      put(P, at[0], at[1], r0 + angTo(r0, hd) * smo(c01(tw / 0.35)), Y(at[0], at[1]));
      const into = smo(c01(tw / 0.35)), outOf = smo(c01((tw - T + 0.35) / 0.35));
      const wA = P.acts.Walking, wt = wA ? (sc / pace) % wA.getClip().duration : 0;      // (v35.0: the walk's own moment in its cycle. As the second take of a mix it was held at the cycle's END on every walk longer than one: the legs jumped there in one picture as each walk began to stop, 8 to 21 cm)
      if (outOf <= 0) pose(P, 'Walking', sc / pace, true, rest[0], 1 - into, restT());
      else pose(P, rest[0], restT(), !!rest[3], 'Walking', 1 - outOf, wt);
      return true;
    }
    /* the street's heights under a walk (the ground function reads her floor under the five-foot way: WORLD.md 2): the road
       GY - 0.15 past the kerb, the drain's grating GY - 0.03, the five-foot way GY */
    const streetY1 = (x) => (x > STREET.kerb ? GY - 0.15 : x > STREET.face ? GY - 0.03 : GY);
    const f1Turn = (t, t0, t1, a, b) => a + angTo(a, b) * smo(c01((t - t0) / Math.max(0.05, t1 - t0)));
    /* A PERSON'S TALKING OVER HIS LINES IN A FILM (chapter 5's fmSpeak, R25): `lines` [[t0, secs, take], ...] each from the
       line's own start, eased in over 0.35 s and out over the half second after it, lines closer than a second one talk;
       `rest` [take, moment, rate, loop] his rest between */
    /* A REST'S TIME ON A FILM'S CLOCK (build 9): `rest` [take, from, rate, loop, win]; with `win` [from, length, seconds] only
       that stretch of the take plays, there and back on a cosine (as the play's window, c_cast.js IDLE_WIN, GSOFA_WIN) */
    function restTime1(rest, t) {
      const W = rest[4];
      if (W) return W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2]));
      return (rest[1] != null ? rest[1] : 0) + (rest[2] ? t * rest[2] : 0);
    }
    function f1Speak(P, t, rest, lines) {
      if (!P || !P.ready) return;
      const rT = restTime1(rest, t), S = [];
      for (const [t0, secs, take0, wmax] of lines.slice().sort((a, b) => a[0] - b[0])) { const tk = take0 || P.talkTake; if (!tk || !P.acts[tk]) continue;
        const last = S[S.length - 1];
        if (last && t0 - last.t1 < 1.0) { last.t1 = Math.max(last.t1, t0 + secs); if (last.seg[last.seg.length - 1].tk !== tk) last.seg.push({ tk, t0 }); }
        else S.push({ t0, t1: t0 + secs, seg: [{ tk, t0 }], wmax: wmax || 1 }); }
      const s = S.find(q => t >= q.t0 && t < q.t1 + 0.45);
      if (!s || !P.acts[rest[0]]) { if (P.acts[rest[0]]) pose(P, rest[0], rT, !!rest[3]); return; }
      const W = (s.wmax || 1) * smo(c01((t - s.t0) / 0.35)) * (1 - smo(c01((t - s.t1 + 0.1) / 0.5)));
      let i = 0; while (i < s.seg.length - 1 && t >= s.seg[i + 1].t0) i++;
      const tt = (g) => { const d = P.acts[g.tk].getClip().duration; return ((t - s.t0) % d + d) % d; };
      const A = s.seg[i];
      if (A.tk === rest[0]) { pose(P, rest[0], rest[4] ? rT : rT + 0.6 * (t - s.t0) * W, !!rest[3]); return; }   // (a windowed rest stays in its window as he talks: build 9)
      pose(P, A.tk, tt(A), true, rest[0], 1 - W, rT);
    }
    /* R86 (2 Dec 2026, Chad: "When grace talks, her head can subtly move to show that shes talking"). While a line of hers is
       said, the point her look is on moves a little up and down (two quick nods' rhythm, 4 degrees at most) and from side to
       side (a slower turn, under 3), eased in over its first 0.2 s and out over 0.35 s past its end; her head follows it by
       the look it already has (lookNow, natLook: within a neck's reach), no bone turned any other way. A pure function of
       the time since the line began: a film's clock in a film (P.talkF1, [[start, seconds], ...]), the wall's in play
       (c_play.js speakerStarts, talkTick5) */
    const TALKNOD5 = { pitch: 0.07, yaw: 0.045, inT: 0.2, outT: 0.35 };
    const _tn5 = new THREE.Vector3(), _tn5d = new THREE.Vector3(), _tn5r = new THREE.Vector3(), _tn5u = new THREE.Vector3(0, 1, 0), _tn5q = new THREE.Quaternion();
    function talkNod5(P, u, secs, tg) {
      if (!P || !P.head || !tg || !(u >= 0) || u > secs + TALKNOD5.outT) return tg;
      const env = smo(c01(u / TALKNOD5.inT)) * (1 - smo(c01((u - secs) / TALKNOD5.outT)));
      if (!(env > 0)) return tg;
      const dp = TALKNOD5.pitch * env * (0.6 * Math.sin(u * 2 * Math.PI * 1.9) + 0.4 * Math.sin(u * 2 * Math.PI * 3.1 + 1.1));
      const dy = TALKNOD5.yaw * env * Math.sin(u * 2 * Math.PI * 0.8 + 0.4);
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_tn5);
      _tn5d.set(tg[0] - _tn5.x, tg[1] - _tn5.y, tg[2] - _tn5.z);
      _tn5r.crossVectors(_tn5d, _tn5u); if (_tn5r.lengthSq() < 1e-8) return tg; _tn5r.normalize();
      _tn5d.applyQuaternion(_tn5q.setFromAxisAngle(_tn5r, dp)).applyQuaternion(_tn5q.setFromAxisAngle(_tn5u, dy));
      return [_tn5.x + _tn5d.x, _tn5.y + _tn5d.y, _tn5.z + _tn5d.z];
    }
    function f1Talk(P, t, tg) {
      const L = P && P.talkF1; if (!L) return tg;
      for (const [t0, secs] of L) { const u = t - t0; if (u >= 0 && u <= secs + TALKNOD5.outT) return talkNod5(P, u, secs, tg); }
      return tg;
    }
    /* A LOOK THAT MOVES FROM ONE THING TO THE NEXT (chapter 5's fmGaze): `list` [[t, target, secs], ...] (a point, a function
       of one, or 'lens'), each from its own time, carried from the last over its secs (0.6) */
    const _f1G = new THREE.Vector3(); let LOOKN51 = 0;      // (which picture this is, counted as each film's frame begins: whom a film turned to something in this very picture, and to what, c_zface.js eyeAt51)
    function f1Gaze(P, t, list, k = 0.8, reach = 0.75, down = 0.03) {
      if (!P || !P.ready || !list.length) return;
      const at = (q) => { const g = typeof q === 'function' ? q() : q; if (g === 'lens') { camera.getWorldPosition(_f1G); return [_f1G.x, _f1G.y, _f1G.z]; } return g; };
      let i = 0; while (i < list.length - 1 && t >= list[i + 1][0]) i++;
      if (t < list[0][0]) return;
      const A = list[i], B = list[i - 1], u = B ? smo(c01((t - A[0]) / (A[2] || 0.6))) : smo(c01((t - A[0]) / (A[2] || 0.6)));
      const ga = at(A[1]); if (!ga) return; P.look51 = { p: ga, n: LOOKN51 };
      if (!B) { lookNow(P, f1Talk(P, t, ga), k * u, reach, down); return; }
      const gb = at(B[1]); const tg = u >= 1 || !gb ? ga : lp3(gb, ga, u);
      lookNow(P, f1Talk(P, t, tg), k, reach, down);   // (R86: her head moving as she talks)
    }

    /* ---------------------------------------------------------------- A THING IN A HAND (chapter 5's handHold5): its offset
       from the hand bone made once (`grip`: where its middle sits from the palm, in the hand's own frame) and the thing
       carried by the hand bone after, so it goes where the hand goes in every take; or (`hang`) hung upright below the palm,
       turned with the body */
    const _f1A = new THREE.Vector3(), _f1M = new THREE.Matrix4(), _f1Q = new THREE.Quaternion(), _f1One = new THREE.Vector3(1, 1, 1);
    function f1Carry(P, sd, g, o = {}) {
      const hb = f1Bone(P, sd + 'Hand'); if (!hb || !g || !P || !P.ready) return false;
      if (o.hang != null) { if (g.parent !== world) world.attach(g); P.group.updateWorldMatrix(true, true); const pm = f1Palm(P, sd, _f1A); if (!pm) return false;
        g.position.set(pm.x, pm.y - o.hang, pm.z); g.rotation.set(0, P.group.rotation.y + (o.ry || 0), 0); g.visible = true; return true; }
      if (g.parent !== hb) { hb.add(g); }
      /* IN THE PALM (`o.palm`: { along, off } in metres; 27 Nov, photographed: the phones laid by a guessed turn stood out
         across the hand, their faces outward, like a book held by its spine): a flat thing's long side (its own x) along the
         fingers' line, its face (its own y) on the palm's normal, both MEASURED on the body's own hand (armsOf: v25.3), its
         middle `along` past the palm's middle and `off` out of it */
      if (o.palm) { const A = typeof armsOf === 'function' ? armsOf(P) : null, a = A && A[sd === 'Left' ? 'L' : 'R'];
        if (a) { const sc = 1 / Math.max(1e-6, hb.getWorldScale(_f1A).x), c = new THREE.Vector3().crossVectors(a.fL, a.nL).normalize();
          g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(a.fL, a.nL, c));
          g.position.copy(a.fL).multiplyScalar(a.palm + (o.palm.along || 0) * sc).addScaledVector(a.nL, (o.palm.off != null ? o.palm.off : 0.02) * sc);
          g.scale.setScalar(sc); g.visible = true; return true; } }
      const p = o.pos || [0, 0.06, 0.03], r = o.rot || [0, 0, 0];
      g.position.set(p[0], p[1], p[2]); g.rotation.set(r[0], r[1], r[2]); g.scale.setScalar(1 / Math.max(1e-6, hb.getWorldScale(_f1A).x)); g.visible = true; return true;
    }
    function f1Drop(g, x, y, z, ry = 0) { if (!g) return; if (g.parent !== world) world.attach(g); g.position.set(x, y, z); g.rotation.set(0, ry, 0); g.scale.setScalar(1); }
    /* A LEAN FORWARD of the trunk (`ang` radians, shared by the three spine bones, each turned about the body's own
       left-right line): a seated body reaching across a low table leans into the reach, as a person does; laid after the
       pose, kept off the next (v11.5: taken back before the mixer runs again) */
    function f1LeanBack(P) { const L = P && P.f1lean; if (!L || !L.on) return; for (const r of L.b) r[0].quaternion.copy(r[1]); L.on = false; }
    /* (and a TWIST, `tw` radians about the body's own up, shared by the same three bones: a seated man turning his shoulders
       to someone at his side, negative to his right; 27 Nov: his head alone could not turn to his student kneeling at his
       right, and his lines to him were said in profile) */
    function f1Lean(P, ang, tw = 0) {
      if (!P || !P.ready || !(Math.abs(ang) > 1e-4 || Math.abs(tw) > 1e-4)) return;
      if (!P.f1lean) { const b = ['Spine', 'Spine1', 'Spine2'].map(n => f1Bone(P, n)).filter(Boolean); P.f1lean = { b: b.map(x => [x, new THREE.Quaternion()]), on: false }; }
      const L = P.f1lean; if (!L.b.length || L.on) return;
      P.group.updateWorldMatrix(true, true);
      const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(P.group.getWorldQuaternion(_f1Q)), up = new THREE.Vector3(0, 1, 0).applyQuaternion(_f1Q), per = ang / L.b.length, tper = tw / L.b.length;
      for (const r of L.b) r[1].copy(r[0].quaternion);
      for (const r of L.b) { const bone = r[0], wq = bone.getWorldQuaternion(new THREE.Quaternion());
        wq.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, per)); if (tper) wq.premultiply(new THREE.Quaternion().setFromAxisAngle(up, tper)); const pq = bone.parent.getWorldQuaternion(new THREE.Quaternion());
        bone.quaternion.copy(pq.invert().multiply(wq)); bone.updateWorldMatrix(false, true); }
      L.on = true;
    }

    /* ================================================================ A CLIMB UP THE STAIR (the plan's 9.1, 24 to 34 s: "the
       stair, climbing behind Marcus and Grandmaster Pho"). Nobody in the game has a take that climbs, and a walk slid up the
       treads is not a climb (every foot would go through a riser: feetscan reads it). So a climb is MADE from the body's own
       walk: its upper body and its arms are the walk's, at the walk's own pace of two steps a cycle (one step a tread, the
       cadence a climb has), the body carried up the flight along the treads' nosing line, and EACH FOOT SET ON ITS TREAD by
       the leg's own two bones (the machinery's armTo, a two-bone solve about the knee's own forward): the foot that stands
       flat on the tread its step reached, the other lifted over the nose of the riser in an arc onto the tread two above.
       Each foot keeps the turn the walk gives it (heel down at the strike, the toe off as it leaves), so the walk's own
       roll of the foot is kept. The legs' turns are laid after the mixer and taken back before it runs again (v11.5); a
       body with grafted shins under a robe (Grandmaster Pho's, LegGraftUp/Low) has them carried with its legs by the same
       turn (chapter 5's seatLegsLay). The stair: STAIR (b_world.js), 19 risers of 0.2026 m, treads 0.235 m, the bottom
       riser at x 0.95, going -x to the landing at x -3.28, its middle line z -3.72 */
    const CLIMB1 = { rise: -GY / STAIR.risers, run: 0.235, x1: STAIR.x1, z: -3.72, n: STAIR.risers };
    const treadX = (q) => CLIMB1.x1 - (q - 0.5) * CLIMB1.run;                 // the middle of tread q (1..19) along the flight
    const treadY = (q) => GY + Math.max(0, Math.min(CLIMB1.n, q)) * CLIMB1.rise;  // the top of tread q (0 the bottom, 19 the landing)
    const _cl = { a: new THREE.Vector3(), b: new THREE.Vector3(), q: new THREE.Quaternion(), q2: new THREE.Quaternion(), q3: new THREE.Quaternion() };
    function climbLegs(P) {
      if (P.f1legs !== undefined) return P.f1legs;
      P.f1legs = null;
      const R = {};
      for (const S0 of ['Left', 'Right']) { const up = f1Bone(P, S0 + 'UpLeg'), fore = f1Bone(P, S0 + 'Leg'), foot = f1Bone(P, S0 + 'Foot'); if (!up || !fore || !foot) return null;
        R[S0] = { up, fore, hand: foot, gUp: f1Bone(P, S0 + 'LegGraftUp'), gLow: f1Bone(P, S0 + 'LegGraftLow'), save: null }; }
      /* when in the walk each foot is flattest and lowest: its middle of stance (the walk's own time) */
      const A = P.acts.Walking; if (!A) return null;
      const d = A.getClip().duration, low = { Left: [Infinity, 0], Right: [Infinity, 0] }, keep = {};
      for (const k in P.acts) keep[k] = [P.acts[k].time, P.acts[k].getEffectiveWeight()];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === 'Walking' ? 1 : 0);
      for (let i = 0; i < 40; i++) { A.time = d * i / 40; P.mixer.update(0); P.group.updateWorldMatrix(true, true);
        for (const S0 of ['Left', 'Right']) { R[S0].hand.getWorldPosition(_cl.a); P.group.worldToLocal(_cl.a); if (_cl.a.y < low[S0][0]) low[S0] = [_cl.a.y, d * i / 40]; } }
      for (const k in P.acts) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); } P.mixer.update(0);
      P.f1legs = { R, d, mid: { Left: low.Left[1], Right: low.Right[1] }, ankle: Math.max(0.04, Math.min(low.Left[0], low.Right[0])), on: false };
      return P.f1legs;
    }
    /* before the body's mixer runs again: the legs as the mixer wrote them */
    function climbBack(P) { robeBack(P); clothBack(P); const L = P.f1legs; if (!L || !L.on) return; for (const S0 in L.R) { const r = L.R[S0]; if (!r.save) continue;
      r.up.quaternion.copy(r.save[0]); r.fore.quaternion.copy(r.save[1]); r.hand.quaternion.copy(r.save[2]); if (r.gUp) r.gUp.quaternion.copy(r.save[3]); if (r.gLow) r.gLow.quaternion.copy(r.save[4]); } L.on = false; }
    /* R26 (Chad, 30 Nov: "as pho walked up the stairs, his legs clipped out of his robes ... It is so obvious"; R27: "Where's
       the proper cloth simulation if his legs can clip out of his robes? Cant you properly set how things interact with each
       other?"): THE ROBE MAKES ROOM FOR HIS LEGS ON THE STAIR. Below his waist his robe hangs on twelve chains of cloth bones
       round him (SkirtA, SkirtM, SkirtB: tools/robeskin.mjs, SKIRTB=3), and robeskin's rules baked each chain into each of
       his takes: it follows his thighs, hangs, and is pushed out of his legs. The climb lays his legs AFTER his walk (each
       foot on its tread, the knee lifted over the riser), and the chains still hung as the walk had laid them, so the lifted
       knee and the leg behind came out through the cloth. So once the climb has laid the legs, every chain is pushed out of
       them as robeskin pushes it: each of its joints (the mid ring, the knee ring, the hem) kept at least as far from each
       leg's capsule (thigh, shin) as the walk kept it at this very moment, and never nearer than that leg's own measured
       radius and a centimetre of cloth; its bones turned in order, root first, so their ends reach the pushed points. The
       legs' radii are measured once from his own skin (the points skinned most to each leg's bones, the 95th percentile of
       their distance from the bone's line, in the bind); each hem is the lowest point skinned most to its chain's lower
       bone, carried by that bone as the GPU carries it. Turns laid after the mixer, taken back before it runs again (v11.5).
       Measured: tools/probes/robecross.mjs counts his legs' edges through his robe's triangles at every frame */
    const _rb = { a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), d: new THREE.Vector3(), m: new THREE.Matrix4(), q: new THREE.Quaternion(), q2: new THREE.Quaternion(), q3: new THREE.Quaternion() };
    const ROBE_CLOTH = 0.012;
    function robeChains(P) {
      if (P.f1robe !== undefined) return P.f1robe;
      P.f1robe = null;
      const mesh = (P.lv[1] || []).find(q => q && q.isSkinnedMesh && q.skeleton && q.skeleton.bones.some(b => b.name === 'SkirtA00'));
      if (!mesh) return null;
      const sk = mesh.skeleton, bones = sk.bones, idx = (n) => bones.findIndex(b => b.name.replace(/^mixamorig:?/, '') === n);
      const g = mesh.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!pos || !si || !sw) return null;
      const bindPos = (bi) => new THREE.Vector3().setFromMatrixPosition(_rb.m.copy(sk.boneInverses[bi]).invert());
      const chains = [];
      for (let k = 0; k < 24; k++) { const kk = String(k).padStart(2, '0'), iA = idx('SkirtA' + kk), iM = idx('SkirtM' + kk), iB = idx('SkirtB' + kk); if (iA < 0 || iM < 0 || iB < 0) break;
        chains.push({ A: bones[iA], M: bones[iM], B: bones[iB], iB, hem: null, hy: Infinity, allow: null, save: [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()] }); }
      if (!chains.length) return null;
      const byB = new Map(chains.map(c => [c.iB, c])), LI = {}, BP = {}, D = {};
      for (const S0 of ['Left', 'Right']) { LI[S0] = { up: [idx(S0 + 'UpLeg'), idx(S0 + 'LegGraftUp')], low: [idx(S0 + 'Leg'), idx(S0 + 'LegGraftLow')], u: idx(S0 + 'UpLeg'), k: idx(S0 + 'Leg'), f: idx(S0 + 'Foot') };
        if (LI[S0].u < 0 || LI[S0].k < 0 || LI[S0].f < 0) return null;
        BP[S0] = { u: bindPos(LI[S0].u), k: bindPos(LI[S0].k), f: bindPos(LI[S0].f) }; D[S0] = { up: [], low: [] }; }
      const segD = (p, a, b) => { const ab = _rb.c.copy(b).sub(a), t = Math.max(0, Math.min(1, _rb.d.copy(p).sub(a).dot(ab) / ab.lengthSq())); return p.distanceTo(_rb.d.copy(a).addScaledVector(ab, t)); };
      const p = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        let best = -1, bw = 0; for (let j = 0; j < 4; j++) { const w = sw.getComponent(i, j); if (w > bw) { bw = w; best = si.getComponent(i, j); } }
        const c = byB.get(best);
        if (c) { p.fromBufferAttribute(pos, i).applyMatrix4(mesh.bindMatrix); if (p.y < c.hy) { c.hy = p.y; c.hem = p.clone(); } continue; }
        for (const S0 of ['Left', 'Right']) { const L = LI[S0];
          if (L.up.includes(best)) { p.fromBufferAttribute(pos, i).applyMatrix4(mesh.bindMatrix); D[S0].up.push(segD(p, BP[S0].u, BP[S0].k)); }
          else if (L.low.includes(best)) { p.fromBufferAttribute(pos, i).applyMatrix4(mesh.bindMatrix); D[S0].low.push(segD(p, BP[S0].k, BP[S0].f)); } } }
      if (chains.some(c => !c.hem)) return null;
      const pct = (a) => { if (!a.length) return 0.07; a.sort((x, y) => x - y); return Math.min(0.12, a[Math.floor(a.length * 0.95)]); };
      const rad = {}; for (const S0 of ['Left', 'Right']) rad[S0] = { up: pct(D[S0].up), low: pct(D[S0].low) };
      const legs = {}; for (const S0 of ['Left', 'Right']) legs[S0] = [bones[LI[S0].u], bones[LI[S0].k], bones[LI[S0].f]];
      return (P.f1robe = { mesh, sk, chains, rad, legs, on: false });
    }
    /* a chain's hem where the GPU draws it now: carried by its lower bone (its skinning matrix), in the world */
    function robeHem(RB, c, out) { return out.copy(c.hem).applyMatrix4(RB.sk.boneInverses[c.iB]).applyMatrix4(c.B.matrixWorld).applyMatrix4(RB.mesh.bindMatrixInverse).applyMatrix4(RB.mesh.matrixWorld); }
    /* the legs' capsules now: [a, b, radius] for each thigh and shin */
    function robeCaps(RB) { const out = []; for (const S0 of ['Left', 'Right']) { const [u, k, f] = RB.legs[S0].map(b => b.getWorldPosition(new THREE.Vector3())), r = RB.rad[S0];
      out.push([u, k, r.up], [k, f, r.low]); } return out; }
    const robeSegPt = (q, a, b, out) => { const ab = _rb.c.copy(b).sub(a), t = Math.max(0, Math.min(1, _rb.d.copy(q).sub(a).dot(ab) / ab.lengthSq())); return out.copy(a).addScaledVector(ab, t); };
    /* each chain joint's allowance against each capsule, read in the walk as laid at this moment (before the climb lays the
       legs): never nearer than the walk kept it, nor than the leg's radius and a centimetre of cloth */
    function robeAllow(P, RB) { RB.mesh.updateWorldMatrix(true, false); const caps = robeCaps(RB), q = new THREE.Vector3(), cp = new THREE.Vector3();
      for (const c of RB.chains) { const pts = [c.M.getWorldPosition(new THREE.Vector3()), c.B.getWorldPosition(new THREE.Vector3()), robeHem(RB, c, new THREE.Vector3())];
        c.allow = pts.map(pt => caps.map(([a, b, r]) => Math.min(r + ROBE_CLOTH, pt.distanceTo(robeSegPt(pt, a, b, cp))))); } }
    function robePush(P, RB) {
      RB.mesh.updateWorldMatrix(true, false); const caps = robeCaps(RB), S = new THREE.Vector3(), E = new THREE.Vector3(), e = new THREE.Vector3(), q = new THREE.Vector3(), cp = new THREE.Vector3(), dv = new THREE.Vector3();
      const axis = P.group.getWorldPosition(new THREE.Vector3());
      for (const c of RB.chains) { if (!c.allow) continue;
        c.save[0].copy(c.A.quaternion); c.save[1].copy(c.M.quaternion); c.save[2].copy(c.B.quaternion);
        [c.A, c.M, c.B].forEach((bone, i) => {
          bone.getWorldPosition(S); if (i === 0) c.M.getWorldPosition(E); else if (i === 1) c.B.getWorldPosition(E); else robeHem(RB, c, E);
          const len = E.distanceTo(S); if (!(len > 1e-4)) return; e.copy(E); const al = c.allow[i];
          for (let it = 0; it < 4; it++) { let moved = false;
            for (const u of [0.5, 1]) { q.copy(S).lerp(e, u);
              caps.forEach(([a, b], ci) => { const need = al[ci]; if (!(need > 0)) return; robeSegPt(q, a, b, cp); dv.copy(q).sub(cp); const dist = dv.length(); if (dist >= need) return;
                if (dist < 1e-6) dv.set(q.x - axis.x, 0, q.z - axis.z).normalize(); else dv.divideScalar(dist);
                e.addScaledVector(dv, Math.min(0.08, (need - dist) / u)); moved = true; }); }
            e.sub(S).setLength(len).add(S); if (!moved) break; }
          if (e.distanceToSquared(E) < 1e-10) return;
          _rb.q.setFromUnitVectors(_rb.a.copy(E).sub(S).normalize(), _rb.b.copy(e).sub(S).normalize());
          bone.parent.getWorldQuaternion(_rb.q2); bone.getWorldQuaternion(_rb.q3);
          bone.quaternion.copy(_rb.q2.invert().multiply(_rb.q.multiply(_rb.q3))); bone.updateWorldMatrix(false, true);
        }); }
      RB.on = true;
    }
    function robeBack(P) { const RB = P.f1robe; if (!RB || !RB.on) return; for (const c of RB.chains) { c.A.quaternion.copy(c.save[0]); c.M.quaternion.copy(c.save[1]); c.B.quaternion.copy(c.save[2]); } RB.on = false; }
    /* R26, AS IT WORKS (30 Nov, measured in the lab: the twelve chains above carry NO point of his robe on his file as cast,
       0 of 35,218 points skinned to any of their 36 bones, so robeChains answers null and the push above moved nothing). HIS
       ROBE BELOW THE WAIST IS A CLOTH OF 160 POINTS: Cloth_cc_rr, 16 round his waist (cc) by 10 down it (rr), each a bone of
       his SkirtWaist that tools/robesim.mjs baked into every one of his takes as a cloth simulated over his legs as the take
       moves them (v24.47); the robe's 35,218 points are skinned to them. The climb lays his legs on the treads AFTER his walk
       (the knee lifted over the riser, the leg behind lower and further back), and the cloth stayed where the walk on the
       flat had it: his legs came out through it (build 5 at 26.2 s of the opening: his right calf and thigh through the
       robe's back, a patch on its left; tools/probes/robeshow.mjs counted 679 points of bare leg in the lens). So once the
       climb has laid the legs, the cloth is made to MEET them as cloth meets a leg: every cloth point inside a leg's capsule
       (each thigh and shin of the legs he is drawn with, his grafted ones, as they stand now; their radii measured once
       from his own skin, the 95th percentile of each leg's points from its bone's line in the bind, and 2.5 cm of cloth
       over it, then 4: CLOTH_PAD) is moved out to the capsule's surface, straight out from the leg's line; then each point's push is
       given, halved, to the points beside it round the robe and down it, three times, so the cloth moves as a cloth and not as a
       point; laid on the bones' places after the mixer and taken back before it runs again (v11.5). robeshow.mjs reads it */
    /* (measured on build 6, robeout.mjs: at 2.5 cm and the legs' 95th percentile the back of his right thigh still stood 2.6 cm
       through the cloth at three moments of each two treads, 22 points; so 4 cm, the 99th percentile, three passes) */
    const CLOTH_PAD = 0.04, CLOTH_PCT = 0.99, CLOTH_PASSES = 3;
    /* (and the shin's wider: by the hem the cloth's points stand about 9 cm apart round him, so a calf slipped between two of them
       untouched and showed through the robe's side at 27 s of the opening, photographed from behind his left (tools/probes/
       filmlens.mjs); pushed out to its own width beyond the shin, the cloth between them clears it) */
    const CLOTH_PAD_SHIN = 0.08;
    function clothOf(P) {
      if (P.f1cloth !== undefined) return P.f1cloth;
      P.f1cloth = null;
      const meshes = (P.lv[1] || []).filter(q => q && q.isSkinnedMesh && q.skeleton); if (!meshes.length) return null;
      const sk = meshes[0].skeleton, bones = sk.bones, idx = (n) => bones.findIndex(b => b.name.replace(/^mixamorig:?/, '') === n);
      const grid = []; let NC = 0, NR = 0;
      for (const b of bones) { const m = /^Cloth_(\d+)_(\d+)$/.exec(b.name); if (!m) continue; const c = +m[1], r = +m[2];
        (grid[c] = grid[c] || [])[r] = { b, save: new THREE.Vector3(), push: new THREE.Vector3(), tmp: new THREE.Vector3() }; NC = Math.max(NC, c + 1); NR = Math.max(NR, r + 1); }
      if (!NC) return null;
      for (let c = 0; c < NC; c++) for (let r = 0; r < NR; r++) if (!grid[c] || !grid[c][r]) return null;
      const bindPos = (i) => new THREE.Vector3().setFromMatrixPosition(_rb.m.copy(sk.boneInverses[i]).invert());
      const legs = {}, rad = {};
      for (const S0 of ['Left', 'Right']) {
        const iu = idx(S0 + 'LegGraftUp') >= 0 ? idx(S0 + 'LegGraftUp') : idx(S0 + 'UpLeg'), il = idx(S0 + 'LegGraftLow') >= 0 ? idx(S0 + 'LegGraftLow') : idx(S0 + 'Leg'), ifo = idx(S0 + 'Foot');
        if (iu < 0 || il < 0 || ifo < 0) return null;
        legs[S0] = [bones[iu], bones[il], bones[ifo]];
        const U = bindPos(iu), K = bindPos(il), F = bindPos(ifo), up = [], low = [], p = new THREE.Vector3();
        const segD = (q, a, b) => { const ab = _rb.c.copy(b).sub(a), t = Math.max(0, Math.min(1, _rb.d.copy(q).sub(a).dot(ab) / ab.lengthSq())); return q.distanceTo(_rb.d.copy(a).addScaledVector(ab, t)); };
        for (const mesh of meshes) { const g = mesh.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight; if (!pos || !si || !sw) continue;
          for (let i = 0; i < pos.count; i++) { let best = -1, bw = 0; for (let j = 0; j < 4; j++) { const w = sw.getComponent(i, j); if (w > bw) { bw = w; best = si.getComponent(i, j); } }
            if (best === iu) { p.fromBufferAttribute(pos, i).applyMatrix4(mesh.bindMatrix); up.push(segD(p, U, K)); }
            else if (best === il) { p.fromBufferAttribute(pos, i).applyMatrix4(mesh.bindMatrix); low.push(segD(p, K, F)); } } }
        const pct = (a) => { if (!a.length) return 0.07; a.sort((x, y) => x - y); return Math.min(0.14, a[Math.floor(a.length * CLOTH_PCT)]); };
        rad[S0] = { up: pct(up), low: pct(low) }; }
      return (P.f1cloth = { grid, NC, NR, legs, rad, on: false });
    }
    function clothPush(P, CL) {
      const caps = []; for (const S0 of ['Left', 'Right']) { const [u, k, f] = CL.legs[S0].map(b => b.getWorldPosition(new THREE.Vector3())), r = CL.rad[S0];
        caps.push([u, k, r.up + CLOTH_PAD], [k, f, r.low + CLOTH_PAD_SHIN]); }
      const axis = P.group.getWorldPosition(new THREE.Vector3()), p = new THREE.Vector3(), cp = new THREE.Vector3(), dv = new THREE.Vector3();
      let any = false;
      for (let c = 0; c < CL.NC; c++) for (let r = 0; r < CL.NR; r++) { const N = CL.grid[c][r]; N.save.copy(N.b.position); N.push.set(0, 0, 0);
        N.b.getWorldPosition(p);
        for (const [a, b, need] of caps) { robeSegPt(p, a, b, cp); dv.copy(p).sub(cp); const d = dv.length(); if (d >= need) continue;
          if (d < 1e-6) dv.set(p.x - axis.x, 0, p.z - axis.z).normalize(); else dv.divideScalar(d);
          N.push.addScaledVector(dv, need - d); any = true; } }
      if (!any) return;
      /* (each push given, halved, to its neighbours round the robe (it closes on itself) and down it; twice, the larger kept) */
      for (let pass = 0; pass < CLOTH_PASSES; pass++) {
        for (let c = 0; c < CL.NC; c++) for (let r = 0; r < CL.NR; r++) CL.grid[c][r].tmp.copy(CL.grid[c][r].push);
        for (let c = 0; c < CL.NC; c++) for (let r = 0; r < CL.NR; r++) { const N = CL.grid[c][r];
          for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const rr = r + dr; if (rr < 0 || rr >= CL.NR) continue; const M = CL.grid[(c + dc + CL.NC) % CL.NC][rr];
            if (M.tmp.lengthSq() * 0.25 > N.push.lengthSq()) N.push.copy(M.tmp).multiplyScalar(0.5); } } }
      for (let c = 0; c < CL.NC; c++) for (let r = 0; r < CL.NR; r++) { const N = CL.grid[c][r]; if (N.push.lengthSq() < 1e-10) continue;
        N.b.getWorldPosition(p).add(N.push); N.b.parent.updateWorldMatrix(true, false); N.b.position.copy(N.b.parent.worldToLocal(p)); N.b.updateWorldMatrix(false, false); }
      CL.on = true;
    }
    function clothBack(P) { const CL = P.f1cloth; if (!CL || !CL.on) return; for (let c = 0; c < CL.NC; c++) for (let r = 0; r < CL.NR; r++) { const N = CL.grid[c][r]; N.b.position.copy(N.save); } CL.on = false; }
    /* the body at climb position `s` (treads climbed, a real number: 0 at the foot of the flight, 19 on the landing), facing
       up the flight (-x). Answers the height its group stands at */
    function climbPose(P, s, o = {}) {
      if (!P || !P.ready) return;
      const L = climbLegs(P); climbBack(P);
      const ry = o.ry != null ? o.ry : -Math.PI / 2, zc = (o.z != null ? o.z : CLIMB1.z);
      /* (the walk's time: one step a tread, two a cycle, so that the foot the step stands on is at its own middle of stance
         halfway through the step; the left foot stands on the odd treads) */
      const d = L ? L.d : 1.03, ph = L ? L.mid.Left - 0.75 * d : 0;
      const ss = Math.max(0, Math.min(CLIMB1.n, s));
      /* (THE CLOSING STEP, s from 19 to 20: the foot behind brought up beside the other on the landing's tread and the body
         over both, so a man who has reached the top stands on it; photographed 27 Nov, Marcus stood 2.6 s at the top in the
         middle of a stride, one foot a tread down and an arm swung back. `o.settle` (0..1) then eases the walk into his rest,
         `o.rest` [take, moment]) */
      const cl = s > CLIMB1.n ? Math.min(1, s - CLIMB1.n) : 0;
      /* (the body over the treads it stands between: its group a third of a tread behind the foot that stands, on the line of
         the nosings, so the hips are never further from either foot than the leg reaches) */
      /* (v35.0: over the last tread and the closing step the body comes to its rest on the landing, `d` behind its count of treads before it and level with it at the end; it lost four fifths of its way in one picture as the count reached the landing) */
      const lastTreads = (d) => { const a = CLIMB1.n - 1; if (s <= a) return ss - d; const u = Math.min(1, (s - a) / 2), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * (a - d) + (u3 - 2 * u2 + u) * 2 + (3 * u2 - 2 * u3) * CLIMB1.n; };
      const xb = s <= 0 ? CLIMB1.x1 + 0.12 : Math.min(CLIMB1.x1 + 0.12, treadX(lastTreads(0.15)));
      const yb = GY + Math.max(0, Math.min(CLIMB1.n, lastTreads(0.35))) * CLIMB1.rise;
      put(P, xb, zc, ry, s <= 0 ? GY : yb);
      const moving = o.moving !== false, wph = ph + Math.min(s, CLIMB1.n + 1) * d / 2;
      if (o.settle > 0.001 && o.rest) pose(P, 'Walking', wph, true, o.rest[0], Math.min(1, o.settle), o.rest[1]); else pose(P, 'Walking', wph, true);
      if (!L || !moving || s <= 0.02) return;
      P.group.updateWorldMatrix(true, true);
      /* (R26: the robe's chains' allowances read in the walk as laid, before the legs are laid on the treads) */
      const RB = robeChains(P); if (RB) robeAllow(P, RB);
      const n = Math.floor(ss), u = ss - n;
      for (const S0 of ['Left', 'Right']) {
        const r = L.R[S0]; r.save = r.save || [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
        r.save[0].copy(r.up.quaternion); r.save[1].copy(r.fore.quaternion); r.save[2].copy(r.hand.quaternion); if (r.gUp) r.save[3].copy(r.gUp.quaternion); if (r.gLow) r.save[4].copy(r.gLow.quaternion);
        /* which tread this foot stands on, or which two it swings between */
        const odd = S0 === 'Left', stands = ((n % 2) === 1) === odd;          // stands on tread n through step n -> n+1
        let tq, lift = 0;
        if (stands) tq = n;
        else if (cl > 0) { tq = lp(n - 1, n, smo(cl)); lift = Math.sin(Math.PI * cl) * 0.09; }
        else { const from = n - 1, to = n + 1, w = smo(u); tq = lp(Math.max(0, from), Math.min(CLIMB1.n, to), w); lift = Math.sin(Math.PI * u) * 0.11; }
        const tqc = Math.max(0, Math.min(CLIMB1.n, tq));
        /* (the foot's place across the flight is the walk's own, in the body's frame; along it and up, the tread's) */
        r.hand.getWorldPosition(_cl.a); P.group.worldToLocal(_cl.a); const side = _cl.a.x;
        const tx = tqc <= 0 ? CLIMB1.x1 + 0.08 : treadX(tqc), ty = (stands ? treadY(Math.round(tqc)) : Math.max(treadY(Math.floor(tqc + 1e-6)), lp(treadY(Math.max(0, n - 1)), treadY(Math.min(CLIMB1.n, n + 1)), smo(cl > 0 ? cl : u)))) + L.ankle + lift;
        _cl.b.set(side, 0, 0).applyQuaternion(P.group.quaternion);
        const target = new THREE.Vector3(tx + _cl.b.x, ty, zc + _cl.b.z);
        /* (the foot keeps its own turn in the world as the walk had it) */
        r.hand.getWorldQuaternion(_cl.q);
        const upW0 = r.up.getWorldQuaternion(new THREE.Quaternion()), foW0 = r.fore.getWorldQuaternion(new THREE.Quaternion());
        /* (a grafted shin's own turn in the world, before the leg moves: it is set after to the leg's change of turn laid on
           this, so it follows its leg once, whether it hangs from the leg or beside it) */
        const gUpW0 = r.gUp ? r.gUp.getWorldQuaternion(new THREE.Quaternion()) : null, gLowW0 = r.gLow ? r.gLow.getWorldQuaternion(new THREE.Quaternion()) : null;
        r.fore.getWorldPosition(_cl.a); const pole = _cl.a.clone().add(new THREE.Vector3(-0.6, 0.1, 0));   // the knee forward, up the flight
        armTo(r, target, pole);
        r.hand.parent.getWorldQuaternion(_cl.q2); r.hand.quaternion.copy(_cl.q2.invert().multiply(_cl.q)); r.hand.updateWorldMatrix(false, true);
        if (r.gUp) { const dq = r.up.getWorldQuaternion(new THREE.Quaternion()).multiply(upW0.invert()), w = gUpW0.premultiply(dq); r.gUp.parent.getWorldQuaternion(_cl.q2); r.gUp.quaternion.copy(_cl.q2.invert().multiply(w)); r.gUp.updateWorldMatrix(false, true); }
        if (r.gLow) { const dq = r.fore.getWorldQuaternion(new THREE.Quaternion()).multiply(foW0.invert()), w = gLowW0.premultiply(dq); r.gLow.parent.getWorldQuaternion(_cl.q2); r.gLow.quaternion.copy(_cl.q2.invert().multiply(w)); r.gLow.updateWorldMatrix(false, true); }
      }
      L.on = true;
      if (RB) robePush(P, RB);                      // (R26: the robe pushed out of the legs as laid)
      { const CL = clothOf(P); if (CL) { P.group.updateWorldMatrix(true, true); clothPush(P, CL); } }   // (R26, as it works: his cloth's points out of his legs)
    }
    /* THE STAIR'S STAGING (27 Nov, photographed: his teacher's back filled the whole phone picture a metre before the lens,
       and on a straight narrow flight every head the same height over its tread stands on the line of the stair, so the man
       further up hides behind the nearer one). So: Marcus a third of the flight ahead and climbing faster, keeping to the
       flight's left side (seen from below: its south wall), his teacher a tread a little over half a second on its right
       (the north wall), and the lens behind them in the middle, waiting a moment at the street door and then climbing at
       his teacher's pace, seven treads and more behind him: both men are in the picture, side by side up the flight */
    const STAIR1 = { mk: { s0: 7.0, z: -3.9 }, pho: { s0: 4.0, cad: 0.6, z: -3.55 }, eye: { s0: -2.5, cad: 0.6, wait: 0.6, z: -3.72 } };
    /* how many treads a climber has climbed at film time t: from `t0` at `cad` seconds a tread, starting with `s0` climbed,
       standing still through [p0, p1] (Marcus stops to look back down; those behind him wait), never past the landing */
    /* (v35.0, docs/V35.0-MOTION-FIRST.md: he slows into his stop and gathers way out of it, each over 0.45 s; the whole body stood still, and set off again, inside one picture. The treads he has climbed by then and the moments are the same) */
    const climbStood = (t, p, r = 0.45) => { const x = t - p + r / 2; return x <= 0 ? 0 : x >= r ? t - p : x * x / (2 * r); };   // how long he has stood by t, of a stand that begins at p
    function climbAt(t, t0, cad, s0, p0, p1, top) {
      let tw = Math.max(0, t - t0); if (p1 > p0) tw -= climbStood(t, p0) - climbStood(t, p1);
      return Math.min(top != null ? top : CLIMB1.n, s0 + Math.max(0, tw) / cad);
    }

    /* ================================================================ THE PEOPLE ONLY THE FILMS SHOW
       GRANDMASTER PHO STANDING (`FILMSAPI.phoStand`; FILMS-2 stands him at the dawn with it): episode 4 chapter 5's standing
       body exactly, its every posture law (c_cast.js copies them: PHO_STAND_*), p5pho, his copy with finger bones (declared:
       z_tail.js). His rest is the end of his rise from a seat (both arms down, a slow breath), his talk the library's open
       hands with his head greatly restrained, his walk his own file's. Hidden unless a film shows him; he and the seated
       cast.pho are never both drawn (a swap is made on a cut or in a shot that cannot see it: v24.12) */
    const phoStand = mkPerson('p5pho', 0, 0, 0, { take: 'Sit_to_Stand_Transition_M', hidden: true,
      win: { Sit_to_Stand_Transition_M: [5.85, 0.25, PHO_BREATH] }, twin: true, skins: have('phohf') ? { 0: 'phohf' } : false, look: lookD, blobW: 0.9, blobD: 0.8,
      centre: true, talk: 'Talk_with_Hands_Open', headDamp: PHO_STAND_HEAD, pace: true,
      upright: PHO_STAND_UPRIGHT, shoulders: PHO_STAND_SHOULDERS, shWin: PHO_STAND_SHWIN, armRest: PHO_ARM_REST, knees: PHO_KNEES,
      armOut: PHO_ARM_OUT });
    /* HIS RIGHT FINGERTIPS EACH CARRIED BY THEIR OWN FINGER: episode 4 chapter 5's run-time fold, copied number for number
       (masters/v28.0/parts/c_cast.js, "HANDS5", R39: Chad, "Why does the middle finger keep sticking out like that"). 30 Nov,
       FILMS-2's finding, read in the file (tools/probes/fingerskin.mjs SIDE=Right): assets/p5pho.glb still carries 86 points of
       his right middle fingertip on RightHandEnd, his rig's old end site, a child of the hand and not of Middle3, so any take
       that bends his fingers (his rest curls them a little) leaves that tip straight out. Each point the end site carries is
       given to the finger whose line (its first joint to its end, past it a third) is nearest it at bind, on that finger's
       last bone, the point's other shares kept, its sum the same; the end site then carries nothing; at rest every point
       stands where it stood. On the geometry once (every copy of him shares it), every level of his body in his group: when
       he is ready, and again whenever a film shows him (a level that lands later is folded then; this chapter has his one).
       WHERE THIS COPY DEPARTS FROM CHAPTER 5'S NUMBERS (30 Nov, the coordinator's call, on my measure of the file): chapter
       5's fold moved 89 points, the middle fingertip; this file's end site has a share on 1,083 (mean 0.14, 287 of them over
       a quarter, whose main bone is often a knuckle (Index1 149, Middle1 91, Pinky1 85, Ring1 75) or the hand itself (70)), so
       giving every share to the finger's LAST bone would pull knuckle and palm skin toward the tips in any strong curl. Here
       each share goes to the bone the point lies along: on the nearest finger's line (chosen as chapter 5 chooses it), its
       projection before the finger's first joint goes to the HAND (the palm and the webbing), before its second joint to bone
       1, before its third to bone 2, and on to bone 3. Everything else is chapter 5's: the nearest line, the sum kept, the end
       site carrying 0; at rest identical (every bone at its bind). P.hands5 keeps what moved where, for the probes */
    function phoHands1(P) {
      let moved = 0, meshes = 0, left = 0; const by = {}, to5 = { hand: 0, 1: 0, 2: 0, 3: 0 }; P.hands5 = P.hands5 || [];
      P.group.traverse(o => {
        if (!o.isSkinnedMesh || !o.skeleton) return;
        const sk = o.skeleton, g = o.geometry, bi = sk.bones.findIndex(b => /RightHandEnd$/.test(b.name));
        if (bi < 0 || !g || g.userData.end5) return; g.userData.end5 = true; meshes++;
        const lines = [];
        for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) {
          const idx = [1, 2, 3, 4].map(k => sk.bones.findIndex(b => new RegExp('RightHand' + f + k + '$').test(b.name))); if (idx.some(i => i < 0)) continue;
          const at = idx.map(i => new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(sk.boneInverses[i]).invert()));
          const ab = at[3].clone().sub(at[0]), L2 = ab.lengthSq();
          lines.push({ a: at[0], ab, last: idx[2], f, seg: [idx[0], idx[1], idx[2]], t1: at[1].clone().sub(at[0]).dot(ab) / L2, t2: at[2].clone().sub(at[0]).dot(ab) / L2 }); }
        if (!lines.length) return;
        const hand = sk.bones.findIndex(b => /RightHand$/.test(b.name)), rec = [];
        const si = g.attributes.skinIndex, sw = g.attributes.skinWeight, pos = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
        for (let i = 0; i < si.count; i++) {
          let slot = -1; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bi && sw.getComponent(i, q) > 0) slot = q;
          if (slot < 0) continue;
          v.fromBufferAttribute(pos, i).applyMatrix4(o.bindMatrix);
          let best = null, bd = Infinity, bt = 0;
          for (const L of lines) { const tr = v.clone().sub(L.a).dot(L.ab) / L.ab.lengthSq(), t = Math.max(0, Math.min(1.33, tr)), d = c.copy(L.a).addScaledVector(L.ab, t).distanceTo(v); if (d < bd) { bd = d; best = L; bt = tr; } }
          /* (this copy's one departure: the bone the point lies along, never the last bone for all) */
          const seg = bt < 0 && hand >= 0 ? 0 : bt < best.t1 ? 1 : bt < best.t2 ? 2 : 3, target = seg === 0 ? hand : best.seg[seg - 1];
          const w = sw.getComponent(i, slot); let to = -1; for (let q = 0; q < 4; q++) if (q !== slot && si.getComponent(i, q) === target) to = q;
          if (to >= 0) { sw.setComponent(i, to, sw.getComponent(i, to) + w); sw.setComponent(i, slot, 0); } else si.setComponent(i, slot, target);
          moved++; by[best.f] = (by[best.f] || 0) + 1; to5[seg === 0 ? 'hand' : seg]++; rec.push(i, w, best.last, target); }
        P.hands5.push({ mesh: o, end: bi, rec });
        si.needsUpdate = true; sw.needsUpdate = true;
        /* (the proof: what the end site carries after the fold) */
        for (let i = 0; i < si.count; i++) for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bi && sw.getComponent(i, q) > 0) left++; });
      if (meshes) console.log('HANDS5: ' + P.key + "'s fingertips each carried by their own finger (" + moved + ' points from the old end site RightHandEnd: ' + JSON.stringify(by) + '; to the hand ' + to5.hand + ', to bone 1 ' + to5[1] + ', bone 2 ' + to5[2] + ', bone 3 ' + to5[3] + '; it carries ' + left + ' now; ' + meshes + ' mesh' + (meshes > 1 ? 'es' : '') + ')');
      return { moved, meshes, left, by, to: to5 };
    }
    whenReady(phoStand, phoHands1);
    const PHO_REST1 = ['Sit_to_Stand_Transition_M', 5.85, 0, false];
    /* his rest, breathing a little round its moment (a pure function of the clock) */
    const phoRest1 = (t) => ['Sit_to_Stand_Transition_M', f1Ping(t, 5.85, 0.22, PHO_BREATH), 0, false];
    /* THE TAXI'S DRIVER (v24.22: every moving vehicle has its driver): a man at the wheel on the right, as Singapore drives,
       seen only through the windscreen as the taxi draws in (the crane, 13 to 15.5 s). The collector of episode 4 chapter
       5's last case, at night behind tinted glass (declared: z_tail.js), his seated take's quiet window, his hands laid on
       the wheel; carried in the taxi's own group, so he goes where it goes */
    /* R96 (Chad, 8 Dec 2026: "at the very start of the intro cutscene, there is a car going down the road that clips into
       everything. I dont think that car is necessary, and can be removed. It can only be seen in desktop."): THE TAXI IS NO
       LONGER SEEN IN THE OPENING (TAXI_SEEN1, below), so its driver is not made either: no body is loaded for a seat nobody
       sees (4.2 MB of every player's download for this chapter, and his skin in a phone's memory). Every reader of
       `driver1` takes "nobody": f1Show, whenReady, the films' handle and its probe */
    const driver1 = null;

    /* ---------------------------------------------------------------- THE FILMS' OWN THINGS (each a real model the
       chapter keys: v25.2), stood hidden and shown by the film that needs it: Marcus's phone in his hand on the five-foot
       way, Grace's in hers at the door and on the cloth in the cord, Grandmaster Pho's cloth bag on his shoulder, the bowl
       in HIS hands (drawn in the hands' pass: kit.hold), his keycard. FILMSAPI.props hands them to the play, so nothing is
       made twice (FILMS.md) */
    const nowhere1 = new THREE.Group(); nowhere1.name = 'the films\' things not drawn';
    const PROPS1 = {
      mkPhone: stand('w51phone', 0, -50, 0, 0, { parent: world }),
      grPhone: stand('w51phone', 0, -50, 0, 0, { parent: world }),
      phoBag: stand('w51phobag', 0, -50, 0, 0, { parent: world }),
      keycard: stand('w51keycard', 0, -50, 0, 0, { parent: world }),
      /* the small corked bottle: on the cloth as his teacher fills and corks it (the cord), then in his hands (the hands'
         pass); the one on his altar is the world's (things.bottle) */
      clothBottle: stand('w51bottle', 0, -50, 0, 0, { parent: world, done: (m) => { glassOff1(m); bottleWater(m); } }),
      handBottle: stand('w51bottle', 0, 0, 0, 0, { parent: nowhere1, near: true, done: (m) => { glassOff1(m); bottleWater(m); handsPass1(m); } }),
      /* (its paint is the play's: the metal brass and the water poured, laid by stage.plan.bowlLook once it has landed, so the
         film's last picture and the event's first are one bowl: PLAY.md 2) */
      handBowl: stand('w4bigbowl', 0, 0, 0, 0, { parent: nowhere1, lift: 3, near: true, done: (m) => handsPass1(m) })
    };
    for (const k of ['mkPhone', 'grPhone', 'phoBag', 'keycard', 'clothBottle']) PROPS1[k].visible = false;
    /* (a thing drawn in the hands' pass is never culled by bounds that mean nothing there: the play's own held bowl is
       drawn so, c_play.js holdBowl) */
    function handsPass1(m) { m.traverse(q => { if (q.isMesh) q.frustumCulled = false; }); }
    /* (THINGS-2: a material named glass is drawn without writing depth, so what stands behind it is drawn) */
    function glassOff1(m) { m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && /glass/i.test(mt.name || '')) { mt.depthWrite = false; mt.transparent = true; } }); }
    /* THE WATER IN HIS HANDS (27 Nov, PLAY.md 2): the bowl's own water and petals, painted by the play's bowlLook (poured),
       its candle's glint the play's own (a soft warm dot lying on the water, its size and place), and the film's own ring
       that spreads across it for each drop of wax and for the cord's snap. Only if the play's look is not there does the
       film paint the brass flat and lay a water disc of its own */
    const ringTex1 = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      const g = x.createRadialGradient(64, 64, 40, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const dotTex1 = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const waterMat1 = new THREE.MeshBasicMaterial({ color: 0x1c2630, transparent: true, opacity: 0.72, depthWrite: false }); mats.push(waterMat1);
    const water1 = new THREE.Mesh(new THREE.CircleGeometry(1, 40), waterMat1); water1.rotation.x = -Math.PI / 2; owned.push(water1.geometry);
    const ringMat1 = new THREE.MeshBasicMaterial({ map: ringTex1, color: 0xfff0d8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(ringMat1);
    const ring1 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ringMat1); ring1.rotation.x = -Math.PI / 2; owned.push(ring1.geometry);
    const glintMat1 = new THREE.MeshBasicMaterial({ map: dotTex1, color: 0xffd49a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(glintMat1);
    const glint1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glintMat1); glint1.rotation.x = -Math.PI / 2; glint1.renderOrder = 3; owned.push(glint1.geometry);
    const BOWLRIM1 = { c: new THREE.Vector3(), r: 0 };   // (the held bowl's rim in its own frame: the wisp's end)
    whenThing1(PROPS1.handBowl, (g, m) => {
      g.updateWorldMatrix(true, true);
      const F = S && S.plan && S.plan.bowlLook ? S.plan.bowlLook(m, { empty: { value: 0 } }) : null;
      let c, r;
      if (F && F.world) { c = g.worldToLocal(F.world.c.clone()); r = g.worldToLocal(F.world.c.clone().setX(F.world.c.x + F.world.r)).distanceTo(c); }
      else { m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiply(new THREE.Color(0xffd9a0)); });
        const bb = new THREE.Box3().setFromObject(m), w = Math.max(0.05, Math.min(bb.max.x - bb.min.x, bb.max.z - bb.min.z)), sc = g.getWorldScale(new THREE.Vector3()).x || 1;
        r = w * 0.4 / sc; c = g.worldToLocal(new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.min.y + (bb.max.y - bb.min.y) * 0.62, (bb.min.z + bb.max.z) / 2));
        water1.scale.setScalar(r); water1.position.copy(c); g.add(water1); }
      ring1.position.copy(c); ring1.position.y += 0.002;
      glint1.position.set(c.x - r * 0.25, c.y + 0.002, c.z + r * 0.2); glint1.scale.setScalar(r * 0.56);
      PROPS1.bowlR = r; g.add(ring1); g.add(glint1);
      /* (its rim in its own frame, for the wisp's end: the top of its box, half its narrower width) */
      g.updateWorldMatrix(true, true); const rb = new THREE.Box3().setFromObject(m), mz = (rb.min.z + rb.max.z) / 2;
      BOWLRIM1.c.copy(g.worldToLocal(new THREE.Vector3((rb.min.x + rb.max.x) / 2, rb.max.y, mz)));
      BOWLRIM1.r = g.worldToLocal(new THREE.Vector3(rb.max.x, rb.max.y, mz)).distanceTo(BOWLRIM1.c) * 0.96; });
    /* (a thing stood by stand(): its model once it has landed) */
    function whenThing1(g, fn) { if (!g) return; if (g.userData.model) { fn(g, g.userData.model); return; } const iv = setInterval(() => { if (!alive) { clearInterval(iv); return; } if (g.userData.model) { clearInterval(iv); fn(g, g.userData.model); } }, 250); }

    /* THE RED (the plan's 4.5 and 12): the spell's one colour. The cord's wisp: a ribbon of red light leaping from the knot
       across the table to his wrist under the bowl (a strip of sprites along a curve, its head and its fading tail a
       function of the film's clock), and the faint ring it leaves round the wrist; drawn over what stands at its depth (a
       sprite among bodies: v25.5 `depthTest` off) */
    const wispMat1 = new THREE.SpriteMaterial({ map: glowTex, color: 0xff2a24, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }); mats.push(wispMat1);
    const wisp1 = []; const wispG1 = new THREE.Group(); wispG1.name = 'the cord\'s wisp'; wispG1.visible = false; world.add(wispG1);
    for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(wispMat1.clone()); mats.push(sp.material); sp.renderOrder = 9; wispG1.add(sp); wisp1.push(sp); }
    /* IN SPIRIT VISION THE WISP IS A SPIRIT (30 Nov): the film opens the vision for the snap, and the vision draws the world
       black and white, everything but its entities (its rule since episode 4 chapter 4), so the red sprites read there as a
       grey streak. So it is drawn as a chain of glowing red beads in the vision's own layer (ctx.spirit, the spell's red as
       the play's threads have it), the sprites kept only where a device draws no vision (ctx.spirit answers null) */
    const wispGeo1 = new THREE.IcosahedronGeometry(1, 2); owned.push(wispGeo1);
    const wispSp1 = [];
    if (ctx.spirit) for (let i = 0; i < wisp1.length; i++) {
      const m = new THREE.Mesh(wispGeo1, new THREE.MeshBasicMaterial()); m.name = 'the cord\'s wisp (Spirit Vision)'; m.visible = false;
      wispG1.add(m);
      const h = ctx.spirit(m, { color: 0xff2233, fill: 0.6, rim: 1.2, flicker: 0.3, xray: 1 });   // (the play's red line's look: PLAY.md 4)
      if (!h) { wispG1.remove(m); wispSp1.length = 0; break; }
      wispSp1.push({ m, h });
    }
    const wristMat1 = new THREE.MeshBasicMaterial({ map: ringTex1, color: 0xff3a30, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }); mats.push(wristMat1);
    const wristRing1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wristMat1); wristRing1.renderOrder = 10; owned.push(wristRing1.geometry);
    /* THE KNOT'S GLOW (the room's red, in Spirit Vision): the play's; the films lay a dull red glow on the packet's knot
       while it is the subject */
    const knotGlow1 = glow(0, -50, 0, 0.12, 0xff3020, 0, world, null); knotGlow1.m.depthTest = false;      // (v35.0: laid over the packet whole; tested against it the packet cut it in two along a curved edge, half of it pink and half grey: v25.5's own finding)
    /* THE AIR-CONDITIONER'S SMALL BLUE LIGHT over his bed (the plan's 9.4: "the air-conditioner's blue light") */
    const acLed1 = glow(HIS.aircon.x - 0.18, HIS.aircon.y - 0.1, HIS.aircon.z + 0.32, 0.035, 0x58a8ff, 0, hisG, null);
    /* THE TAXI'S LIGHTS (painted: v9.4): its headlamps and the kerbside indicator, carried with it */
    const taxiLamps1 = { L: glow(0, -50, 0, 0.5, 0xfff0d0, 0, world, null), R: glow(0, -50, 0, 0.5, 0xfff0d0, 0, world, null), ind: glow(0, -50, 0, 0.28, 0xffa020, 0, world, null), box: null };
    /* THE BEDSIDE CLOCK'S FACE (the plan's 9.4: 11:58, then 3:00): its digits a picture laid on the clock's own face, the
       time a function of the film's clock */
    const clockC1 = document.createElement('canvas'); clockC1.width = 128; clockC1.height = 64; const clockX1 = clockC1.getContext('2d');
    const clockTex1 = tex(done(THREE, clockC1, false));
    const clockMat1 = new THREE.MeshBasicMaterial({ map: clockTex1, transparent: true, opacity: 0, depthWrite: false }); mats.push(clockMat1);
    const clockFace1 = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.0375), clockMat1); owned.push(clockFace1.geometry); clockFace1.renderOrder = 3; hisG.add(clockFace1);
    let clockShown1 = '';
    function clockSet1(text) { if (text === clockShown1) return; clockShown1 = text; clockX1.clearRect(0, 0, 128, 64); clockX1.fillStyle = 'rgba(0,0,0,0)'; clockX1.fillRect(0, 0, 128, 64);
      clockX1.fillStyle = '#7cf0b8'; clockX1.font = 'bold 40px monospace'; clockX1.textAlign = 'center'; clockX1.textBaseline = 'middle'; clockX1.fillText(text, 64, 34); clockTex1.needsUpdate = true; }
    clockSet1('11:52');
    /* (R99, 2 Dec 2026: "Also the clock in the player's room, the time numbers are not aligned and centered properly on the face
       of the clock". The digits were laid from the clock's WORLD box: the clock turned to the bed, that box was 13.5 cm deep
       for a clock 6.3 cm deep, and they stood about 5 cm in front of its face, sliding across it as the eye moved. Now laid
       in the clock's OWN frame, a child of its group: its middle and front measured with the group unturned (its display
       faces +z), the digits centred on the display (CLOCKFACE1: the display's middle and the digits' width as shares of the
       clock's front, photographed) and `proud` m off its face) */
    const CLOCKFACE1 = { cx: 0.5, cy: 0.5, w: 0.62, proud: 0.0015 };
    whenThing1(things.bedClock, (g, m) => {
      const ry = g.rotation.y; g.rotation.y = 0; g.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m), gp = g.getWorldPosition(new THREE.Vector3()), k = 1 / (g.scale.x || 1);
      g.rotation.y = ry; g.updateMatrixWorld(true);
      const W = bb.max.x - bb.min.x, H = bb.max.y - bb.min.y, C = CLOCKFACE1;
      g.add(clockFace1);
      clockFace1.position.set((bb.min.x - gp.x + W * C.cx) * k, (bb.min.y - gp.y + H * C.cy) * k, (bb.max.z - gp.z + C.proud) * k);
      clockFace1.rotation.set(0, 0, 0);
      clockFace1.scale.setScalar(W * C.w / 0.075 * k); });
    /* (the night's own clock: a Continue into the night plays no film of home, and its face stood blank: the play lays 3:00) */
    WORLD.bedClock = (text) => { clockMat1.opacity = 1; clockSet1(text); };

    /* ================================================================ THE FILMS */
    const FILMS1 = {};
    const HERDOOR1 = { x: FRONT.x0, z: HER.door.z };
    /* (her head's height seated on her sofa, her group standing on the floor: seatDown lays her body on the cushion, so a
       look or a lens at her face is 1.02 m up, never her group's height plus a guess; the first build looked at 0.65 to
       0.72 m, her chest) */
    const GRACE_HEAD_SEATED = 1.02;
    const GRACE_FACE_STAIRS = () => { const P = cast.grace; if (!P) return -Math.PI / 2; const g = P.group.position; return Math.atan2(-2.75 - g.x, -2.375 - g.z); };
    /* where a film leaves everyone: the phase's stations (c_cast.js worldPhase), the reflection as the play has it */
    function f1Stations(p) { if (typeof worldPhase === 'function') worldPhase(p, false); }
    /* her reflection standing (her body's own copy, the play's: R64) or her own (a pure setting: a film's track) */
    function f1ReflUp(on) {
      if (!WORLD.reflect) return; const st = WORLD.reflect.state(), has = !!(st && st.people && st.people.graceUp);
      WORLD.reflect.set('graceUp', { k: on && has ? 1 : 0 }); WORLD.reflect.set('grace', on && has ? { k: 0, face: null } : { k: 1, face: null });
    }

    /* ================================================================ THE OPENING · "Blue hour" (the plan's 9.1; its clock
       OP51, z_tail.js). Black, the street; the CRANE down the shophouse row (the one shot that is not his eyes: it watches
       Marcus wait for them), her lit windows behind half-open shutters, the fan's shadow on her ceiling, down to the five-foot
       way where Marcus waits by the stair door, his phone in his hand, and a taxi draws in. HIS EYES out of the taxi: his
       teacher ahead in white, the cloth bag on his shoulder; Marcus comes to meet them, looks up at her windows; the stair,
       climbing behind the two, the tube flickering twice, Marcus looking back down at the street door; the landing, her
       door, Grace with her phone, her eyes going past them down the stairs; inside, his teacher at the low table spreading
       his white cloth, he kneels by her windows, and in the black glass her reflection faces the stairs; black, the card */
    /* THE FIVE-FOOT WAY (27 Nov, measured): his teacher a step ahead at his LEFT, a metre off, and Marcus a metre and a
       half before him, so nobody stands in the line from his eyes to the one speaking and the lens is never within 0.9 m of
       a head (the first staging stood his teacher 0.43 m from the lens, then walked the lens through his head at 23.6 s).
       On a phone Marcus is the picture as he speaks; on a desk his teacher stands at its left edge */
    const OPEN1 = {
      marcus0: { x: 1.62, z: -2.85, ry: Math.PI / 2 + 0.55 },             // by the stair door, turned toward the road and the taxi's lights
      meet:    { x: 2.05, z: -2.5 },                                      // where he comes to meet them: under the five-foot way, before his teacher
      phoAt:   { x: 2.05, z: -1.5 },                                      // his teacher's stand, facing Marcus a metre away
      eyeAt:   [2.95, -1.15],                                            // his own, at the five-foot way's edge (the drain's grating behind him)
      phoOut:  [[3.52, -1.06], [3.0, -1.22], [2.45, -1.38], [2.05, -1.5]],   // his teacher out of the taxi first, ahead of him onto the five-foot way
      eyeOut:  [[3.62, -1.0], [3.38, -1.08], [2.95, -1.15]],                // his own steps out, from beside the taxi's door
      stairIn: [[2.05, -2.5], [1.6, -3.4], [1.12, -3.72]],               // Marcus to the stair door and in
      phoIn:   [[2.05, -1.5], [1.85, -2.45], [1.5, -3.45], [1.12, -3.72]],
      /* (the landing: his eye at the top of the stair; Marcus at the hinge end of her door, at the picture's left on a desk;
         his teacher on the lobby's far side, at its right; Grace in the doorway's middle) */
      /* (the landing, 27 Nov, photographed: Marcus stood 0.75 m before the lens with his back to it, filling a phone's picture
         and hiding the door, his teacher stood in the potted plant, and her door's open leaf hid half her face. Now: Marcus
         before the door, clear of her slippers, knocking with his right hand at the latch side; his teacher at the lobby's far
         side by the wall, clear of the plant; she opens the door and stands on its threshold, before its leaf, then steps
         back into her room to let them in; the lens at the stair's top looking through the lobby's opening. Nobody walks in
         under this shot (the lobby is 1.2 by 1.25 m, her slippers in its middle): the cut inside finds them in) */
      land:    { eye: [-3.62, EYE, -3.38], marcus: { x: -3.43, z: -2.3, ry: Math.PI / 2 }, pho: { x: -3.74, z: -1.95 }, grace: { x: -2.35, z: -1.7, ry: -Math.PI / 2 } },
      /* (Grace, R21 30 Nov: "The door opens clipping through Grace". Her door's leaf, 0.95 m on its hinge at (FRONT.x0 - 0.075,
         -2.85), swings 79 degrees into her room over 1.3 s; at -2.8, -2.3 she stood 0.57 m from the hinge, inside its sweep, and
         it went through her. Now she stands back on its latch side, 1.24 m from the hinge: her nearest side 1.04 m from it, 9 cm
         past the leaf's tip, so it swings away from her; the landing's lens sees her through the opening, at z -2.33 in it) */
      /* inside, along her room's north side behind his teacher's back (half a metre clear of it: the first path passed a
         tenth of a metre from it, the lens over his head), his teacher at the left, to his place by the windows */
      inEye:   [[-1.55, 2.0], [-0.3, 2.55], [1.2, 2.42], [1.45, 1.9]],
      graceIn: { x: -2.05, z: -2.3, ry: Math.PI / 2 - 0.3 },             // just inside her door, a step back and aside from it (clear of its leaf), facing the room
      graceSofa: [[-2.05, -2.3], [-0.75, -1.3], [-0.56, 0.425], [0.38, 0.42]],   // (v35.0: its corner 8 cm out, as she rounds it; 6.5 cm more, 29 Dec: her swinging hand passed over the seat's front edge, out of the picture)
      marcusIn: [[-2.3, -1.95], [-2.24, -1.3], [-2.1, -0.62]]   // (R91: to his chair's new place, along the wall away from the door)
    };
    FILMS1.open = {
      begin(api, s) {
        F1.s = s; F1.lit = ''; F1.film = 'open'; F1.once = new Set(); if (phoStand.ready) phoHands1(phoStand);
        if (api && api.handsRoot) api.handsRoot.visible = false;
        f1Show(cast.pho, false); f1Show(phoStand, true); f1Show(cast.grace, false); f1Show(cast.marcus, true); f1Show(driver1, true);
        if (WORLD.reflect) WORLD.reflect.strength(0);
      },
      frame(t) {
        const T = OP51; F1.t = t;
        /* THE LIGHT: blue hour on the street and the stair; her room's lamps from the cut inside (v16.1: in the black) */
        f1Look(t < T.inn ? 'BLUE' : 'LAMP');
        f1Beds({ flat: t >= T.inn ? (1 - 0.45 * f1Env(t, T.m3b, T.m3b + 2.4, 0.5, 0.9)) * (1 - smo(c01((t - T.black) / 1.2))) : t >= T.land ? 0.3 : 0,
                 m3: 0.7 * f1Env(t, T.look - 0.2, T.look + 3.2, 0.8, 1.6) + 0.85 * f1Env(t, T.m3b, T.black + 0.6, 0.8, 1.4) });
        /* THE TAXI: draws in from up the street at 13 s (its lamps, its indicator), stands while they get out, and pulls away
           once his door shuts (gone up the street by 20 s); its driver at the wheel. SINCE R96 NOT SEEN (TAXI_SEEN1): it is
           heard drawing in and away, as a phone's picture always had it */
        taxiFrame1(t, T);
        /* HER PLACE AS IT STANDS: the street door shut until Marcus opens it; the tube on the stair, flickering twice; her door
           shut until she opens it; her shutters as the play keeps them; the cloth laid by his teacher inside */
        WORLD.streetDoor((t < T.stair ? smo(c01((t - T.turn - MKTURN1.opens) / 0.7)) : 1) * (1 - smo(c01((t - T.stair - 3.5) / 1.2))));   // (shut behind him once he is two treads up; v35.0: wide open from the cut to the stair on)
        { const d = t - T.tube; WORLD.stairTube(d > 0 && d < 0.9 ? (d < 0.12 || (d > 0.3 && d < 0.42) ? 0.08 : 1) : 1); }
        WORLD.herDoor(t < T.lock + 0.15 ? 0 : t < T.inn ? 0.86 * smo(c01((t - T.lock - 0.15) / 1.3)) : 0);
        WORLD.cloth(t < T.inn ? 0 : smo(c01((t - T.cloth + 0.3) / 1.4)));
        WORLD.candleLit('candle1', t >= T.inn ? true : null);
        /* the reflection is the room's own only from where he kneels (WORLD.md): walking in, the glass shows nobody where he
           stands, so it is down while he walks and comes up once he kneels, in a turn that cannot see the glass */
        if (WORLD.reflect) WORLD.reflect.strength(t < T.kneel ? 0 : 1);
        /* THE PEOPLE */
        LOOKN51++; openMarcus1(t, T); openPho1(t, T); openGrace1(t, T);
        /* THE LENS */
        f1Track(t, openKeys1(T));
        /* (v35.0: on a phone, whose picture holds one of them at a time, his look stays on his teacher until he has turned his face to Marcus, and goes to Marcus after it, in nine tenths of a second) */
        if (isNarrow()) f1LookOver(t, T.mk1 - 0.8, T.mk1 + 0.1, T.ph1 - 0.2, () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]]);
        /* (his steps on the five-foot way and the stair carry a small bob of the eye; kneeling eases it down) */
        /* (v35.0: f1Bob: the bottom of a step is round, and the bob goes as his walk ends; it was cut off between two pictures) */
        if (t > T.out && t < T.mk1) yaw.position.y += -0.016 * f1Bob((t - T.out) / 0.55) * f1Env(t, T.out + 0.6, T.mk1 - 0.05, 0.4, 0.55);
        if (t > T.inn && t < T.kneel) yaw.position.y += -0.014 * f1Bob((t - T.inn) / 0.55) * (1 - smo(c01((t - T.kneel + 0.7) / 0.7)));
        f1FlatAll();                                   // (R20: every resting finger straight, nothing curled)
        f1Levels();
      },
      end() { f1Lens(PLAYFOV1); f1VisionOff(); F1.beds = null; F1.film = '';
        f1Show(phoStand, false); f1Show(driver1, false); f1Show(cast.pho, true); f1Show(cast.grace, true); f1Show(cast.marcus, true);
        for (const k of ['mkPhone', 'grPhone', 'phoBag']) { PROPS1[k].visible = false; f1Drop(PROPS1[k], 0, -50, 0); }
        WORLD.streetDoor(0); WORLD.herDoor(0); WORLD.cloth(1); WORLD.light('tube', null); WORLD.candleLit('candle1', null);
        if (WORLD.reflect) { WORLD.reflect.strength(1); WORLD.reflect.set('grace', { face: null, turn: 0 }); }
        taxiPark1(); f1Stations('room'); }
    };
    /* THE TAXI'S WAY: from z 22 up the street at 7 m a second, slowing to stand at its stop (z -1.6) by 14.85 s; away up the
       street from 15.9 s, gathering speed. Its group's place a function of the clock */
    const TAXI1 = { x: 4.55, z: -1.6, ry: Math.PI };
    /* R96 (his words above, at the driver): THE CAR IS TAKEN OUT OF THE OPENING'S PICTURE. What he saw, measured on a desktop
       (tools/probes/e5c1films.mjs, the live build 34): from 18 to 21 s, at the picture's right edge beside the pillar, the
       taxi pulling away down the road along x 4.55, through the lamp post at the kerb and the motorbike parked at x 3.95
       (and, drawing in before that, along the lane the parked car up the street stands in). A phone's picture, a third of
       the width, never held it. Its way (taxiZ1) is kept: Marcus still turns his face up the street to where it comes
       from, and its two sounds still tell that they came by taxi (u51taxiin, u51taxiout: z_tail.js). Held unseen, not cut
       out (v8.6): its lamps, its indicator and its place all follow `shown`. After the film it stands at her kerb for the
       evening exactly as it always did (taxiPark1) */
    const TAXI_SEEN1 = false;
    function taxiZ1(t, T) {
      const a0 = T.taxi - 0.6, a1 = T.stop, z0 = 24.0;
      if (t < a0) return z0;
      if (t < a1) { const u = (t - a0) / (a1 - a0); return lp(z0, TAXI1.z, 1 - (1 - u) * (1 - u)); }   // (slowing all the way in: a car pulling up)
      const g = t - (T.door + 0.3); if (g <= 0) return TAXI1.z;
      return TAXI1.z - 0.5 * 2.6 * g * g;                                                              // (away, 2.6 m a second each second)
    }
    function taxiFrame1(t, T) {
      const g = things.taxi; if (!g) return;
      const z = taxiZ1(t, T), shown = TAXI_SEEN1 && t < T.door + 6.0 && z > -40;
      g.position.set(TAXI1.x, GY - 0.15, z); g.rotation.y = TAXI1.ry; g.visible = shown;
      /* (its lamps, at its front corners by its own box once it has landed) */
      const m = g.userData.model;
      if (m && !taxiLamps1.box) { const bb = new THREE.Box3(); m.updateWorldMatrix(true, true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert();
        m.traverse(q => { if (q.isMesh && q.geometry) { if (!q.geometry.boundingBox) q.geometry.computeBoundingBox(); bb.union(q.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, q.matrixWorld))); } });
        taxiLamps1.box = bb;
        /* (the driver in the seat on the car's right, as Singapore drives: the car's own +z is its front, its right is -x) */
        if (driver1 && driver1.group.parent === g) { driver1.group.position.set(bb.min.x + (bb.max.x - bb.min.x) * 0.28, bb.min.y + 0.12, bb.min.z + (bb.max.z - bb.min.z) * 0.5); driver1.group.rotation.y = 0; } }
      const B = taxiLamps1.box, lit = shown && t < T.door + 6.0 ? 1 : 0;
      for (const [k, sx] of [['L', 0.82], ['R', 0.18]]) { const L = taxiLamps1[k];
        if (B) { const p = new THREE.Vector3(lp(B.min.x, B.max.x, sx), B.min.y + (B.max.y - B.min.y) * 0.38, B.max.z + 0.02).applyMatrix4(g.matrixWorld); L.q.position.copy(p); }
        L.m.opacity = 0.75 * lit; L.q.visible = lit > 0; }
      { const L = taxiLamps1.ind, on = shown && t > T.taxi - 0.4 && t < T.door + 4.0 && (Math.floor((t - T.taxi) / 0.36) % 2 === 0);
        if (B) { const p = new THREE.Vector3(B.max.x - 0.04, B.min.y + (B.max.y - B.min.y) * 0.42, B.max.z - 0.05).applyMatrix4(g.matrixWorld); L.q.position.copy(p); }
        L.m.opacity = on ? 0.9 : 0; L.q.visible = on; }
      whenReady(driver1, (P) => { if (!g.visible) { P.group.visible = false; return; } P.group.visible = !P.hidden; pose(P, 'Sitting_Answering_Questions', 0.3 + 0.1 * Math.sin(t * 0.7), false);
        /* his hands on the wheel's rim before him (the car's own frame: the wheel 0.42 m before his hips, 0.32 up) */
        P.group.updateWorldMatrix(true, true); const h = P.hips; if (!h) return; h.getWorldPosition(_f1A);
        const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(g.getWorldQuaternion(_f1Q)), rt = new THREE.Vector3(-1, 0, 0).applyQuaternion(_f1Q);
        for (const [sd, sgn] of [['L', -1], ['R', 1]]) { const w = _f1A.clone().addScaledVector(fw, 0.46).addScaledVector(rt, sgn * 0.17); w.y += 0.36;
          handTo(P, sd, [w.x, w.y, w.z], [fw.x * 0.3, 0.6, fw.z * 0.3], [-rt.x * sgn, 0, -rt.z * sgn], 1, { out: 0.16, down: 0.3 }); } });
    }
    function taxiPark1() { const g = things.taxi; if (g) { g.position.set(TAXI1.x, GY - 0.15, TAXI1.z); g.rotation.y = TAXI1.ry; g.visible = true; }
      for (const k of ['L', 'R', 'ind']) { taxiLamps1[k].m.opacity = 0; taxiLamps1[k].q.visible = false; } f1Show(driver1, false); }
    /* MARCUS: waiting by the stair door, his phone in his hand; he looks up the street at the taxi's lights, comes to meet
       them, says his line; looks up at her windows (M3); turns to the stair door and in; the climb ahead of them, a stop to
       look back down at the street door; at her door: two knocks, his line; in, to his chair by the door */
    /* (build 9, 30 Nov: Meshy's plain Idle at its own pace, as it comes: Idle_3 held both arms out, palms forward) */
    const MK_REST1 = ['Idle', 1.4, 1, true, IDLE_WIN];   // (its calm stretch only: c_cast.js IDLE_WIN)
    /* (R102, 2 Dec 2026: "After pho says 'show us the way', marcus head spins in many directions at fast speed before
       settling". His look went to his teacher, up to her windows and back down to the stair door within a second, and as his
       walk began his head was let go of its look (the walk's own head, straight ahead, at once) while the walk turned his
       body 168 degrees by chasing its heading a share a frame: done in a few frames. NOW he turns on the spot from `lead` s
       before the walk to `walk` s after its old start, a smooth function of the film's clock, his head going to the door
       first and staying on it; he steps off facing the stair (the cut to the stair stays where it was)) */
    /* (v35.0: he begins it 0.25 s sooner, as "Show us the way." ends: 168 degrees in a second went by at 253 degrees a second; and as he comes round to the door his left hand goes out to its handle, from his own talking take, before it opens: it
       opened by itself behind a man with his arms at his sides) */
    const MKTURN1 = { lead: 0.7, round: 0.55, walk: 0.72, look: 0.8, opens: 0.38 };
    const MKDOOR1 = [1.15, GY + 1.3, -3.7];
    function openMarcus1(t, T) {
      const P = cast.marcus; if (!P || !P.ready) return;
      if (t < T.stair) {
        const st = OPEN1.marcus0;
        if (t < T.mk1 - 1.4) { put(P, st.x, st.z, f1Turn(t, T.taxi - 0.2, T.taxi + 1.2, st.ry, faceTo(st.x, st.z, 4.4, 2.0)), GY); pose(P, MK_REST1[0], restTime1(MK_REST1, t), true);
          f1Gaze(P, t, [[0, [3.6, GY + 1.5, -1.4]], [3.2, [2.0, GY + 0.95, -2.55], 0.8], [9.0, [4.0, GY + 1.4, 4.0], 0.9], [T.taxi - 0.1, () => [TAXI1.x - 0.6, GY + 1.0, taxiZ1(t, T)], 0.7]], 0.85, 0.75, 0.05);
          /* (his phone TAKEN OUT, R21 (Chad, 30 Nov: "the phone is way too big, and is there really a need for him to be holding
             a phone? Is it unnecessary?"): it served nothing he says or does, and a held phone needs a closed hand (R20). His
             hands hang at rest, flat: f1FlatAll) */
          PROPS1.mkPhone.visible = false;
        } else if (t < T.turn + MKTURN1.walk) {
          /* (to meet them, under the five-foot way, turned to his teacher and a little toward him, so his face is seen) */
          const mRy = faceTo(OPEN1.meet.x, OPEN1.meet.z, OPEN1.phoAt.x + 0.3, OPEN1.phoAt.z + 0.1);
          const toMeet = [[st.x, st.z], [OPEN1.meet.x, OPEN1.meet.z]], met = T.mk1 - 1.4 + f1WalkSecs(toMeet, 0.9), away = f1PathHead(OPEN1.stairIn, 0);
          const walked = f1Walk(P, t, T.mk1 - 1.4, toMeet, 0.9, MK_REST1, mRy, { y: GY, ry0: faceTo(st.x, st.z, 4.4, 2.0) });
          /* (R102: his about-turn to the stair door a smooth function of the film's clock, MKTURN1) */
          /* (v35.0: at the end of his walk he goes on round to them over 0.75 s; he was set facing them in one picture, 35 degrees) */
          if (!walked && t > T.mk1 - 0.3) { const g0 = T.turn - MKTURN1.lead, g1 = T.turn + MKTURN1.round;
            put(P, OPEN1.meet.x, OPEN1.meet.z, t < g0 ? f1Turn(t, met, met + 0.75, f1PathHead(toMeet, 9), mRy) : f1Turn(t, g0, g1, mRy, away), GY);
            if (t < g0) f1Speak(P, t, MK_REST1, [[T.mk1, SECS.mk51o1, 'Stand_and_Chat', 0.55]]);
            else pose(P, MK_REST1[0], restTime1(MK_REST1, t), true, 'Stand_and_Chat', 0.55 * f1Env(t, T.turn + 0.02, T.turn + MKTURN1.walk, 0.32, 0.26), Math.max(0, t - T.turn + 0.64)); }
          /* his look: to his teacher as he speaks and as his teacher answers, then, as he turns, to the stair door, leading his
             body round (R102: the glance up toward her flat that came between was dropped: in the same second as the door it
             swung his head three ways at once) */
          f1Gaze(P, t, [[T.mk1 - 1.4, () => f1Head(phoStand, [OPEN1.phoAt.x, GY + 1.6, OPEN1.phoAt.z], 1.6)], [T.turn - MKTURN1.lead - 0.2, MKDOOR1, MKTURN1.look]], 0.9, 0.9, 0.0);
          PROPS1.mkPhone.visible = false;
        } else {
          /* (facing the stair already: the walk starts on the path's own heading, so nothing snaps; his head stays on the door) */
          f1Walk(P, t, T.turn + MKTURN1.walk, OPEN1.stairIn, 1.0, MK_REST1, -Math.PI / 2, { y: GY, ry0: f1PathHead(OPEN1.stairIn, 0) });
          f1Gaze(P, t, [[T.turn - MKTURN1.lead - 0.2, MKDOOR1, MKTURN1.look]], 0.9, 0.9, 0.0);
          PROPS1.mkPhone.visible = false;
        }
        return;
      }
      if (t < T.land) {
        /* (the climb: two treads ahead of his teacher at the cut, a tread every half second; at the flicker he stops and looks
           back down at the street door, then climbs on) */
        /* (photographed 27 Nov: the street door straight behind him, his look was bowed down and could not pick a side. So
           at the stop he turns on his tread toward the flight's middle, a third of a right angle, and his head goes on over
           his left shoulder, down to the door: his face to the lens below) */
        const s = climbAt(t, T.stair, 0.5, STAIR1.mk.s0, T.tube, T.tube + 1.4, CLIMB1.n + 1);
        const back = f1Env(t, T.tube + 0.02, T.tube + 1.75, 0.8, 0.85);   // (v35.0: his head went from the back of it to over his shoulder in a fifth of a second, and back)
        /* (at the top: the closing step onto the landing's tread, then his rest, his look going along the landing to her door) */
        const tTop = T.stair + (CLIMB1.n + 1 - STAIR1.mk.s0) * 0.5 + 1.4, settle = smo(c01((t - tTop) / 0.7));
        climbPose(P, s, { z: STAIR1.mk.z, ry: -Math.PI / 2 + 0.6 * back, settle, rest: [MK_REST1[0], restTime1(MK_REST1, Math.max(0, t - tTop))] });
        if (back > 0.001) lookNow(P, [1.15, GY + 1.2, -3.72], back * 0.95, 1.05, 0.0);
        else if (settle > 0.001) lookNow(P, [-3.4, 1.5, -2.3], settle * 0.8, 0.9, 0.0);
        PROPS1.mkPhone.visible = false;
        return;
      }
      /* (his phone put away from the landing on: hidden on every frame from here, so a seek past the climb finds it hidden as
         play does (v6.4). 30 Nov, photographed: seeked straight to his knock, the phone was still in his raised hand, laid flat
         on her door) */
      PROPS1.mkPhone.visible = false;
      if (t < T.inn) {
        /* AT HER DOOR: the knock (his written take's rising window, where his hand is at the height of a door's knocking),
           his line to the door; at her door until the cut inside */
        const L = OPEN1.land.marcus;
        {
          put(P, L.x, L.z, L.ry, 0);
          f1Speak(P, t, MK_REST1, [[T.mk2, SECS.mk51o2, 'Stand_and_Chat', 0.55]]);
          /* (R20, the coordinator, 30 Nov: NO KNOCK. Chad: "Why dont the hands just sit flat on the thighs when you know damn well
             you suck at making fingers natural"; a knock is a fist, so it is not shown and not heard: he calls her through the
             door, "Grace? They're here.", his hands at his sides, flat. The knock's hand, kept for the record, is laid nowhere) */
          const kk = 0 * f1Env(t, T.knock - 0.55, T.knock + 0.75, 0.4, 0.4);
          if (kk > 0.001) { const tap = (d) => Math.exp(-((d * d) / 0.0025)), back = 0.06 * (1 - Math.max(tap(t - T.knock), tap(t - T.knock - 0.29)));
            /* (photographed 27 Nov: an open hand stood up flat before his face, the fingers splayed like a claw, 0.27 m from
               the door. A knock is a loose fist, its second knuckles to the door, the thumb up and the forearm reaching to it:
               so he stands 0.4 m back from the leaf, the fist's front (0.055 m past the palm's middle) at the door) */
            /* (30 Nov, jointscan: with the hand's line 20 degrees up the wrist stood 27.7 toward his little finger and its whole
               turn wrung 52.7 at the wrist: the line raised to 30 degrees, in line with his raised forearm, and the turn shared
               with the forearm, f1RollHalf) */
            const f = [0.87, 0.5, 0], d = [FRONT.x0 - 0.125 - back, 1.42, -2.1];
            handTo(P, 'R', [d[0] - 0.055 * f[0], d[1] - 0.055 * f[1], d[2]], f, [0, -0.35, -1], kk, { out: 0.25, down: 0.35, off: 0 });
            f1RollHalf(P, 'R', kk);
          }
          /* (his fingers: the knock a loose fist, else a resting curl, both hands, set from the file's straight fingers (f1Curl).
             Measured: the library's curl, laid on his take, left his right fingers bent BACKWARD 44 to 67 degrees whichever way
             it turned (jointscan, 30 Nov; 58 to 69 on 27 Nov), and his take alone held them back 27 to 44, his left spread) */
          /* (R20: no curl; his fingers are laid straight by f1FlatAll at the end of the film's frame) */
          f1Gaze(P, t, [[T.land, [-2.8, 1.5, -2.1]], [T.gr1 - 0.3, () => f1Head(cast.grace, [-2.28, 1.5, -2.3], 1.5), 0.5], [T.ph2, [OPEN1.land.pho.x, 1.55, OPEN1.land.pho.z], 0.7]], 0.8, 0.8, 0.0);
        }
        return;
      }
      /* INSIDE: to the rattan chair by the door, and seated (the play's station) before the lens can see that corner, in the
         glass or out of it (the glass is down while he walks: above) */
      /* (v35.0: in his chair from the cut: his way to it, OPEN1.marcusIn, went through the chair and he was set down in it in one picture, behind the lens and with the glass still down: no picture ever held it) */
      const st = STATION.room.marcus; put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0);
      /* (build 9: seated in his rest as the play has it, Meshy's own, at its own pace; it was a slice of his seated talk, both
         hands raised mid-gesture) */
      if (P.acts.Sit_Rest) pose(P, 'Sit_Rest', Math.max(0, t - T.inn - 2.6), true);
      else if (P.acts.Sitting_Answering_Questions) pose(P, 'Sitting_Answering_Questions', 0.6 + 0.4 * Math.sin(t * 0.7), false);
    }
    /* GRANDMASTER PHO, STANDING: out of the taxi first and a step ahead on the five-foot way, the cloth bag on his
       shoulder; his answer to Marcus; up the stair behind him; on the landing behind Marcus, his thank you to Grace; in. From
       the cut inside he is the seated cast.pho at his cushion (the swap made on the cut: v24.12) */
    function openPho1(t, T) {
      const P = phoStand;
      if (t >= T.inn) { f1Show(P, false); PROPS1.phoBag.visible = false; openPhoSeated1(t, T); return; }
      /* (shown again on every frame before the cut inside, so a seek back from past it finds him: a pure function of the
         film's clock, v6.4; the probe's pictures, taken after its rows had run the film to its end, had him gone) */
      f1Show(P, true); f1Show(cast.pho, false);
      if (!P.ready) return;
      /* (out of the taxi first, and seen only from the cut to his eyes: nobody gets out under the crane, whose taxi has no
         door that opens) */
      const out = t >= T.out - 0.02;
      P.group.visible = out && !P.hidden; if (!out) { PROPS1.phoBag.visible = false; return; }
      if (t < T.stair) {
        if (t < T.ph1 + SECS.ph51o1 + 0.2) {
          /* (out of the taxi 1.6 s before the cut, so the cut finds him walking ahead of the lens, 1.1 m off and going; at his
             stand he turns to Marcus) */
          const pa = OPEN1.phoAt;
          const walks = f1Walk(P, t, T.out - 1.6, OPEN1.phoOut, 0.95, phoRest1(t), faceTo(pa.x, pa.z, OPEN1.meet.x, OPEN1.meet.z), { y: (x) => streetY1(x) });
          /* (v35.0: he rests once his walk is over: 2 cm before its end he was put into his rest at once, his legs still apart, 20 cm in one picture; and his hands are down again as he sets off, where his talk was cut off by his first step, 14 cm) */
          if (!walks) f1Speak(P, t, phoRest1(t), [[T.ph1, SECS.ph51o1 - 0.2]]);
        } else f1Walk(P, t, T.ph1 + SECS.ph51o1 + 0.2, OPEN1.phoIn, 0.9, phoRest1(t), -Math.PI / 2, { y: GY, ry0: faceTo(OPEN1.phoAt.x, OPEN1.phoAt.z, OPEN1.meet.x, OPEN1.meet.z) });
        /* (v35.0: his look stays on the stair door as he sets off: it was let go with his first step and his head jumped) */
        f1Gaze(P, t, [[T.out - 1.6, [2.4, GY + 1.6, -1.9]], [T.mk1 - 0.6, () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.6, OPEN1.meet.z], 1.58), 0.8], [T.turn, [1.15, GY + 1.4, -3.72], 0.8]], 0.7, 0.6, 0.02);
      } else if (t < T.land) {
        /* (he stops 0.4 s after Marcus, on a whole tread: at 0.6 s a tread from four, the thirteenth, both feet down; a stop
           between treads held one foot in the air) */
        climbPose(P, climbAt(t, T.stair, STAIR1.pho.cad, STAIR1.pho.s0, T.tube + 0.4, T.tube + 1.8), { z: STAIR1.pho.z });
      } else {
        /* (at the lobby's far side, turned to her door, until the cut inside) */
        /* (R21: he says nothing at her door; he no longer thanks her: "there is no need for a grandmaster of that stature to say
           thank you") */
        const L = OPEN1.land.pho, G = OPEN1.land.grace, lRy = faceTo(L.x, L.z, G.x, G.z);
        put(P, L.x, L.z, lRy, 0); f1Speak(P, t, phoRest1(t), []);
        f1Gaze(P, t, [[T.land, [-2.85, 1.55, -2.1]], [T.gr1 - 0.2, () => f1Head(cast.grace, [G.x, 1.5, G.z], 1.5), 0.6]], 0.75, 0.65, 0.02);
      }
      /* (his cloth bag LEFT OFF, 30 Nov, the coordinator's call on FILMS-2's measure: hung on his shoulder it went through his
         arm and his side (clipscan: 1,092 crossings at her door, 1,639 on the five-foot way); a rigid bag cannot hang clear of
         an arm that swings in his walk, opens in his talk and hangs at his side at rest, and nothing in these films is taken
         out of it, so it is not drawn (R15). phoBagOn1 stays, unused here) */
      PROPS1.phoBag.visible = false;
    }
    /* HIS CLOTH BAG ON HIS LEFT SHOULDER (the plan's 9.1 and 9.6: "his cloth bag on his shoulder"; 27 Nov, photographed: hung
       at his right hip, its short strap rose to his elbow and the bag hung off his bare arm, through it). Its strap's top on
       the top of his shoulder, over the robe, and the bag hanging below it outside his arm, its foot pushed out by the arm a
       little (a tilt of 0.45 rad about his front-to-back line), so a swinging arm passes inside it. w51phobag stands 0.497 m
       from its foot to the top of its strap, 0.32 wide, 0.18 deep */
    const PHOBAG1 = { top: 0.497, up: 0.08, out: 0.03, tilt: -0.45 };
    function phoBagOn1(P) {
      const g = PROPS1.phoBag; if (!g || !P.ready || !P.group.visible) { if (g) g.visible = false; return; }
      const sh = f1Bone(P, 'LeftArm') || f1Bone(P, 'LeftShoulder'); if (!sh) return;
      P.group.updateWorldMatrix(true, true); sh.getWorldPosition(_f1A);
      const ry = P.group.rotation.y, lf = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry));
      if (g.parent !== world) world.attach(g);
      g.rotation.set(PHOBAG1.tilt, ry + Math.PI / 2, 0, 'YXZ'); g.scale.setScalar(1); g.updateMatrix();
      const topOff = new THREE.Vector3(0, PHOBAG1.top, 0).applyEuler(g.rotation);
      g.position.copy(_f1A).addScaledVector(lf, PHOBAG1.out); g.position.y += PHOBAG1.up; g.position.sub(topOff);
      g.visible = true;
    }
    /* his teacher seated, from the cut inside: at the low table spreading his white cloth over it as the lens comes in, then
       at rest, his hands in his lap (the play's seat) */
    function openPhoSeated1(t, T) {
      const P = cast.pho; f1Show(P, true); if (!P || !P.ready) return;
      const st = STATION.room.pho; put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0.12);
      pose(P, 'Sit_to_Stand_Transition_M', 0.02 + 0.01 * Math.sin(t * 0.9), false);
      const k = f1Env(t, T.inn - 0.4, T.cloth + 1.8, 0.3, 1.2);   // (v35.0: his hands leave the cloth over 1.2 s: over 0.6 the left one jumped)
      if (k > 0.001) { const u = smo(c01((t - T.cloth + 0.3) / 1.4)), tz = lp(HER.table.z + 0.05, HER.table.z - 0.2, u);
        for (const [sd, dx] of [['L', 0.3], ['R', -0.3]]) handTo(P, sd, [st.x + dx * (0.75 + 0.35 * u), CLOTH_Y + 0.03, tz], [0, -0.25, -1], [0, -1, 0], k, { out: 0.22, down: 0.25 }); }   // (palms down, smoothing it: R17, they were turned up)
    }
    /* GRACE: at her door when it opens, her phone in her hand, her eyes going past them down the stairs as she steps back;
       inside, standing just inside the door facing the room, her reflection facing the stairs; then to the sofa (the play's
       place), her reflection turning to follow a beat late */
    const GR_REST1 = ['Idle', 2.2, 1, true, IDLE_WIN];   // (build 9: Meshy's plain Idle, its calm stretch: c_cast.js IDLE_WIN)
    /* her sit (below): where her hips stand in the rise take's standing moment against the group at the seat, facing it
       (x, z in metres, measured on her body: people/RECORD.md), and how long the sofa take takes over from the rise */
    /* (R85, 2 Dec 2026, measured as the opening plays on build 21's first try, bodyin LIVE to 60.2 s: once she was down, the
       rise's own seated end (made on a lower seat than this sofa's) put her thighs 11 to 17 cm into the seat and her calves
       4 cm into its front, 59.27 to 60.17 s, until her sofa take came in at T.seated. Her sofa take now comes in as her hips
       reach the seat's height, `down` s into her sit (her hips at 0.6 m at 1.2 s), over `out` s: the rise's seated end is never
       seen. T.seated is left where it was: the film's black stands on it) */
    const GR_SIT1 = { off: [0.06, 0.34], out: 0.6, down: 1.2 };
    /* (R85: how much further out than her seat's standing spot she stops and turns, and over how long of her sitting it is given back.
       2 Dec 2026, measured on build 20 as the opening plays (bodyin LIVE): given back over her sit's first 1.1 s, it slid her
       feet back into the sofa's front before her knees had bent: 57.97 to 58.42 s, up to 5.4 cm in, the frame her legs fold
       forward (0.8 s in) the last of it. Now 12 cm, all of it kept until 0.9 s into her sit (her legs forward and clear, the
       measured frames' feet 3.5 cm or more in front of the front), then given back over 0.6 s as she settles onto the seat,
       done as her sofa take comes in (GR_SIT1.down)). Measured again (bodyin LIVE to 61.2 s): the walk, the turn and the
       lowering all clear; given back to 1.5 s her hips slid back 14 cm on the seat after landing: given back by 1.35 s, as
       she lowers) */
    const GRSOFA1 = { clear: 0.12, from: 0.9, back: 0.45 };
    /* (the standing hips' place is READ from her own body once, the first time the film asks: the rise take posed at its
       standing moment with the group at the seat, facing it; GR_SIT1.off is only the fallback for a body with no rise. A
       number of the take, not of the clock, so the film stays a pure function of its clock) */
    function graceSitOff1(P, st, T) {
      if (P.sitOff1) return P.sitOff1;
      if (!P.acts.rise || !P.hips) return GR_SIT1.off;
      const g = P.group, px = g.position.x, py = g.position.y, pz = g.position.z, ry = g.rotation.y;
      put(P, st.x, st.z, st.ry, 0); pose(P, 'rise', T.sitFrom, false); g.updateMatrixWorld(true);
      const h = P.hips.getWorldPosition(new THREE.Vector3());
      g.position.set(px, py, pz); g.rotation.y = ry; g.updateMatrixWorld(true);
      P.sitOff1 = [h.x - st.x, h.z - st.z];
      return P.sitOff1;
    }
    /* her sofa take in its UPRIGHT STRETCH on a film's clock (c_cast.js GSOFA_WIN, the play's own window: the take folds her
       over from 4 to 10 s, build 9), there and back on a cosine as the play's window runs it */
    const gsofaUp1 = (t) => GSOFA_WIN[0] + GSOFA_WIN[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / GSOFA_WIN[2]));
    function openGrace1(t, T) {
      const P = cast.grace; if (!P) return;
      P.talkF1 = [[T.gr1, SECS.gr51o1]];   // (R86: her line at her door)
      const shown = t > T.lock + 0.2; f1Show(P, shown); if (!shown) { PROPS1.grPhone.visible = false; if (WORLD.reflect) WORLD.reflect.set('grace', { face: null }); return; }
      if (!P.ready) return;
      if (t < T.inn) {
        /* (she stands where she stood as the door swung open, back on its latch side, clear of its leaf, until the cut inside,
           which finds her a step further in at OPEN1.graceIn: 30 Nov, her step back was a slide of 0.75 m with no step under
           it, and a turn to walk it would spin her) */
        const L = OPEN1.land.grace;
        put(P, L.x, L.z, L.ry, 0);
        f1Speak(P, t, GR_REST1, [[T.gr1, SECS.gr51o1, 'Idle']]);
        /* her look: to Marcus, to his teacher, and then past them, down the stairs */
        /* (R21: his teacher no longer thanks her, so after her line her eyes go past them, down the stairs; her phone is not in
           her hand at the door: it served nothing she says or does there, and a hand holding it would curl, R20) */
        f1Gaze(P, t, [[T.lock, () => f1Head(cast.marcus, [-3.22, 1.6, -2.32], 1.6)], [T.gr1 + 0.6, () => f1Head(phoStand, [OPEN1.land.pho.x, 1.55, OPEN1.land.pho.z], 1.55), 0.6], [T.ph2 - 0.3, [-3.4, -0.6, -3.72], 0.9]], 0.85, 0.8, 0.0);
        return;
      }
      PROPS1.grPhone.visible = false;
      const G = OPEN1.graceIn;
      if (t < T.sofa) { put(P, G.x, G.z, G.ry, 0); pose(P, GR_REST1[0], restTime1(GR_REST1, t), true);
        if (WORLD.reflect) WORLD.reflect.set('grace', { face: GRACE_FACE_STAIRS(), turn: 0 }); return; }
      /* to the sofa: her walk, and at the sofa her turn and her sitting down (her rise played backward: people/RECORD.md) */
      /* (her pace is her path's own length over the walk's seconds, OP51.sofaWalk, so the sounds and the black that follow
         her land with her: z_tail.js) */
      /* HER SIT (R42, 1 Dec 2026: "when grace sits down she flickers and disappears before reappearing again in a jerky
         manner"; build 9's film played and read frame by frame: at T.sofaSit she spun 151 degrees in one frame, her walk's
         end turn, toward the wrong way, cut off by the seat's facing set at once; her hips jumped 0.34 m forward and 5 cm up,
         the rise take's standing hips standing 0.34 m in front of its seated ones while the group was still at the path's
         end; she slid 0.67 m to the seat over two seconds standing still; and the rise played backward pressed its whole
         standing up into 0.2 s, 4.7 s of take in 2 s, eased). NOW her walk ends where the take's standing hips are with the
         group at the seat (GR_SIT1.off, measured on her body) and turns her to the seat's own facing; the take plays backward
         AT ITS OWN PACE from standing (T.sitFrom) to settled (T.sitTo), eased in from her rest over T.sitBlend while the
         group goes from her feet to the seat by that same weight (so her hips stay where they are), and eased out into her
         sofa take at T.seated over GR_SIT1.out (R85: from GR_SIT1.down into her sit, below) */
      /* (R56: her feet kept where she sits them: the body carried forward by what the rise draws them back, riseFwd; her walk
         ends that much further from the sofa, standing over the feet she will sit on) */
      /* (R74, measured again on build 17: her hips down at the seat's height, she then slid 12 cm back in 0.3 s and stopped dead,
         the frame her rise's feet stop drawing back (take time 1.9): riseFwd follows the take's feet exactly, corner and all.
         Now it is averaged over 0.36 s of take, so she settles back into the sofa and comes to rest, no corner in it) */
      const fSm = (c) => { let a = 0; for (let j = -3; j <= 3; j++) a += riseFwd(Math.max(T.sitTo, c + j * 0.06)); return a / 7; };
      const st = STATION.room.grace, off = graceSitOff1(P, st, T), fS = fSm(T.sitFrom), fx1 = Math.sin(st.ry), fz1 = Math.cos(st.ry);
      /* (R85, 2 Dec 2026: "Grace still clips into the sofa before trying to sit down". MEASURED as the opening plays
         (tools/probes/bodyin.mjs LIVE): turning to the seat at her walk's end, her feet went 7 cm into the sofa's front for 1.6 s
         (standing, a foot either side of her, one of them swept toward the sofa as she turned). She stops and turns
         GRSOFA1.clear further out, and that distance is given back over the sit's first GRSOFA1.back s, as she lowers) */
      const CL = GRSOFA1.clear;
      const pts = OPEN1.graceSofa.slice(0, -1).concat([[st.x + off[0] + fx1 * (fS + CL), st.z + off[1] + fz1 * (fS + CL)]]);
      const v = f1PathLen(pts) / Math.max(0.5, T.sofaWalk - 0.45);
      /* (R74, 1 Dec 2026: "When grace is about to sit on the sofa in the intro cutscene, she still jerks and moves positions in an
         abrupt manner before sitting down". Read every 0.02 s: at her walk's end she spun 95 degrees on the spot in half a second
         (235 degrees a second at its fastest), and her sitting, the rise played backward at its own pace, stopped dead at its
         end, her hips at 0.62 m a second one frame and still the next. Now the turn takes T.sitTurn (1.3 s, under 110 degrees a
         second), and the take slows to its stop over its last T.sitEase s, at no faster than its own pace) */
      if (t < T.sofaSit) f1Walk(P, t, T.sofa, pts, v, GR_REST1, st.ry, { ry0: G.ry, y: 0, turn: T.sitTurn });
      else { const e1 = pts[pts.length - 1], e = [e1[0] - fx1 * CL, e1[1] - fz1 * CL], k = smo(c01((t - T.sofaSit) / T.sitBlend));
        const S = T.sitFrom - T.sitTo, E = T.sitEase, u = t - T.sofaSit, x = u - (S - E);
        const c = T.sitFrom - (u < S - E ? u : x < 2 * E ? (S - E) + x - x * x / (4 * E) : S);
        const back = CL * (1 - smo(c01((u - GRSOFA1.from) / GRSOFA1.back)));   // (R85: the turn's clearance given back once her legs are forward)
        if (P.acts.rise) { const f = fSm(c) + back; put(P, lp(e[0], st.x + fx1 * f, k) + (1 - k) * fx1 * back, lp(e[1], st.z + fz1 * f, k) + (1 - k) * fz1 * back, st.ry, 0);
          const ko = P.acts.gsofa ? smo(c01((t - T.sofaSit - GR_SIT1.down) / GR_SIT1.out)) : 0;
          if (ko > 0) pose(P, 'gsofa', 0.25, false, 'rise', 1 - ko, c);
          else pose(P, 'rise', c, false, GR_REST1[0], 1 - k, restTime1(GR_REST1, t)); }
        else put(P, st.x, st.z, st.ry, 0); }
      /* her reflection: it faced the stairs; it turns to follow her a beat late (0.8 s behind her own turn) */
      if (WORLD.reflect) { const lag = smo(c01((t - T.sofa - 0.8) / 1.1)); WORLD.reflect.set('grace', { face: lag >= 1 ? null : GRACE_FACE_STAIRS() + angTo(GRACE_FACE_STAIRS(), P.group.rotation.y) * lag, turn: 0 }); }
    }
    /* THE OPENING'S LENS */
    function openKeys1(T) {
      const W = [2.75, 1.6, -0.1];                                                    // her two lit windows' middle
      const MK = () => f1Head(cast.marcus, [OPEN1.marcus0.x, GY + 1.0, OPEN1.marcus0.z], 1.0);
      /* (the reflected people stand 0.86 to 1.21 m up the glass from his kneeling eye: aimed at their middle, 27 Nov, where
         the first aim at 1.45 m left them at the picture's foot under a black reflected ceiling) */
      const glass = [FILMPLACE.glass.x, 1.08, FILMPLACE.glass.z + 0.06];
      const kneelEye = [HER.him.x, KNEEL_EYE, HER.him.z];
      const eyeClimb = (t) => { const s = climbAt(t, T.stair + STAIR1.eye.wait, STAIR1.eye.cad, STAIR1.eye.s0, T.tube + 0.3, T.tube + 1.7), sc = Math.max(0, s);
        return [s <= 0 ? lp(1.75, CLIMB1.x1 + 0.1, smo(c01((s + 2.0) / 2.0))) : treadX(sc - 0.2), treadY(Math.max(0, sc - 0.35)) + EYE + 0.02 * Math.abs(Math.sin(sc * Math.PI)), STAIR1.eye.z]; };
      /* THE CLIMB FROM ABOVE (R21, Chad, 30 Nov: "instead of camera positioned low looking upwards at pho climbing the stairs,
         make the camera positioned high looking downwards as they climb up the stairs"): the lens rides 1.05 m behind his
         teacher along the flight and 2.75 m over his tread (about 1.1 m over his head), looking down and ahead past his
         shoulders to Marcus, about 36 degrees down. The bay is open to its ceiling at FRONT.ceil (3.4 m), and at the
         flight's foot the lens is held inside it (x 0.85 at most: the slab over the five-foot way begins at the street
         door's line, 1.15). It follows a smoothed copy of his place on the flight (the mean of 0.3 s either side), so his
         stop at the tube and his start again ease. Master Zavier climbs behind and below the lens, never in its picture */
      const phoClimbS = (t) => { const f = (u) => Math.max(0, Math.min(CLIMB1.n, climbAt(u, T.stair, STAIR1.pho.cad, STAIR1.pho.s0, T.tube + 0.4, T.tube + 1.8)));
        return (f(t - 0.3) + f(t) + f(t + 0.3)) / 3; };
      const highEye = (t) => { const s = phoClimbS(t); return [Math.min(0.85, treadX(s) + 1.05), treadY(s) + 2.75, -3.78]; };
      const highAt = (t) => { const s = phoClimbS(t); return [treadX(s) - 1.0, treadY(s) + 1.25, -3.68]; };
      const landLook = (h) => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, h, OPEN1.land.grace.z], h); return [g[0] - 0.145, g[1], g[2] + 0.107]; };
      const stairEye = (t) => { const e = highEye(t); if (isNarrow()) return e; const a = highAt(t), d = [a[0] - e[0], a[1] + 0.45 - e[1], a[2] - e[2]], k = 0.3 / Math.hypot(d[0], d[1], d[2]); return e.map((q, j) => q - d[j] * k); };
      return [
        /* THE CRANE (2 to 15.5 s): from 7 m up and over the road, the row's roofline against the deep blue and her lit windows
           in the lower half, down and in under the five-foot way's ceiling to Marcus by the stair door, seen from up the
           five-foot way (north of him), so that as the taxi's lights come down the street he turns his face to them and to us;
           the taxi passes behind the lens's right and draws in (a desk sees its front at the right edge; a phone, a third of
           the width, holds Marcus whole). (27 Nov, photographed: the first end stood south of him in the next unit's arcade,
           behind its pillar, seeing his back, and the pull hunted there and back on the way down) */
        /* (photographed 27 Nov: aimed 0.3 m off the windows' middle and allowed 2.5 m back, a phone cut the nearer window at
           its edge; now square to their middle, allowed 3.5 m) */
        { t: 0, name: 'crane', eye: [9.6, GY + 7.0, 0.6], at: [2.9, GY + 7.95, 0.0], fp: 62, fd: 50, hold: [[W[0], W[1], -1.4, 0.8], [W[0], W[1], 1.4, 0.8]], back: 3.5 },
        { t: T.up, name: 'crane', eye: [9.6, GY + 7.0, 0.6], at: [2.9, GY + 7.95, 0.0], fp: 62, fd: 50, hold: [[W[0], W[1], -1.4, 0.8], [W[0], W[1], 1.4, 0.8]], back: 3.5 },
        { t: T.out - 0.05, name: 'crane', eye: [2.25, GY + 1.55, -0.1], at: () => { const m = MK(); return [m[0], GY + 1.2, m[2]]; }, fp: 62, fd: 50,
          hold: () => [[MK()[0], GY + 1.8, MK()[2], 0.18], [MK()[0], GY + 0.45, MK()[2], 0.18]], back: 1.0 },
        /* HIS EYES, for the first time: out of the taxi onto the five-foot way, his teacher ahead in white; Marcus coming to
           meet them, his face held in the middle third as he speaks; up at her windows with him; to the stair door */
        /* (his eye rising from the taxi's seat on the road, onto the drain's grating, onto the five-foot way's edge: the
           heights are the ground's own, GY - 0.15 the road and GY - 0.03 the grating; it looks after his teacher walking
           ahead, then at Marcus; the lens stays 0.9 m and more from every head) */
        /* (v35.0: one movement, out of the taxi, onto the five-foot way and round to Marcus: it stood still between its two halves, and the second turned 44 degrees in 0.65 s) */
        { t: T.out, name: 'out', eye: [OPEN1.eyeOut[0][0], GY - 0.15 + 1.2, OPEN1.eyeOut[0][1]], at: [2.5, GY + 1.5, -1.38], fp: 60, fd: 52, cut: true, flow: true, turn: true },
        { t: T.out + 0.7, name: 'out', eye: [OPEN1.eyeOut[1][0], GY - 0.03 + EYE - 0.02, OPEN1.eyeOut[1][1]], at: [2.2, GY + 1.5, -1.8], atP: [2.2, GY + 1.52, -1.62], fp: 60, fd: 52, flow: true, turn: true },
        { t: T.mk1 + 0.15, name: 'meet', eye: [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]], at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), atP: [2.1, GY + 1.52, -1.52], fp: 60, fd: 52, flow: true, turn: true, stop: true },
        { t: T.ph1 - 0.2, name: 'meet', eye: [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]], at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), fp: 60, fd: 52 },
        { t: T.look + 0.3, name: 'up', eye: [OPEN1.eyeAt[0] - 0.02, GY + EYE, OPEN1.eyeAt[1] - 0.03], at: () => { const h = f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5); return [h[0], h[1] + 0.3, h[2]]; }, fp: 60, fd: 52 },
        { t: T.turn + 0.2, name: 'door', eye: [OPEN1.eyeAt[0] - 0.05, GY + EYE, OPEN1.eyeAt[1] - 0.08], at: [1.15, GY + 1.45, -3.72], fp: 60, fd: 52 },
        { t: T.stair - 0.05, name: 'door', eye: [2.72, GY + EYE, -1.6], at: [1.15, GY + 1.4, -3.72], fp: 60, fd: 52 },
        /* THE STAIR: climbing behind his teacher and Marcus, looking up the flight */
        /* (v29.1, R124: tools/probes/edgecut.py) THE STAIR HOLDS BOTH OF THEM, as the plan's 9.1 has it ("HOLD: both figures on
           the stair"): the keys held nothing, and Marcus's head, a flight above, climbed under the top bar on a desk for 4.7 s
           (a phone 1.0 s). Each head where he stands on the stair (f1Head: his place, never his living head), a lean back of
           0.3 m at most and the lens widened for the rest */
        /* (and a desk aims 0.45 m higher up the stair: from the old aim no lens within fmax held Marcus a flight above and Grandmaster
           Pho below together, and Marcus's head went out of the top for 0.7 s. A phone's look is tilted up 5 degrees (f1Tilt):
           from its old aim the hold needed 74.7 to 75.2 degrees, past its 74, so it held nothing and the top of Marcus's crown
           stood under the top bar at 30.5 to 31.2 s (holdband: his skin to 0.88 of the half-height); tilted, his crown is
           inside the bar and Grandmaster Pho's head, low in the picture, still well clear of the bottom one) */
        /* (v35.0: ONE LENS AND ONE DISTANCE FOR THE WHOLE CLIMB. Solved again every frame for two men who climb, the hold drew back and came in, widened and closed, as they went (a phone's eye 0.3 m and back four times, 0.8 m a second changed in one picture), and in its first tenth of a second it
           asked for 75.6 degrees, past its 74, gave up and then took the whole of it at once: 56 to 74 in one picture. What it settled on for nearly all of the shot is what it is given now: 0.3 m further back and 62.5 degrees on a desk, the plain place and 64 to 69 on a phone; both heads inside the bars from the first half second to the landing) */
        /* (a phone's picture is as high as it is narrow: it begins wider and lower, his teacher whole at the foot of the stair, draws in, and from 27 to 30.6 s opens again by five degrees, evenly, and looks two degrees higher: Marcus's head keeps its room over the last steps) */
        ...[[T.stair, 68.5], [T.stair + 1.6, 64], [T.stair + 3.4, 64], [T.stair + 7.0, 69], [T.land - 0.05, 69]].map(([t0, fp], i) => ({ t: t0, name: 'stair', eye: () => stairEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; },
          atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 3 + 2 * smo(c01((F1.t - T.stair) / 1.4)) + 2 * smo(c01((F1.t - T.stair - 3.4) / 3.2)) * (1 - smo(c01((F1.t - T.land + 2.2) / 1.6)))), fp, fd: 62.5, cut: !i, flow: true })),
        /* THE LANDING: at the top of the stair, level with her; her door, Marcus's knock; Grace, her head, both hands and the
           door's edge held */
        /* (v35.0: his arm goes to her door as he calls, and stops at its face: it went 15 cm into it, so he stands that much further back, his teacher behind him. The lens stands a step further back, so his arm is in the picture as it goes to
           the door, and stays on him until the door begins to open, and only then goes to it: it was sliding off his face all through his line, and on a phone he spoke it half out of the picture) */
        { t: T.land, name: 'land', eye: isNarrow() ? [OPEN1.land.eye[0], EYE, OPEN1.land.eye[2] - 0.32] : [OPEN1.land.eye[0], EYE - 0.12, OPEN1.land.eye[2] - 0.12], at: [-3.084, 1.24, -2.174], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 53, cut: true },
        { t: T.lock + 0.15, name: 'land', eye: isNarrow() ? [OPEN1.land.eye[0] + 0.02, EYE, OPEN1.land.eye[2] - 0.28] : [OPEN1.land.eye[0] + 0.02, EYE - 0.12, OPEN1.land.eye[2] - 0.1], at: [-3.084, 1.24, -2.174], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 52 },
        /* (v35.0: on a desk the look rests a hand's breadth to the men's side of her, so his teacher stays in the picture with her as he did) */
        /* (her stand-in place before she is drawn is where she stands, on her floor: 27 Nov, measured, the old stand-in 0.5 m
           off and 1.4 m up swung the look 13 degrees in a tenth of a second as she came into the light) */
        { t: T.gr1 - 0.3, name: 'grace', eye: [OPEN1.land.eye[0] + 0.05, EYE, OPEN1.land.eye[2] + 0.04], at: () => landLook(1.32), atP: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.32, OPEN1.land.grace.z], 1.32), fp: 52, fd: 44,
          hold: () => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, 0, OPEN1.land.grace.z], 0); return [[g[0], g[1] + 1.58, g[2], 0.14], [g[0], g[1] + 0.85, g[2], 0.3], [FRONT.x0, 1.2, HER.door.z + 0.45, 0.05]]; }, back: 0.25, fmax: 64 },
        /* (R21, 30 Nov: his teacher no longer thanks her, so the look stays on her until the cut inside; she stands where the
           door's swing left her, and looks past them down the stairs) */
        { t: T.ph2 - 0.45, name: 'grace', eye: [OPEN1.land.eye[0] + 0.05, EYE, OPEN1.land.eye[2] + 0.04], at: () => landLook(1.3), atP: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.3, OPEN1.land.grace.z], 1.3), fp: 52, fd: 44,
          hold: () => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, 0, OPEN1.land.grace.z], 0); return [[g[0], g[1] + 1.58, g[2], 0.14], [g[0], g[1] + 0.85, g[2], 0.3]]; }, back: 0.25, fmax: 64 },
        /* INSIDE (cut in the black of the doorway): along her room's north side, his teacher at the left spreading his cloth;
           he kneels at his place; his look goes to the black glass by the shutter's edge; the lens narrows on it */
        { t: T.inn, name: 'in', eye: [OPEN1.inEye[0][0], EYE, OPEN1.inEye[0][1]], at: [2.7, 1.25, 2.1], fp: 66, fd: 58, cut: true, flow: true },
        { t: T.inn + 1.6, name: 'in', eye: [OPEN1.inEye[1][0], EYE, OPEN1.inEye[1][1]], at: [2.7, 1.15, 1.7], fp: 66, fd: 58, flow: true },
        { t: T.kneel - 0.35, name: 'in', eye: [OPEN1.inEye[2][0], EYE - 0.02, OPEN1.inEye[2][1]], at: [2.4, 1.05, 0.6], fp: 66, fd: 58, flow: true },
        { t: T.kneel + 1.2, name: 'kneel', eye: kneelEye, at: [0.9, 0.95, -0.4], fp: 66, fd: 58, flow: true, stop: true },
        { t: T.turnG, name: 'kneel', eye: kneelEye, at: [0.9, 0.95, -0.4], fp: 66, fd: 58 },
        { t: T.narrow, name: 'glass', eye: kneelEye, at: glass, fp: 66, fd: 58 },
        { t: T.narrow + 7.0, name: 'glass', eye: kneelEye, at: glass, fp: 50, fd: 44 },
        { t: T.end, name: 'glass', eye: kneelEye, at: glass, fp: 50, fd: 44 }
      ];
    }

    /* ================================================================ THE KEEPSAKE (the plan's 9.2; its clock KS51). From the
       room, all four found. His teacher's open hand held out across the cloth to Grace; her hand to her bag, stopped, Marcus's
       hand on her shoulder; the packet that her fingers will not let go, then do, into his palm; set apart on the small white
       plate at the cloth's far corner (an insert from above, its red knot); his teacher turns to him; his hands lift the bowl
       and hold it before him, the water catching the candlelight; the wax: three drops, the ripples, the chant begins; into
       the breaking's brief, the lens looking down into the bowl in his hands */
    const KEEP1 = { mkStand: { x: 0.12, z: -1.12, ry: 0.12 } };   // behind the sofa at her right shoulder (27 Nov, limbclip: at z -1.02 his left hand went 25 cm into the sofa's back as he talked)
    /* THE PACKET CAN BE SEEN (v35.0, R240). In the one shot that shows it, from over the plate, the candle's light lay twice on a white cloth already as bright as a cloth can be drawn: a third of a phone's picture was plain white, the plate had no rim and the thing the chapter turns on no edge. For that shot
       alone, from its cut to the next, the lens is stopped down as a camera's is before a flame: the cloth, the plate, the candles and the packet take less of the room's light (each its own paint, taken down and given back), and the flame's own halo is held; the candle's warmth is then what is seen on
       them. No light is touched, nothing else in the room, no other shot */
    const KDIM = { cloth: 0.36, plate: 0.42, packet: 0.66, candle: 0.55, glow: 0.42, pool: 0.75 };
    let kdimL = null, kdimOn = false;
    function keepDim1(on) {
      if (on === kdimOn) return; kdimOn = on;
      if (on) { kdimL = []; const got = new Set(), take = (g, k) => { if (g) g.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material)) if (m && m.color && !m.isShaderMaterial && !got.has(m)) { got.add(m); kdimL.push([m.color, m.color.clone(), k]); } }); };
        take(things.keepsake, KDIM.packet); take(things.plate, KDIM.plate); take(things.candle1, KDIM.candle); take(things.candle2, KDIM.candle); take(clothG, KDIM.cloth);
        for (const n of ['candle1', 'candle2']) for (const [w, k] of [['Glow', KDIM.glow], ['Pool', KDIM.pool]]) { const p = pools.find(q => q === things[n + w] || q.q === things[n + w] || (things[n + w] && q.q === things[n + w].q)); if (p) kdimL.push([p, p.o0, k]); }
        for (const [a, b, k] of kdimL) if (a.isColor) a.copy(b).multiplyScalar(k); else a.o0 = b * k; }
      else if (kdimL) { for (const [a, b] of kdimL) if (a.isColor) a.copy(b); else a.o0 = b; kdimL = null; }
      WORLD.candleLit('candle1', F1.film === 'keepsake' ? true : null);        // (the halo and the pool laid again at their strength of now)
    }
    FILMS1.keepsake = {
      begin(api, s) { F1.s = s; F1.lit = ''; F1.film = 'keepsake'; F1.api = api; F1.hands = false;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        f1Show(cast.pho, true); f1Show(cast.grace, true); f1Show(cast.marcus, true); f1Show(phoStand, false); },
      frame(t) {
        const T = KS51, api = F1.api; F1.t = t;
        /* (R76: the pull, M3, beats from her eyes going to her bag on through the packet's insert, and lets go as his teacher turns) */
        f1Look('LAMP'); f1Beds({ flat: 1, m2: 0.75 * (1 - smo(c01((t - T.lift) / 2.0))), m3: f1Env(t, T.bag, T.turn + 0.4, 0.8, 0.9) });   // (R88: M2 goes as the bowl is lifted)
        WORLD.cloth(1); WORLD.candleLit('candle1', true); keepDim1(t >= T.place - 0.1 && t < T.turn);
        LOOKN51++; keepPho1(t, T); keepGrace1(t, T); keepMarcus1(t, T); keepPacket1(t, T);
        /* THE BOWL: on the cloth until his hands lift it (out of the frame, under Pho's face: 26 s), then in his hands, drawn
           with them (kit.hold, the left hand under it; the engine's `bowl` pose); its water catching the candle */
        keepBowl1(t, T, api);
        f1Track(t, keepKeys1(T));
        f1FlatAll();                                   // (R20: every resting finger straight, nothing curled)
        f1Levels();
      },
      end() { keepDim1(false); f1Lens(PLAYFOV1); F1.beds = null; F1.film = ''; knotGlow1.m.opacity = 0; knotGlow1.q.visible = false;
        f1HandsHold(F1.api, null, 0); glintMat1.opacity = 0; ringMat1.opacity = 0; waxMat1.opacity = 0; f1LeanBack(cast.pho); f1LeanBack(cast.grace); f1LeanBack(cast.marcus); F1.api = null; }
    };
    function keepPho1(t, T) {
      const P = cast.pho; if (!P || !P.ready) return;
      f1LeanBack(P);
      /* (TURNED TO HIM from 22 s, as he asks him to hold the water: photographed 27 Nov, his head alone could not turn the
         right angle to where his student kneels at his right, and he spoke his line in profile. His shoulders turn to him a
         third of the way (f1Lean's twist) and his look goes the rest; he stays turned to him, over the bowl in his hands, to
         the film's end, which looks down into the bowl: the play's rest takes the turn back unseen) */
      const st = STATION.room.pho, turnK = f1Env(t, T.turn - 0.4, T.end + 9, 1.3, 0.5);
      put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0.12);
      f1Speak(P, t, ['Sit_to_Stand_Transition_M', 0.02, 0, false], [[T.k1, SECS.ph51k1, 'Sitting_Answering_Questions', 0.6], [T.k2, SECS.ph51k2, 'Sitting_Answering_Questions', 0.6]]);
      /* HIS LEFT HAND held out open across the cloth toward her, palm up (0 to 13 s), leaning into the reach as she reaches
         to him (the table is wider than two seated arms: he leans 0.5 rad and she 0.45 as the packet passes); the packet laid
         in it at 12.5 s and set on the small white plate at his left (14 to 18 s); his right hand tilts the lit candle over
         the bowl for the wax (32 to 38 s) */
      /* (the set-down, KEEPSET1: his hand brought low beside the plate on his side of it, clear of the lit candle, his fingers
         to its middle (13.7 to 14.9 s); the fingers dipped and the packet slid off them onto the plate (14.95 to 15.35); his
         hand back to his knee after (15.4 to 16.2). 27 Nov: the hand went back from 14.3 s and was at his knee by 15.0 with
         the packet still on it, which then jumped to the plate at 15.2) */
      /* (R35/R37, 30 Nov: no arm of his laid by code. He asks for the keepsake without reaching for it (his seated hand, a mitten
         of his body with no finger bones, stood its thumb up off it as a stub when laid open across the cloth: R34's first
         picture); the packet is seen on the plate after the cut; the wax falls into the bowl from above the picture, where
         his hand was never drawn) */
      f1Lean(P, 0, -0.55 * turnK);
      f1Gaze(P, t, [[0, () => f1Head(cast.grace, [0.42, 1.02, -0.32], keepGraceH1(t, T))], [T.place - 0.4, [ON_CLOTH.plate.x, CLOTH_Y, ON_CLOTH.plate.z], 0.6], [T.turn, 'lens', 0.8], [T.down - 0.6, [ON_CLOTH.bowl.x + 0.3, 0.72, ON_CLOTH.bowl.z + 0.35], 0.8]], 0.85, 0.75, 0.03);
    }
    /* SHE STANDS TO GIVE IT (photographed 27 Nov: seated on her sofa and he on his cushion, they sit 2.2 m apart across the
       table, and two seated arms with all the lean a body has reach 1.6 m: her hand and his palm never met, 0.4 m and more
       apart, and the packet passed from one to the other through the air). So as the packet comes out of her bag she gets
       up from the sofa, by her rise (the opening sits her down by the same take played back), comes up 0.72 m forward
       between the sofa and the table, and bends over the table holding it out to him; he leans to it from his cushion
       and her hand and his palm meet over the cloth's near half (0.8 m up); she lets it go into his palm at 12.5, straightens
       and sits down again under the insert that follows (14 s on). Marcus's hand leaves her shoulder as she rises */
    /* (photographed 27 Nov, the second build: stood up 0.72 m forward her hand met the place, and his palm, 0.83 m out from
       his cushion, stopped 0.25 m short of it. So she rises a little forward, takes one step to the table's edge and bends
       to him; they meet 0.75 m out from his cushion; she steps back and sits) */
    /* (measured, the second build: his palm reached 0.56 m out from his cushion leaning half a radian, hers 0.5 m from where
       she stood: so both bend further to it, he 0.75 rad, she 0.8, and they meet 0.72 m out from his cushion) */
    /* (stand: 27 Nov, clipscan and the limbs' check at the handoff: stepping to 0.55 her front foot and shins went 10 to 13 cm
       into the coffee table's front (1,669 crossings) and her free hand through the lit candle2 (64); 0.12 m back she bends to
       the meet at arm's length) */
    const KEEPG1 = { rise: { x: 0.42, z: 0.15 }, stand: { x: 0.44, z: 0.43 }, meet: [0.45, 0.78, 1.15], head: 1.5 };
    /* THE SET-DOWN ON THE PLATE (seconds from T.place; the plate is ON_CLOTH.plate, PLAY's): his left palm comes beside the
       plate on his side of it, `off` m out from its middle along `dir` (a unit line from the plate toward his cushion that
       leaves the lit candle at the plate's far side 0.15 m off), `y` over the cloth (his hand's back clear of it), arriving
       at `go` + `come`; the fingers point back along `dir` to the plate's middle, `dip0` down, dipped to `dip1` as the
       packet slides off them (the `slideFor` s before KS51.onPlate, when it lies on the plate and its sound is heard:
       z_tail.js); the hand away from `back` */
    const KEEPSET1 = { off: 0.12, dir: [0.707, 0.707], y: 0.07, go: -0.3, come: 1.2, dip0: 0.35, dip1: 0.5, slideFor: 0.4, back: 1.4 };
    const keepBeside1 = () => [ON_CLOTH.plate.x + KEEPSET1.off * KEEPSET1.dir[0], CLOTH_Y + KEEPSET1.y, ON_CLOTH.plate.z + KEEPSET1.off * KEEPSET1.dir[1]];
    const keepSlide1 = (t, T) => smo(c01((t - T.onPlate + KEEPSET1.slideFor) / KEEPSET1.slideFor));
    /* (R35: she stays seated: no rise, no step to the table) */
    const keepGraceUp1 = () => 0;
    const keepGraceStep1 = () => 0;
    const keepGraceH1 = (t, T) => lp(GRACE_HEAD_SEATED, KEEPG1.head, keepGraceUp1(t, T));
    function keepGrace1(t, T) {
      if (cast.grace) cast.grace.talkF1 = null;   // (R86: she says nothing in this film)
      const P = cast.grace; if (!P || !P.ready) return;
      f1LeanBack(P);
      const st = STATION.room.grace;
      put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0);
      /* (seated in her rest as the play seats her, inside its clean window, and stood up by her rise blended in as she gets
         up: photographed 27 Nov, the rise's own first moment has her slumped back with both hands out on the seat) */
      /* (her one step forward and back: her walk laid over her standing by the step's own share, its weight greatest at
         the middle of the step, one step of the walk's cycle along it) */
      /* (R35: her sit is Meshy's Chair_Sit_Idle_F, playing on the film's clock as it comes) */
      pose(P, P.acts.gsofa ? 'gsofa' : 'Idle', gsofaUp1(t), true);
      /* her left hand to her open bag beside her and stopped there (6 to 9 s); then the packet out, and held out over the
         table to his teacher's palm as she stands, her fingers closed on it, bent to him (9.5 to 12.5 s); let go; her hand back */
      /* (R35: no hand of hers laid: she looks to her bag, then back to him as she gives her yes; the packet is on the plate at
         the cut: keepPacket1) */
      f1Gaze(P, t, [[0, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95)], [T.bag - 0.2, [HER.bag.x, HER.bag.y, HER.bag.z], 0.7], [T.pull + 1.4, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95), 0.9]], 0.85, 0.8, 0.02);
    }
    function keepMarcus1(t, T) {
      const P = cast.marcus; if (!P || !P.ready) return;
      /* (he came to stand behind her as his teacher held out his hand: the film's first frame is a cut, and he stands there
         from it, behind the sofa at her right shoulder; his left hand on her shoulder from 7 to 13 s) */
      f1LeanBack(P);
      /* (measured 27 Nov: from the play's station, 0.24 m behind the sofa's back, his hand stopped 0.3 m short of her
         shoulder: in this film he stands against the back, 0.17 m nearer; the breaking's own station takes him back unseen,
         the film ending on the bowl) */
      /* (27 Nov, PLAY's clipscan of the breaking: 0.17 m nearer, at z -0.85, he stood 5 cm into the sofa's back; z -0.93, the
         breaking's own station since 1187810, clears it, and he leans further over to her shoulder) */
      /* (R35: Meshy's stand at its own pace (it was slowed to three tenths here), and no hand on her shoulder: no lean, no arm laid;
         build 9: his plain Idle, where Idle_3 held both arms out behind her, palms forward, fingers spread) */
      const M = KEEP1.mkStand; put(P, M.x + 0.02, -0.97, M.ry, 0); pose(P, 'Idle', restTime1(MK_REST1, t), true);   // (v35.0: 4 cm back: his thighs were 2.5 cm in the sofa's back)
        // (build 9: Meshy's plain Idle, its calm stretch)
      const on = 0;
      /* (her shoulder is 0.7 m from his across the sofa's back: he leans over it to lay his hand there, as a person does;
         photographed 27 Nov, leaning 0.28 rad his left hand stopped short of her shoulder, over her bowed head) */
      f1Lean(P, 0.62 * on);
      /* (photographed 27 Nov: laid by the collar bone's root, by her neck, his hand came down on her hair as she bowed her head:
         now on the top of her shoulder, over its joint, a little in from it) */
      if (on > 0.001) { const g = cast.grace; const sh = g && g.ready ? (f1Bone(g, 'RightArm') || f1Bone(g, 'RightShoulder')) : null, nk = g && g.ready ? f1Bone(g, 'Neck') : null;
        /* (measured, the third build: his palm reached the place, but by her neck her bowed head and hair hid it from the
           lens across the table: so it lies on the outer top of her shoulder, over its joint, a little out from it) */
        if (sh) { g.group.updateWorldMatrix(true, true); sh.getWorldPosition(_f1A); const gq = g.group.quaternion, out = new THREE.Vector3(-0.03, 0, 0).applyQuaternion(gq);
          handTo(P, 'L', [_f1A.x + out.x, _f1A.y + 0.06, _f1A.z + out.z - 0.04], [0.2, -0.45, 0.85], [0, -1, 0], on, { out: 0.18, down: 0.32 }); } }
      f1Gaze(P, t, [[0, () => f1Head(cast.grace, [0.42, 1.02, -0.32], keepGraceH1(t, T))], [T.give + 0.2, [KEEPG1.meet[0], KEEPG1.meet[1], KEEPG1.meet[2]], 0.6], [T.turn + 0.5, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95), 0.8]], 0.8, 0.75, 0.04);
    }
    /* THE PACKET: in her bag; in her left hand from 9.5 s; laid in his palm at 12.5 s; in his hand to the plate; on the plate,
       its red knot glowing dully while it is the insert's subject */
    function keepPacket1(t, T) {
      const g = things.keepsake; if (!g) return;
      /* (R35: no hand carries it. In her bag until the cut to the plate (T.place - 0.1), on the plate from the cut, as if just set
         down there: its small sound at the cut, z_tail.js) */
      if (t < T.place - 0.1) f1Drop(g, HER.bag.x + 0.02, HER.bag.y + 0.07, HER.bag.z, 0.4);
      else f1Drop(g, ON_CLOTH.plate.x, CLOTH_Y + 0.018, ON_CLOTH.plate.z, 0.6);
      const k = f1Env(t, T.onPlate + 0.15, T.turn - 0.4, 0.8, 0.8);
      /* (its dull red breathing slowly, at M3's pulse, 52 a minute: the pull, held still on the plate) */
      knotGlow1.q.position.set(g.position.x, g.position.y + 0.02, g.position.z); knotGlow1.m.opacity = 0.35 * k * (0.72 + 0.28 * Math.sin(Math.PI * 2 * t * 52 / 60)); knotGlow1.q.visible = k > 0.001;
    }
    /* the bowl in his hands (from the lift): the engine's own `bowl` pose (episode 4 chapter 4's holy water), the left palm
       under it, the right hand's fingertips at its rim; the bowl drawn in the hands' pass (kit.hold, his left hand), the
       one on the cloth hidden once it is lifted, which is out of the frame (under his teacher's face) */
    /* (the bowl in his hands as the play holds it, PLAY.md 2: stage.plan.BOWLHELD, so the film's last picture and the event's
       first are one; these numbers are the play's own of 27 Nov, used only if the stage does not hand them) */
    const HOLD1 = { bowl: { prop: 'handBowl', pos: [0.075, 0.035, -0.02], rot: [0, 0, 0], s: 0.62, play: 'BOWLHELD' }, bottle: { prop: 'handBottle', pos: [0.0, 0.03, 0.0], rot: [0, 0, 0], s: 1 } };
    const holdOf1 = (which) => { const H = HOLD1[which], P = H.play && S && S.plan && S.plan[H.play]; return P ? { prop: H.prop, pos: P.pos || H.pos, rot: P.rot || H.rot, s: P.s != null ? P.s : H.s } : H; };
    /* HOW HIGH HIS HANDS HOLD THE BOWL INTO THE PICTURE, by the shot (the hands' pass is the lens's: the bowl stands where
       the pose puts it in every shot). 1, the pose whole: the bowl in the picture's lower half, its water seen from above, as
       he looks down into it; BOWLDROP1, the pose whole lowered (the bowl at the picture's foot) where he looks
       at something across it: photographed 27 Nov, held at 1 it covered the packet on the plate as the cord was untied and
       his teacher's mouth as he watched it lifted. MEASURED the same evening (my scratch f1bowlk.mjs: the bowl's every point
       in a phone's picture by the share): its top edge stands at -0.61 of the picture's half-height at 0.1, -0.43 at 0.25,
       -0.07 at 0.55 (its brass side then filled the picture's lower half, photographed: a flat brown wall to the middle,
       the people's knees and the cloth's near half under it), +0.47 at 1; 30 cm across, it is wider than a phone's
       picture at any share. 0.25 put it there, but drew his hands only a quarter of the way to it: his right hand hung open
       over it, photographed. So the pose is held whole (both hands on the bowl, the right's fingertips at its rim) and the
       hands' root is lowered BOWLDROP1 m in the lens's frame (its top edge from +0.47 to about -0.43), the hands and the
       bowl one thing; raised to 0 as he looks down into it */
    const BOWLDROP1 = 0.24;
    function keepBowl1(t, T, api) {
      const lifted = t >= T.lift;
      const wb = things.holyBowl; if (wb) wb.visible = !lifted;
      /* (lifted into the picture's foot as he watches his teacher, raised as his look goes down into it, 26.4 to 33.4 s) */
      /* (R88: raised as his look goes down into it, by T.down: no drops of wax, the seesaw next) */
      const up = smo(c01((t - T.lift - 0.4) / Math.max(0.5, T.down - T.lift - 0.4)));
      f1HandsHold(api, "bowl", lifted ? smo(c01((t - T.lift) / 1.2)) : 0, BOWLDROP1 * (1 - up));
      f1Water(t, null, lifted ? 1 : 0);
    }
    /* WHAT HIS HANDS HOLD in a film (his left hand under it, drawn in the hands' pass: kit.hold; the engine's own pose for
       it at k: `bowl`, episode 4 chapter 4's holy water, the left palm under it; `bottle`, episode 3 chapter 5's, both hands
       round it). k 0 lets go and hides his hands */
    /* THE BOWL IN HIS HANDS, SET IN THE LENS'S OWN FRAME (27 Nov, MEASURED: at the play's BOWLHELD, laid in the left hand's
       frame, the bowl was drawn, two calls and 33,000 triangles, but below the picture's foot: in the hands' camera its box
       stood at a phone's x -1.69..0.36 and y -1.45..-0.67, so it was never seen, in the films or in the breaking. The
       hands' camera stands at its scene's origin looking -z, and kit.handPalm answers where a palm is in that frame). Its
       foot laid on his left palm (the engine's `bowl` pose holds the palm up, low in the middle of the picture), turned
       toward the lens by `tilt` about the lens's own across-line, so the water is seen from above as one sees it looking
       down into a bowl held before one: the hands' pass is the lens's, and a bowl upright in it is seen from its side */
    const BOWLCAM1 = { tilt: 0.75, lift: 0.01 };
    const _bwq = new THREE.Quaternion(), _bwq2 = new THREE.Quaternion(), _bwX = new THREE.Vector3(1, 0, 0), _bwU = new THREE.Vector3(), _bwM = new THREE.Matrix4();
    function bowlInHands1(g) {
      if (!g || !g.parent || !kit || !kit.handPalm) return false;
      const pm = kit.handPalm('left', new THREE.Vector3()); if (!pm) return false;
      _bwq.setFromAxisAngle(_bwX, BOWLCAM1.tilt); _bwU.set(0, 1, 0).applyQuaternion(_bwq);
      pm.addScaledVector(_bwU, BOWLCAM1.lift);
      g.parent.updateWorldMatrix(true, false);
      g.position.copy(pm.applyMatrix4(_bwM.copy(g.parent.matrixWorld).invert()));
      g.parent.getWorldQuaternion(_bwq2); g.quaternion.copy(_bwq2.invert().multiply(_bwq));
      return true;
    }
    /* R17 (Chad, 30 Nov: "you dont always have to show the first person hands grabbing something, and can just show the
       object floating as being picked up"; the coordinator's call for the holy-water bowl, PLAY's breaking the same): WHAT HE
       HOLDS FLOATS, no hand drawn. The thing hangs in the hands' pass (its own scene, the lens's frame: 52 degrees at its
       origin) where his hands held it, risen into the picture by k (0: under the frame, 1: in its place); the bowl at the
       picture's foot (`drop` metres under the place it has as he looks down into it), its water seen from above (tilted
       FLOAT1.tilt to the lens), at the one size every bowl is drawn at, S.plan.BOWL_S. The engine's `bowl` and `bottle`
       poses read out of a real hand's range (jointscan, FILMS.md 4) and are not drawn */
    /* (R89, the jar filled and floating up into his view as his teacher looks at him: photographed on build 19 in the middle,
       0.13 m low, it stood over his teacher's face; on build 20 0.1 m lower, only its cork showed at the picture's foot, his
       face filling the frame above it. Beside his face, to its right (his face from 0.105 m left of the middle to 0.033 right
       at the jar's depth on a phone), whole: JARBY1. Photographed on build 21's first try at 0.085 right: whole beside his
       face from his brow to his chin, its glass cut by a phone's right edge. At 0.07 right, a desk's picture had it whole
       and clear of his face; a phone's (his face larger in it) still grazed its edge: on a narrow screen 0.055 (xNarrow)) */
    const JARBY1 = { at: [0.07, -0.115, -0.42], tilt: 0.12, xNarrow: 0.055 };
    const FLOAT1 = { bowl: { at: [0.043, -0.039, -0.487], tilt: 0.75 }, bottle: { at: [0.0, -0.13, -0.42], tilt: 0.12 },
                     handCard: { at: [0.03, -0.07, -0.40], tilt: -0.35 }, handBottleR: { at: [0.02, -0.11, -0.42], tilt: 0.1 }, handPhone: { at: [0.03, -0.10, -0.40], tilt: -0.9 } };
    /* (hung on the hands' root itself, its other children, his arms, hidden while a thing floats and shown again when none
       does: the engine draws the hands' pass only while the root holds a visible mesh. 30 Nov, photographed: hung on the
       pass's scene beside a hidden root, the bowl was never drawn) */
    const ARMS1 = new Set();
    /* (never taken for an arm: a light, or a child holding one of the films' things shown now. 30 Nov, photographed: the
       play's carried bowl floated every frame through this helper with the hands' SCENE as its root (c_play.js flTick runs
       under the films too), and this loop hid the scene's lights and the whole hands' root, the films' floating bowl in it:
       the cord's bowl was gone from the picture) */
    function f1Carries1(c) { const P = Object.values(PROPS1); let yes = false; c.traverse(q => { if (!yes && q !== c && q.visible && P.includes(q)) yes = true; }); return yes; }
    function f1ArmsBack1(api) { for (const c of ARMS1) c.visible = true; ARMS1.clear(); if (api && api.handsRoot) api.handsRoot.visible = false; }
    function f1Float1(api, g, A, k, drop, sc) {
      const root = api && api.handsRoot; if (!g || !root || !A) return;
      if (g.parent !== root) root.add(g);
      root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
      for (const c of root.children) if (c !== g && c.visible && !c.isLight && !Object.values(PROPS1).includes(c) && !f1Carries1(c)) { ARMS1.add(c); c.visible = false; }
      g.visible = k > 0.001;
      g.position.set(A.xNarrow != null && camera.aspect < 1 ? A.xNarrow : A.at[0], A.at[1] - drop - 0.35 * (1 - smo(c01(k))), A.at[2]);
      g.rotation.set(A.tilt, 0, 0); if (sc) g.scale.setScalar(sc);
    }
    function f1HandsHold(api, which, k, drop = 0, place) {
      if (!api) return;
      if (F1.held && F1.held !== which) { const gp = PROPS1[holdOf1(F1.held).prop]; if (gp) gp.visible = false; F1.held = null; }
      if (k > 0.001 && which) {
        F1.held = which; const H = holdOf1(which), g = PROPS1[H.prop];
        const sc = which === "bowl" ? ((S && S.plan && S.plan.BOWL_S) || H.s || 1) : (H.s || 1);
        f1Float1(api, g, place || FLOAT1[which] || FLOAT1.bottle, k, drop, sc);
      } else { if (F1.held) { const g = PROPS1[holdOf1(F1.held).prop]; if (g) g.visible = false; F1.held = null; } f1ArmsBack1(api); }
    }
    /* the water in his bowl: the candle's warm point on it, still; a ring for each drop of wax (from `wax`), and the cord's
       one ring (ringAt) */
    /* THE WAX (the plan's 9.2, 32 to 42 s: "three drops of wax fall into the water, ripples"): each drop SEEN falling into
       the water in his hands, from above the picture where his teacher tilts the candle (a pale bead of wax and a short
       streak behind it, children of the held bowl, so they are drawn in the hands' pass with it), landing on the ring's own
       moment; the candle's warm glint on the water brightening and moving to the middle while the flame is over it. (27
       Nov: the first build's ripples came from nothing in the picture) */
    const waxMat1 = new THREE.MeshBasicMaterial({ color: 0xf6ecd2, transparent: true, opacity: 0, depthWrite: false }); mats.push(waxMat1);
    const waxDrop1 = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), waxMat1); waxDrop1.renderOrder = 4; owned.push(waxDrop1.geometry);
    const waxTail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0042, 0.05, 6, 1, true), waxMat1); waxTail1.renderOrder = 4; owned.push(waxTail1.geometry);
    const WAXFALL1 = 0.21;                                                       // (0.22 m of fall at g)
    function f1Water(t, wax, k, ringAt) {
      if (!PROPS1.bowlR) return;
      const g = PROPS1.handBowl, r = PROPS1.bowlR, c = ring1.position;
      /* (the candle over the water: the glint brightened and drawn to the middle while the drops fall) */
      const over = wax != null ? f1Env(t, wax - 0.9, wax + 3.6, 0.6, 0.7) : 0;
      glintMat1.opacity = (0.3 + 0.35 * over) * k;
      glint1.position.set(c.x - r * 0.25 * (1 - over), c.y + 0.002, c.z + r * 0.2 * (1 - over));
      let drop = -1;
      if (wax != null) for (const dt of [0, 1.5, 3.0]) { const u = (t - (wax + dt - WAXFALL1)) / WAXFALL1; if (u >= 0 && u < 1) drop = u; }
      if (drop >= 0 && g && k > 0.001) {
        if (waxDrop1.parent !== g) { g.add(waxDrop1); g.add(waxTail1); }
        /* (in the held bowl's own frame, which the hold scales by BOWLHELD.s: the fall and the bead's size in world metres) */
        const inv = 1 / Math.max(1e-6, g.scale.x), y = c.y + 0.22 * inv * (1 - drop * drop);
        waxDrop1.position.set(c.x + 0.012 * inv, y, c.z - 0.01 * inv); waxDrop1.scale.setScalar(inv);
        waxTail1.position.set(c.x + 0.012 * inv, y + 0.027 * inv, c.z - 0.01 * inv); waxTail1.scale.setScalar(inv);
        waxMat1.opacity = 0.95 * k;
      } else waxMat1.opacity = 0;
      let rk = 0, rs = 0.2;
      if (wax != null) for (const dt of [0, 1.5, 3.0]) { const d = t - wax - dt; if (d > 0 && d < 1.6) { rk = Math.max(rk, (1 - d / 1.6) * 0.8); rs = 0.15 + d * 0.5; } }
      if (ringAt != null) { const d = t - ringAt; if (d > 0 && d < 2.6) { rk = Math.max(rk, 0.85 * (1 - d / 2.6)); rs = 0.15 + 0.38 * c01(d / 2.6); } }
      ringMat1.opacity = rk * k; ring1.scale.setScalar(PROPS1.bowlR * rs);
    }
    function keepKeys1(T) {
      const eye = [HER.him.x, KNEEL_EYE, HER.him.z];
      const phoFace = () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.98);
      /* (her head where she is: seated, or standing to give it, a smooth function of the film's clock, never her living head) */
      const graceFace = () => f1Head(cast.grace, [0.42, 1.02, -0.32], keepGraceH1(F1.t, T));
      const handAt = [0.5, 0.64, 1.1];
      return [
        /* Pho's open hand across the cloth, his face: a slight push toward the hand */
        /* (a phone cannot hold his face and his hand from where he kneels: 41 degrees part them, and a phone sees 25 to 30. And
           from his side, his face as he asks her is a lost profile (photographed 27 Nov: the back of his head and his ear). So
           a phone holds HER, whom he asks, with his open hand reaching across the cloth into the picture toward her; a desk
           holds his face and his hand) */
        /* (R35, 30 Nov: no hand reaches across the cloth now: his teacher asks, and the picture holds HER, whom he asks, from where
           he kneels; the desk's wider lens holds his teacher's face beside hers) */
        /* (v29.1, R124: tools/probes/edgecut.py) R35's desk hold of his teacher's face beside hers cannot be kept from where he
           kneels: aimed at her he stands past any lens up to fmax, and aimed between them (tried) he came half into the edge;
           so the shot stays a clean single of her, his teacher out of the picture, as it has always drawn (the hold says so
           once in the console) */
        /* (v35.0: the same picture, asked for as it is drawn: on a desk his eye 0.45 m back from where he kneels, which is as far as the hold ever took it; it is not asked any more for what no lens there can give) */
        { t: 0, name: 'ask', eye: isNarrow() ? eye : [eye[0] + 0.194, eye[1] + 0.056, eye[2] + 0.402], at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.18, g[2] + 0.12]; }, fp: 48, fd: 46 },
        { t: T.bag - 0.6, name: 'ask', eye: isNarrow() ? [eye[0] - 0.08, eye[1], eye[2] - 0.05] : [eye[0] + 0.105, eye[1] + 0.062, eye[2] + 0.356], at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.2, g[2] + 0.12]; }, fp: 46, fd: 44 },
        /* (R65, 1 Dec 2026: no shot of her at her bag. The picture stays on her as he asks and her zip is heard, and cuts to
           the packet on the plate as the zip ends) */
        /* INSERT from above: the small white plate at the cloth's far corner, the packet and its red knot */
        /* (from the side away from his teacher: 27 Nov, the plate was moved within his reach, 0.75 m before his cushion, and
           an eye on his side of it would stand where his head comes down to it) */
        { t: T.place - 0.1, name: 'plate', eye: [ON_CLOTH.plate.x + 0.25, CLOTH_Y + 0.72, ON_CLOTH.plate.z - 0.3], at: [ON_CLOTH.plate.x, CLOTH_Y, ON_CLOTH.plate.z], fp: 40, fd: 34, cut: true },
        { t: T.turn - 0.05, name: 'plate', eye: [ON_CLOTH.plate.x + 0.24, CLOTH_Y + 0.66, ON_CLOTH.plate.z - 0.28], at: [ON_CLOTH.plate.x, CLOTH_Y, ON_CLOTH.plate.z], fp: 38, fd: 32 },
        /* his eyes: his teacher turns to him, looking into the lens; the bowl rises into the frame in his hands */
        { t: T.turn, name: 'pho', eye, at: () => { const f = phoFace(); return [f[0], f[1] - 0.1, f[2]]; }, fp: 52, fd: 44, cut: true },
        /* (the bowl rises in his hands over the picture's lower half, drawn over the world: photographed 27 Nov, its rim crossed
           his teacher's mouth. The look goes a little lower, so his face stands above the rim as he watches it lifted) */
        { t: T.lift + 0.4, name: 'pho', eye, at: () => { const f = phoFace(); return [f[0] + 0.15, f[1] - 0.42, f[2] - 0.05]; }, fp: 52, fd: 44 },
        /* his eyes looking down into the bowl in his hands (R88: no drops of wax now: the seesaw's brief comes up on it) */
        { t: T.down, name: "bowl", eye, yaw: STATION.room.at.ry, pitch: -0.98, fp: 36, fd: 30 },
        { t: T.end - 1.2, name: "bowl", eye, yaw: STATION.room.at.ry, pitch: -0.98, fp: 36, fd: 30 },
        /* (the lens opens to the event's own as its brief comes up: the breaking begins on this view) */
        { t: T.end - 0.05, name: "bowl", eye, yaw: STATION.room.at.ry, pitch: -0.95, fp: 50, fd: 44 }
      ];
    }

    /* ================================================================ THE CORD (the plan's 9.3; its clock CD51). From the
       breaking. The bowl still in his hands; his teacher's fingers on the packet's red cord, untying it as he chants. THE LAST
       STRAND SNAPS BY ITSELF, in slow motion (the story's clock at 0.35 for four seconds of the film's), Spirit Vision opened
       by the film for three: a wisp of red leaps from the cord across the table and slips round his wrist under the bowl, a
       faint red ring there for an instant, gone; one ring spreads across the water; still again. Grace breathes out and
       cries; Marcus kneels beside her; his teacher's "It's alright"; her phone on the cloth lights up, and she turns it face
       down; the packet bound in white; his teacher's words to her and to Marcus; the water poured into the small bottle,
       given to him; his look at his own wrist, where nothing is. Black (home follows) */
    /* THE SLOW (the plan's 4.4: once in play's story, on the film's own clock): the story's clock runs at 0.35 of the film's
       from SL0, eased into and out of it over a third of a second each way, so no speed steps; every picture of the snap reads
       the story's clock; the sounds are on the film's (they are what is heard as it happens) */
    /* (R92: from the snap's 2.4 s, 6.2 s sooner as every moment of the film is: z_tail.js CD51) */
    const CORD_SLOW1 = { a: 1.8, b: 5.8, k: 0.35, ramp: 0.3 };
    function cordTau1(t) {
      const { a, b, k, ramp } = CORD_SLOW1;
      /* the story's clock is the integral of a speed that eases from 1 to k over [a, a + ramp] and back over [b - ramp, b] */
      const seg = (x0, x1, v0, v1, x) => { const u = c01((x - x0) / (x1 - x0)), L = x1 - x0; return L * (v0 * u + (v1 - v0) * (u * u * u - 0.5 * u * u * u * u)); };
      if (t <= a) return t;
      let tau = a + seg(a, a + ramp, 1, k, Math.min(t, a + ramp));
      if (t <= a + ramp) return tau;
      tau += k * (Math.min(t, b - ramp) - (a + ramp));
      if (t <= b - ramp) return tau;
      tau += seg(b - ramp, b, k, 1, Math.min(t, b));
      if (t <= b) return tau;
      return tau + (t - b);
    }
    FILMS1.cord = {
      begin(api, s) { F1.s = s; F1.lit = ''; F1.film = 'cord'; F1.api = api; F1.hands = false;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        f1Show(cast.pho, true); f1Show(cast.grace, true); f1Show(cast.marcus, true); f1Show(phoStand, false);
        if (things.holyBowl) things.holyBowl.visible = false; },
      frame(t) {
        const T = CD51, api = F1.api, tau = cordTau1(t); F1.t = t;
        f1Look('LAMP'); f1Beds({ flat: 1 - smo(c01((t - T.black) / 1.2)), m2: (1 - smo(c01((t - T.black) / 1.2))) * smo(c01((t - T.snap - 1.9) / 2.2)), m3: 0.5 * f1Env(t, T.wrist + 0.9, T.wrist + 2.6, 0.5, 1.0) });
        WORLD.cloth(1); WORLD.candleLit('candle1', true);
        /* Spirit Vision: the film opens it as the strand snaps, for three seconds of the film's (its 8 to 11), then home */
        f1Vision(t, T.snap - 0.05, 0.45, T.snap + 2.6, 1.4);
        LOOKN51++; cordPho1(t, T); cordGrace1(t, T, t); cordMarcus1(t, T); cordPacket1(t, T, t); cordSmoke1(t, tau, T);   // (R94: the smoke, not the wisp)
        /* (R64: her reflection, standing and turned to the stairs while the pull held her, is her own again as the strand
           snaps: seated, as she is) */
        f1ReflUp(t < T.snap);
        /* the bowl in his hands until he hands it to his teacher to pour (44 s); then nothing; then the bottle */
        /* (at the picture's foot below the packet and the people across the table, BOWLDROP1; his hands hidden in the two
           inserts that are not his eyes, from behind her shoulder and from above the plate) */
        const notHim = t >= T.phone && t < T.phone + 2.45;   // (the insert over her shoulder is not his eyes: the bowl he holds is not in it)
        /* (R94: no ring spreads across the water: no wisp touches it now. R89: the bowl goes down out of his view onto the
           cloth (no hand of his teacher's takes it), and the jar, filled, floats up into his view from T.give, no hand drawn) */
        if (t < T.pour + 0.9) { const kb = t < T.pour + 0.2 ? 1 : 1 - smo(c01((t - T.pour - 0.2) / 0.7)); f1HandsHold(api, "bowl", kb, BOWLDROP1); f1Water(t, null, kb);
          if (notHim && PROPS1.handBowl) PROPS1.handBowl.visible = false; }
        else if (t < T.give) f1HandsHold(api, null, 0);
        else f1HandsHold(api, 'bottle', smo(c01((t - T.give) / 1.2)), 0, JARBY1);   // (R89: beside his teacher's face, whole: JARBY1)
        cordBottle1(t, T, api);
        f1Track(t, cordKeys1(T));
        /* (the breath of a held shot as he holds the bowl: a slight sway, a smooth function of the clock) */
        if (t < T.cry) { yaw.position.x += 0.004 * Math.sin(t * 0.9); yaw.position.y += 0.003 * Math.sin(t * 1.3 + 0.7); }
        f1FlatAll();                                   // (R20: every resting finger straight, nothing curled)
        f1Levels();
      },
      end() { f1Lens(PLAYFOV1); f1VisionOff(); F1.beds = null; F1.film = ''; wispG1.visible = false; wristMat1.opacity = 0;
        if (wristRing1.parent) wristRing1.parent.remove(wristRing1);
        f1HandsHold(F1.api, null, 0); glintMat1.opacity = 0; ringMat1.opacity = 0; if (things.holyBowl) things.holyBowl.visible = true; F1.api = null;
        PROPS1.clothBottle.visible = false; if (PROPS1.pourBowl) PROPS1.pourBowl.visible = false; if (PROPS1.spool) PROPS1.spool.visible = false; if (things.bottle) things.bottle.visible = false;
        if (PROPS1.wrapped) PROPS1.wrapped.visible = false; if (things.keepsake) things.keepsake.visible = true; f1LeanBack(cast.pho);
        scorchBack1(); cordSmokeOff1();   // (R94: the packet's own colours back, the smoke away)
        { const ph = herPhone1(); if (ph && F1.phoneRy != null) { ph.rotation.set(0, F1.phoneRy, 0); ph.position.y = F1.phoneY; } F1.phoneRy = null; phoneLit1.m.opacity = 0; phoneLit1.q.visible = false; }
        }
    };
    function cordPho1(tau, T) {
      const P = cast.pho; if (!P || !P.ready) return;
      f1LeanBack(P);
      const st = STATION.room.pho; put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0.12);
      f1Speak(P, tau, ['Sit_to_Stand_Transition_M', 0.02, 0, false], [[T.c1, SECS.ph51c1, 'Sitting_Answering_Questions', 0.6], [T.c2, SECS.ph51c2, 'Sitting_Answering_Questions', 0.6], [T.c3, SECS.ph51c3, 'Sitting_Answering_Questions', 0.6], [T.c4, T.c5 + SECS.ph51c5 - T.c4, 'Sitting_Answering_Questions', 0.5]]);
      const pk = [ON_CLOTH.plate.x, CLOTH_Y + 0.04, ON_CLOTH.plate.z];
      /* both hands at the packet on the plate at his left, untying the red cord as he chants (to the snap); again to wrap it in
         white and bind it (32 to 44 s); his right hand to take the bowl from him (44 s), the bottle filled and corked on the
         cloth, then held out to him (47 s) */
      /* (R17: his hands are not shown untying: he chants with them at rest and the cord gives way by itself at the snap; a
         hand without finger bones cannot pick at a knot) */
      const untie = 0, bind = f1Env(tau, T.wrap - 0.6, T.pour - 0.4, 0.6, 0.6), work = Math.min(1, untie + bind);
      /* (his shoulders turned to his student, a third of a right angle, to take the bowl from him and to hold the bottle out to
         him, square to the cloth for the pour and the cork between: his look to him goes the rest) */
      /* (R89: turned to him from the moment the bowl goes down, and held there while the jar floats up to him) */
      const toHim = f1Env(tau, T.pour - 0.5, T.end + 9, 0.9, 0.5);
      /* (bent over the packet as he works it: measured 27 Nov, seated and leaning half a radian his hands reach about 0.6 m
         out from his cushion, and the plate stands 1.0 m from it (ON_CLOTH.plate: a layout call put to WORLD, the report); at
         0.65 rad his hands reach the place it is asked to move to) */
      /* (and his shoulders turned a little to his left, to it: 27 Nov, photographed, at 0.65 rad square to the cloth his right
         hand fell short of the packet and hung by the incense) */
      f1Lean(P, 0.68 * work, -0.5 * toHim + 0.3 * work);   // (at 0.75 his chest met the incense sticks' tips: clipscan. R89: no lean into a pour)
      /* (each palm placed so its fingertips, about 9.5 cm on along the fingers, come to the packet's top at its near corners:
         27 Nov, with the plate moved within his reach, palms 7 and 17 cm from the packet put his left fingertips 1.7 cm down
         into the plate and his right ones on the cloth 13 cm from the knot) */
      /* (and the palms DOWN over it, toward him, as hands that pick at a knot and bind: 27 Nov, photographed from above, the
         palm faced up and away, a hand held open over the packet; clipscan: the fingertips 1 to 2 cm into the packet) */
      if (work > 0.001) { const w = 0.012 * Math.sin(tau * 7.3);
        handTo(P, 'L', [pk[0] + 0.0 + w, pk[1] + 0.108, pk[2] + 0.08], [-0.2, -0.7, -0.6], [0.1, -0.65, 0.75], work, { out: 0.22, down: 0.25 });
        handTo(P, 'R', [pk[0] + 0.076 - w, pk[1] + 0.109, pk[2] + 0.056], [-0.5, -0.7, -0.4], [0.25, -0.6, 0.75], work, { out: 0.22, down: 0.25 }); }
      /* (R89, 2 Dec 2026: "The part after pho says it is finished, his arms is contorted trying to pour the water or something,
         remove the animation. The filled jar can just float up in the user's view while pho looks at the player." THE POUR,
         the steadying hand, the cork and the bottle held out on his palm, all laid on his arms by code, are gone: his hands
         rest; the bowl goes down out of his student's view and the filled jar floats up into it (the frame above), while
         he looks at him) */
      f1Gaze(P, tau, [[0, pk], [T.snap + 1.0, () => f1Head(cast.grace, [0.42, 1.02, -0.32], GRACE_HEAD_SEATED), 1.0], [T.wrap - 0.4, pk, 0.7], [T.c2 + 0.2, () => f1Head(cast.grace, [0.42, 1.02, -0.32], GRACE_HEAD_SEATED), 0.7], [T.c3, () => f1Head(cast.marcus, [KEEP1.mkStand.x, 1.6, KEEP1.mkStand.z], 1.6), 0.8], [T.pour - 0.4, 'lens', 0.8]], 0.85, 0.75, 0.03);   // (R89: on him from the bowl going down, through the jar floating up)
    }
    function cordGrace1(tau, T, t) {
      const P = cast.grace; if (!P || !P.ready) return;
      P.talkF1 = [[T.gr2, SECS.gr51c2], [T.g1, SECS.gr51c1]];   // (R86: her two lines in it, on the film's clock its sounds are on)
      const st = STATION.room.grace; put(P, st.x, st.z, st.ry, (P.home && P.home.y) || 0);
      /* her long breath out, then quiet crying, her hands over her face (her written take's EARLY window only: its later fold
         to her knees is far more than the plan's "cries quietly": people/RECORD.md 4); her phone; her small thank you */
      if (P.acts.gcry && tau >= T.cry) { const u = c01((tau - T.cry) / 2.2); pose(P, 'gcry', lp(0.0, 1.6, smo(u)) + 0.05 * Math.sin(tau * 1.7) * u, false); }
      else pose(P, P.acts.gsofa ? 'gsofa' : 'Idle', gsofaUp1(tau), true);   // (R35: Meshy's sit, on the film's clock as it comes, in its upright stretch: build 9)
      /* (R35/R37, 30 Nov: no hand of hers laid by code: her crying is her bowed head over her lap and its sound; her phone is
         turned over at the cut away from it, unseen) */
      f1Gaze(P, tau, [[0, [ON_CLOTH.plate.x, CLOTH_Y, ON_CLOTH.plate.z]], [T.cry, [0.4, 0.5, 0.4], 1.2], [T.phone + 0.3, () => [GRPHONE1.x, GRPHONE1.y, GRPHONE1.z], 0.6], [T.c2, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95), 0.8], [T.g1 - 0.2, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95), 0.5]], 0.8, 0.75, 0.05);
    }
    /* her phone: the play's own, on the sofa beside her (PLAY.md 4: things.herPhone), lit by his message; face down after */
    const phoneLit1 = glow(0, -50, 0, 0.1, 0xd8e8ff, 0, world, null);
    const herPhone1 = () => things.herPhone || PROPS1.grPhone;
    const GRPHONE1 = { get x() { const g = herPhone1(); return g ? g.position.x : 0.09; }, get z() { const g = herPhone1(); return g ? g.position.z : -0.22; }, get y() { const g = herPhone1(); return g ? g.position.y : 0.51; } };
    const CORDMK1 = { x: -0.11, z: 0.45, to: [0.36, -0.02], head: [-0.08, 1.0, 0.41] };   // (27 Nov, limbclip with her feet out 0.32 m: at -0.05, 0.40 his right foot was 2.4 cm in her right shin)
    function cordMarcus1(tau, T) {
      const P = cast.marcus; if (!P || !P.ready) return;
      /* (he knelt beside her as the cord snapped: the insert cannot see him; seen from 12 s, on one knee at her right, in
         front of the sofa, turned to her knees, his raised hands (the take's, 0.7 m up) by her right knee. 27 Nov, clipscan:
         at 0.12, 0.15 turned to her middle he knelt into her legs (2,000 to 3,800 crossings), the sofa's front (1,900) and
         her phone on the cushion) */
      const M = CORDMK1;
      /* (he stands behind the sofa from the cut to the two of them, T.c3 - 0.3: 27 Nov, the rows: risen 0.5 s before it he
         was seen to jump at the edge of the insert from above, 26 to 42 px tall) */
      if (P.acts.kneelhold && tau < T.c3 - 0.3) { put(P, M.x, M.z, faceTo(M.x, M.z, M.to[0], M.to[1]), 0); pose(P, 'kneelhold', 1.4 + 0.25 * Math.sin(tau * 0.6), false); }
      else { const K = KEEP1.mkStand; put(P, K.x, K.z, K.ry, 0); f1Speak(P, tau, MK_REST1, [[T.m1, SECS.mk51c1, 'Stand_and_Chat', 0.26]]); }   // (v35.0: his hand moves half as far: it went into the sofa's back)
      f1Gaze(P, tau, [[0, () => f1Head(cast.grace, [0.42, 1.02, -0.32], GRACE_HEAD_SEATED)], [T.c3 - 0.2, () => f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95), 0.8]], 0.8, 0.75, 0.04);
    }
    /* (R94: the packet's cloth darkened as if scorched as it smokes, by the story's clock; every colour kept and given back) */
    const SCORCH1 = new Map(), SCORCHTO1 = new THREE.Color(0x2a1d14);
    function scorch1(g, k) {
      g.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) { if (!mt || !mt.color) continue;
        if (!SCORCH1.has(mt)) SCORCH1.set(mt, mt.color.clone());
        mt.color.copy(SCORCH1.get(mt)).lerp(SCORCHTO1, k); } });
    }
    function scorchBack1() { for (const [mt, c] of SCORCH1) mt.color.copy(c); }
    function cordPacket1(tau, T, t) {
      const g = things.keepsake; if (!g) return;
      f1Drop(g, ON_CLOTH.plate.x, CLOTH_Y + 0.018, ON_CLOTH.plate.z, 0.6);
      scorch1(g, 0.6 * smo(c01((t - T.snap - 0.1) / 1.8)));
      const w = PROPS1.wrapped, white = !!(w && w.userData.model) && t >= T.c3 - WRAP1.cut;
      if (w) { if (white) f1Drop(w, ON_CLOTH.plate.x, CLOTH_Y + 0.018, ON_CLOTH.plate.z, 0.6); w.visible = white; }
      g.visible = !white;
      /* (bound in white from 32 s: the knot's glow gone at the snap; the cloth folded over it is the play's last state) */
      const k = 1 - smo(c01((tau - T.snap) / 0.25));
      knotGlow1.q.position.set(g.position.x, g.position.y + 0.02, g.position.z); knotGlow1.m.opacity = 0.4 * k * (t < T.snap + 0.3 ? 1 : 0); knotGlow1.q.visible = knotGlow1.m.opacity > 0.001;
      /* her phone: lit while it buzzes (24 to 27 s), then turned face down by her hand (27 s), its screen to the sofa */
      const ph = herPhone1(); if (ph) { if (F1.phoneRy == null) { F1.phoneRy = ph.rotation.y; F1.phoneY = ph.position.y;
          /* (turned over about its own lowest face: raised by its height as it turns, so it lies face down ON the cushion.
             27 Nov, clipscan: turned about its origin it lay in the cushion, 908 crossings) */
          ph.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(ph); F1.phoneH = Math.max(0, Math.min(0.03, bb.max.y - bb.min.y)); }
        /* (R35: face down at the cut back to her, T.phone + 2.45: no hand is drawn turning it, so it is turned where the picture
           cannot see it) */
        const down = tau >= T.phone + 2.45 ? 1 : 0; ph.rotation.set(Math.PI * down, F1.phoneRy, 0); ph.position.y = F1.phoneY + F1.phoneH * down; ph.visible = true;
        const lit = tau > T.phone - 0.05 && tau < T.phone + 2.45 ? 1 : 0; phoneLit1.q.position.set(ph.position.x, ph.position.y + 0.02, ph.position.z); phoneLit1.m.opacity = 0.55 * lit; phoneLit1.q.visible = lit > 0; }
    }
    /* THE WISP: from the knot, a leap across the table down to the bowl he holds at the picture's foot (where the hands'
       pass draws it: its end is a point of his own frame, carried into the world each frame), its tail fading behind it */
    const _wA = new THREE.Vector3(), _wB = new THREE.Vector3(), _wC = new THREE.Vector3(), _wR = new THREE.Vector3();
    const _wQ = new THREE.Vector3(), _wD = new THREE.Vector3(), _wX = new THREE.Vector3(1, 0, 0);
    /* a point of the wisp's curve (0 the knot, 1 its end), with its curl */
    function wispAt1(s, tau, out) {
      const a = 1 - s; out.copy(_wA).multiplyScalar(a * a).addScaledVector(_wC, 2 * a * s).addScaledVector(_wB, s * s);
      const swirl = 0.03 * Math.sin(s * 9 + tau * 5); out.x += swirl * (1 - s); out.z += swirl * 0.6;
      return out;
    }
    /* (the wisp's end, R17 (30 Nov): no hand of his is drawn, so it comes to the bowl floating at the picture's foot: the top
       of its rim as the hands' pass draws it (its own lens, 52 degrees at its origin), lifted a little over the rim and carried
       to the same place on the screen half a metre before the world's lens. Over the rim, not under it: the vision lays his
       hands' pass over its spirits, so a head under the bowl's edge is hidden (and on a phone his teacher's resting hand is
       at the bowl's left). Where no bowl is drawn, at the picture's foot above the lower bar. Before R17: his left wrist from
       kit.handPalm; 27 Nov, a point of the lens's frame taken as the world's stood below a phone's picture) */
    function wispEnd1(out) {
      const asp = camera.aspect, tv = Math.tan(26 * Math.PI / 180), g = PROPS1.handBowl, R = BOWLRIM1;
      let nx = 0.3, ny = -0.72;
      if (g && g.visible && g.parent && R.r > 0) {
        g.updateWorldMatrix(true, false); let top = -Infinity;
        for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2;
          _wR.set(R.c.x + R.r * Math.cos(a), R.c.y, R.c.z + R.r * Math.sin(a)).applyMatrix4(g.matrixWorld);
          if (_wR.z > -0.05) continue;
          const y = _wR.y / (-_wR.z * tv); if (y > top) { top = y; nx = _wR.x / (-_wR.z * tv * asp); ny = y + 0.035; } }
      }
      nx = Math.max(-0.85, Math.min(0.85, nx)); ny = Math.max(-0.72, Math.min(0.5, ny));
      const D = 0.5, tw = Math.tan(camera.fov / 2 * Math.PI / 180);
      return out.set(nx * tw * asp * D, ny * tw * D, -D).applyMatrix4(camera.matrixWorld);
    }
    /* (on the film's clock, as its sounds and the ring on the water are: it leaves the knot as the strand snaps (8.6), crosses
       toward him with the whoosh and is at him as the glassy ring sounds (9.0, T.snap + 0.4), the ring spreading across the
       water from 9.15; its head held there half a second, then gone by 10.1, inside Spirit Vision's three seconds. 30 Nov:
       run on the slowed clock (cordTau1) it left the knot a second after the snap and reached him 1.8 s after its ring) */
    const WISP1 = { dur: 0.35, hold: 0.5, fade: 0.6 };
    function cordWisp1(t, tau, T) {
      const u0 = t - (T.snap + 0.05), dur = WISP1.dur, hold = WISP1.hold, fadeFor = WISP1.fade;
      const on = u0 > -0.01 && u0 < dur + hold + fadeFor;   // (its head held at him a moment before it fades: R17, his wrist not drawn)
      wispG1.visible = on;
      if (on) {
        _wA.set(ON_CLOTH.plate.x, CLOTH_Y + 0.05, ON_CLOTH.plate.z);
        camera.updateMatrixWorld(true); wispEnd1(_wB);   // over the rim of the bowl he holds, where the hands' pass draws it
        /* (its arc kept low: the shot looks down on the table from above, where height reads as going up the picture, away from
           him; 30 Nov, photographed at 8.8 s with the arc 0.16 m up: an upright stroke on the packet, its head turning, like a
           figure one. At 0.07 it goes toward him, down the picture, from its first frame) */
        _wC.copy(_wA).lerp(_wB, 0.5); _wC.y += 0.07;
        const head = c01(u0 / dur), spirit = wispSp1.length > 0;
        for (let i = 0; i < wisp1.length; i++) { const s = head - i * 0.035, sp = wisp1[i], b = spirit ? wispSp1[i] : null;
          if (s < 0 || s > 1) { sp.visible = false; if (b) b.m.visible = false; continue; }
          const p = wispAt1(s, tau, new THREE.Vector3());
          const fade = (1 - i / wisp1.length) * (u0 > dur ? (i === 0 ? (u0 < dur + hold ? 1 : Math.max(0, 1 - (u0 - dur - hold) / fadeFor)) : Math.max(0, 1 - (u0 - dur) / 0.5)) : 1);
          const sz = (1 - 0.5 * i / wisp1.length) * (0.6 + 0.4 * s);
          /* (a spirit: each a thin glowing piece of the curve, from the one behind it to its own point and a little past, so
             the chain is one ribbon of red light; 30 Nov, photographed on a phone: as round beads 2 cm across it read as a
             string of red balls) */
          if (b) { sp.visible = false; wispAt1(Math.max(0, s - 0.035), tau, _wQ); _wD.subVectors(p, _wQ); const L = _wD.length(), r = 0.0055 * sz;
            b.m.position.addVectors(p, _wQ).multiplyScalar(0.5);
            if (L > 1e-5) b.m.quaternion.setFromUnitVectors(_wX, _wD.multiplyScalar(1 / L));
            b.m.scale.set(Math.max(r, 0.65 * L), r, r); b.h.set('uAlpha', fade); b.m.visible = fade > 0.003; }
          else { sp.position.copy(p); sp.material.opacity = 0.75 * fade; sp.scale.setScalar(0.05 * sz); sp.visible = true; } }
      }
      /* (the faint ring round his wrist is not drawn: R17, no wrist of his is: wristRing1 is kept, never shown) */
      wristMat1.opacity = 0;
    }
    /* R94 THE PACKET NEUTRALIZED (Chad, 2 Dec 2026: "Instead of showing the red cord from the object going to the holy water
       bowl, why not show the object sizzling up with smoke rising up from it, to illustrate it being neutralized, with
       screaming sounds coming from the object"). The wisp above is no longer called (wispG1 kept hidden). As the strand snaps
       the packet on the plate SIZZLES: bright flecks spit off its top for a second and a half, and dark smoke rises from it
       in soft puffs, thick at first and thinning, curling as it climbs and spreading as it thins, over six and a half
       seconds of the film's clock (its sounds' clock); its cloth darkens as if scorched (cordPacket1); the sizzle and a
       thin scream come out of it (z_tail.js). Each puff and fleck is a pure function of the story's clock (a hash of its
       number, no stream: a seek lands on the same smoke), drawn with the world as soft unlit cards, normal-blended (grey
       smoke over the white cloth, never summed to white: v8.8), no light added (v9.4) */
    /* (2 Dec 2026, photographed on build 20: the film opens Spirit Vision as the strand snaps, and the vision draws the world
       as a black-and-white NEGATIVE: pale smoke over the white cloth came out a shade off the cloth's own dark and could not
       be seen in a single frame. DARK smoke now, larger and denser, for longer: over the white cloth it is dark in the room's
       own colour, and in the vision's negative it is light over the cloth's dark: seen either way. READ IN THE PAGE after
       (tools/probes/smokeread.mjs): every puff was drawn, at its opacity, but the lens looks steeply down on the packet and
       a puff 17 cm over it already stood at the picture's top, 23 cm over it above the picture: the column rose out of the
       frame. The lens now tilts up from the packet as it smokes (cordKeys1, SMOKEAT1), and the smoke climbs 0.32 m, spreading
       wider as it goes. Photographed then in the room's colour: a dark blot on the cloth and nothing over the dark floor
       behind the table. NOW REAL SMOKE: each puff a wisp (smokeTex1: a soft edge broken by turbulence), turning as it climbs,
       MID GREY, which stands off the white cloth and the dark floor alike, and the vision's negative of each. The sizzle's
       sparks (bright points spat off its top) live only inside the vision the film opens at the snap, whose negative turned
       each into a dark dot: none drawn, flecks 0; the sizzle is heard (u51sizzle)) */
    const SMOKE1 = { n: 40, every: 0.1, life: 2.6, rise: 0.32, r0: 0.08, r1: 0.36, alpha: 0.85, flecks: 0, fleckFor: 1.5, fleckLife: 0.22, drift: 0.16, spin: 1.4 };
    /* (each puff's picture: a soft fall-off from its middle broken by four octaves of value noise from a fixed hash, so every
       build draws the same smoke; its edge ragged, its middle uneven, a little lighter where it is thick) */
    const smokeTex1 = (() => {
      const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N);
      const h = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
      const vn = (u, v) => { const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, su = fu * fu * (3 - 2 * fu), sv = fv * fv * (3 - 2 * fv);
        return lp(lp(h(i, j), h(i + 1, j), su), lp(h(i, j + 1), h(i + 1, j + 1), su), sv); };
      for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
        const u = px / N, v = py / N, r = Math.hypot(u - 0.5, v - 0.5) * 2;
        let n = 0, a = 0.5, f = 4; for (let o = 0; o < 4; o++) { n += a * vn(u * f + 17, v * f + 5); a *= 0.5; f *= 2; }
        n /= 0.9375;
        const fall = r >= 1 ? 0 : r <= 0.2 ? 1 : 1 - smo((r - 0.2) / 0.8);
        const al = fall * smo(c01((n - 0.28) / 0.5)), k = (py * N + px) * 4, sh = Math.round(Math.min(255, 205 + 50 * n));
        im.data[k] = sh; im.data[k + 1] = sh; im.data[k + 2] = sh; im.data[k + 3] = Math.round(255 * al);
      }
      x.putImageData(im, 0, 0); return tex(done(THREE, c, false));
    })();
    const smokeH1 = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
    const smokeMat1 = [], smokeSp1 = [], fleckSp1 = [];
    for (let i = 0; i < SMOKE1.n; i++) {
      const m = new THREE.SpriteMaterial({ map: smokeTex1, color: 0x8c8781, transparent: true, opacity: 0, depthWrite: false, fog: false });
      mats.push(m); smokeMat1.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 3; world.add(sp); smokeSp1.push(sp);
    }
    for (let i = 0; i < SMOKE1.flecks; i++) {
      const m = new THREE.SpriteMaterial({ map: softDot(), color: 0xfff2d8, transparent: true, opacity: 0, depthWrite: false, fog: false });
      mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 4; world.add(sp); fleckSp1.push(sp);
    }
    const _smk = new THREE.Vector3();
    function cordSmokeOff1() { for (const sp of smokeSp1) sp.visible = false; for (const sp of fleckSp1) sp.visible = false; }
    function cordSmoke1(t, tau, T) {
      wispG1.visible = false; wristMat1.opacity = 0;
      const g = things.keepsake, w = PROPS1.wrapped;
      const src = g && g.visible ? g : (w && w.visible ? w : g);
      if (!src) { cordSmokeOff1(); return; }
      src.updateWorldMatrix(true, false); src.getWorldPosition(_smk);
      /* (on the FILM's clock, as its sizzle and scream are (z_tail.js), from the snap: on the story's slowed clock it began a
         second late and had risen 0.7 s of smoke when the shot cut to Grace, photographed: none to be seen) */
      const top = _smk.y + 0.034, u0 = t - (T.snap + 0.05);
      /* the smoke: puff i leaves the packet at u0 = i * every, lives `life` s, rising and spreading, its own drift and curl */
      for (let i = 0; i < SMOKE1.n; i++) {
        const sp = smokeSp1[i], age = u0 - i * SMOKE1.every;
        if (age < 0 || age > SMOKE1.life) { sp.visible = false; continue; }
        const u = age / SMOKE1.life, ax = smokeH1(i, 1) - 0.5, az = smokeH1(i, 2) - 0.5, ph = smokeH1(i, 3) * 6.283;
        const y = top + SMOKE1.rise * Math.pow(u, 0.75);
        const curl = 0.035 * u * Math.sin(ph + age * 3.1);
        sp.position.set(_smk.x + ax * 0.04 + (ax * SMOKE1.drift + curl) * u, y, _smk.z + az * 0.03 + (az * SMOKE1.drift * 0.8 - curl * 0.6) * u);
        sp.scale.setScalar(SMOKE1.r0 + (SMOKE1.r1 - SMOKE1.r0) * Math.pow(u, 0.7) * (0.8 + 0.4 * smokeH1(i, 4)));
        smokeMat1[i].rotation = smokeH1(i, 5) * 6.283 + age * (smokeH1(i, 6) - 0.5) * SMOKE1.spin;   // (each wisp turning as it climbs)
        /* (thick at first, thinning: the first puffs the densest, each fading in quickly and out slowly) */
        const strength = 1 - 0.65 * i / SMOKE1.n;
        smokeMat1[i].opacity = SMOKE1.alpha * strength * Math.min(1, age / 0.12) * Math.pow(1 - u, 1.4);
        sp.visible = smokeMat1[i].opacity > 0.004;
      }
      /* the sizzle: flecks spitting off the packet's top, each a brief bright point thrown up and out */
      for (let i = 0; i < SMOKE1.flecks; i++) {
        const sp = fleckSp1[i], at = smokeH1(i, 7) * SMOKE1.fleckFor, age = u0 - at;
        if (age < 0 || age > SMOKE1.fleckLife) { sp.visible = false; continue; }
        const u = age / SMOKE1.fleckLife, ang = smokeH1(i, 8) * 6.283, out = 0.02 + 0.05 * smokeH1(i, 9);
        sp.position.set(_smk.x + Math.cos(ang) * out * u, top + 0.06 * u - 0.05 * u * u, _smk.z + Math.sin(ang) * out * u);
        sp.scale.setScalar(0.012 + 0.008 * smokeH1(i, 10));
        sp.material.opacity = 0.95 * (1 - u); sp.visible = true;
      }
    }
    /* THE BOTTLE (on the cloth by his teacher's right knee): filled and corked there, held out to him, taken into his hands;
       THE BOWL back on the cloth once his teacher has it; THE SPOOL of white thread out for the binding, the packet's cloth
       wrapped white as the hands work (a white wrap over the red: the knot's red is covered) */
    /* (the bottle on the cloth before him, at his left of the bowl, between the lit candle and the incense: his right hand
       pours over it from his right, his left hand steadies it without crossing his body) */
    /* (27 Nov, photographed: at 0.36, 1.25 with his pouring hand 8 cm off it, the pour stood beyond his right hand's reach
       and the bowl hung over the incense pot with its sticks up through it. Here, at the cloth's near edge between the plate
       and the incense, 0.24 m from the plate's middle, 0.14 from the incense pot's, 0.42 from the cloth bowl's; his pouring
       hand held off it toward him (POURDIR1) by the bowl's width, so the bowl he pours from stands 7 cm clear of the sticks
       and 11 cm of the lit candle; his left hand steadies it. (0.70, 1.36) stood 0.161 m from the cloth bowl's middle, at
       its rim: PLAY's measure) */
    const CB1 = { x: 0.38, z: 1.36 };
    const POURDIR1 = [-0.2, 0.98];   // (from the bottle toward his teacher, a little to his left, away from the incense)
    const GIVE1 = [0.95, 0.80, 1.88];
    const POUR1 = { take: [1.06, 0.76, 1.58], tilt: 0.85 };
    /* where his right hand is in the pour, and how far into it (k): the student's bowl taken (pour - 0.3 to + 0.9), carried
       over the bottle (+0.9 to +1.4), tilted (+1.4 to +2.6), set down at its place on the cloth (+2.6 to +3.0), let go */
    function pourAt1(t, T) {
      /* (his hand on the bowl's near rim held off from the bottle toward his right knee by the bowl's width less a lip, so its
         far rim, tilted down, pours into the bottle's mouth: 27 Nov, held 8 cm off the bottle, the bowl hung beyond it) */
      const Rs = (BOWL1.R || 0.16) * ((S && S.plan && S.plan.BOWL_S) || holdOf1("bowl").s || 1), off = 2 * Rs - 0.02;
      const P0 = T.pour, B = [CB1.x + POURDIR1[0] * off, CLOTH_Y + 0.25, CB1.z + POURDIR1[1] * off], C = [ON_CLOTH.bowl.x + 0.06, CLOTH_Y + (BOWL1.H || 0.08) + 0.02, ON_CLOTH.bowl.z + 0.08];
      const k = smo(c01((t - P0 + 0.3) / 0.6)) * (1 - smo(c01((t - P0 - 2.95) / 0.25)));
      const u1 = smo(c01((t - P0 - 0.9) / 0.5)), u2 = smo(c01((t - P0 - 2.6) / 0.4));
      /* (set down along an arc toward the table's middle and up: straight, its rim went through the incense sticks, 27 Nov) */
      const h = lp3(lp3(POUR1.take, B, u1), C, u2), arc = Math.sin(Math.PI * u2);
      h[1] += 0.06 * arc + 0.1 * Math.sin(Math.PI * u1) * (1 - u2); h[2] -= 0.14 * arc;   // (and lifted as it is carried over: the sticks stand 0.24 m)
      return { k, hand: h, carry: t >= P0 + 0.9 && t < P0 + 3.0, tilt: POUR1.tilt * f1Env(t, P0 + 1.35, P0 + 2.65, 0.35, 0.3), down: t >= P0 + 3.0 };
    }
    PROPS1.spool = stand('w51threadreel', 0, -50, 0, 0, { parent: world }); PROPS1.spool.visible = false;
    /* THE PACKET WRAPPED IN WHITE (the plan's 9.3, 32 to 44 s; THINGS' w51wrapped, made in code: 0.086 x 0.075 x 0.032, its long
       side on x, its base at 0, as the red-corded packet's): his teacher wraps and binds it while the lens is on Grace (R17:
       the binding is not shown), so the red-corded one is changed for it ON THE CUT to Grace and Marcus (T.c3 - 0.3, 38.4 s:
       v24.12). 30 Nov, photographed on a desk at 34 s: the plate stands at the lower left of his eyes on Grace there (a
       phone's picture is under it), and changed inside that shot the packet turned white in view. Until its file lands, the
       red-corded one stays. The film's end gives the play its red-corded packet back, as it was (v24.12) */
    const WRAP1 = { cut: 0.3 };   // (seconds before T.c3: the cut to the two of them)
    PROPS1.wrapped = stand('w51wrapped', 0, -50, 0, 0, { parent: world }); PROPS1.wrapped.visible = false; things.packetWhite = PROPS1.wrapped;
    /* the bowl in his teacher's right hand through the pour: a copy of it (the play's own, things.holyBowl, keeps its place
       on the cloth and its glint: PLAY.md 4), painted as the play paints it, hung from his palm by its near rim, turned about
       that rim to pour toward the bottle, then eased onto the play's bowl's own place and turn, where the play's is shown
       again and the copy goes */
    const _f1pb = new THREE.Vector3(), _f1pq = new THREE.Quaternion(), _f1pa = new THREE.Vector3(), _f1pr = new THREE.Vector3(), _f1pw = new THREE.Vector3(), _f1pwq = new THREE.Quaternion();
    const BOWL1 = { R: 0, H: 0 };
    PROPS1.pourBowl = stand('w4bigbowl', 0, -50, 0, 0, { parent: world, lift: 3 }); PROPS1.pourBowl.visible = false;
    whenThing1(PROPS1.pourBowl, (g, m) => { if (S && S.plan && S.plan.bowlLook) S.plan.bowlLook(m, { empty: { value: 0 } });
      else m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiply(new THREE.Color(0xffd9a0)); });
      g.rotation.set(0, 0, 0); g.position.set(0, -50, 0); g.updateWorldMatrix(true, true);
      const bb = new THREE.Box3().setFromObject(m); BOWL1.R = Math.max(0.04, (bb.max.x - bb.min.x + bb.max.z - bb.min.z) / 4); BOWL1.H = Math.max(0.02, bb.max.y - bb.min.y); });
    function cordBowl1(t, T) {
      const W = things.holyBowl, g = PROPS1.pourBowl, pr = pourAt1(t, T), P = cast.pho;
      /* (R89: nobody pours from it: the cloth's own bowl is back at its place as his goes down out of his view, and the copy
         that his teacher's hand carried is never shown) */
      const set = t >= T.pour + 0.9, held = false;
      /* (the bowl at the one size every bowl is drawn at, PLAY's S.plan.BOWL_S (0.62 of the file, 0.198 m across: PLAY.md 2),
         from his hands to his teacher's, eased onto the cloth's bowl's own place and turn, and the cloth's own shown again
         there. 27 Nov, photographed: drawn at the file's size it was 0.45 m across in one of his hands) */
      const sc = (S && S.plan && S.plan.BOWL_S) || holdOf1("bowl").s || 1;
      if (W) W.visible = set;
      if (!g) return;
      g.visible = held && !!g.userData.model && BOWL1.R > 0;
      if (!g.visible || !P || !P.ready) return;
      P.group.updateWorldMatrix(true, true); const pm = f1PalmOn(P, 'Right', _f1pb, 0); if (!pm) { g.visible = false; if (W) W.visible = true; return; }
      /* (the pour's direction: from his hand toward the bottle's mouth; the bowl's near rim under his fingers, 2 cm below the
         palm's middle, the bowl beyond it, turned about the level line across that direction, so its far rim dips to the
         bottle) */
      const dx = CB1.x - pm.x, dz = CB1.z - pm.z, L = Math.max(1e-3, Math.hypot(dx, dz)), ux = dx / L, uz = dz / L;
      _f1pq.setFromAxisAngle(_f1pa.set(uz, 0, -ux), pr.tilt);
      _f1pr.set(-BOWL1.R * sc * ux, BOWL1.H * sc, -BOWL1.R * sc * uz).applyQuaternion(_f1pq);
      g.position.set(pm.x - _f1pr.x, pm.y - 0.02 - _f1pr.y, pm.z - _f1pr.z); g.quaternion.copy(_f1pq); g.scale.setScalar(sc);
      /* (set down: eased onto the play's bowl's own place and turn over the last 0.4 s) */
      const u = smo(c01((t - T.pour - 2.6) / 0.4));
      if (u > 0 && W) { W.updateWorldMatrix(true, false); W.getWorldPosition(_f1pw); W.getWorldQuaternion(_f1pwq); g.position.lerp(_f1pw, u); g.quaternion.slerp(_f1pwq, u); }
    }
    function cordBottle1(t, T, api) {
      const b = PROPS1.clothBottle;
      cordBowl1(t, T);
      /* (R89: filled and corked on the cloth from the bowl's setting down, until it floats up to him at T.give) */
      if (b) { const on = t >= T.pour + 0.9 && t < T.give;
        if (on) { if (t < T.give) { f1Drop(b, CB1.x, CLOTH_Y, CB1.z, 0); }
          else { const P = cast.pho; if (P && P.ready) { P.group.updateWorldMatrix(true, true); const pm = f1PalmOn(P, 'Right', _f1A, 0.012); if (pm) f1Drop(b, pm.x, pm.y, pm.z, 0); } } }   // (stood on his palm held out: his seated body has no finger bones, and at f1Palm it stood 5 cm under his wrist)
        b.visible = on; }
      const sp = PROPS1.spool; if (sp) { const on = t >= T.wrap - 0.3 && t < T.pour; if (on) f1Drop(sp, ON_CLOTH.plate.x + 0.2, CLOTH_Y, ON_CLOTH.plate.z - 0.06, 0.4); sp.visible = on; }
    }
    /* (the packet wrapped in white cloth and bound: there is no model of it wrapped yet, so the insert shows his teacher's
       hands binding it with the white thread from the spool, the packet as it is: FILMS.md lists the model needed) */
    function knotWhite1() {}
    /* (R94: how far over the packet his eyes rest while it smokes, metres: the packet in the picture's lower half, the column
       above it, on a phone's and a desk's lens) */
    const SMOKEAT1 = 0.13;
    function cordKeys1(T) {
      const eye = [HER.him.x, KNEEL_EYE, HER.him.z];
      const pk = [ON_CLOTH.plate.x, CLOTH_Y + 0.03, ON_CLOTH.plate.z];
      const graceFace = () => f1Head(cast.grace, [0.42, 1.02, -0.32], GRACE_HEAD_SEATED);
      const mkHead = () => f1Head(cast.marcus, [KEEP1.mkStand.x, 1.6, KEEP1.mkStand.z], 1.6);
      const phoAt = (dx, dy) => { const f = f1Head(cast.pho, [0.5, 1.0, 1.87], 0.95); return [f[0] + dx, f[1] + dy, f[2] - 0.05]; };
      const UNTIE1 = [eye[0] - 0.14, eye[1] + 0.15, eye[2] - 0.20];
      const POURAT1 = [CB1.x + POURDIR1[0] * 0.12, CLOTH_Y + 0.16, CB1.z + POURDIR1[1] * 0.12];   // (between the bottle's mouth and the bowl over it)
      return [
        /* INSERT from above (his eyes looking down): his hands and the bowl at the picture's foot, the packet in its middle */
        /* (kneeling up and leaning in to watch it: 27 Nov, with the plate moved, from where he kneels the incense stood 2 cm
           off his line to the packet and its sticks 2 cm over it, across the packet in the picture; from here they stand 5 cm
           aside and 4 cm under it) */
        { t: 0, name: 'cord', eye: UNTIE1, at: [lp(pk[0], UNTIE1[0] - 0.24, 0.35), pk[1] + 0.02, lp(pk[2], UNTIE1[2] - 0.16, 0.35)], fp: 38, fd: 32 },
        { t: T.snap - 0.2, name: 'cord', eye: UNTIE1, at: [lp(pk[0], UNTIE1[0] - 0.24, 0.33), pk[1] + 0.02, lp(pk[2], UNTIE1[2] - 0.16, 0.33)], fp: 38, fd: 32 },
        /* (R94: his eyes lift from the packet as it smokes, to the column rising off it: the packet low in the picture, the
           smoke through its middle, SMOKEAT1 over it; the lens narrows a little across the slow, a smooth function of the
           film's clock) */
        { t: T.snap + 0.7, name: 'cord', eye: UNTIE1, at: [pk[0], pk[1] + SMOKEAT1, pk[2]], fp: 38, fd: 32 },
        { t: T.cry - 0.05, name: 'cord', eye: UNTIE1, at: [pk[0], pk[1] + SMOKEAT1, pk[2]], fp: 36, fd: 30 },
        /* his eyes across the table: Grace and Marcus kneeling beside her */
        /* (v29.1, R124: tools/probes/edgecut.py) aimed a quarter metre higher than it was (her hands at 0.5 under her face, now
           0.25): Marcus stands behind the sofa (his kneel is not among his takes), and from the old aim no lens within the
           shot's fmax could hold his head (it needed 59 degrees; it stood out of the top of a desk's frame, under the bar on a
           phone); from here the hold keeps it with a desk's lens near 44 */
        { t: T.cry, name: 'grace', eye, at: () => { const g = graceFace(); return [g[0] - 0.05, g[1] - 0.25, g[2] + 0.3]; }, fp: 46, fd: 40, cut: true,
          hold: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16], [KEEP1.mkStand.x, 1.62, KEEP1.mkStand.z, 0.18]]; }, back: 0.45, fmax: 58 },
        { t: T.phone - 0.05, name: 'grace', eye, at: () => { const g = graceFace(); return [g[0] - 0.03, g[1] - 0.27, g[2] + 0.32]; }, fp: 46, fd: 40,
          hold: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16], [KEEP1.mkStand.x, 1.62, KEEP1.mkStand.z, 0.18]]; }, back: 0.45, fmax: 58 },
        /* INSERT: her phone on the cushion beside her, her right hand turning it face down: from above and behind her right
           shoulder, over the sofa's back (Marcus kneels before the sofa then, so its back is free; the first build stood this
           lens between her face and his, 0.4 m from his head and 0.5 m from hers) */
        { t: T.phone, name: 'phone', eye: () => [GRPHONE1.x - 0.12, GRPHONE1.y + 0.86, GRPHONE1.z - 0.56], at: () => [GRPHONE1.x + 0.02, GRPHONE1.y, GRPHONE1.z + 0.02], fp: 40, fd: 34, cut: true },
        { t: T.phone + 2.4, name: 'phone', eye: () => [GRPHONE1.x - 0.11, GRPHONE1.y + 0.82, GRPHONE1.z - 0.53], at: () => [GRPHONE1.x + 0.02, GRPHONE1.y, GRPHONE1.z + 0.02], fp: 38, fd: 32 },
        /* (R17: cut back to his eyes on her before her hand comes to the phone: she turns it face down in the wider shot, and
           his teacher's words to her (33.0) are said over her face, the camera on what they are about; the insert of his
           teacher's hands binding the packet is not shown) */
        { t: T.phone + 2.45, name: 'grace', eye, at: () => { const g = graceFace(); return [g[0] - 0.03, g[1] - 0.27, g[2] + 0.32]; }, fp: 46, fd: 40, cut: true,
          hold: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16], [KEEP1.mkStand.x, 1.62, KEEP1.mkStand.z, 0.18]]; }, back: 0.45, fmax: 58 },
        /* INSERT from above: his teacher's hands binding the packet with the white thread, as he speaks to her */
        /* (from the side away from his teacher, his hands coming to it from beyond: the plate is within his reach now, and
           he bends over it) */
        { t: T.c3 - 0.35, name: 'grace', eye, at: () => { const g = graceFace(); return [g[0] - 0.03, g[1] - 0.27, g[2] + 0.32]; }, fp: 46, fd: 40,
          hold: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16], [KEEP1.mkStand.x, 1.62, KEEP1.mkStand.z, 0.18]]; }, back: 0.45, fmax: 58 },
        /* his eyes: his teacher's words to Marcus, Marcus's answer and her own small thank you, the two of them (Marcus standing
           behind the sofa at her shoulder: he rose while the insert was on); the camera on what the words are about (v21.30) */
        { t: T.c3 - 0.3, name: 'thanks', eye, at: () => { const g = graceFace(), m = mkHead(); return [lp(g[0], m[0], 0.4), lp(g[1], m[1], 0.45) - 0.06, lp(g[2], m[2], 0.4)]; }, fp: 46, fd: 40, cut: true,
          hold: () => { const g = graceFace(), m = mkHead(); return [[g[0], g[1] + 0.04, g[2], 0.16], [m[0], m[1] + 0.02, m[2], 0.16]]; }, back: 0.45, fmax: 58 },
        { t: T.pour - 0.05, name: 'thanks', eye, at: () => { const g = graceFace(), m = mkHead(); return [lp(g[0], m[0], 0.4), lp(g[1], m[1], 0.45) - 0.06, lp(g[2], m[2], 0.4)]; }, fp: 46, fd: 40,
          hold: () => { const g = graceFace(), m = mkHead(); return [[g[0], g[1] + 0.04, g[2], 0.16], [m[0], m[1] + 0.02, m[2], 0.16]]; }, back: 0.45, fmax: 58 },
        /* his eyes: his teacher looking at him, the bottle; his look drops to his hands, the bottle and his own wrist, for a
           moment, and back (each way over 1.2 s: the first build's 0.6 s drop turned his look 136 degrees a second) */
        /* (the pour SEEN: a phone, whose picture is 24 degrees wide, looks at the bowl tilted over the bottle and the cork, his
           teacher's face 31 degrees off it; a desk holds both. 27 Nov: the look stayed on his face and a phone never saw the
           pour. Then up to his face as he holds the bottle out below it, GIVE1, and speaks) */
        /* (R17: the pour is heard, his teacher's face and shoulders seen, his hands under the picture; a desk's wider picture
           aimed a little to the side away from the pour so its hands stay out of it) */
        { t: T.pour, name: 'pho', eye, at: () => { const p = phoAt(0.1, -0.15); return [p[0], p[1], p[2] + 0.14]; }, atP: () => phoAt(0.1, -0.15), fp: 50, fd: 42, cut: true },
        { t: T.give - 0.1, name: 'pho', eye, at: () => { const p = phoAt(0.1, -0.15); return [p[0], p[1], p[2] + 0.14]; }, atP: () => phoAt(0.1, -0.15), fp: 50, fd: 42 },
        { t: T.give + 0.8, name: 'pho', eye, at: () => phoAt(0.12, -0.04), fp: 50, fd: 42 },
        { t: T.wrist - 0.1, name: 'pho', eye, at: () => phoAt(0.12, -0.04), fp: 50, fd: 42 },
        { t: T.wrist + 1.1, name: 'wrist', eye, at: [eye[0] - 0.25, eye[1] - 0.62, eye[2] - 0.32], fp: 50, fd: 42 },
        { t: T.wrist + 2.1, name: 'wrist', eye, at: [eye[0] - 0.25, eye[1] - 0.62, eye[2] - 0.32], fp: 50, fd: 42 },
        { t: T.wrist + 3.3, name: 'pho', eye, at: () => phoAt(0.12, -0.04), fp: 50, fd: 42 },
        { t: T.end, name: 'pho', eye, at: () => phoAt(0.12, -0.04), fp: 50, fd: 42 }
      ];
    }

    /* ================================================================ THE SHOWER (R103, Chad, 2 Dec 2026: "improve the shower
       scene to actually look like he is taking a shower"). In place of the bathroom's door seen from the bedroom, his eyes
       under the water, HM51.bed to HM51.sit: looking up into the rain head, the water coming down at him and running over
       his eyes (drops sliding on the lens); his head bowing under it, the water falling past his face onto the tiles,
       sheeting down the back wall into the drain, splashing; the steam rising and the glass misting; the water off
       (HM51.showerOff) and its last drops. All of it a pure function of the film's clock (v6.4): each stream a thin streak
       fallen from its nozzle on its own phase, never one emitted after the water is off; each splash a droplet thrown up
       where the water lands; each wisp of steam rising and spreading. No hand of his drawn (R17): the mixer is turned off
       out of the shot, heard. Drawn only in this film's shower (showerOff1 hides it all) */
    const SHW1 = { n: 320, v: [3.4, 5.0], len: [0.08, 0.19], wid: [0.0026, 0.0052], spread: 0.09, splash: 110, splashLife: 0.26, steam: 20,
                   colour: 0xd6e6f2, alpha: 0.5, drops: 0.85 };
    const shwH1 = (i, k) => { const x = Math.sin(i * 91.7 + k * 47.3 + 3.1) * 43758.5453; return x - Math.floor(x); };
    const showerG1 = new THREE.Group(); showerG1.name = 'the shower (film)'; showerG1.visible = false; world.add(showerG1);
    /* a streak: a thin bright core, soft at both ends (a falling drop, blurred by its own speed) */
    const streakTex1 = (() => { const c = document.createElement('canvas'); c.width = 16; c.height = 64; const x = c.getContext('2d'), im = x.createImageData(16, 64);
      for (let py = 0; py < 64; py++) for (let px = 0; px < 16; px++) { const u = (px - 7.5) / 7.5, v = py / 63, k = (py * 16 + px) * 4;
        const a = Math.exp(-u * u * 5) * smo(c01(v / 0.25)) * smo(c01((1 - v) / 0.3));
        im.data[k] = 255; im.data[k + 1] = 255; im.data[k + 2] = 255; im.data[k + 3] = Math.round(255 * a); }
      x.putImageData(im, 0, 0); return tex(done(THREE, c, false)); })();
    const dropTex1 = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 15);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return tex(done(THREE, c, false)); })();
    const streakMat1 = new THREE.MeshBasicMaterial({ map: streakTex1, color: SHW1.colour, transparent: true, opacity: SHW1.alpha, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    const splashMat1 = new THREE.MeshBasicMaterial({ map: dropTex1, color: SHW1.colour, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    mats.push(streakMat1, splashMat1);
    const quad1 = new THREE.PlaneGeometry(1, 1); owned.push(quad1);
    const streakIM1 = new THREE.InstancedMesh(quad1, streakMat1, SHW1.n); streakIM1.frustumCulled = false; streakIM1.renderOrder = 5; showerG1.add(streakIM1); owned.push(streakIM1);
    const splashIM1 = new THREE.InstancedMesh(quad1, splashMat1, SHW1.splash); splashIM1.frustumCulled = false; splashIM1.renderOrder = 5; showerG1.add(splashIM1); owned.push(splashIM1);
    /* the water down the back wall (rivulets running), on the floor (rings drawn toward the drain), and the mist on the glass */
    const sheetTex1 = (rings) => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const x = c.getContext('2d'), r = rng(rings ? 51091 : 51090);
      x.clearRect(0, 0, 128, 256);
      if (rings) { for (let i = 0; i < 90; i++) { const cx = r() * 128, cy = r() * 256, rr = 2 + r() * 7; x.strokeStyle = `rgba(255,255,255,${0.06 + r() * 0.14})`; x.lineWidth = 0.8 + r() * 0.7;
          for (const oy of [-256, 0, 256]) { x.beginPath(); x.ellipse(cx, cy + oy, rr * 1.6, rr, 0, 0, Math.PI * 2); x.stroke(); } } }
      else { for (let i = 0; i < 46; i++) { const cx = r() * 128, w = 1 + r() * 3, a = 0.12 + r() * 0.3; x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = w;
          x.beginPath(); for (let y = -8; y <= 264; y += 8) x.lineTo(cx + Math.sin(y * Math.PI * 2 * 3 / 256 + i) * 2.5, y); x.stroke(); } }   // (a whole number of waves down the picture: no seam where it repeats)
      const t = tex(done(THREE, c, true)); return t; };
    const wallSheetT1 = sheetTex1(false), floorSheetT1 = sheetTex1(true);
    const sheetFade1 = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, '#000'); g.addColorStop(0.22, '#fff'); g.addColorStop(0.9, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); return tex(done(THREE, c, false)); })();
    const wallSheetM1 = new THREE.MeshBasicMaterial({ map: wallSheetT1, alphaMap: sheetFade1, color: 0xcfdfe8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const floorSheetM1 = new THREE.MeshBasicMaterial({ map: floorSheetT1, color: 0xcfdfe8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const fogTex1 = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const x = c.getContext('2d'), r = rng(51092);
      for (let i = 0; i < 900; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); const cx = r() * 128, cy = r() * 256, rr = 4 + r() * 16;
        x.fillStyle = `rgba(236,242,246,${0.04 + r() * 0.06})`; x.beginPath(); x.arc(cx, cy, rr, 0, Math.PI * 2); x.fill(); }
      x.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 9; i++) { const cx = 8 + r() * 112, y0 = r() * 140; x.strokeStyle = 'rgba(0,0,0,0.85)'; x.lineWidth = 2 + r() * 2; x.beginPath(); x.moveTo(cx, y0); x.lineTo(cx + (r() - 0.5) * 4, 256); x.stroke(); }
      return tex(done(THREE, c, false)); })();
    const fogM1 = new THREE.MeshBasicMaterial({ map: fogTex1, color: 0xe8eef2, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false });
    mats.push(wallSheetM1, floorSheetM1, fogM1);
    { const w = SHOWER.x1 - SHOWER.x0 - 0.08, q = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.95), wallSheetM1); q.position.set((SHOWER.x0 + SHOWER.x1) / 2, 0.98, SHOWER.z0 + 0.004); q.renderOrder = 4; showerG1.add(q); owned.push(q.geometry);
      wallSheetT1.repeat.set(w / 0.6, 1.95 / 1.2); }
    { const w = SHOWER.x1 - SHOWER.x0 - 0.04, d = SHOWER.z1 - SHOWER.z0 - 0.02, q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorSheetM1); q.rotation.x = -Math.PI / 2; q.position.set((SHOWER.x0 + SHOWER.x1) / 2, 0.007, (SHOWER.z0 + SHOWER.z1) / 2); q.renderOrder = 4; showerG1.add(q); owned.push(q.geometry);
      floorSheetT1.repeat.set(w / 0.5, d / 1.0); }
    { const q = new THREE.Mesh(new THREE.PlaneGeometry(SHOWER.z1 - SHOWER.z0, 1.85), fogM1); q.rotation.y = Math.PI / 2; q.position.set(SHOWER.x1 - 0.008, 1.05, (SHOWER.z0 + SHOWER.z1) / 2); q.renderOrder = 4; showerG1.add(q); owned.push(q.geometry); }
    /* the steam: soft wisps (the smoke's own picture, white), rising slowly in the stall and spreading under the ceiling */
    const steamMat1 = [], steamSp1 = [];
    for (let i = 0; i < SHW1.steam; i++) { const m = new THREE.SpriteMaterial({ map: smokeTex1, color: 0xe4eaee, transparent: true, opacity: 0, depthWrite: false, fog: false });
      mats.push(m); steamMat1.push(m); const sp = new THREE.Sprite(m); sp.renderOrder = 6; showerG1.add(sp); steamSp1.push(sp); }
    /* the drops on his eyes (the lens): a sheet of them laid in front of the lens, sliding down, while he looks up into it */
    const lensTex1 = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d'), r = rng(51093);
      x.clearRect(0, 0, 256, 512);
      /* (each drop clear water: a faint body, a thin bright rim brightest at its foot where the light gathers, a small highlight
         up and to one side; the larger ones each leaving a faint trail above them) */
      for (let i = 0; i < 60; i++) { const cx = r() * 256, cy = r() * 512, rr = 2.5 + r() * r() * 11;
        for (const oy of [-512, 0, 512]) { const y = cy + oy;
          x.fillStyle = 'rgba(235,242,248,0.07)'; x.beginPath(); x.arc(cx, y, rr, 0, Math.PI * 2); x.fill();
          const g = x.createLinearGradient(0, y - rr, 0, y + rr); g.addColorStop(0, 'rgba(255,255,255,0.08)'); g.addColorStop(1, 'rgba(255,255,255,0.42)');
          x.strokeStyle = g; x.lineWidth = Math.max(0.8, rr * 0.16); x.beginPath(); x.arc(cx, y, rr * 0.92, 0, Math.PI * 2); x.stroke();
          x.fillStyle = 'rgba(255,255,255,0.75)'; x.beginPath(); x.arc(cx - rr * 0.35, y - rr * 0.4, Math.max(0.8, rr * 0.16), 0, Math.PI * 2); x.fill();
          if (rr > 6) { x.strokeStyle = 'rgba(230,238,244,0.1)'; x.lineWidth = rr * 0.45; x.beginPath(); x.moveTo(cx, y - rr); x.lineTo(cx + (r() - 0.5) * 3, y - rr - 18 - r() * 50); x.stroke(); } } }
      const t = tex(done(THREE, c, true)); return t; })();
    const lensM1 = new THREE.MeshBasicMaterial({ map: lensTex1, transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false });
    mats.push(lensM1);
    const lensQ1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lensM1); lensQ1.renderOrder = 58; lensQ1.frustumCulled = false; owned.push(lensQ1.geometry);
    function lensOff1() { if (lensQ1.parent) lensQ1.parent.remove(lensQ1); lensM1.opacity = 0; }
    function showerOff1() { showerG1.visible = false; lensOff1(); }
    const _sw = new THREE.Vector3(), _sc = new THREE.Vector3(), _sf = new THREE.Vector3(), _sx = new THREE.Vector3(), _sy = new THREE.Vector3(), _sz = new THREE.Vector3(), _sm = new THREE.Matrix4();
    function homeShower1(t, T) {
      if (t < T.bed - 0.05 || t > T.sit) { showerOff1(); return; }
      showerG1.visible = true;
      const [hx, hy, hz] = SHOWER.head, R = SHOWER.r * 0.9, L = hy - 0.01;
      camera.getWorldPosition(_sc);
      /* the streams: drop i leaves its nozzle at te = t - s / v, s its fall; none leaves after the water is off */
      for (let i = 0; i < SHW1.n; i++) {
        const a = shwH1(i, 1) * 6.2832, rr = R * Math.sqrt(shwH1(i, 2)), v = lp(SHW1.v[0], SHW1.v[1], shwH1(i, 3));
        const s = (((t - T.bed) * v + shwH1(i, 4) * L) % L + L) % L, te = t - s / v;
        if (te > T.showerOff || te < T.bed - 3) { _sm.makeScale(0, 0, 0); streakIM1.setMatrixAt(i, _sm); continue; }
        const k = s / L, ox = Math.cos(a) * (rr + SHW1.spread * k * (0.5 + rr / R)), oz = Math.sin(a) * (rr + SHW1.spread * k * (0.5 + rr / R));
        _sw.set(hx + ox, hy - 0.01 - s, hz + oz);
        _sf.set(Math.cos(a) * SHW1.spread / L, -1, Math.sin(a) * SHW1.spread / L).normalize();               // (its fall's line)
        _sx.subVectors(_sc, _sw).cross(_sf); if (_sx.lengthSq() < 1e-8) _sx.set(1, 0, 0); _sx.normalize();
        _sz.crossVectors(_sx, _sf);
        const len = lp(SHW1.len[0], SHW1.len[1], shwH1(i, 5)) * (0.6 + 0.4 * v / SHW1.v[1]), wid = lp(SHW1.wid[0], SHW1.wid[1], shwH1(i, 6));
        _sm.makeBasis(_sx.multiplyScalar(wid), _sy.copy(_sf).multiplyScalar(-len), _sz).setPosition(_sw);
        streakIM1.setMatrixAt(i, _sm);
      }
      streakIM1.instanceMatrix.needsUpdate = true;
      /* the splashes where it lands: droplet j thrown up from the floor, its own cycle; none once the last water has landed */
      for (let j = 0; j < SHW1.splash; j++) {
        const P = 0.16 + 0.22 * shwH1(j, 11), u = (((t - T.bed) + shwH1(j, 12) * P) % P + P) % P, c0 = t - u;
        const a = shwH1(j, 13) * 6.2832, rr = (R + 0.06) * Math.sqrt(shwH1(j, 14));
        if (u > SHW1.splashLife || c0 > T.showerOff + 0.45) { _sm.makeScale(0, 0, 0); splashIM1.setMatrixAt(j, _sm); continue; }
        const vy = 0.5 + 0.9 * shwH1(j, 15), vx = (shwH1(j, 16) - 0.5) * 0.7, vz = (shwH1(j, 17) - 0.5) * 0.7, sz = 0.005 + 0.008 * shwH1(j, 18);
        _sw.set(hx + Math.cos(a) * rr + vx * u, 0.01 + vy * u - 4.9 * u * u, hz + Math.sin(a) * rr + vz * u);
        if (_sw.y < 0.004) { _sm.makeScale(0, 0, 0); splashIM1.setMatrixAt(j, _sm); continue; }
        _sm.lookAt(_sc, _sw, camera.up).scale(_sz.set(sz, sz, 1)).setPosition(_sw);
        splashIM1.setMatrixAt(j, _sm);
      }
      splashIM1.instanceMatrix.needsUpdate = true;
      /* the water down the wall and over the floor, running while it is on and a moment after; the glass misting over */
      const on = 1 - smo(c01((t - T.showerOff) / 1.2));
      wallSheetM1.opacity = 0.3 * on; floorSheetM1.opacity = 0.22 * on;
      wallSheetT1.offset.y = (t * 0.85) % 1; floorSheetT1.offset.y = (-t * 0.35) % 1;
      fogM1.opacity = 0.42 + 0.33 * smo(c01((t - T.bed) / 5.0));
      /* the steam: wisp k born every 0.4 s (some already risen as the shot begins), living 4.5 s */
      for (let k = 0; k < SHW1.steam; k++) {
        const P = SHW1.steam * 0.4, u = (((t - T.bed) + k * 0.4) % P + P) % P, life = 4.5, sp = steamSp1[k];
        if (u > life) { sp.visible = false; continue; }
        const f = u / life, bx = SHOWER.x0 + 0.1 + 0.65 * shwH1(k, 21), bz = SHOWER.z0 + 0.1 + 0.8 * shwH1(k, 22);
        sp.position.set(bx + (shwH1(k, 23) - 0.5) * 0.3 * f, 0.9 + 0.9 * shwH1(k, 24) + 1.2 * f, bz + (shwH1(k, 25) - 0.5) * 0.3 * f);
        sp.position.y = Math.min(2.3, sp.position.y);
        sp.scale.setScalar(0.45 + 0.9 * f * (0.7 + 0.6 * shwH1(k, 26)));
        steamMat1[k].rotation = shwH1(k, 27) * 6.28 + f * (shwH1(k, 28) - 0.5) * 1.2;
        steamMat1[k].opacity = 0.16 * smo(c01(f / 0.2)) * (1 - smo(c01((f - 0.6) / 0.4)));
        sp.visible = true;
      }
      /* the drops on the lens while he looks up into the water, sliding down; gone as his head bows and the water runs off */
      const lk = SHW1.drops * (1 - smo(c01((t - T.bed - 1.7) / 0.9)));
      if (lk < 0.004) { lensOff1(); }
      else { if (lensQ1.parent !== camera) camera.add(lensQ1);
        const d = 0.2, h = Math.tan(camera.fov * Math.PI / 360) * d, w = h * camera.aspect;
        lensQ1.position.set(0, 0, -d); lensQ1.scale.set(w * 2, h * 2, 1); lensM1.opacity = lk; lensTex1.repeat.set(2 * camera.aspect, 1); lensTex1.offset.y = (t - T.bed) * 0.07; }
    }
    /* ================================================================ HOME (the plan's 9.4; its clock HM51; 11:52 PM). The
       condominium's corridor at night, carpet and wall lights, a window at its end with the city in it; his keycard, the
       lock, the door on his dark flat and the city glowing through the glass; the bottle set on his altar beside the candle,
       his palms together a moment; his phone on its charger; the bedroom, the bathroom door open on steam and light, the
       shower; the bed's edge, looking out of the bedroom door at the city's glow; he lies down: the ceiling, the air-
       conditioner's small blue light; 11:58 on the bedside clock; his eyes closing slowly (never to full black: a faint
       warm glow through the lids), his thought; they open: the ceiling, the clock, 3:00. Play begins in bed */
    FILMS1.home = {
      begin(api, s) { F1.s = s; F1.lit = ''; F1.film = 'home'; F1.api = api;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        f1Show(cast.pho, false); f1Show(cast.grace, false); f1Show(cast.marcus, false); f1Show(phoStand, false);
        if (things.bottle) things.bottle.visible = false; },
      frame(t) {
        const T = HM51, api = F1.api; F1.t = t;
        f1Look('HOME');
        f1Beds({ night: t < T.door ? 0 : t < T.open ? smo(c01((t - T.door) / 1.5)) * (1 - 0.6 * smo(c01((t - T.close) / 4.0))) : 0.35 * smo(c01((t - T.open - 1.0) / 1.2)) });
        WORLD.hisDoor(t < T.card + 0.4 ? 0 : t < T.door + 2.4 ? smo(c01((t - T.card - 0.4) / 1.1)) * 0.92 : 0.92 * (1 - smo(c01((t - T.door - 2.4) / 0.9))));
        WORLD.bedDoor(t < T.bed ? 1 : lp(1, 0.15, smo(c01((t - T.bed - 0.4) / 1.6))));
        WORLD.bathLight(t > T.bed - 2.0 && t < T.lie ? f1Env(t, T.bed - 2.0, T.lie, 0.8, 0.6) : 0);
        WORLD.light('altar', 1);
        /* the bottle on his altar from the moment his hand sets it there */
        if (things.bottle) things.bottle.visible = t >= T.setb;
        if (things.hisPhone) things.hisPhone.visible = t >= T.charge;
        acLed1.m.opacity = t >= T.lie ? 0.9 : 0.35; acLed1.q.visible = true;
        /* the clock's face: 11:58 at the insert, 3:00 as his eyes open */
        clockMat1.opacity = 1; clockSet1(t < T.open ? (t < T.clock - 6 ? '11:52' : '11:58') : '3:00');
        homeHands1(t, T, api); homeKeyDish1(t, T); homeShower1(t, T);
        f1Track(t, homeKeys1(T));
        /* (v35.0: down his lit corridor until his door is two steps away, then to the reader beside it in one look over 1.6 s, and it stays there as he comes up to it: he looked at his window until he stood at his door and went round 100 degrees in 0.8 s) */
        f1LookOver(t, 4.05, 5.65, 5.7, [HIS.door.x + 0.42, 1.12, LIV.z0], [HIS.door.x + 0.22, EYE, -3.25]);
        /* his walk's small bob down the corridor and across his flat */
        /* (v35.0: it comes and goes with each walk; it was switched on and off between two pictures, 5 to 15 mm) */
        const walking = f1Env(t, 0, 5.4, 0.8, 0.9) + f1Env(t, T.walkIn, T.altar - 0.1, 0.8, 0.9) + (t >= T.table0 ? 1 - smo(c01((t - T.phone + 0.5) / 0.5)) : 0);
        if (walking > 0) yaw.position.y += -0.015 * f1Bob(t / 0.55) * walking;
        /* HIS EYES CLOSING (never to full black: the lids' warm glow) and opening on 3:00: the picture narrowed to a sliver
           from top and bottom, and dimmed (the engine's pressure seam is not this; this is the film's own fade in a warm
           near-black) */
        homeLids1(t, T, api);
        f1FlatAll();                                   // (R20: every resting finger straight, nothing curled)
        f1Levels();
      },
      end() { f1Lens(PLAYFOV1); F1.beds = null; F1.film = ''; lidsOff1(); showerOff1(); WORLD.bathLight(0); WORLD.light('altar', null); WORLD.hisDoor(0); WORLD.bedDoor(1);
        if (things.bottle) things.bottle.visible = true; if (things.hisPhone) things.hisPhone.visible = true; acLed1.m.opacity = 0.9;
        clockSet1('3:00'); homeKeyDish1(HM51.end, HM51); f1HandR(F1.api, null, null, 0); if (F1.api && F1.api.handPose) F1.api.handPose('pray', 0); F1.api = null; }
    };
    /* his hands: the keycard to the reader (his right, the engine's `reach`), the bottle set down on his altar (`place`, the
       bottle in his hand), his palms together a moment (the clasp: `pray`), his phone set on its charger (`place`); each a
       thing in his right hand (kit.hold) and its pose eased in and out, drawn only while they are in the frame */
    PROPS1.handPhone = stand('e4phone', 0, 0, 0, 0, { parent: nowhere1, near: true, done: (m) => handsPass1(m) });
    PROPS1.handCard = stand('w51keycard', 0, 0, 0, 0, { parent: nowhere1, near: true, done: (m) => handsPass1(m) });
    PROPS1.handBottleR = stand('w51bottle', 0, 0, 0, 0, { parent: nowhere1, near: true, done: (m) => { glassOff1(m); bottleWater(m); handsPass1(m); } });
    /* HIS KEY DISH (the plan's 9.4, 21.0 s: "the keys in a bowl"; THINGS' w51keydish, made in code: 0.16 across, 0.045 tall, its
       floor 0.012 up, its base at 0) on his dining table, 0.2 m from his phone, where the table's shot sees both on a phone and
       a desk; a thing of his flat from now on. His keycard (w51keycard: the card and its keys, 0.15 x 0.087, lying flat)
       comes down into it from just over the picture's foot (R17: no hand of his drawn), landing on the keys' sound, and stays
       there. Until either file lands, the keys are heard and not seen, as before */
    /* (how the keycard lies in it, from both files' measures: the card is 0.15 long, its flat tag on its -x half (0.007 thick)
       and the ring and keys on its +x (0.029 tall, 0.01 off its middle sideways); the dish's floor is flat to r 0.05 at 0.012
       up, its inside wall at r 0.052 / 0.065 / 0.074 by 0.016 / 0.028 / 0.036 up, its lip r 0.077 at 0.045. Flat it would not
       fit (photographed on a phone at 21.2 s: the tag's end through the dish's side), so it lies as keys do in a small bowl:
       the keys' end on the floor at r 0.045, the tag up across the near lip and out over it, tilted 15.4 degrees (`tilt`)
       about its own short side; its own middle (`off`, `lift`, `side`) set from where those two touch) */
    const KEYDISH1 = { x: HX + 0.30, y: 0.693, z: -0.07, ry: 0.3, floor: 0.012, card: 0.9, from: [-0.12, 0.2, 0.06], secs: 0.5,
                       tilt: 0.269, off: -0.0273, lift: 0.0319, side: -0.01 };
    PROPS1.keyDish = stand('w51keydish', KEYDISH1.x, KEYDISH1.y, KEYDISH1.z, KEYDISH1.ry, { parent: hisG });
    function homeKeyDish1(t, T) {
      const c = PROPS1.keycard, d = PROPS1.keyDish, K = KEYDISH1; if (!c) return;
      const t0 = T.keys - 0.05 - K.secs;   // (it lands on the keys' sound, 0.05 s before T.keys)
      if (!(d && d.userData.model && c.userData.model) || t < t0) { c.visible = false; return; }
      const e = smo(c01((t - t0) / K.secs)), cy = Math.cos(K.card), sy = Math.sin(K.card);
      /* (its middle in the world: `off` along its own long side, `side` along its short side, after its turn `card`) */
      const ex = K.x + K.off * cy + K.side * sy, ez = K.z - K.off * sy + K.side * cy;
      f1Drop(c, ex + K.from[0] * (1 - e), K.y + K.lift + K.from[1] * (1 - e) * (1 - e), ez + K.from[2] * (1 - e), K.card);
      c.rotation.set(0.45 * (1 - e), K.card, -K.tilt * e + 0.15 * (1 - e)); c.visible = true;
    }
    function f1HandR(api, pose, prop, k) {
      if (!api) return;
      /* (R17: the card, the bottle and the phone float, no hand drawn: FLOAT1) */
      if (F1.heldR && F1.heldR !== prop && PROPS1[F1.heldR]) PROPS1[F1.heldR].visible = false;
      if (k > 0.001 && pose && prop) { F1.heldR = prop; f1Float1(api, PROPS1[prop], FLOAT1[prop] || FLOAT1.bottle, k, 0, 0); }
      else { if (F1.heldR) { if (PROPS1[F1.heldR]) PROPS1[F1.heldR].visible = false; F1.heldR = null; } f1ArmsBack1(api); }
    }
    function homeHands1(t, T, api) {
      if (!api) return;
      const card = f1Env(t, T.card - 0.9, T.card + 0.45, 0.55, 0.45), bottle = f1Env(t, T.setb - 1.5, T.setb + 0.25, 0.7, 0.45),
            pray = f1Env(t, T.palms - 0.55, T.palms + 1.5, 0.55, 0.6), phone = f1Env(t, T.charge - 1.3, T.charge + 0.25, 0.6, 0.45);
      /* (the bottle and the phone leave his hand on the moment they are shown where he sets them, never both at once) */
      if (card > 0.001) f1HandR(api, 'reach', 'handCard', card);
      else if (bottle > 0.001) f1HandR(api, 'place', t < T.setb ? 'handBottleR' : null, bottle);
      else if (phone > 0.001) f1HandR(api, 'place', t < T.charge ? 'handPhone' : null, phone);
      else if (pray > 0.001) { f1HandR(api, null, null, 0); }   // (R17: the palms meeting heard, his hands not drawn: the engine's clasp is not measured right)
      else { f1HandR(api, null, null, 0); if (api.handPose) api.handPose('pray', 0); if (api.handsRoot) api.handsRoot.visible = false; }
    }
    /* THE LIDS: two near-black bands from the top and the bottom of the picture closing to a sliver at its middle, and a faint
       warm glow between them as they close (the lids lit from the city through them): laid in front of the lens, drawn last
       and over everything, never to full black */
    const lidMat1 = new THREE.MeshBasicMaterial({ color: 0x060403, transparent: true, opacity: 0, depthWrite: false, depthTest: false }); mats.push(lidMat1);
    const lidGlowMat1 = new THREE.MeshBasicMaterial({ color: 0x2c140a, transparent: true, opacity: 0, depthWrite: false, depthTest: false }); mats.push(lidGlowMat1);
    const lidTop1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lidMat1), lidBot1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lidMat1), lidGlow1 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lidGlowMat1);
    for (const q of [lidTop1, lidBot1, lidGlow1]) { q.renderOrder = 60; q.frustumCulled = false; owned.push(q.geometry); }
    lidGlow1.renderOrder = 59;
    function lidsOff1() { for (const q of [lidTop1, lidBot1, lidGlow1]) if (q.parent) q.parent.remove(q); lidMat1.opacity = 0; lidGlowMat1.opacity = 0; }
    function homeLids1(t, T) {
      /* how far shut, 0 open to 1 a sliver: shutting slowly from T.close over 5 s; open at once at T.open */
      const close = t >= T.close && t < T.open ? smo(c01((t - T.close) / 5.0)) : 0;
      if (close < 0.002) { lidsOff1(); return; }
      if (lidTop1.parent !== camera) { camera.add(lidTop1); camera.add(lidBot1); camera.add(lidGlow1); }
      const d = 0.2, h = Math.tan(camera.fov * Math.PI / 360) * d, w = h * camera.aspect, c = close * 0.985;
      lidTop1.position.set(0, h - h * c / 2, -d); lidTop1.scale.set(w * 2.4, h * c, 1);
      lidBot1.position.set(0, -h + h * c / 2, -d); lidBot1.scale.set(w * 2.4, h * c, 1);
      lidMat1.opacity = 1;
      lidGlow1.position.set(0, 0, -d - 0.002); lidGlow1.scale.set(w * 2.4, h * 2.4, 1); lidGlowMat1.opacity = 0.8 * smo(c01((close - 0.5) / 0.5));
    }
    /* where the play lays him in bed at three o'clock (PLAY.md 2: STATION.night.bed), his eye and his look */
    const LIEAT1 = () => (STATION.night && STATION.night.bed) || { x: HIS.bed.x + 0.2, z: HIS.bed.z, ry: 0.8, y: 0.82, pitch: 0.12 };
    function homeKeys1(T) {
      /* (the corridor walked toward its window: from the lifts' end, west, his door on his left) */
      const c0 = [HX + 1.6, -3.45], c1 = [HIS.door.x + 0.35, -3.25];
      const doorEye = [HIS.door.x + 0.08, EYE, CORR.z1 - 0.62];
      const inEye = [HIS.door.x + 0.15, EYE, LIV.z0 + 0.55];
      const altarEye = [HIS.altar.x + 0.72, EYE, HIS.altar.z - 0.02];
      const tableEye = [HIS.dining.x - 0.95, EYE, HIS.dining.z + 0.45];
      const bedEye = [HIS.bed.x - 0.72, 1.12, HIS.bed.z - 0.62];
      const LB = LIEAT1(), lieEye = [LB.x, LB.y, LB.z];
      const ceil = [LB.x - 1.2, FLAT.ceil, LB.z + 0.05];
      const clk = [HIS.clock.x, HIS.clock.y + 0.04, HIS.clock.z];
      /* (R103: the shower's lens, under the rain head: up into it, then bowed to the back wall's foot) */
      const [shx, shy, shz] = SHOWER.head;
      const shA = [shx - 0.02, 1.6, shz + 0.24], shUp = [shx, shy, shz - 0.02], shA2 = [shx - 0.03, 1.59, shz + 0.25], shUp2 = [shx + 0.02, shy - 0.06, shz - 0.04];
      const shB = [shx - 0.03, 1.5, shz + 0.27], shDn = [shx - 0.05, 0.85, SHOWER.z0 + 0.02], shB2 = [shx - 0.03, 1.49, shz + 0.26], shDn2 = [shx - 0.08, 0.72, SHOWER.z0 + 0.02];
      /* (27 Nov, measured: every walk at a walk's pace, a metre a second, and every turn of his head inside 90 degrees a
         second; the first build ran the eye 2.1 m through a 107 degree turn in 0.6 s into the room, 3.4 m from the altar to
         the table in 2 s looking at the floor, and whipped his look 225 degrees a second as he woke) */
      const clkAt = [clk[0], clk[1] + 0.03, clk[2]];
      const playAt = [lieEye[0] - 2 * Math.sin(LB.ry) * Math.cos(LB.pitch), lieEye[1] + 2 * Math.sin(LB.pitch), lieEye[2] - 2 * Math.cos(LB.ry) * Math.cos(LB.pitch)];
      const reader = [HIS.door.x + 0.42, 1.12, LIV.z0];
      return [
        /* the corridor: his eyes at a walk toward the window at its end, the city in it; turning left to his door as he
           comes to it, to the keycard's reader beside it */
        { t: 0, name: 'corr', eye: [c0[0], EYE, c0[1]], at: [CORR.x0, 1.45, c0[1] + 0.1], fp: 60, fd: 52, flow: true, turn: true },
        { t: 1.6, name: 'corr', eye: [HX + 0.05, EYE, -3.42], at: [CORR.x0, 1.45, -3.32], fp: 60, fd: 52, flow: true, turn: true },
        { t: 3.2, name: 'corr', eye: [HX - 1.6, EYE, -3.36], at: [CORR.x0, 1.43, -3.26], fp: 60, fd: 52, flow: true, turn: true },
        { t: 4.6, name: 'corr', eye: [HX - 3.0, EYE, -3.3], at: [CORR.x0, 1.43, -3.24], fp: 60, fd: 52, flow: true, turn: true },
        { t: 5.69, name: 'corr', eye: [HIS.door.x + 0.22, EYE, -3.25], at: [CORR.x0, 1.43, -3.24], fp: 60, fd: 52, flow: true, turn: true, stop: true },
        { t: 5.7, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52, flow: true, turn: true, stop: true },
        { t: T.card + 0.3, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52, flow: true, turn: true, stop: true },
        /* the door opens on his dark flat, the city glowing through the glass across the room */
        { t: T.door + 0.6, name: 'door', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52, flow: true, turn: true, stop: true },
        /* in, at a walk, and to his altar on the left wall (the turn to it laid along the last metre and a half) */
        { t: T.walkIn, name: 'in', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52, flow: true, stop: true },
        { t: T.walkIn + 1.4, name: 'in', eye: [HIS.door.x + 0.13, EYE, LIV.z0 + 0.65], at: [HIS.door.x - 0.1, 1.3, 1.6], fp: 58, fd: 50, flow: true },
        { t: T.walkIn + 2.5, name: 'in', eye: [HIS.door.x + 0.2, EYE, -0.6], at: [HIS.altar.x - 0.1, 1.2, 0.45], fp: 54, fd: 46, flow: true },
        { t: T.altar, name: 'altar', eye: altarEye, at: [HIS.altar.x + 0.1, HIS.altar.top + 0.15, HIS.altar.z - 0.05], fp: 50, fd: 42, flow: true, stop: true },
        { t: T.setb + 0.5, name: 'altar', eye: altarEye, at: [HIS.altar.x + 0.12, HIS.altar.top + 0.1, HIS.altar.z - 0.08], fp: 50, fd: 42 },
        { t: T.palms + 1.6, name: 'altar', eye: altarEye, at: [HIS.altar.x + 0.1, HIS.altar.top + 0.2, HIS.altar.z], fp: 50, fd: 42 },
        { t: T.table0 - 0.05, name: 'altar', eye: altarEye, at: [HIS.altar.x + 0.1, HIS.altar.top + 0.22, HIS.altar.z + 0.02], fp: 50, fd: 42 },
        /* (cut) the last steps to the dining table: the phone on its charger */
        { t: T.table0, name: 'table', eye: [HIS.dining.x - 1.45, EYE, HIS.dining.z + 0.55], at: [FILMPLACE.phoneAt.x, FILMPLACE.phoneAt.y + 0.05, FILMPLACE.phoneAt.z], fp: 56, fd: 48, cut: true },
        { t: T.phone, name: 'table', eye: tableEye, at: [FILMPLACE.phoneAt.x, FILMPLACE.phoneAt.y, FILMPLACE.phoneAt.z], fp: 56, fd: 48 },
        { t: T.charge + 1.4, name: 'table', eye: tableEye, at: [FILMPLACE.phoneAt.x + 0.1, FILMPLACE.phoneAt.y + 0.05, FILMPLACE.phoneAt.z], fp: 56, fd: 48 },
        { t: T.bed - 0.05, name: 'table', eye: tableEye, at: [FILMPLACE.phoneAt.x + 0.1, FILMPLACE.phoneAt.y + 0.05, FILMPLACE.phoneAt.z], fp: 56, fd: 48 },
        /* THE SHOWER (R103: "improve the shower scene to actually look like he is taking a shower"): under the water, his eyes
           up into the rain head, the water coming down at him; his head bowing (71 degrees a second at most) to the back wall's
           tiles and the drain, the water falling past his face; the water off; then the bed's edge, looking out at the city */
        { t: T.bed, name: 'shower', eye: shA, at: shUp, fp: 66, fd: 58, cut: true },
        /* (v35.0: his head bows by its angle, over 1.6 s: along the line from the rain head to the floor, close past his eye, most of it went by at 155 degrees a second) */
        { t: T.bed + 1.8, name: 'shower', eye: shA2, at: shUp2, fp: 66, fd: 58, flow: true, turn: true, stop: true },
        { t: T.bed + 3.4, name: 'shower', eye: shB, at: shDn, fp: 64, fd: 56, flow: true, turn: true, stop: true },
        { t: T.sit - 0.05, name: 'shower', eye: shB2, at: shDn2, fp: 64, fd: 56 },
        { t: T.sit, name: 'bed', eye: bedEye, at: [BED.x0 - 1.0, 1.15, 1.4], fp: 66, fd: 58, cut: true },
        { t: T.lie - 0.1, name: 'bed', eye: bedEye, at: [BED.x0 - 1.2, 1.1, 1.5], fp: 66, fd: 58 },
        /* he lies down (eased over 1.5 s): the ceiling, the air-conditioner's light, the bedroom door ajar on the living room */
        { t: T.lie + 1.5, name: 'lie', eye: lieEye, at: ceil, fp: 66, fd: 58 },
        { t: T.clock - 0.05, name: 'lie', eye: lieEye, at: [ceil[0] - 0.3, ceil[1], ceil[2] - 0.05], fp: 66, fd: 58 },
        /* INSERT: the bedside clock, 11:58 */
        { t: T.clock, name: 'clockface', eye: [clk[0] - 0.55, clk[1] + 0.32, clk[2] - 0.45], at: clk, fp: 34, fd: 28, cut: true },
        { t: T.clock + 5.95, name: 'clockface', eye: [clk[0] - 0.52, clk[1] + 0.3, clk[2] - 0.42], at: clk, fp: 32, fd: 27 },
        /* the ceiling in the dark; his eyes close; they open: the ceiling, held in the silence */
        { t: T.clock + 6.0, name: 'lie', eye: lieEye, at: ceil, fp: 66, fd: 58, cut: true },
        { t: T.open + 0.6, name: 'lie', eye: lieEye, at: ceil, fp: 66, fd: 58, flow: true, turn: true, stop: true },
        /* his head turned slowly on the pillow to the bedside clock: 3:00; then back across the ceiling over him and down the
           far side, to the room where the play begins (its own lying view: PLAY.md 2), one unbroken roll of his head */
        { t: T.open + 2.6, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58, flow: true, turn: true, stop: true },
        { t: T.open + 3.7, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58, flow: true, stop: true },
        { t: T.open + 5.3, name: 'wake', eye: lieEye, at: [lieEye[0] + 0.05, FLAT.ceil, lieEye[2] - 0.05], fp: 68, fd: 64, flow: true },
        { t: T.end - 0.05, name: 'play', eye: lieEye, at: playAt, fp: PLAYFOV1, fd: PLAYFOV1, flow: true }
      ];
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE (FILMS.md says
       how each is meant): the shared cast, the stations, the standing Grandmaster Pho (FILMS-2's dawn), the films' things,
       each film's pictures (begin, frame, end), the beds a film asks for, and the helpers c_yfilm2.js may call by name */
    const FILMSAPI = {
      cast,
      station: STATION,
      /* (where a film's last picture hands him back: the phase's own `at`) */
      endAt: (p) => (STATION[p] && STATION[p].at) || null,
      phoStand,
      driver: driver1,
      props: PROPS1,
      films: FILMS1,
      beds: () => (F1.film ? F1.beds : null),
      state: () => ({ film: F1.film, shot: F1.shot, lit: F1.lit, vis: F1.vis, beds: F1.beds, held: F1.held || null }),
      shot: () => F1.shot,
      helpers: { track: f1Track, walk: f1Walk, speak: f1Speak, gaze: f1Gaze, head: f1Head, show: f1Show, vision: f1Vision, look: f1Look, lens: f1Lens,
                 env: f1Env, carry: f1Carry, drop: f1Drop, climb: climbPose, phoRest: phoRest1, phoBag: phoBagOn1, bowlInHands: bowlInHands1,
                 float: f1Float1, floatAt: FLOAT1, phoHands: phoHands1 },
      /* every person the films can show (a probe's: chapter 5's films probe reads `people()`) */
      people: () => ({ pho: cast.pho, grace: cast.grace, marcus: cast.marcus, phoStand, driver: driver1 })
    };
