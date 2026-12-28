    /* ====================================================== THE FILMS (CP9 · §4.0, §4.7, §4.8)
       The opening film, the four endings and the coda they share. Every picture is a function of the film's clock (v19.5's
       law; e3c5's shape): each film below the build holds only its cues and its fades, and one track calls
       films.frame(key, t) here — so a seek, a skip and a slow phone land on the same frame. A person's PLACE is the
       clock's (fPut, fWalk); only his gait and his talk ease on wall time, and he talks while a line of his plays (read off
       the film's own cues). The light follows the shot and is set when it changes. Every person is the cast, never a block
       figure (v21.16); every prop is this chapter's own. */
    const FL = { key: '', lit: '', stings: [], api: null, hand: null, shopOn: false, once: new Set() };
    const DUSK_SKY = new THREE.Vector3();
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), sgk = (t, a, b) => c01((t - a) / (b - a));
    const lp = (a, b, k) => a + (b - a) * k, lp3 = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
    const isNarrow = () => camera.aspect < 1;
    const _ffv = new THREE.Vector3(), _ffv2 = new THREE.Vector3();
    function fLook(name, secs = 0) { if (FL.lit !== name) { FL.lit = name; look(name, secs); } }
    /* a take played ONCE at a moment of the film's clock (v24.5): it was a window of a tenth of a second, and the film's
       clock steps up to half a second a frame — on a slow phone the window was stepped over and the gesture never played
       (Pa Noi's guavas in A, her card in B, her wave in C). Fired on the first frame at or past the moment, once a run,
       and not when a seek lands well past it */
    function onceAt(id, t, at, fn, span = 1.5) { if (t >= at && t < at + span && !FL.once.has(id)) { FL.once.add(id); fn(); } }
    function fLens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    function camAt(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
      camera.rotation.z = roll;
      if (worldOf(p[0]) === 'S' || worldOf(p[0]) === 'R') stockLod();   // (v24.22) the stock's levels for THIS frame's lens, never the last one's (v24.36: the samnak's cabinets too)
    }
    /* where his FACE is, for a lens to frame: the head bone is the skull's base, 9 cm under the eyes, and a shot aimed
       at it put the eyes at the top of a phone's frame and cut them in the cab (CP9, by photograph) */
    function faceOf(P, fb) { const h = headOf(P, null); return h ? [h[0], h[1] + 0.08, h[2]] : fb; }
    /* where a person's head is (his look's target), or a fallback point */
    function headOf(P, fb) { if (P && P.ready && P.head && P.group.visible) { P.head.getWorldPosition(_ffv); return [_ffv.x, _ffv.y, _ffv.z]; } return fb; }
    function handOf(P, re) {
      if (!P || !P.ready || !P.model) return null;
      /* (v24.32: kept per hand — one cached bone answered every hand asked for after the first) */
      const hb = P.handBones || (P.handBones = {});
      if (!hb[re.source]) P.model.traverse(b => { if (b.isBone && re.test(b.name) && !hb[re.source]) hb[re.source] = b; });
      return hb[re.source] ? hb[re.source].getWorldPosition(new THREE.Vector3()) : null;
    }
    /* a person at a mark (a cut), standing or seated */
    function fPut(P, x, z, ry, o = {}) {
      if (!P || !P.ready) return;
      P.walk = null; P.filmWalk = 0; P.sitOff = null; P.group.visible = true;
      P.group.position.set(x, o.y != null ? o.y : (P.o.ground ? P.o.ground(x, z) : P.group.position.y), z);
      if (ry != null) { P.group.rotation.y = ry; P.turnTo = null; }
      if (o.seated != null && P.seated !== !!o.seated) seatNow(P, o.seated);
    }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
    function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
    function pathAt(pts, s) {
      for (let i = 1; i < pts.length; i++) {
        const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        if (s <= d || i === pts.length - 1) { const f = d > 1e-6 ? c01(s / d) : 1; return [lp(pts[i - 1][0], pts[i][0], f), lp(pts[i - 1][1], pts[i][1], f)]; }
        s -= d;
      }
      return pts[0].slice();
    }
    /* a point `d` metres on from arc length `s`, carried straight on past the path's end (v24.5, L5-12: a walk looking 3 m
       ahead along its own path met its look at the path's end, and the view dived 45–84° in the last moments before the cut) */
    function pathAhead(pts, s, d) {
      const L = pathLen(pts); if (s + d <= L) return pathAt(pts, s + d);
      const a = pts[pts.length - 2], b = pts[pts.length - 1], dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz) || 1, over = s + d - L;
      return [b[0] + dx / n * over, b[1] + dz / n * over];
    }
    /* (v24.32) A WALK THE EYE CAN BEAR (Chad, of ending A: "when the camera tracks pong walking out, it is extremely jerky
       and awkward"). Measured on a phone (tools/probes/camtrack.mjs): the eye ran 15 m in six seconds round a path of
       straight legs — 3.8 m/s at its peak, a jog — so close behind Pong that his back filled a phone's frame, its view on
       his head (which bobs with his gait): it turned up to 168° a second, and 74 of its 180 frames changed their turn faster
       than 400°/s². A walk now is a smooth curve through its points (centripetal Catmull-Rom, sampled once at even
       spacing), walked at a man's pace from a standstill (walkS: 1.35 m/s, reached over its first second), with a step's
       bob counted from the ground covered (a step of 0.72 m) and a view on a point that does not bob. Every value a pure
       function of the film's clock (v6.4). */
    function walkCurve(pts, n = 64) {
      const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
      return c.getSpacedPoints(n).map(v => [v.x, v.z]);
    }
    const walkS = (t, t0, v = 1.35, acc = 1.0) => { const u = Math.max(0, t - t0); return u < acc ? v * u * u / (2 * acc) : v * (u - acc / 2); };
    const walkV = (t, t0, v = 1.35, acc = 1.0) => { const u = Math.max(0, t - t0); return u < acc ? v * u / acc : v; };
    /* a person carried along a curve to arc length s at speed v (his heading the curve's, his gait at its speed) */
    function walkOn(P, pts, s, v) {
      if (!P || !P.ready) return;
      const L = pathLen(pts), a = pathAt(pts, Math.min(L, s)), f = pathAhead(pts, s, 0.5), b = pathAt(pts, Math.max(0, s - 0.5));
      P.walk = null; P.sitOff = null; P.group.visible = true;
      if (P.seated || P.sitW > 0) seatNow(P, false);
      P.group.position.set(a[0], P.o.ground ? P.o.ground(a[0], a[1]) : P.group.position.y, a[1]);
      if (v > 0.02 || s > 0.001) { const dx = f[0] - b[0], dz = f[1] - b[1];      // (v35.0: `s`: on the cut's own picture he stood facing the way he had come)
        if (dx * dx + dz * dz > 1e-6) { P.group.rotation.y = Math.atan2(dx, dz); P.turnTo = null; } }
      P.filmWalk = v;
    }
    /* (v24.32) an aim eased from one target to another by its DIRECTION, never by sliding the point: a point slid from a
       near target to a far one turns the view fastest at its near end — ending B's turn from Pa Noi 1.7 m off to the gate
       17 m off peaked at 101°/s and jerked at its start (camtrack). The two directions from the eye, slerped, turn at the
       ease's own rate. Answers a point 10 m out along the eased direction, for camAt */
    const _aeA = new THREE.Vector3(), _aeB = new THREE.Vector3(), _aeQ = new THREE.Quaternion(), _aeK = new THREE.Quaternion();
    function aimEase(eye, a, b, k) {
      _aeA.set(a[0] - eye[0], a[1] - eye[1], a[2] - eye[2]).normalize();
      _aeB.set(b[0] - eye[0], b[1] - eye[1], b[2] - eye[2]).normalize();
      _aeQ.setFromUnitVectors(_aeA, _aeB);
      _aeK.identity().slerp(_aeQ, c01(k));
      _aeA.applyQuaternion(_aeK);
      return [eye[0] + _aeA.x * 10, eye[1] + _aeA.y * 10, eye[2] + _aeA.z * 10];
    }
    /* (v24.32) a turn of the look by its own two angles — the bearing turned the way `side` says (+1 the way the bearing
       grows, −1 the other, 0 the shorter way) and the pitch between — for a turn of about a half circle (a look back
       over the shoulder, a turn round to walk on), where the shorter way round flips as the eye walks and a slerp may go
       over the top. Answers a point 10 m out, for camAt */
    function aimTurn(eye, a, b, k, side = 0) {
      const bA = Math.atan2(a[0] - eye[0], a[2] - eye[2]), bB = Math.atan2(b[0] - eye[0], b[2] - eye[2]);
      const pA = Math.atan2(a[1] - eye[1], Math.hypot(a[0] - eye[0], a[2] - eye[2]));
      const pB = Math.atan2(b[1] - eye[1], Math.hypot(b[0] - eye[0], b[2] - eye[2]));
      let d = angTo(bA, bB);
      if (side > 0 && d < 0) d += Math.PI * 2; else if (side < 0 && d > 0) d -= Math.PI * 2;
      const kk = c01(k), br = bA + d * kk, pt = lp(pA, pB, kk);
      return [eye[0] + Math.sin(br) * Math.cos(pt) * 10, eye[1] + Math.sin(pt) * 10, eye[2] + Math.cos(br) * Math.cos(pt) * 10];
    }
    /* the eye walking a curve: its place at arc length s, the step's bob (once a step, from the ground covered) and the
       stride's sway (once a stride, across the way), both in proportion to the pace; `ground` its floor */
    function walkEye(pts, s, v, ground) {
      const L = pathLen(pts), a = pathAt(pts, Math.min(L, s)), f = pathAhead(pts, s, 0.6);
      const k = Math.min(1, v / 1.35), ph = s / 0.72 * Math.PI * 2;
      const dx = f[0] - a[0], dz = f[1] - a[1], n = Math.hypot(dx, dz) || 1, sway = 0.006 * k * Math.sin(ph / 2);
      return [a[0] - dz / n * sway, ground(a[0], a[1]) + 1.62 + 0.012 * k * (1 - Math.cos(ph)) / 2, a[1] + dx / n * sway];
    }
    /* a person walked along points by the film's clock: his place at t, his heading the path's (eased over half a metre
       either side, so a corner is walked); the gait plays while he moves (peopleTick reads P.filmWalk, his speed) */
    function fWalk(P, pts, t0, t1, t, o = {}) {
      if (!P || !P.ready) return;
      const L = pathLen(pts), k = sgk(t, t0, t1), s = (o.linear ? k : smo(k)) * L;
      const a = pathAt(pts, s), f = pathAt(pts, Math.min(L, s + 0.5)), b = pathAt(pts, Math.max(0, s - 0.5));
      P.walk = null; P.sitOff = null; P.group.visible = true;
      if (P.seated || P.sitW > 0) seatNow(P, false);
      P.group.position.set(a[0], o.y != null ? o.y : (P.o.ground ? P.o.ground(a[0], a[1]) : P.group.position.y), a[1]);
      const moving = t > t0 && t < t1;
      P.filmWalk = moving ? (L / Math.max(0.2, t1 - t0)) * (o.linear ? 1 : 1.3) : 0;
      if (moving) { const dx = f[0] - b[0], dz = f[1] - b[1]; if (dx * dx + dz * dz > 1e-6) { P.group.rotation.y = Math.atan2(dx, dz); P.turnTo = null; } }
      else if (t >= t1 && o.ry != null) P.group.rotation.y = o.ry;
      else if (t <= t0 && o.ry0 != null) P.group.rotation.y = o.ry0;
    }
    /* (v24.37) the mall's passers-by on a film's clock: each walks its line through its shot and is hidden either side of it
       (and in every shot that is not theirs), so a skip, a seek or a replay lands the same corridor */
    const MALL = { open: [['mallA', [[3.4, 4.15], [-3.4, 4.15]], 2.2, 7.4], ['mallB', [[4.0, 6.9], [-6.0, 6.9]], 25.0, 32.6],
                          ['mallA', [[-6.0, 5.6], [4.0, 5.6]], 25.4, 33.0]],
                   coda: [['mallB', [[-3.4, 4.2], [3.4, 4.2]], CODA.k2 + 0.2, CODA.k2 + 4.6]] };
    function mallPass(scene, t) {
      for (const k of ['mallA', 'mallB']) {
        const P = cast[k]; if (!P) continue;
        const row = (MALL[scene] || []).find(rw => rw[0] === k && t >= rw[2] && t <= rw[3]);
        if (!row || !P.ready) { P.group.visible = false; P.filmWalk = 0; continue; }
        fWalk(P, row[1], row[2], row[3], t, { linear: true });
      }
    }
    /* who is speaking a line of the film's at t: his talking take, read off the film's own cues */
    const SPEAKS = { pg: 'pong', fm: 'master', pn: 'noi' };
    function speakerNow(who) {
      const cand = who === 'pong' ? [cast.pongCab, cast.pongR, cast.pong] : who === 'noi' ? [cast.noi, cast.noiR] : [cast[who]];
      for (const P of cand) {
        if (!P || !P.ready) continue;
        let vis = P.group.visible; for (let q = P.group.parent; vis && q && q !== world; q = q.parent) vis = q.visible;
        if (vis) return P;
      }
      return null;
    }
    function fTalk(t) {
      for (const s of FL.stings) {
        const sp = SPEAKS[String(s.kind).slice(0, 2)]; if (!sp || /chant/.test(s.kind)) continue;
        const d = SECS[s.kind]; if (!d || t < s.at || t > s.at + d) continue;
        const P = speakerNow(sp); if (P) P.talkUntil = wallNow() + 0.25;
      }
    }

    /* ---- the films' props: a stock book he carries (the endings' notes), a pen, the guava bag, the master's card, his
       keys; the shop's own book and pen stand on its counter (World S) */
    function mkBook(parent) {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true; parent.add(g);
      const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; g.add(cover);
      const [c, x] = sized(cnv, 1024, 640);
      const t = tex(done(THREE, c, false));
      const pages = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.29), M({ map: t, roughness: 0.85 })); pages.rotation.x = -Math.PI / 2; pages.position.y = 0.0135; g.add(pages);
      return { g, pages, x, t, sig: '', pen: null };
    }
    /* draw a book only when what it shows changes */
    function bookDraw(B, o) {
      const sig = JSON.stringify([o.mode, o.wed == null ? -1 : Math.round(o.wed * 60), o.last || '', o.lastK == null ? -1 : Math.round(o.lastK * 60), o.n || 0]);
      if (sig === B.sig) return B.pen;
      B.sig = sig; B.pen = drawStockPages(B.x, o); B.t.needsUpdate = true;
      return B.pen;
    }
    /* a canvas pixel of a book's pages, in the world */
    function bookPoint(B, px, py) { _ffv2.set((px / 1024 - 0.5) * 0.44, (0.5 - py / 640) * 0.29, 0); B.pages.updateWorldMatrix(true, false); return B.pages.localToWorld(_ffv2.clone()); }
    function mkPen(parent) {
      const pen = new THREE.Group(); pen.visible = false; pen.userData.dyn = true; parent.add(pen);
      const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.14, 8), M({ color: 0x1a2a6a, roughness: 0.3 })); pen.add(b2);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.014, 8), M({ color: 0xc8ccd0, roughness: 0.3, metalness: 0.85 })); tip.position.y = -0.077; tip.rotation.x = Math.PI; pen.add(tip);
      return pen;
    }
    /* the pen held to the page: its nib on `at` (a world point), its body running up and away along `dir` — out of a
       macro's frame toward the hand that holds it, which the frame never shows */
    const _fpu = new THREE.Vector3(0, 1, 0), _fpq = new THREE.Quaternion();
    function penAt(pen, at, dir, lift = 0) {
      const d = _ffv2.set(dir[0], dir[1], dir[2]).normalize();
      _fpq.setFromUnitVectors(_fpu, d); pen.quaternion.copy(_fpq);
      pen.parent.updateWorldMatrix(true, false);
      const w = at.clone().addScaledVector(d, 0.084 + lift);
      pen.position.copy(pen.parent.worldToLocal(w));
      pen.visible = true;
    }
    const fBook = mkBook(world), fPen = mkPen(world);
    /* the shop's book on its counter becomes a drawn one too (the opening's Wednesday, the coda's last line) */
    const sBook = (() => { if (!shop.ledger) return null; const B = mkBook(shop.ledger); B.g.visible = true; B.g.position.y = 0.0005;
      /* turned to read from HIS side of the counter (the film looks down at it over his shoulder; the drawn page's top is
         the book's −z, which faced him), and the first cover and page hidden under the drawn ones (two covers 0.5 mm apart
         fight for the rim) */
      shop.ledger.rotation.y = Math.PI + 0.06;
      for (const ch of shop.ledger.children.slice()) if (ch !== B.g && ch.isMesh) ch.visible = false;
      bookDraw(B, { mode: 'front' }); return B; })();
    /* the guava bag: a white plastic carrier, its handles knotted, green guavas showing through */
    const guava = (() => {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true; world.add(g);
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), M({ color: 0xf2f2ee, roughness: 0.35, transparent: true, opacity: 0.62, depthWrite: false }));
      bag.scale.set(1, 1.15, 0.8); bag.position.y = -0.17; g.add(bag);
      const mG = M({ color: 0x8ab048, roughness: 0.55 });
      for (const [x, y, z] of [[-0.05, -0.22, 0.02], [0.05, -0.21, -0.02], [0.0, -0.13, 0.03], [-0.04, -0.1, -0.03], [0.05, -0.12, 0.02]]) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 9), mG); s.position.set(x, y, z); s.scale.set(1, 1.12, 1); g.add(s); }
      for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12, Math.PI), M({ color: 0xf2f2ee, roughness: 0.4 })); h.position.set(sx * 0.02, -0.03, 0); h.rotation.y = sx * 0.4; g.add(h); }
      return g;
    })();
    /* (v24.32: the master's card — ending B's, given at the door and turned over in the cab — left with them: Chad, "no
       need for the wife to give any business card, and no need to show the card") */
    /* his keys (the coda): a steel ring, three keys, a plain brass fob */
    const keys = (() => {
      const g = new THREE.Group(); g.visible = false; g.userData.dyn = true;
      const mS = M({ color: 0xc8ccd0, roughness: 0.25, metalness: 0.9 }), mB = M({ color: 0xc8a048, roughness: 0.3, metalness: 0.85 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0018, 6, 18), mS); g.add(ring);
      [[0.02, -0.03, 0.3], [-0.006, -0.036, -0.1], [-0.026, -0.028, -0.5]].forEach(([x, y, r]) => {
        const k = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.046, 0.002), mS); k.position.set(x, y, 0); k.rotation.z = r; g.add(k); });
      const fob = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.018, 10), mB); fob.position.set(0.002, -0.022, 0.006); g.add(fob);
      return g;
    })();
    /* (v24.32: ending C's reflection in the glass case — his own dark shape in the coda, a clone of Pong's rig drawn as one
       layer — is gone with the shock it was for: Chad, "No need to have that shadow and no need to have a shocked effect") */
    /* ending C's road: a woman at her stall across from the lane, facing the road (v24.32: no longer turned round as the
       pickup passes, nor looked at — see endC) */
    cast.stall = mkPerson('e4stall', { parent: worldC, x: 44.5, z: 26.55, y: 0.8, ry: 0.12, height: 1.58, sizeTake: 'Idle_7', walk: false,
      posture: 'stand', stand: 'Idle_7', hidden: true, noShadow: true, noMip: true });

    /* a person looking at the lens in a film: the look is the FILM's, so it is on at once (a seek or a skip lands on it —
       CP9, by photograph: a seek arrived before Pong's eased look had turned his head, and he talked to the ceiling) and
       the neck may turn as far as a seated man turns to the person beside him; off, he goes back to what he watched */
    function gaze(P, on, neck = 1.25) {
      if (!P) return;
      if (on) { P.lookAt = camera; P.neck = neck; P.lookHold = true; }
      else if (P.lookAt === camera) { P.lookAt = P.lookHome || null; P.neck = null; }
    }
    /* (v24.5: at the wheel the client sits 91° to Pong's side, past the 72° a gaze may turn — so every look across was
       his neck at its limit, chin up, still 19° short of the lens. A driver glances: 54°, his chest a little, his eyes on
       the road's side of the passenger) */
    const CAB_GLANCE = 0.95;
    const SHELTER_RY = Math.PI + 0.75;                    // Pong on the shelter's bench in ending D, turned 43° toward the client
    /* a thing held in his right hand, in the hands' own pass (kit.hold's place: the palm, noteProp's frame) */
    const PALM = [0.012, -0.052, -0.148], _hhv = new THREE.Vector3();
    function handHold(obj, o = {}) {
      const A = FL.api; if (!A || !A.armR) return;
      if (FL.hand && FL.hand !== obj) { A.armR.remove(FL.hand); FL.hand.visible = false; }
      if (!obj) { FL.hand = null; return; }
      if (obj.parent !== A.armR) { if (obj.parent) obj.parent.remove(obj); A.armR.add(obj); }
      obj.position.set(PALM[0] + (o.dx || 0), PALM[1] + (o.dy || 0), PALM[2] + (o.dz || 0));
      obj.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
      /* a thing he LOOKS AT in his hand faces the lens (the card): its front turned onto the hands' camera, then tipped
         back by `tilt` and turned over by `flip` about its own upright (CP9, measured: held at a fixed turn in the arm's
         frame the card stood EDGE-ON to the lens — its face 87° off the line of sight — in every grip, and no photograph
         of either card shot ever showed it) */
      /* `lens`: placed from the PALM in the lens's own frame (metres: +x right, +y up, −z ahead), so a thing held up out
         of a closed hand stands where the screen needs it whichever grip and depth the hand is at */
      if (o.lens && A.vmCam) {
        A.armR.updateWorldMatrix(true, false); A.vmCam.updateMatrixWorld();
        const pw = A.vmCam.worldToLocal(A.armR.localToWorld(_hhv.set(PALM[0], PALM[1], PALM[2])));
        pw.x += o.lens[0]; pw.y += o.lens[1]; pw.z += o.lens[2];
        obj.position.copy(A.armR.worldToLocal(A.vmCam.localToWorld(pw)));
      }
      /* `screen`: [x, y, depth] — at that point of THIS screen (−1…1 across and up) that many metres from the lens: a
         thing he holds up to read stands where every screen shape sees it, just above the hand that holds it */
      if (o.screen && A.vmCam) {
        A.armR.updateWorldMatrix(true, false); A.vmCam.updateMatrixWorld();
        const [nx, ny, d] = o.screen, th = Math.tan(A.vmCam.fov * Math.PI / 360);
        _hhv.set(nx * d * th * A.vmCam.aspect, ny * d * th, -d);
        obj.position.copy(A.armR.worldToLocal(A.vmCam.localToWorld(_hhv)));
      }
      if (o.face && A.vmCam) {
        A.vmCam.updateMatrixWorld(); obj.lookAt(_hhv.setFromMatrixPosition(A.vmCam.matrixWorld));
        if (o.tilt) obj.rotateX(o.tilt);
        if (o.flip) obj.rotateY(o.flip);
      }
      obj.visible = true; FL.hand = obj;
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true;
    }
    /* a thing held IN A GRIP (the coda's keys; the card's until v24.32): the hand-pose library's closed grip, drawn at exactly k each frame it is wanted
       (a scene's own pose, api.handPose) — the walking hand has its index out, and a card held there read as a pointing
       hand beside a card (CP9, by photograph); `gripOff` writes the walking rest back once */
    function gripOn(p) { const A = FL.api; if (A && A.handPose) { A.handPose('place', 1, { p: p || 0 }); FL.grip = true; } }
    /* (v24.32: the card's grip, CARD_N, left with the card. The keys keep the same grip and its lessons: on a phone the
       place-grip's forearm was a wall of skin across the frame (CP9, by photograph), so the grip goes lower and deeper by
       the pose's own variable and a thing is held up out of the fist at a point of the screen, handHold's `screen`) */
    /* the keys in the same grip (the coda's K2): the ring just over the fist, the keys across the knuckles — chosen of
       four placements photographed on a phone and a desktop (v24.4, #352: higher, they floated clear of the hand; nearer,
       they hid it) */
    const KEYS_N = { p: 1.6, phone: [0.16, -0.54, 0.38], desk: [0.2, -0.44, 0.40], tilt: -0.3 };
    function gripKeys() {
      gripOn(KEYS_N.p);
      return isNarrow() ? KEYS_N.phone : KEYS_N.desk;
    }
    function gripOff() { const A = FL.api; if (FL.grip && A && A.handPose) A.handPose(null, 0); FL.grip = false; }
    function handFree() {
      const A = FL.api;
      gripOff();
      if (FL.hand && A && A.armR) { A.armR.remove(FL.hand); FL.hand.visible = false; world.add(FL.hand); }
      FL.hand = null;
      /* a film shows his hands only while they hold something or make the wai */
      if (A && A.handsRoot && FL.key && !FL.wai) A.handsRoot.visible = false;
    }
    /* THE WAI in a film (A after the pao, D before he speaks and when the master returns it): the clasp risen from under
       the frame to play's own height (k 0 → 1). The arm's pose is kept and given back when it goes down, and the left
       hand put away, so the next thing he holds is held as before. */
    function waiAt(k) {
      const A = FL.api; if (!A || !A.handsPose || !A.armR) return;
      if (k <= 0.001) {
        if (FL.wai) {
          FL.wai = false;
          A.armR.position.copy(FL.waiPos); A.armR.quaternion.copy(FL.waiQ);
          const L = A.prayerArm && A.prayerArm(); if (L) L.visible = false;
          if (A.handsRoot && !FL.hand && FL.key) A.handsRoot.visible = false;
        }
        return;
      }
      if (!FL.wai) { FL.wai = true; FL.waiPos = A.armR.position.clone(); FL.waiQ = A.armR.quaternion.clone(); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.handsPose(0, 0, { y: lp(-0.72, -0.33, smo(k)) });
    }

    /* ---- the pickup on the road, by the film's clock: at (x, z), heading `ry`, on the road's dyke or the lane's slope */
    const PICK_Y = (x, z) => (z >= 17.6 && z <= 24.4) ? 0.8 : (z > 13.5 && z < 17.6 && Math.abs(x) < 3.8) ? (z - 13.5) / 4.1 * 0.8 : 0;
    function pickupAt(x, z, ry) {
      const pk = yard.pickup; if (!pk) return;
      const y = PICK_Y(x, z), fx = -Math.sin(ry), fz = -Math.cos(ry);
      const yF = PICK_Y(x + fx * 1.4, z + fz * 1.4), yB = PICK_Y(x - fx * 1.4, z - fz * 1.4);
      pk.position.set(x, y, z); pk.rotation.set(Math.atan2(yF - yB, 2.8), ry, 0, 'YXZ');
      yard.driving = true; driverSync();
    }
    function pickupHome() { const pk = yard.pickup; if (pk) { pk.position.set(CMP.PICKUP.x, 0, CMP.PICKUP.z); pk.rotation.set(0, 0, 0); } yard.driving = false; driverSync(); }
    /* a drive along a path of (x, z) points, eased in and out between t0 and t1 */
    function driveAt(pts, t0, t1, t, o = {}) {
      const L = pathLen(pts), k = sgk(t, t0, t1), s = (o.linear ? k : o.easeOut ? 1 - (1 - k) * (1 - k) : o.easeIn ? k * k : smo(k)) * L;
      const a = pathAt(pts, s), f = pathAt(pts, Math.min(L, s + 1.2)), b = pathAt(pts, Math.max(0, s - 1.2));
      const ry = Math.atan2(-(f[0] - b[0]), -(f[1] - b[1]));
      pickupAt(a[0], a[1], ry);
      return { x: a[0], z: a[1], ry };
    }
    /* the eye of whoever sits in the passenger seat, and a point ahead of it, in the pickup's own frame */
    function cabEye(lx, ly, lz) {
      /* (v24.32) the pickup is always in WORLD C: while the room's door view holds the yard at DOOR_OFF (the last frame's
         lens was in the room), its eye came out 241 m off, inside the room's world, and the world chosen from it kept the
         yard there — a seek from the room straight into a cab shot held a purple void for the rest of the shot
         (photographed: ending C's road). The yard is handed back first, so a cab shot is a function of the clock alone */
      if (doorView.on) doorWorld(false);
      const pk = yard.pickup; pk.updateWorldMatrix(true, false); return pk.localToWorld(_ffv.set(lx, ly, lz)).toArray();
    }

    /* (v24.21) THE LENS INSIDE A VEHICLE — the pickup's cab and the taxi (Chad: "the field of view of inside the truck and
       taxi both are too small and cannot see much or anything at all, especially on phone"): a portrait phone sees a third
       of a desktop's width at the same vertical lens, so its 60–66° held a slice of windscreen and nothing else; 88° on a
       phone (about 48° across) and 66° on a desktop (about 92° across) hold the windscreen, the road and the man at the
       wheel together */
    const cabLens = () => (isNarrow() ? 88 : 66);
    /* ================================================================= THE OPENING FILM ("The Shutter", §4.0) */
    function openFrame(t) {
      const O = OPEN, S0 = SX;
      const shopAt = (x, y, z) => [S0 + x, y, z];
      if (t < O.o5) {
        /* ---- his shop, World S (v24.22): the shutter going up seen from the corridor INTO the shop, the stock in its
           cases, the counter's display and the altar, his week's sales on the laptop, the message. Chad: "why the view is
           looking outwards at other shops? On phone the field of view sees nothing" — every shot here looks IN, and each
           was framed on a phone's third of a desktop's width */
        cabCtl.show(false);
        mallPass('open', t);                                                           // (v24.37) the mall's people
        const lit = t < 1.6 ? 'SHOPDARK' : 'SHOP';
        fLook(lit, lit === 'SHOP' && t < 6.6 ? 5.0 : 0);
        shop.t1 = 0; shop.u = smo(sgk(t, 1.0, 7.6));                                  // the shutter: going up on its motor
        shop.l1 = 0; shop.ledK = t < 6.3 ? 0.02 : smo(sgk(t, 6.3, 6.8));               // the LEDs: his hand on the switch inside the door
        /* his phone: dark until the message, then lit and buzzing (the buzz read off the film's clock) */
        shop.phoneOn = t >= O.buzz ? wallNow() - (t - O.buzz) : 0; shop.phoneWho = 'pong';
        /* his laptop: asleep until he sits to it, then the week's sales — Wednesday's one sale typed in as the keys go,
           then its day's bar and the week's total take it */
        shop.lapOn = t >= O.o3 - 0.6 ? 1 : 0;
        shop.lapWed = t < O.o3 + 0.6 ? 0 : sgk(t, O.o3 + 0.6, O.o3 + 3.0);
        shop.lapBar = smo(sgk(t, O.o3 + 3.1, O.o3 + 3.8));
        if (sBook) bookDraw(sBook, { mode: 'front' });
        if (t < O.o2) {                                                                  // O1 · THE SHUTTER, from the corridor
          /* in the mall's corridor, facing his unit: the shutter goes up on the dark shop, its banner over it — พระเครื่อง,
             GRAND OPENING — the morning running in under its edge; the lens goes in under it as the lights come on, onto
             the counter, the cases and the altar (a phone holds the shopfront's middle: the shutter and the banner at the
             start, the counter and the altar at the end) */
          const k = smo(sgk(t, 2.0, O.o2)), ka = smo(sgk(t, 4.4, O.o2 - 0.2));
          fLens(isNarrow() ? 64 : 56);
          camAt(lp3(shopAt(0.25, 1.2, 6.4), shopAt(0.1, 1.48, 4.2), k), lp3(shopAt(0.0, 1.55, 3.0), shopAt(0.0, 1.25, -2.0), ka));
        } else if (t < O.o2b) {                                                          // O2 · along the cases, full of stock
          /* along the right-hand case, its glass at x 1.95 from z −0.7 to 2.1, the lens at the height of the board of
             cased amulets with the statues over it and the takruts, Pidta and the meed mor under it (CP9: the aim stays on
             the case the whole way — past its end a phone's frame filled with the bare wall) */
          const k = smo(sgk(t, O.o2, O.o2b)), pz = lp(2.25, 0.35, k);
          fLens(isNarrow() ? 54 : 46);
          camAt(shopAt(lp(1.0, 1.12, k), lp(1.44, 1.38, k), pz), shopAt(1.95, lp(1.36, 1.26, k), pz - 0.7));
        } else if (t < O.o3) {                                                           // the counter's display, then up to the altar
          /* from the customer's side, down through the counter's glass into its red trays of amulets, sliding along them;
             then up past the laptop to the altar behind, the Buddha among his candles and garlands */
          const k = smo(sgk(t, O.o2b, O.o3 - 1.5)), ku = smo(sgk(t, O.o3 - 1.9, O.o3));
          fLens(isNarrow() ? 50 : 42);
          const px = lp(0.95, 0.15, k);
          camAt(lp3(shopAt(px, 1.45, -0.72), shopAt(px - 0.05, 1.62, -0.55), ku), lp3(shopAt(px - 0.04, 0.52, -1.48), shopAt(0.0, 1.68, -3.08), ku));
        } else if (t < O.o3b) {                                                          // O3 · the laptop: the week's sales
          /* over his shoulder from his side of the counter, the screen filling a phone's frame: Monday nothing, Tuesday
             nothing, Wednesday typed in — one takrut set, S$ 95 */
          const k = smo(sgk(t, O.o3, O.o3b));
          fLens(isNarrow() ? 40 : 32);
          camAt(lp3(shopAt(LAP.x + 0.06, 1.44, LAP.z - 0.52), shopAt(LAP.x + 0.03, 1.38, LAP.z - 0.44), k), shopAt(LAP.x - 0.01, 1.14, LAP.z + 0.04));
        } else if (t < O.o4b) {                                                          // the lens lifts off the screen to the empty shop; the phone buzzes
          /* up from the screen to the shop in front of him — the stock lit, the floor empty, nobody — then down to the
             phone on the glass as it buzzes */
          const k = smo(sgk(t, O.o3b, O.o3b + 2.4)), kd = smo(sgk(t, O.buzz + 0.05, O.o4b));
          fLens(lp(lp(isNarrow() ? 40 : 32, isNarrow() ? 62 : 54, k), isNarrow() ? 50 : 42, kd));      // (v35.0: it closes to the message's own lens as the look goes down: it had sprung there on the next cut, 12 degrees from the same eye)
          const p0 = shopAt(LAP.x + 0.03, 1.38, LAP.z - 0.44), p1 = shopAt(0.3, 1.56, -2.25);
          const q0 = shopAt(LAP.x - 0.01, 1.14, LAP.z + 0.04), q1 = shopAt(-1.2, 1.0, 1.2), q2 = shopAt(0.48, 1.06, -1.51);   // the left case and the empty floor by the flowers
          { const eL = lp3(lp3(p0, p1, k), shopAt(0.4, 1.5, -2.04), kd); camAt(eL, aimEase(eL, lp3(q0, q1, k), q2, kd)); }
        } else {                                                                         // O4 · the message
          const k = smo(sgk(t, O.o4b, O.o5));
          fLens(isNarrow() ? 50 : 42);
          camAt(lp3(shopAt(0.4, 1.5, -2.04), shopAt(0.42, 1.42, -1.92), k), shopAt(0.48, 1.06, -1.51));
        }
        return;
      }
      /* ---- the rice country, World C */
      shop.phoneOn = 0; mallPass('', t);
      if (t < O.o6) {
        fLook('ROAD');
        cabCtl.show(false);
        if (t < O.o5b) {
          /* O5 · the huge wide: from behind, the pickup small on the dyke road driving away into the storm wall — which
             stands toward +x in the panorama (its heart at u ≈ 0.5), 27° up at its base. The lens tilts up 9° so the
             paddies are the lower third and the storm the rest (CP9: the first cut looked south on a 15° lens at the
             horizon's sunset band, and no storm was in it) */
          const x = -110 + 6.2 * (t - O.o5), k = sgk(t, O.o5, O.o5b), cx = -130 + 3 * k;
          pickupAt(x, 19.6, -Math.PI / 2);
          fLens(isNarrow() ? 50 : 38);
          const dd = Math.hypot(x + 8 - cx, 6.9);
          camAt([cx, 1.9, 26.5], [x + 8, 1.9 + 0.16 * dd, 19.6]);
        } else {
          /* a tracking shot alongside it from beyond the far row of palms, low: the trunks cross close in front of the
             lens as it keeps pace (CP9: from 9 m without them the pickup filled a phone's frame side-on) */
          const x = -77 + 6.2 * (t - O.o5b);
          pickupAt(x, 19.6, -Math.PI / 2);
          /* a phone sees a third of the width: from 9 m on a 40° lens it held the pickup's tail wheel at its left edge and
             nothing else (CP9, by photograph) — so it stands back to 15 m, on the pickup's middle, and the palms of the far
             row cross between */
          if (isNarrow()) { fLens(54); camAt([x - 0.6, 1.3, 34.4], [x + 0.6, 1.5, 19.6]); }
          else { fLens(32); camAt([x - 1.5, 1.2, 28.6], [x + 3.0, 1.55, 19.6]); }
        }
        return;
      }
      /* ---- O6, O7 · in the pickup: Pong at the wheel; the spirit house; the turn onto the lane; the gate */
      fLook(t < O.o7 ? 'ROAD' : 'YARD0', t < O.o7 ? 0 : 3.0);
      cabCtl.show(true);
      /* Pong is at the wheel (pongCab): the yard's own Pong stands at the pickup's place for play, and would be waiting
         at the gate for himself (CP9, by photograph) — away until the film ends */
      if (cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; }
      cabCtl.drops(t < O.o6 + 1.0 ? 0 : 0.18 + 0.5 * sgk(t, O.o6 + 1.0, O.stop));
      let P;
      if (t < O.o7) P = driveAt([[-52, 19.6], [-1.2, 19.6]], O.o6, O.o7 + 9.0, t, { linear: true });
      else P = driveAt([[-1.2 + 4.86 * 0, 19.6], [-1.2, 19.6], [0.6, 18.6], [1.7, 17.0], [2.0, 15.4], [CMP.PICKUP.x, CMP.PICKUP.z]], O.o7, O.stop, t, { easeOut: true });
      if (t < O.o7) {
        /* along the road: the windscreen; Pong talking; the spirit house sliding past on his side */
        const tk = smo(sgk(t, O.o6 + 3.1, O.o6 + 4.75)) * (1 - smo(sgk(t, O.o6 + 6.3, O.o6 + 7.95)));      // (v35.0: a turn of ninety degrees by its angle, over the time a head takes; slid from point to point it went round at 220 degrees a second)
        fLens(cabLens());
        /* the turn to Pong lands on his face (his head beside the lens, not the windscreen's corner ahead of it — CP9) */
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);                                     // (a glance across at him on "brother")
        const road = cabEye(-0.36, 1.45, -3.0), face = tk > 0 ? faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)) : road;
        { const eC = cabEye(...CAB_EYE); camAt(eC, aimEase(eC, road, face, tk)); }
      } else {
        /* up the lane and stopped: the look goes through the gate's opening to the yard (CP9: straight ahead, the
           right-hand post stood in the middle of a phone's frame for the last five seconds) */
        fLens(cabLens());
        /* and he LEANS IN to look (CP9, by photograph: turned 11° to the gate from his seat, the A-pillar beside him stood
           7° left of a phone's centre, a black bar across the gate for five seconds; leaned 0.38 m forward and 0.12 m in,
           it is 23° off his line — out of a phone's ±16.7° and at a desktop's edge, where a pillar belongs) */
        const lk = smo(sgk(t, O.o7 + 2.0, O.o7 + 5.0));
        camAt(lp3(cabEye(...CAB_EYE), cabEye(-0.30, 1.51, -0.36), lk), lp3(cabEye(-0.28, 1.43, -3.0), cabEye(-1.25, 1.43, -4.0), lk));
      }
      /* (v24.13) the yard's dog: asleep under the sala's eave until the pickup is pulling up, then its head comes up, toward
         the pickup — the plan's O7, "a dog lifting its head", in the look through the gate */
      { const up = t < O.o7 ? 0 : smo(sgk(t, O.o7 + 4.6, O.o7 + 6.0)); dogScene({ up, look: up }); }
      void P;
    }

