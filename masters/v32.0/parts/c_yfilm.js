    /* ================================================================ THE FILMS' PICTURES (masters/v32.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (the plan's 4.6): EVERY SHOT IS HIS EYES, but one: the three seconds from above, through the
       leaves, down at Ryan's upturned face (THE TURN). A shot is a track of keys (each key's eye, its aim and its lens for a
       phone, fp, and a desk, fd), eased between keys; a key marked `cut` is jumped to. LAW 1: no frame of any film looks
       into the tree's branches, and its top edge stays under them (measured before it ships: the plan's 13 and 17).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THIS IS THE TRACKER'S M1 SKELETON: every film runs its whole clock with every line in its place, on plain held shots.
       Their direction (the long takes, the torch up the stair, the walk out at a walker's pace, the water) is M7's */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    const P3 = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, tk) {
      if (!P) return;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = tk || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    function lineF(order, s, dir, t, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) { return; } const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); });
    }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* (`post`, laid on the lens AFTER the track has written it; `onEnd`, what the film gives back as it ends; a look may be
       a function of the film's clock) */
    /* ================================================================ A WALKER'S BOB IN EVERY FILM (R104, 16 Dec 2026, Chad: "For
       all the cutscenes where the camera view shows the player walking, instead of a straight camera glide, it should have
       natural bobbing effect to show the walking effect ... Find all instances of player walking in cutscene, and update all of
       them to have the natural bobbing."). Every film of the chapter runs its lens through stubFilm, so the bob is laid HERE,
       once, after the track has placed the eye: wherever his eye travels over the ground between two keys at a walker's height
       and a walker's speed, it rises and falls with each step and sways a little side to side with each stride, as the way back's
       game walks him (c_zgame.js rgPose: 0.022 m a step of 0.74 m, 0.012 m a stride), with a breath of roll and nod. A push or a
       crane is no walk: a move slower than a stroll, or with the eye off a standing man's height, gets none. The distance walked
       is read from the keys at the film's own moment (the eyes they name, eased as the track eases them), so a seek, a skip and
       a slow phone land on the same picture (v6.4); a film that walks him itself between still keys (ending A's played walk,
       wkBob) is not bobbed twice */
    const FBOB = { step: 0.74, up: 0.022, side: 0.012, roll: 0.005, nod: 0.004, slow: 0.45, full: 1.0 };
    /* (R104's measure, build 112: A WALK'S OWN PACE. The walks to Ryan were eased end to end by one smooth curve, which runs half as
       fast again as its mean through its middle: 8 m in 4.3 s went through 2.8 m/s under a walker's bob, a scurry of quick little
       steps (tools/probes/filmpace.mjs BOB=1; ending B's walk round him reached 4.7 m/s). A person walking gets up to his pace in
       about half a second, keeps it, and slows over about three quarters of one. walkProf: at the film's moment t of a walk from
       t0 to t1, the share of the way covered (u), the speed as a share of the cruise (v), and the cruise's own rate (vm: shares of
       the way a second), a pure function of the clock (v6.4)) */
    function walkProf(t, t0, t1, ta = 0.55, td = 0.75) {
      const D = Math.max(1e-3, t1 - t0), a = Math.min(ta, D * 0.35), d = Math.min(td, D * 0.4), vm = 1 / (D - a / 2 - d / 2), x = t - t0;
      if (x <= 0) return { u: 0, v: 0, vm };
      if (x >= D) return { u: 1, v: 0, vm };
      if (x < a) return { u: vm * x * x / (2 * a), v: x / a, vm };
      if (x > D - d) { const r = D - x; return { u: 1 - vm * r * r / (2 * d), v: r / d, vm }; }
      return { u: vm * (a / 2 + (x - a)), v: 1, vm };
    }
    /* (the film's moment, for an eye that walks by walkProf: stubFilm sets it before its keys are read) */
    let FT54 = 0;
    /* a walk along the road from s0 to s1 (its side d0 to d1) between t0 and t1, at a walker's own pace: the eye as a function,
       its .walk read by filmWalk for the bob, its .s the road place now */
    function roadWalk(s0, s1, d0, d1, t0, t1, o = {}) {
      const P0 = roadPos(s0, d0), P1 = roadPos(s1, d1), dist = Math.max(1e-3, Math.hypot(P1[0] - P0[0], P1[1] - P0[1]));
      const w = { t0, t1, ta: o.ta, td: o.td, dist, hx: (P1[0] - P0[0]) / dist, hz: (P1[1] - P0[1]) / dist };
      const uNow = () => walkProf(FT54, t0, t1, w.ta, w.td).u;
      const eye = () => { const u = uNow(), [x, z] = roadPos(lp(s0, s1, u), lp(d0, d1, u)); return [x, o.y != null ? o.y : EYE, z]; };
      eye.walk = w; eye.s = () => lp(s0, s1, uNow());
      return eye;
    }
    function filmWalk(t, K) {
      let S = 0, k = 0, hx = 0, hz = 0;
      for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1];
        /* (an eye that walks by walkProf: both its keys name it; its distance and pace are its own) */
        const w = A.eye && A.eye.walk;
        if (w && B.eye && B.eye.walk === w) {
          if (t <= w.t0) break;
          const P = walkProf(t, w.t0, w.t1, w.ta, w.td); S += w.dist * P.u;
          if (t < w.t1) { k = c01((w.dist * P.vm * P.v - FBOB.slow) / (FBOB.full - FBOB.slow)); hx = w.hx; hz = w.hz; break; }
          continue; }
        if (B.cut || !A.eye || !B.eye || B.t <= A.t) continue;
        const ea = f1v(A.eye), eb = f1v(B.eye); if (!ea || !eb) continue;
        const dx = eb[0] - ea[0], dz = eb[2] - ea[2], d = Math.hypot(dx, dz), dur = B.t - A.t;
        if (d < 0.05 || ea[1] < EYE - 0.35 || eb[1] < EYE - 0.35 || ea[1] > EYE + 0.35 || eb[1] > EYE + 0.35 || d / dur < FBOB.slow) continue;
        if (t <= A.t) break;
        const x0 = c01((t - A.t) / dur), u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);
        S += d * u;
        if (t < B.t) { const du = B.ease === 'in' ? 2 * x0 : B.ease === 'lin' ? 1 : 6 * x0 * (1 - x0), v = d * du / dur;
          k = c01((v - FBOB.slow) / (FBOB.full - FBOB.slow)); hx = dx / d; hz = dz / d; break; } }
      return { S, k, hx, hz };
    }
    function filmBob(t, K) {
      const W = filmWalk(t, K); if (W.k < 0.001) return;
      const ph = W.S / FBOB.step * 2 * Math.PI, half = ph / 2;
      yaw.position.y += Math.sin(ph) * FBOB.up * W.k;
      yaw.position.x += W.hz * Math.sin(half) * FBOB.side * W.k; yaw.position.z += -W.hx * Math.sin(half) * FBOB.side * W.k;
      camera.rotation.z += Math.sin(half) * FBOB.roll * W.k; pitch.rotation.x += Math.sin(ph + 0.6) * FBOB.nod * W.k;
      camera.updateMatrixWorld(true);
    }
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); folOff(); },
        frame(t) {
          FT54 = t;
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          /* (R104: a walker's bob wherever the keys walk his eye) */
          filmBob(t, keys);
          if (post) post(t);
          f1Levels();
        },
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); if (onEnd) onEnd(); }
      };
    }
    const headOf = (st, y = 1.5) => [st.x, y, st.z];

    /* ================================================================ F0 · AFTER DINNER (the plan's 8; its clock OP54 is
       z_tail.js's): black, the hawker centre's noise; the picture comes up on his eyes: nine people in a loose ring on the
       pavement under the tube lights, the stalls behind them. ONE LONG TAKE: his eyes go from speaker to speaker as a
       person's would. Ryan half a step outside the ring, looking past the car park at the dark line of trees. At its end
       his eyes turn from the light to the road */
    const RING = (() => {
      const c = roadPos(RS.ring, 0), me = roadPos(RS.ring + 2.9, 0.3), a0 = Math.atan2(c[0] - me[0], c[1] - me[1]);
      const order = ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'], at = {};
      order.forEach((n, i) => { const a = a0 - 1.75 + 3.5 * i / (order.length - 1), r = n === 'ryan' ? 2.95 : 2.15 + (i % 2) * 0.3;
        const x = c[0] + Math.sin(a) * r, z = c[1] + Math.cos(a) * r;
        at[n] = { x, z, ry: n === 'ryan' ? faceIn(RS.ring) - 0.5 : Math.atan2(c[0] - x, c[1] - z) }; });
      return { c, me, at, order };
    })();
    const WHO_KEY = { ry: 'ryan', js: 'jason', ly: 'lily', ds: 'desmond', bn: 'benny', rs: 'rose', ml: 'meiling' };
    /* A SPEAKER'S OWN TAKE ON HIS LINE (v11.4: a character who speaks plays his talking take on the line's own start, finishes
       the line, then goes back to rest). (Build 79's opening, played in real time: nine people stood through the whole after-
       dinner talk in the same still idle, each line said by a body that did not move; the speakers' arms held out like
       mannequins.) Eased in over a third of a second as his line begins, out as it ends, on his role's own talking take;
       everyone else at rest. `said`: the film's lines (SAID.<film>) */
    function talkOf(n, T, said, t) {
      const R = cast[n] && cast[n].takes54; if (!R || !R.talk) return null;
      let best = null;
      for (const key of said) { if (T[key] == null || !LINES[key] || WHO_KEY[LINES[key][0]] !== n) continue; const a = T[key], b = a + (SECS[key] || 2.5);
        if (t >= a - 0.4 && t <= b + 0.5) { const k = smo(c01((t - a + 0.35) / 0.35)) * smo(c01((b + 0.45 - t) / 0.45)); if (!best || k > best.k) best = { k, t2: Math.max(0, t - a + 0.35) }; } }
      return best && best.k > 0.01 ? { take: R.talk, k: best.k, t2: best.t2 } : null;
    }
    function standTalkF(P, x, z, ry, t, T, said, tr) {
      if (!P) return; const n = P.name54, tk = n ? talkOf(n, T, said, tr != null ? tr : t) : null;
      if (!tk || !P.acts || !P.acts[tk.take]) { standF(P, x, z, ry, t); return; }
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const rest = (P.rest && P.rest.take) || 'Idle_3'; if (!P.acts[rest]) return;
      const d2 = P.acts[tk.take].getClip().duration;
      pose(P, rest, t, true, tk.take, tk.k, tk.t2 % d2);
    }
    /* ================================================================ WHO EACH ONE TALKS TO (R112, 17 Dec 2026, Chad: "In the
       chapter intro cutscene, when the devotees talk one by one talking to each other, it will be better if the characters turn
       slightly to face the person that they are talking about, then slightly turn back to face the camera when they are done
       with their lines, but ease the speed so it looks more natural."). In the ring each one who speaks turns a little toward
       the one the line is said to (RING_TO: Rose to Uncle Benny, Auntie Lily to Ryan, Desmond to Jason; 'me' is his eyes, the
       camera): the body a share of the way (RTURN.body, never past RTURN.cap), turned about its own hips so nobody slides on the
       spot; the head the rest of the way within a neck's reach (lookNow, the films' own look, laid after the pose and undone by
       the next: v11.5). Eased in from just before the line (RTURN.lead) and back after it (RTURN.tail) to where each stood,
       facing the ring's middle, which is his eyes; the head a little ahead of the body, as a person's is. Two turns of one
       person close together glide from the one to the other with no return between (RTURN.glide). And where Jason says
       "Auntie, Brother is here what.", the plan's own direction (its 8: "they all look at him", written and never built) is
       built by the same turn: the ring, a little staggered, looks at him from Jason's "Brother" until Desmond gives in; Ryan
       keeps to the trees, as the plan has him. A pure function of the film's clock (v6.4): a seek, a skip and a slow phone land
       on one picture */
    const RING_TO = { bn54o1: 'rose', rs54o1: 'benny', ly54o1: 'ryan', ry54o1: 'lily', ly54o2: 'me', js54o1: 'me', ml54o1: 'jason', js54o2: 'meiling',
                      ds54o1: 'jason', js54o3: 'desmond', ly54o3: 'jason', js54o4: 'lily', ds54o2: 'me', ly54o4: 'ryan', ry54o2: 'lily' };
    /* (the numbers: the body a share of the way, never past cap; the head the rest within reach (radians); each turn begins
       `lead` s before the line and goes back `tail` s after it; no turn of the face faster than faceRate, nor of the body
       than bodyRate, degrees a second at its quickest, and none quicker than its least seconds (minH, minB, minOut): measured
       on build 120's first cut, a head swung from him to Ryan in a tenth of a second and the quickest turns ran at 160 to
       210 degrees a second; "ease the speed so it looks more natural") */
    const RTURN = { body: 0.4, cap: 0.55, reach: 0.6, lead: 0.45, tail: 0.4, glide: 0.7, look: 0.8, faceRate: 110, bodyRate: 50, minH: 1.0, minB: 1.1, minOut: 1.2,
                    stag: [0, 0.25, 0.1, 0, 0.35, 0.05, 0.2, 0.3, 0.15] };
    const rtEase = (x) => x * x * x * (x * (x * 6 - 15) + 10), rtD = (a) => Math.atan2(Math.sin(a), Math.cos(a)), rtDeg = 180 / Math.PI;
    /* where a turn looks: his eyes, or a face in the ring */
    const rtPt = (to) => to === 'me' ? [RING.me[0], EYE, RING.me[1]] : [RING.at[to].x, 1.55, RING.at[to].z];
    /* a look's direction against where n stood (rel), the body's share of it, and where the face ends up (body and head) */
    const rtRel = (n, yaw) => rtD(yaw - RING.at[n].ry);
    const rtBody = (rel) => Math.max(-RTURN.cap, Math.min(RTURN.cap, rel * RTURN.body));
    const rtFace = (rel) => { const b = rtBody(rel); return b + Math.max(-RTURN.reach, Math.min(RTURN.reach, rel - b)); };
    /* each one's turns as keys { t, to } (to null: back to rest): each line an interval, the latest begun one ruling while it
       runs; a return followed within RTURN.glide by a new turn is dropped. Made once a clock */
    const RT_AIMS = new WeakMap();
    function ringAims(T) {
      if (RT_AIMS.has(T)) return RT_AIMS.get(T);
      const I = {}; for (const n of RING.order) I[n] = [];
      for (const key of SAID.open) { const to = RING_TO[key]; if (T[key] == null || !to || !LINES[key]) continue; const w = WHO_KEY[LINES[key][0]];
        if (w && I[w]) I[w].push({ a: T[key] - RTURN.lead, b: T[key] + (SECS[key] || 2.5) + RTURN.tail, to }); }
      if (T.js54o4 != null && T.ds54o2 != null) { const a = T.js54o4 + RTURN.look, b = T.ds54o2 + (SECS.ds54o2 || 2.5) + RTURN.tail;
        RING.order.forEach((n, i) => { if (n !== 'ryan') I[n].push({ a: a + RTURN.stag[i], b: b + RTURN.stag[i] * 1.4, to: 'me' }); }); }
      const A = {};
      for (const n of RING.order) { const L = I[n], ts = [...new Set(L.flatMap(e => [e.a, e.b]))].sort((x, y) => x - y), K = [];
        let cur = null;
        for (const t of ts) { let best = null; for (const e of L) if (e.a <= t && t < e.b && (!best || e.a > best.a)) best = e;
          const to = best ? best.to : null; if (to !== cur) { K.push({ t, to }); cur = to; } }
        A[n] = K.filter((e, i) => !(e.to == null && K[i + 1] && K[i + 1].to != null && K[i + 1].t - e.t < RTURN.glide)); }
      RT_AIMS.set(T, A); return A;
    }
    /* n's turn at the film's moment t: { body: the turn laid on the body, k: how far the head looks, tp: where }. What moves is
       THE FACE'S OWN DIRECTION round where n stands (`face`, against where n stood: body and head together, never past the
       neck's reach of the body), never the point looked at: a point moved on a straight line from him to Ryan passes in front
       of Auntie Lily, and her head swung 58 degrees in a tenth of a second (build 120's first cut); its direction swept 139
       degrees for a face that turns 92, and ran at 161 degrees a second (its second cut). Each turn's seconds come from how
       far the face and the body go (faceRate, bodyRate), so a long turn is slower, never snappier */
    function ringTurn(n, t, T) {
      const K = ringAims(T)[n]; if (!K || !K.length || t < K[0].t) return null;
      const q = RING.at[n]; let body = 0, k = 0, face = 0, dist = 2, y = 1.55;
      for (let i = 0; i < K.length; i++) { const e = K[i]; if (t < e.t) break;
        const x = Math.min(t, i + 1 < K.length ? K[i + 1].t : t) - e.t, look = k > 0.002;
        if (e.to != null) { const g = rtPt(e.to), rel = rtRel(n, Math.atan2(g[0] - q.x, g[2] - q.z)), gd = Math.hypot(g[0] - q.x, g[2] - q.z);
          const fT = rtFace(rel), bT = rtBody(rel), f0 = look ? face : 0;
          const dH = Math.max(RTURN.minH, 1.875 * Math.abs(fT - f0) * rtDeg / RTURN.faceRate), dB = Math.max(RTURN.minB, 1.875 * Math.abs(bT - body) * rtDeg / RTURN.bodyRate);
          const uH = c01(x / dH), uP = rtEase(uH);
          if (look) { face = lp(face, fT, uP); dist = lp(dist, gd, uP); y = lp(y, g[1], uP); } else { face = fT; dist = gd; y = g[1]; }
          body = lp(body, bT, rtEase(c01(x / dB))); k = lp(k, 1, uH); }
        else { const dH = Math.max(RTURN.minOut, 1.875 * Math.abs(face) * k * rtDeg / RTURN.faceRate), dB = Math.max(RTURN.minOut, 1.875 * Math.abs(body) * rtDeg / RTURN.bodyRate);
          body = lp(body, 0, rtEase(c01(x / dB))); k = lp(k, 0, c01(x / dH)); } }
      const a = q.ry + face;
      return { body, k, tp: [q.x + Math.sin(a) * dist, y, q.z + Math.cos(a) * dist] };
    }
    /* the body turned by dB about its own hips, not the spot it was put on (a take holds the hips off it) */
    const _rtA = new THREE.Vector3(), _rtB = new THREE.Vector3(), _rtQ = new THREE.Quaternion();
    /* THE HEAD TURNS, IT DOES NOT NOD: the look's point is set at the height the face already looks along (its take's own
       nod kept), so the head only turns. Aimed at a face's height, it lifted Auntie Lily's chin to the sky as she turned to
       Ryan (build 120's first cut): her talking take looks down as she speaks, and the look brought it level and past */
    function lookLevel(P, tp, k) {
      if (!P.head || !P.headRest) return;
      P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_rtA); P.head.getWorldQuaternion(_rtQ);
      _rtB.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_rtQ);
      const dh = Math.hypot(tp[0] - _rtA.x, tp[2] - _rtA.z), fh = Math.max(1e-3, Math.hypot(_rtB.x, _rtB.z));
      lookNow(P, [tp[0], _rtA.y + _rtB.y / fh * dh, tp[2]], k, RTURN.reach, 0);
    }
    function pivotHips(P, ry, dB) {
      if (!P.hips) return; const g = P.group;
      g.rotation.y = ry; P.hips.getWorldPosition(_rtA);
      g.rotation.y = ry + dB; P.hips.getWorldPosition(_rtB);
      g.position.x += _rtA.x - _rtB.x; g.position.z += _rtA.z - _rtB.z; g.updateWorldMatrix(true, true);
    }
    function ringF(t, T) { for (const n of RING.order) { const q = RING.at[n];
        if (T) { const P = cast[n], tw = ringTurn(n, t, T), dB = tw ? tw.body : 0;
          standTalkF(P, q.x, q.z, q.ry + dB, t + RING.order.indexOf(n) * 0.41, T, SAID.open, t);
          if (tw && P && P.ready) { if (Math.abs(dB) > 1e-4) pivotHips(P, q.ry, dB); if (tw.k > 0.002 && tw.tp) lookLevel(P, tw.tp, tw.k); } }
        else standF(cast[n], q.x, q.z, q.ry, t + RING.order.indexOf(n) * 0.41); } }
    function picOpen(T) {
      const eye = [RING.me[0], EYE, RING.me[1]], mid = [RING.c[0], 1.45, RING.c[1]];
      const keys = [keyAt(0, 'ring', eye, mid, { cut: true, fp: 66, fd: 56 })];
      /* his eyes to whoever speaks, a third of a second into their line; back to the ring's middle for his own */
      for (const n of SAID.open) { if (T[n] == null) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'ring'), eye, w ? headOf(RING.at[w]) : mid, { fp: 64, fd: 54 })); }
      keys.push(keyAt(T.turn, 'ring', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));
      keys.push(keyAt(T.road, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58 }));
      keys.push(keyAt(T.end, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 70, fd: 60 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); });
    }

    /* ================================================================ F1 · THE FENCE (the plan's 8; its clock FN54 is
       z_tail.js's): his eyes: the foot of a long stair; his torch goes up it, step by step, along its one rusted rail, to a
       fence across the top of the slope, a blue board that answers the light, and above it a white wall with the words
       CHANGI HOSPITAL and a window with no glass. Then round to the group at the stair's foot, lit by their own phones.
       One slow take. Play takes it at the stair's foot, turned back toward the village */
    const FENCE = (() => {
      const order = ['jason', 'rose', 'benny', 'meiling', 'lily', 'desmond', 'ryan', 'ravi', 'mala'], at = {};
      const spots = [[-3.2, 1.3], [-4.6, 0.2], [-4.0, 2.0], [-2.4, -0.2], [-5.6, 1.2], [-6.6, 0.3], [-6.2, 2.1], [-7.6, 1.1], [-8.2, 0.0]];
      order.forEach((n, i) => { const [x, z] = roadPos(RS.stair + spots[i][0], spots[i][1]), top = roadPos(RS.stair, XS.left - 6);
        at[n] = { x, z, ry: Math.atan2(top[0] - x, top[1] - z) }; });
      return { at, order };
    })();
    function fenceF(t) { for (const n of FENCE.order) { const q = FENCE.at[n]; standF(cast[n], q.x, q.z, q.ry, t + FENCE.order.indexOf(n) * 0.43); } }
    function picFence(T) {
      const eye = P3(RS.stair - 1.4, -0.5, EYE), dA = XS.left - 0.6, dB = XS.left - 0.4 - HILLTOP.run;
      const foot = P3(RS.stair, dA, 0.5), top = P3(RS.stair, dB + 0.4, HILLTOP.rise + 1.2), wall = P3(RS.stair - HILLTOP.blk, dB - 7, HILLTOP.rise + 5.5);
      const grp = P3(RS.stair - 4.6, 1.0, 1.4), A = stationAt(STATION.fence.at);
      const keys = [
        keyAt(0, 'stair', eye, foot, { cut: true, fp: 62, fd: 52 }),
        keyAt(T.top, 'stair', eye, top, { fp: 56, fd: 46 }),
        keyAt(T.wall, 'wall', eye, wall, { fp: 56, fd: 46 }),
        keyAt(T.group, 'group', eye, grp, { fp: 64, fd: 54 })
      ];
      for (const n of SAID.fence) { if (T[n] == null || T[n] < T.group || (T.back != null && T[n] >= T.back)) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'group'), eye, w ? headOf(FENCE.at[w]) : grp, { fp: 62, fd: 52 })); }
      /* (R101) THE PREMONITION, his own: from the group he looks back at the buildings alone ("Something made me look back"),
         his sight opens on them at T.vision and the red smoke stands along every edge of them; on "From the ground to the roof"
         his eyes go down to the main block's foot and climb it to the ridge; on "Too many of them to count" they open out
         over all three blocks; at T.home his sight shuts and he turns to the road (the 'hand' key) */
      const PA = premAims(eye);
      if (T.back != null && PA) {
        const L6 = T.zv54f6 != null ? T.zv54f6 : T.vision + 1.2;
        keys.push(keyAt(T.back, 'group', eye, grp, { fp: 62, fd: 52 }));
        keys.push(keyAt(T.back + 2.4, 'the buildings', eye, PA.mid, { fp: 60, fd: 52 }));
        keys.push(keyAt(T.vision + 0.6, 'the buildings', eye, PA.mid, { fp: 58, fd: 50 }));
        keys.push(keyAt(L6 + 2.0, 'the foot', eye, PA.base, { fp: 58, fd: 50 }));
        keys.push(keyAt(L6 + 3.9, 'the roof', eye, PA.roof, { fp: 54, fd: 47 }));
        keys.push(keyAt(T.home, 'all of it', eye, PA.all, { fp: 64, fd: PA.fdAll }));
      }
      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('fence', keys, [[0, 'HILL']], (t) => { fenceF(t); }, PA ? (t) => premF(t, T, PA.VR) : null, premOff);
    }
    /* (R101) where his eyes go on the buildings, from their outline (b_yhill.js HILL54.sil: the main block's points first, then
       the wing's, then the slab's): the main block's middle, its foot and its ridge; the middle of all three, as his eye sees
       them (the middle of the angles they span), and the desktop lens that holds all three with a margin; VR the wave's reach
       (the furthest point and four metres) */
    function premAims(eye) {
      const S = HILL54.sil; if (!S || !S.length) return null;
      const nM = HILL54.silMain || S.length, M = S.slice(0, nM);
      const mx = M.reduce((a, p) => a + p[0], 0) / M.length, mz = M.reduce((a, p) => a + p[2], 0) / M.length;
      const ys = M.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const yaw = (p) => Math.atan2(p[0] - eye[0], p[2] - eye[2]), pit = (p) => Math.atan2(p[1] - eye[1], Math.hypot(p[0] - eye[0], p[2] - eye[2]));
      const y0w = yaw([mx, 0, mz]), wrap = (a) => { while (a - y0w > Math.PI) a -= 2 * Math.PI; while (a - y0w < -Math.PI) a += 2 * Math.PI; return a; };
      const Y = S.map(p => wrap(yaw(p))), Pt = S.map(pit);
      const yA = (Math.min(...Y) + Math.max(...Y)) / 2, pA = (Math.min(...Pt) + Math.max(...Pt)) / 2, H = Math.max(...Y) - Math.min(...Y), V = Math.max(...Pt) - Math.min(...Pt);
      const at = (yw, pt, d) => [eye[0] + Math.sin(yw) * Math.cos(pt) * d, eye[1] + Math.sin(pt) * d, eye[2] + Math.cos(yw) * Math.cos(pt) * d];
      const deg = 180 / Math.PI, fdAll = Math.max(40, Math.min(74, Math.max(V * 1.3 * deg, 2 * Math.atan(Math.tan(H * 0.56) / 1.78) * deg)));
      const VR = Math.max(...S.map(p => Math.hypot(p[0] - eye[0], p[1] - eye[1], p[2] - eye[2]))) + 4;
      return { mid: [mx, (y0 + y1) / 2, mz], base: [mx, y0 + (y1 - y0) * 0.15, mz], roof: [mx, y1, mz], all: at(yA, pA, 50), fdAll, VR, H: H * deg, V: V * deg };
    }
    /* his sight held open on the buildings by the film's clock (episode 4 chapter 4's visionAt): out from his eyes over 1.6 s
       from T.vision (the engine's own curve), wide until T.home, back over 0.9 s; the red smoke (c_zsight.js PREM) laid on it.
       Before T.vision nothing of it is touched, so the film up to there is the film it was; the end gives his sight back */
    const PRM = { held: false };
    function premF(t, T, VR) {
      if (!kit || !kit.vision || T.vision == null || T.home == null) return;
      if (t < T.vision - 0.05 && !PRM.held) return;
      PRM.held = true;
      const t0 = T.vision, t1 = T.home, out = 1.6, back = 0.9, cu = (u) => 0.30 * u + 0.70 * u * u * u;
      const r = t < t0 ? 0 : t < t0 + out ? VR * cu((t - t0) / out) : t < t1 ? VR : t < t1 + back ? VR * cu(1 - (t - t1) / back) : 0;
      kit.vision({ r, moving: r > 0 && (t < t0 + out || t >= t1) });
      premFrame54(t, r, 1);
    }
    function premOff() { if (PRM.held && kit && kit.vision) kit.vision(null); PRM.held = false; premFrame54(0, 0, 0); }

    /* ================================================================ F2 · THE TURN (the plan's 8; its clock TN54 is
       z_tail.js's): his eyes turn back down the path. Ryan stands alone at the lamp's edge, his face lifted, lit orange down
       one side. Ahead, the torch pools on the road stop moving, one by one. The chant stops. THE ONLY CUT OF THE SCENE: from
       above, through leaves, straight down at Ryan's upturned face, small, looking into the lens. Three seconds. Back to his
       eyes. Play takes it there, the question open */
    const TURNAT = (() => { const A = stationAt(STATION.turn.at), [rx, rz] = roadPos(STATION.turn.ryan.s, STATION.turn.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
      return { A, ryan: { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) } }; })();
    function turnF(t) {
      lineF(LINE.back.filter(n => n !== 'ryan'), STATION.turn.line.s, STATION.turn.line.dir, t);
      standF(cast.ryan, TURNAT.ryan.x, TURNAT.ryan.z, TURNAT.ryan.ry, t);
    }
    function picTurn(T) {
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const ahead = P3(STATION.turn.line.s - 3, 0.2, 1.3);
      const keys = [
        keyAt(0, 'ahead', eye, ahead, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.look, 'ryan', eye, rface, { fp: 56, fd: 46 }),
        keyAt(T.above - 0.01, 'ryan', eye, rface, { fp: 52, fd: 42 }),
        /* the one cut: from above, through the leaves, straight down at his face (the limb's height, a little off the
           plumb line so his face is seen and not the top of his head) */
        keyAt(T.above, 'above', [R.x + 0.5, 6.4, R.z + 0.9], rface, { cut: true, fp: 38, fd: 30 }),
        keyAt(T.back - 0.01, 'above', [R.x + 0.45, 6.2, R.z + 0.85], rface, { fp: 36, fd: 28 }),
        keyAt(T.back, 'ryan', eye, rface, { cut: true, fp: 54, fd: 44 }),
        keyAt(T.end, 'hand', eye, rface, { fp: 72, fd: 72 })
      ];
      return stubFilm('turn', keys, [[0, 'TREE']], (t) => { turnF(t); });
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       are y_endings.js's): each a run of held places by its clock's marks, the people where the story has them:
       under the tree (his eyes on Ryan), the walk out, the village's lights, the next morning at his door, the altar, the
       balcony, the door again. In every ending his eyes stay off the tree and the frame's top edge stays under its
       branches. THE M1 SKELETON: one picture-maker for the four; M7 gives each its own (CP7.5 to CP7.8) */
    /* (the morning's places and shots: c_ymorning.js, from his flat's own measures, CP5.5) */
    const END_AT_DOOR = { A: ['lily', 'ryan'], B: ['lily', 'ryan', 'rose'], C: ['lily', 'ryan'], D: ['lily', 'ryan', 'meiling', 'rose', 'benny'] };
    /* ================================================================ ENDING A'S WALK OUT, PLAYED (15 Dec 2026, the tracker's M7:
       9.3.4's last beat). He walks back to Ryan (one take at a brisk walk, his eyes on the back of Ryan's head and the hair on
       his shoulders), says "Ryan. Look at me. Walk.", and Ryan turns his face from the tree to him. Then THE FILM'S CLOCK WAITS
       at @hold (the engine's eventWait, a `yield`: held anywhere, it fills) while he walks Ryan out from under the tree with
       his eyes on the path. Its first share turns him from Ryan to the road and draws the hair up off Ryan's shoulders; Ryan
       comes to his side and walks with him. THE SHARE WALKED NEVER GOES BACK: let go and the walk stops (its bar drains), his
       eyes come up and are pulled round over his shoulder toward the tree, a red edge closes in and her laugh comes at his ear,
       Sanity paid while they are up; held again, his eyes go down and the walk goes on. If he never holds at all, Desmond comes
       back for them after 28 s and the walk goes on slowly by itself (nothing soft-locks: v7.4). The hold's state is play's
       (the event's frames); every other frame of the film is its clock's */
    /* (its own name: the world's WK is the tree's two model keys, b_world.js; a WK here shadowed it inside build() and the
       road could not place the tree: 'Cannot access WK before initialization', build 63 to 66) */
    const WLK = {};
    const WLKP = { s0: RS.ryan - 1.0, d0: -0.15, s1: RS.lampA - 0.6, d1: 0.25, turn: 0.08, fill: 10, led: 28, ledV: 0.45, pay: 2.2, payMax: 16, go: 4.3 };
    function wkReset() { Object.assign(WLK, { pos: 0, up: 0, pull: 0, held: false, pressed: false, dist: 0, rDist: 0, rMove: 0, wall: 0, t0: 0, led: 0, paid: 0, owe: 0,
                                             upSaid: false, laughed: false, hairOff: 0, done: false, ft: 0, T: null }); }
    wkReset();
    /* the share of the hold that is walking (its first share is the turn), and where he and Ryan are on the footway */
    const wkU = () => c01((WLK.pos - WLKP.turn) / (1 - WLKP.turn));
    const wkS = () => WLKP.s0 + (WLKP.s1 - WLKP.s0) * wkU();
    function wkBob(dist, k) { const ph = dist / 0.65 * Math.PI; return [Math.sin(ph * 0.5) * 0.012 * k, Math.abs(Math.sin(ph)) * 0.026 * k - 0.013 * k]; }
    function wkEye() {
      const u = wkU(), s = wkS(), d = lp(WLKP.d0, WLKP.d1, smo(u)), [x, z] = roadPos(s, d), [bx, by] = wkBob(WLK.dist, WLK.rMove);
      const h = faceOut(s) + Math.PI / 2;
      return [x + Math.sin(h) * bx, EYE + by, z + Math.cos(h) * bx];
    }
    function wkAt() {
      const E = wkEye(), R = TURNAT.ryan, s = wkS(), [px, pz] = roadPos(s - 2.3, lp(WLKP.d0, WLKP.d1, smo(wkU())));
      /* the two looks as horizontal angle and pitch (never a point between them: they face opposite ways) */
      const fx = R.x - E[0], fy = 1.45 - E[1], fz = R.z - E[2], wx = px - E[0], wy = 0.15 - E[1], wz = pz - E[2];
      const hF = Math.atan2(fx, fz), pF = Math.atan2(fy, Math.hypot(fx, fz)), hW = Math.atan2(wx, wz), pW = Math.atan2(wy, Math.hypot(wx, wz));
      const tk = smo(c01(WLK.pos / WLKP.turn));
      /* (he turns away from the tree on his own left side, always the same way round) */
      let dH = angTo(hF, hW); if (dH < 0) dH += 2 * Math.PI; dH -= 2 * Math.PI * (dH > Math.PI * 1.02 ? 1 : 0);
      let h = hF + dH * tk, p = lp(pF, pW, tk);
      /* up: his eyes to the road ahead; pulled: round over his shoulder toward the tree, as far as a neck turns */
      const [tx, tz] = roadPos(RS.tree, RS.treeD), hT = Math.atan2(tx - E[0], tz - E[2]);
      h += angTo(h, hT) * 0.42 * WLK.pull; p = lp(p, 0.05, WLK.up);
      const cp = Math.cos(p);
      return [E[0] + Math.sin(h) * cp * 3, E[1] + Math.sin(p) * 3, E[2] + Math.cos(h) * cp * 3];
    }
    /* the walk back to him before the hold (the film's own clock). Build 112: begun as Ryan begins "But it's—" (he walks to
       him through it) and ended where it always ended, at a walker's own pace (walkProf): about 1.5 m a second, where one smooth
       curve over 4.3 s had run through 2.8 */
    function goP() { return WLK.T ? walkProf(WLK.ft, WLK.T.ry54A1, WLK.T.go + WLKP.go) : { u: 0, v: 0, vm: 0 }; }
    function goEye() {
      const A = STATION.turn.at, P = goP(), k = P.u, s = lp(A.s, WLKP.s0, k), d = lp(A.d, WLKP.d0, k), [x, z] = roadPos(s, d);
      const run = Math.abs(A.s - s), [bx, by] = wkBob(run, P.v), h = faceIn(s) + Math.PI / 2;
      return [x + Math.sin(h) * bx, EYE + by, z + Math.cos(h) * bx];
    }
    const goAt = () => { const R = TURNAT.ryan; return [R.x, 1.45, R.z]; };
    /* THE HOLD'S FRAME (the event calls it every frame it runs: wall time) */
    function wkHold(k, held) {
      const now = performance.now() / 1000, dt = WLK.wall ? Math.min(0.1, now - WLK.wall) : 0; WLK.wall = now; if (!WLK.t0) WLK.t0 = now;
      if (held && !WLK.pressed) { WLK.pressed = true; sfx54('u54eyesdn', 0.9); }
      if (!WLK.pressed && now - WLK.t0 > WLKP.led) WLK.led = Math.min(1, WLK.led + dt / 1.5);
      const was = WLK.pos, L = WLKP.s0 - WLKP.s1;
      WLK.pos = Math.max(WLK.pos, k);
      if (WLK.led > 0 && !held) WLK.pos = Math.min(1, WLK.pos + dt * WLKP.ledV / L);
      const moved = WLK.pos - was;
      WLK.dist += moved * L; WLK.rDist += moved * L * 1.12;
      WLK.rMove += ((moved > 1e-5 ? 1 : 0) - WLK.rMove) * Math.min(1, dt / 0.25);
      WLK.held = held;
      WLK.hairOff = smo(c01((WLK.pos - 0.02) / 0.22));
      if (was < 0.03 && WLK.pos >= 0.03) sfx54('u54hair', 0.8, 0.2);
      /* his eyes: down while he holds (or is led); up, and pulled round toward the tree, once he lets go of a hold */
      const upTo = (held || WLK.led > 0 || !WLK.pressed) ? 0 : 1;
      WLK.up += (upTo - WLK.up) * Math.min(1, dt / 0.3);
      WLK.pull = upTo ? Math.min(1, WLK.pull + dt / 2.6) : Math.max(0, WLK.pull - dt / 0.6);
      if (WLK.up > 0.5 && !WLK.upSaid) { WLK.upSaid = true; sfx54('u54eyesup', 0.9); }
      if (WLK.up < 0.2 && WLK.upSaid) { WLK.upSaid = false; if (held) sfx54('u54eyesdn', 0.8); }
      if (WLK.pull > 0.55 && !WLK.laughed) { WLK.laughed = true; sfx54('u54plaugh', 0.95, -0.55); }
      if (WLK.pull < 0.08) WLK.laughed = false;
      if (WLK.up > 0.5 && WLK.paid < WLKP.payMax) { WLK.owe += WLKP.pay * dt; while (WLK.owe >= 1 && WLK.paid < WLKP.payMax) { WLK.owe -= 1; WLK.paid += 1; if (kit && kit.award) kit.award('sanity', -1, { minigame: true }); } }
      if (kit && kit.edge) kit.edge({ color: [150, 8, 6], k: Math.min(0.85, 0.5 * WLK.up + 0.4 * WLK.pull), secs: 0.01, cine: true });
      /* led all the way: the walk is done without the event's own bar, so the film is let go of here (after this frame) */
      if (WLK.pos >= 1 && !WLK.done) { WLK.done = true; if (k < 1) Promise.resolve().then(() => { if (kit && kit.abortEvent) kit.abortEvent(); }); }
    }
    /* RYAN THROUGH THE ENDING'S FIRST SCENE: facing the tree, turning to him on "Look at me", then at his side on the walk */
    function wkRyan(t, T) {
      const P = cast.ryan, R = TURNAT.ryan; if (!P) return;
      if (t < T.hold || WLK.pos <= 0) {
        const tk = T.zv54A2 != null ? smo(c01((t - T.zv54A2 - 0.6) / 1.0)) : 0, ry = R.ry + angTo(R.ry, faceOut(RS.ryan)) * tk;
        standF(P, R.x, R.z, ry, t); return;
      }
      const e = smo(c01((WLK.pos - 0.02) / 0.16)), sZ = wkS(), s = lp(RS.ryan, sZ + 0.3, e), d = lp(STATION.turn.ryan.d, -0.95, e), [x, z] = roadPos(s, d);
      const tk = P.takes54 && P.takes54.walk, rest = (P.takes54 && P.takes54.rest) || 'Idle_3', pace = (P.pace && tk && P.pace[tk]) || 1.2;
      P.hidden = false; put(P, x, z, faceOut(s), 0); if (P.ready) P.group.visible = true;
      if (P.acts && tk && P.acts[tk] && P.acts[rest]) pose(P, tk, WLK.rDist / pace, true, rest, 1 - WLK.rMove, t % 4);
      else standF(P, x, z, faceOut(s), t);
    }
    /* (R81/R86, 16 Dec 2026) A PERSON'S GAIT BY A FILM'S CLOCK, a pure function of it (v6.4): `dist` metres covered by t; its own
       walk (run false) or its own run (run true: the run that came with its rig) at the phase that distance gives, each from its
       left heel's strike (c_play.js GAIT54); its rest under it while it sets off (`mv`, 0 standing to 1 moving). A body with no
       run of its own stands as it was */
    function gaitF(P, n, x, z, ry, dist, mv, run, restT, off = 0) {
      if (!P) return;
      const G = gaitOf(n, P); P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      if (!G) { standF(P, x, z, ry, restT); return; }
      const g = run ? G.r : G.w, ph = (dist / (g.pace * g.cyc) + off) % 1, tg = (g.str + ph * g.cyc) % g.dur, nm = run ? 'Running' : 'Walking';
      const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk];
      if (mv >= 0.999 || !R) pose(P, nm, tg, true); else pose(P, nm, tg, true, rk, 1 - mv, restT % R.getClip().duration);
    }
    /* how far one goes by tau seconds after setting off at v, picking up over A seconds and, where `L` is given, easing to a stop
       at L over D seconds (pure; its end the time it arrives) */
    function goneBy(tau, v, A, L, D = 0.8) {
      if (tau <= 0) return 0;
      if (L == null) return tau < A ? v * tau * tau / (2 * A) : v * (tau - A / 2);
      const Tc = Math.max(A + D, (L - v * A / 2 - v * D / 2) / v + A + D);
      if (tau < A) return Math.min(L, v * tau * tau / (2 * A));
      if (tau < Tc - D) return Math.min(L, v * A / 2 + v * (tau - A));
      if (tau < Tc) return Math.max(0, L - v * (Tc - tau) * (Tc - tau) / (2 * D));
      return L;
    }
    /* (R85, 16 Dec 2026, Chad: "There's also one where the player tells everyone just walk back, and the devotees suddenly all
       disappear abruptly in one shot". In ending A's last shot of the road the eight stood a few metres ahead of his eyes; the walk
       out's first shot, from 1.4 m further on and looking the same way, had them hidden: read as one shot, they vanished. Now they do
       what he told them: at "Walk first." they turn and walk back toward the village two by two, ahead of him through both shots,
       their own walk at its own beat, the front of the line off first so nobody closes on the one ahead, until the village's cut
       (v24.12: a change in the world is made on a cut, or where no shot sees it)) */
    function lineWalkF(order, s0, dir, t, t0, v) {
      const nr = Math.ceil(order.length / 2) - 1;
      order.forEach((n, i) => { const P = cast[n]; if (!P) return;
        const row = Math.floor(i / 2), tau = t - t0 - (nr - row) * 0.18 - (i % 2) * 0.07, dist = goneBy(tau, v, 0.8);
        const q0 = lineSpot(i, order.length, s0, dir), q = lineSpot(i, order.length, s0 - dist, dir), [x, z] = roadPos(q.s, q.d);
        const ryW = faceOut(q.s), ry = q0.ry + angTo(q0.ry, ryW) * smo(c01(tau / 0.6));
        gaitF(P, n, x, z, ry, dist, smo(c01(tau / 0.5)), false, t + i * 0.37, i * 0.29); });
    }
    function picEndA(T) {
      wkReset(); WLK.T = T;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const others = LINE.back.filter(n => n !== 'ryan'), dI = others.indexOf('desmond'), jI = others.indexOf('jason');
      const spot = (i) => { const q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return [x, 1.55, z]; };
      const endEye = () => { const [x, z] = roadPos(WLKP.s1, WLKP.d1); return [x, EYE, z]; };
      const ahead = () => P3(WLKP.s1 - 12, 0.2, 1.3);
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.ry54A1, 'ryan', eye0, rface, { fp: 56, fd: 46 }),
        /* the walk back to him: his eyes on the back of Ryan's head and the hair on his shoulders all the way */
        keyAt(T.ry54A1 + 0.02, 'to him', goEye, goAt, { fp: 56, fd: 46 }),
        keyAt(T.go + WLKP.go, 'to him', goEye, goAt, { fp: 60, fd: 50 }),
        /* the hold (the film waits here): the eye and its aim are the walk's own */
        keyAt(T.hold, 'walk him out', wkEye, wkAt, { fp: 60, fd: 50 }),
        keyAt(T.hold + 0.02, 'walk him out', wkEye, wkAt, { fp: 60, fd: 50 }),
        keyAt(T.ds54A1 + 0.35, 'desmond', endEye, spot(dI), { fp: 60, fd: 50 }),
        keyAt(T.js54A1 + 0.3, 'jason', endEye, spot(jI), { fp: 58, fd: 48 }),
        keyAt(T.zv54A3 + 0.2, 'the road', endEye, ahead, { fp: 64, fd: 54 }),
        keyAt(T.walk - 0.01, 'the road', endEye, ahead, { fp: 64, fd: 54 })
      ];
      const rest = picEnd('A', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      const tGo = T.zv54A3 + 0.6, TL = STATION.turn.line;
      return stubFilm('endA', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t < T.walk) { if (t >= tGo) lineWalkF(others, TL.s, TL.dir, t, tGo, 1.35); else lineF(others, TL.s, TL.dir, t); wkRyan(t, T); }
        else if (t < T.village) { lineWalkF(others, TL.s, TL.dir, t, tGo, 1.35); hideF(cast.ryan); morningOff(); }
        else rest.onFrame(t);
      }, (t) => {
        /* the hair: on him until the hold's first share draws it up (a skip or a seek past the hold: gone) */
        hairFilm(t < T.walk, t < T.hold ? 0 : t > T.hold + 0.01 ? 1 : WLK.hairOff, t);
        if (t > T.hold + 0.01 && kit && kit.edge && (WLK.up > 0 || WLK.pull > 0)) { WLK.up = 0; WLK.pull = 0; kit.edge(null); }
      }, () => { hairFilm(false); morningOff(); if (kit && kit.edge) kit.edge(null); });
    }
    /* the hold's event, asked for by y_endings.js at @hold (its words the sheet's: a_head.js W.walk*) */
    function walkAOpts() {
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      return { kind: 'yield', label: W.walkLabel, prompt: W.walkPrompt, brief: finger ? W.walkTouch : W.walkKey, demo: 'press', fill: WLKP.fill, back: 0.35, auto: false,
               at: () => { const s = wkS() - 1.6, [x, z] = roadPos(s, lp(WLKP.d0, WLKP.d1, smo(wkU()))); return { x, y: 0.35, z }; },
               onHold: wkHold };
    }
    function walkADone() { WLK.pos = 1; WLK.up = 0; WLK.pull = 0; WLK.hairOff = 1; if (kit && kit.edge) kit.edge(null); }

    /* A PERSON WALKED BY A FILM'S CLOCK from `a` to `b` (world [x, z]) between t0 and t1, eased at both ends, the walk take's
       time read from the ground covered (P.pace), turned to `ryEnd` over 0.6 s once there; before t0 standing at a facing
       `ry0` (or the way it will walk) */
    function walkF(P, a, b, t0, t1, t, ryEnd, ry0) {
      if (!P) return;
      const k = smo(c01((t - t0) / Math.max(0.1, t1 - t0))), x = lp(a[0], b[0], k), z = lp(a[1], b[1], k), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const hd = Math.atan2(b[0] - a[0], b[1] - a[1]), mv = t > t0 && t < t1 ? Math.min(1, 3 * Math.sin(Math.PI * c01((t - t0) / (t1 - t0)))) : 0;
      let ry = hd;
      if (t <= t0 && ry0 != null) ry = ry0;
      else if (t >= t1 && ryEnd != null) ry = hd + angTo(hd, ryEnd) * smo(c01((t - t1) / 0.6));
      else if (t < t0 + 0.4 && ry0 != null) ry = ry0 + angTo(ry0, hd) * smo(c01((t - t0) / 0.4));
      const tk = P.takes54 && P.takes54.walk, rest = (P.takes54 && P.takes54.rest) || 'Idle_3', pace = (P.pace && tk && P.pace[tk]) || 1.2;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      if (P.acts && tk && P.acts[tk] && P.acts[rest] && mv > 0.001) pose(P, tk, (L * k) / pace, true, rest, 1 - mv, t % 4);
      else if (P.acts && P.acts[rest]) pose(P, rest, t, true);
    }
    /* ================================================================ ENDING B (15 Dec 2026, the tracker's CP7.6; the plan's
       11 B): "Everybody stop. Stay where you are." He goes back fast, round Ryan, and stands between him and the tree, close,
       his eyes on Ryan's upturned face (the tree behind HIM: nothing of it in the frame). The chant comes back, louder; the lens
       closes in on the face; he blows, and the gold goes over Ryan's face; the hair is drawn up off him; Ryan's eyes come down
       to him: "...Brother?" Behind Ryan, all through it, the eight have been coming back along the path, slowly. His eyes go
       past Ryan: they stand round the two of them, under its edge, watching. One face tips up. Then another. Their questions,
       one after another, each looked at; the ring with its faces up; then his eyes go to the ground: "Don't look up." */
    const BST = (() => { const R = TURNAT.ryan, f = [Math.sin(R.ry), Math.cos(R.ry)], p2 = [R.x + f[0] * 0.95, R.z + f[1] * 0.95];
      const p0 = roadPos(STATION.turn.at.s, STATION.turn.at.d), p1 = roadPos(RS.ryan - 1.0, 0.85), c = [2 * p1[0] - (p0[0] + p2[0]) / 2, 2 * p1[1] - (p0[1] + p2[1]) / 2];
      const C = [(R.x + p2[0]) / 2, (R.z + p2[1]) / 2], A = roadPos(STATION.turn.at.s, STATION.turn.at.d), v = [A[0] - C[0], A[1] - C[1]], vl = Math.hypot(v[0], v[1]) || 1;
      const others = LINE.back.filter(n => n !== 'ryan'), ring = {};
      /* the ring: round the two of them on the village side and both sides (never between them and the tree) */
      /* (M9, the taste gate's rows 9 and 13: Jason, Benny, Rose and Mei Ling smile in their resting faces, and the ring's middle
         places face his eyes: Benny stood half the frame across, beaming up into the tree, in "the ring" (endB93 08). The four
         who smile take the ring's two ends, the four whose faces are still its middle) */
      /* (R113: the order since build 120. The ring now stands on one side, from the wide shot's middle (the village side, 0
         degrees: "the ring", the film's own shot toward p0) round to the west; the three nearest that shot's middle and the one
         at its edge are the four whose faces are still, the four who smile at the far west end, out of it) */
      const order = ['lily', 'ravi', 'desmond', 'mala', 'meiling', 'benny', 'rose', 'jason'];
      /* (R55, 15 Dec 2026, his picture: Auntie Rose's place in the ring was behind the bus shelter's perforated back panel and
         she was seen through it, half there. NOBODY STANDS IN THE SHELTER OR BEHIND IT: its whole footprint, and the space
         behind its back panel a person can be seen through, is kept clear; a place in it is moved past the shelter's nearer
         end along the road. The shelter's own place and turn, as b_xroad.js puts it) */
      const [shX, shZ] = roadPos(RS.bus, 1.95), shR = faceIn(RS.bus) - Math.PI / 2, shC = Math.cos(shR), shS = Math.sin(shR);
      /* (R85, 16 Dec 2026, Chad: "devotees clipping through the bus stop". Measured on build 105 (tools/probes/e5c4busclip.mjs, a body
         0.35 m round: R=0.2 had passed it): Lily, Jason and Mei Ling walked to their places straight through the shelter, and three
         of them then stood in the wheeled bin behind its far end, Mei Ling 0.6 m into it (a place moved past the shelter's end landed
         on the bin). The bin is kept clear as the shelter is, and a way to a place past the shelter goes round its end on the footway
         (BST.route)) */
      const toL = (x, z) => { const dx = x - shX, dz = z - shZ; return [dx * shC - dz * shS, dx * shS + dz * shC]; };
      const toW = (lx, lz) => [shX + lx * shC + lz * shS, shZ - lx * shS + lz * shC];
      const [bLx, bLz] = (() => { const [x, z] = roadPos(RS.bus + 3.3, 1.75); return toL(x, z); })(), lzF = (() => { const [x, z] = roadPos(RS.bus, 0.2); return toL(x, z)[1]; })();
      const inShelter = (lx, lz, m) => Math.abs(lx) < 2.15 + m && Math.abs(lz) < 1.2 + m, inBin = (lx, lz, m) => Math.abs(lx - bLx) < 0.55 + m && Math.abs(lz - bLz) < 0.55 + m;
      const blocked = (lx, lz, m) => inShelter(lx, lz, m) || inBin(lx, lz, m);
      const clearOfShelter = (x, z) => { const [lx, lz] = toL(x, z); if (!inShelter(lx, lz, 0.55) && !inBin(lx, lz, 0.45)) return [x, z];
        const cands = [-2.7, 2.7, bLx - 1.0, bLx + 1.0].filter(c => !blocked(c, lz, 0.45)).sort((p, q) => Math.abs(p - lx) - Math.abs(q - lx));
        return toW(cands.length ? cands[0] : (lx < 0 ? -2.7 : bLx + 1.0), lz); };
      /* a way from a to b that never crosses the shelter or the bin: straight if it can, else along the footway round the shelter's
         end (and past the bin) and out to the place */
      const segBlocked = (p, q) => { for (let i = 0; i <= 24; i++) { const u = i / 24, [lx, lz] = toL(lp(p[0], q[0], u), lp(p[1], q[1], u)); if (blocked(lx, lz, 0.35)) return true; } return false; };
      /* (walked until build 119 by the morning's walkPathF, c_ymorning.js; since R113 the eight walk ways of their own (bWalks)
         and segBlocked is the net under them: a way of theirs that meets the shelter or the bin is said in the console) */
      const route = (a, b) => { if (!segBlocked(a, b)) return [a, b]; const [blx] = toL(b[0], b[1]), sg = blx < 0 ? -1 : 1;
        const w1 = toW(sg * 2.75, lzF), out = [a, w1]; if (segBlocked(w1, b)) out.push(toW(sg * Math.max(2.75, Math.abs(bLx) + 0.95), lzF)); out.push(b); return out; };
      /* (R113, 17 Dec 2026, Chad: "For option2 cutscene, when all the devotees walk to under the tree to look up, they walk too fast
         in an awkward and jerky manner, and some of them clip into each other or into the bus stop. Make it more natural and avoid
         clipping." Measured on build 119 (tools/probes/e5c4busclip.mjs PACE=1 PEOPLE=1): the shelter and the bin take the ring's
         whole right side, the places at -105 to -15 degrees; clearOfShelter moved three of them onto one spot past the bin, Jason
         and Mei Ling standing inside each other to the film's end, and Ravi's to 0.7 m from Ryan. THE RING STANDS WHERE THERE IS
         ROOM: from -2 to 117 degrees, 17 apart, in two rows (2.55 m and 3.0 m from its middle), each place about 0.93 m from the
         next; clearOfShelter kept as the net under it) */
      order.forEach((n, i) => { const ang = (-2 + 17 * i) * Math.PI / 180, r = 2.55 + (i % 2) * 0.45, ca = Math.cos(ang), sa = Math.sin(ang);
        const dx = (v[0] * ca - v[1] * sa) / vl, dz = (v[0] * sa + v[1] * ca) / vl, [x, z] = clearOfShelter(C[0] + dx * r, C[1] + dz * r);
        ring[n] = { x, z, ry: Math.atan2(C[0] - x, C[1] - z) }; });
      const tipOrder = ['rose', 'meiling', 'jason', 'benny', 'lily', 'desmond', 'ravi', 'mala'];
      return { p0, c, p2, C, others, ring, tipOrder, route, segBlocked };
    })();
    /* (build 112: his walk round Ryan begun as he says "Everybody stop. Stay where you are." and ended where it always ended, at a
       walker's own pace along the curve by its LENGTH: one smooth curve of the curve's own parameter over 4.6 s had reached 4.7 m/s
       where the curve bends) */
    const BLEN = (() => { const n = 48, L = [0]; let px = BST.p0[0], pz = BST.p0[1];
      for (let i = 1; i <= n; i++) { const k = i / n, u = 1 - k, x = u * u * BST.p0[0] + 2 * u * k * BST.c[0] + k * k * BST.p2[0], z = u * u * BST.p0[1] + 2 * u * k * BST.c[1] + k * k * BST.p2[1];
        L.push(L[i - 1] + Math.hypot(x - px, z - pz)); px = x; pz = z; }
      return L; })();
    function bArcK(f) { const n = BLEN.length - 1, want = c01(f) * BLEN[n]; let i = 1; while (i < n && BLEN[i] < want) i++;
      const a = BLEN[i - 1], b = BLEN[i]; return (i - 1 + (b > a ? (want - a) / (b - a) : 0)) / n; }
    function bGoP(T) { return walkProf(WLK.ft, T.zv54B1 + 0.6, T.go + 4.6); }
    function bGoEye(T) { const P = bGoP(T), k = bArcK(P.u), u = 1 - k, x = u * u * BST.p0[0] + 2 * u * k * BST.c[0] + k * k * BST.p2[0], z = u * u * BST.p0[1] + 2 * u * k * BST.c[1] + k * k * BST.p2[1];
      const [bx, by] = wkBob(P.u * BLEN[BLEN.length - 1], P.v); return [x + bx * 0.6, EYE + by, z + bx * 0.8]; }
    /* ================================================================ THE EIGHT COME TO THE RING (R113, 17 Dec 2026: "they walk
       too fast in an awkward and jerky manner, and some of them clip into each other or into the bus stop"). Measured on build 119:
       each of the eight was eased from its place in the line to the ring by one smooth curve over a fixed time, 9 to 18 m in 6 to
       12 s, so they ran through 2.3 to 4.3 m/s, turned at the corners of their ways at up to 800 degrees a second, and walked
       through one another where their ways crossed. NOW EACH ONE WALKS: a way of its own (B_WAY: out of the line past whoever
       still stands in front, down the road on the side its place is on, in to its place from outside the ring, never across it),
       its corners rounded (bRound), at a walker's pace (B_WAY's v: 1.3 to 1.4 m/s), getting up to it and slowing to a stop as a
       person does (goneBy), its own walk at its own beat (gaitF), turning into the way and, at the ring, round to its middle at
       a person's rate. WHO GOES WHEN: the line peels off from its front, the left file straight down to the ring's near side, the
       four who smile across to the west side behind them and down it, out of the breath's close shot all the way (M9: Jason's
       resting face smiles, endB93 04, and he once walked in behind Ryan through the breath), Rose in time for her line, Mei Ling
       and Jason for theirs; and each start held back by fifths of a second until that one's way keeps 0.8 m from everybody,
       walking or standing, all the way (bWalks).
       A pure function of the film's clock (v6.4): the ways and the starts are worked out once for the clock */
    const B_ORDER = ['desmond', 'rose', 'ravi', 'mala', 'jason', 'benny', 'meiling', 'lily'];
    /* each one's way: `s` steps from its place in the line, `d` from its place in the ring (world metres: the road runs along -z
       here), `v` its walking speed, `base` its first moment, `by` the moment it must stand by (for its line) */
    const B_WAY = {
      desmond: { s: [[-0.65, -6.39]], d: [], v: 1.3, base: (T) => T.go + 0.07 },
      rose: { s: [[-0.91, -0.80], [-0.91, -5.50]], d: [[-0.86, 4.65], [-1.21, 0.95]], v: 1.4, base: (T) => T.go + 0.07, by: (T) => T.ring + 0.45 },
      ravi: { s: [[-0.26, -6.82]], d: [], v: 1.3, base: (T) => T.go + 0.67 },
      mala: { s: [[-0.35, -3.96]], d: [[0.65, 2.97]], v: 1.3, base: (T) => T.go + 1.27 },
      jason: { s: [[-1.05, -1.94]], d: [[-0.20, 7.04], [-1.10, 3.04], [-1.25, 0.84]], v: 1.35, base: (T) => T.go + 1.67, by: (T) => T.js54B1 - 0.4 },
      benny: { s: [[-0.76, -2.70]], d: [[0.12, 5.69], [-0.88, 2.09]], v: 1.3, base: (T) => T.go + 2.27 },
      meiling: { s: [[-0.74, -2.65]], d: [[-0.29, 4.89], [-1.24, 0.94]], v: 1.35, base: (T) => T.go + 2.87, by: (T) => T.ml54B1 - 0.4 },
      lily: { s: [[-0.40, -5.61]], d: [[0.10, 2.64]], v: 1.3, base: (T) => T.go + 3.47 }
    };
    const B_MIN = 0.8, B_UP = 0.8, B_DOWN = 1.0;
    /* a way's corners rounded (each a curve of up to 0.9 m either side of it), with its length so far at each point */
    function bRound(pts) {
      const P = [pts[0]];
      for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
        const r = Math.min(0.9, la * 0.45, lc * 0.45), p = [b[0] + (a[0] - b[0]) * r / la, b[1] + (a[1] - b[1]) * r / la], q = [b[0] + (c[0] - b[0]) * r / lc, b[1] + (c[1] - b[1]) * r / lc];
        for (let k = 0; k <= 8; k++) { const u = k / 8, w = 1 - u; P.push([w * w * p[0] + 2 * w * u * b[0] + u * u * q[0], w * w * p[1] + 2 * w * u * b[1] + u * u * q[1]]); } }
      P.push(pts[pts.length - 1]);
      const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, L };
    }
    function bPt(w, d) { const { P, L } = w.path; d = Math.max(0, Math.min(w.L, d)); let i = 1; while (i < P.length - 1 && L[i] < d) i++;
      const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lp(P[i - 1][0], P[i][0], u), lp(P[i - 1][1], P[i][1], u)]; }
    /* the way's heading at d, read over half a metre of it */
    function bHead(w, d) { const a = bPt(w, Math.max(0, Math.min(w.L - 0.5, d - 0.25))), b = bPt(w, Math.max(0.5, Math.min(w.L, d + 0.25))); return Math.atan2(b[0] - a[0], b[1] - a[1]); }
    const bTc = (w) => Math.max(B_UP + B_DOWN, (w.L - w.v * B_UP / 2 - w.v * B_DOWN / 2) / w.v + B_UP + B_DOWN);
    const bAt = (w, t) => bPt(w, goneBy(t - w.t0, w.v, B_UP, w.L, B_DOWN));
    const BW_CACHE = new WeakMap();
    function bWalks(T) {
      if (BW_CACHE.has(T)) return BW_CACHE.get(T);
      const others = BST.others, stand = {}, done = [], W = {}, tEnd = T.walk != null ? T.walk : T.ring + 12;
      others.forEach((n, i) => { const q0 = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q0.s, q0.d); stand[n] = { S: [x, z], ry0: q0.ry, i }; });
      for (const n of B_ORDER) { const R = B_WAY[n], st = stand[n], q = BST.ring[n]; if (!R || !st || !q) continue;
        const S = st.S, D = [q.x, q.z], pts = [S].concat(R.s.map(o => [S[0] + o[0], S[1] + o[1]]), R.d.map(o => [D[0] + o[0], D[1] + o[1]]), [D]), path = bRound(pts);
        for (let k = 1; k < path.P.length; k++) if (BST.segBlocked(path.P[k - 1], path.P[k])) { console.warn('e5c4 ending B: ' + n + "'s way meets the bus stop"); break; }
        let best = null;
        for (let k = 0; k <= 40; k++) { const w = { n, path, L: path.L[path.L.length - 1], v: R.v, t0: R.base(T) + 0.2 * k, ry0: st.ry0, ryEnd: q.ry, i: st.i }; let worst = 9;
          for (let t = 0; t < tEnd; t += 0.1) { const p = bAt(w, t);
            for (const o of done) { const g = bAt(o, t), dd = Math.hypot(p[0] - g[0], p[1] - g[1]); if (dd < worst) worst = dd; }
            for (const m of others) if (m !== n && !W[m] && stand[m]) { const g = stand[m].S, dd = Math.hypot(p[0] - g[0], p[1] - g[1]); if (dd < worst) worst = dd; } }
          if (!best || worst > best.worst) best = { w, worst }; if (worst >= B_MIN) break; }
        const w = best.w; w.arrive = w.t0 + bTc(w); done.push(w); W[n] = w;
        if (best.worst < B_MIN) console.warn('e5c4 ending B: ' + n + ' comes within ' + best.worst.toFixed(2) + ' m of another');
        if (R.by && w.arrive > R.by(T)) console.warn('e5c4 ending B: ' + n + ' stands at ' + w.arrive.toFixed(1) + ' s, after ' + R.by(T).toFixed(1) + ' s'); }
      BW_CACHE.set(T, W); return W;
    }
    /* one of the eight at the film's moment t on its way (w): standing in the line before it, walking it, then turned to the ring */
    function bWalkF(P, n, w, t) {
      if (!P) return;
      const tau = t - w.t0, Tc = bTc(w), d = goneBy(tau, w.v, B_UP, w.L, B_DOWN), [x, z] = bPt(w, d), hd = bHead(w, d);
      const in0 = bHead(w, 0.3), tIn = Math.max(0.7, 1.875 * Math.abs(angTo(w.ry0, in0)) * 180 / Math.PI / 150), hEnd = bHead(w, w.L), tOut = Math.max(0.8, 1.875 * Math.abs(angTo(hEnd, w.ryEnd)) * 180 / Math.PI / 120);
      let ry;
      if (tau <= 0) ry = w.ry0;
      else if (tau < Tc - 0.3) ry = w.ry0 + angTo(w.ry0, hd) * smo(c01(tau / tIn));
      else ry = hd + angTo(hd, w.ryEnd) * smo(c01((tau - Tc + 0.3) / tOut));
      const mv = tau <= 0 || tau >= Tc ? 0 : Math.min(smo(c01(tau / 0.5)), smo(c01((Tc - tau) / 0.6)));
      gaitF(P, n, x, z, ry, d, mv, false, t, w.i * 0.29);
    }
    const ryanFace = () => { const P = cast.ryan; if (P && P.ready && P.head && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_fvB); return [_fvB.x, _fvB.y + 0.04, _fvB.z]; } const R = TURNAT.ryan; return [R.x, 1.55, R.z]; };
    const _fvB = new THREE.Vector3(), _fvC = new THREE.Vector3();
    const crownPt = () => [CROWN[0].x, CROWN[0].y, CROWN[0].z];
    function picEndB(T) {
      WLK.ft = 0;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z], stand = [BST.p2[0], EYE, BST.p2[1]];
      const head = (n) => { const q = BST.ring[n]; return [q.x, 1.55, q.z]; };
      /* (15 Dec 2026, build 67's pictures: his eyes 'down' looked past Ryan's chest at the path two metres on, Ryan's face cut
         at the eyes by the frame's top: a shot of a man's shirt, not of a man looking down. HIS EYES GO TO THE GROUND AT HIS
         FEET, a pace ahead, toward where Ryan stands: the path, his own shadow's edge, the others' feet) */
      const lowAt = () => { const [x, z] = roadPos(RS.ryan - 2.0, -0.1); return [stand[0] + (x - stand[0]) * 0.35, 0, stand[2] + (z - stand[2]) * 0.35]; };
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(T.zv54B1 + 0.6, 'ryan', eye0, rface, { fp: 56, fd: 46 }),
        keyAt(T.zv54B1 + 0.62, 'round him', () => bGoEye(T), ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.go + 4.6, 'his face', () => bGoEye(T), ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.chant, 'his face', stand, ryanFace, { fp: 54, fd: 45 }),
        keyAt(T.blow, 'his face', stand, ryanFace, { fp: 44, fd: 36 }),
        keyAt(T.ry54B1 + 0.4, 'his face', stand, ryanFace, { fp: 46, fd: 38 }),
        keyAt(T.ring - 0.01, 'his face', stand, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ring + 0.7, 'past him', stand, head('rose'), { fp: 60, fd: 50 }),
        /* (build 72's picture of Rose's line: at 58 degrees Mei Ling, nearer, filled the frame's right half and a bin lid its
           lower left, and the line was hers to look at. Each speaker held in a lens of her own, the others at its edges) */
        keyAt(T.rs54B1 + 0.3, 'rose', stand, head('rose'), { fp: 40, fd: 34 }),
        keyAt(T.ml54B1 + 0.3, 'meiling', stand, head('meiling'), { fp: 40, fd: 34 }),
        keyAt(T.js54B1 + 0.3, 'jason', stand, head('jason'), { fp: 40, fd: 34 }),
        keyAt(T.zv54B3 + 0.4, 'the ring', stand, [BST.C[0] + (BST.p0[0] - BST.C[0]) * 0.18, 1.7, BST.C[1] + (BST.p0[1] - BST.C[1]) * 0.18], { fp: 68, fd: 58 }),
        keyAt(T.zv54B4, 'eyes down', stand, lowAt, { fp: 66, fd: 56 }),
        keyAt(T.walk - 0.01, 'eyes down', stand, lowAt, { fp: 66, fd: 56 })
      ];
      const rest = picEnd('B', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('endB', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t >= T.walk) { rest.onFrame(t); return; }
        /* Ryan: faced to the tree, his face up at it until the breath, then his eyes down to the lens */
        const P = cast.ryan; standF(P, R.x, R.z, R.ry, t);
        if (P && P.ready) { const e = smo(c01((t - T.blow - 0.35) / 0.9)), cp = crownPt(); camera.getWorldPosition(_fvC);
          lookNow(P, [lp(cp[0], _fvC.x, e), lp(cp[1], _fvC.y, e), lp(cp[2], _fvC.z, e)], 1, 0.95, 0); }
        /* the eight: from where they stood by the lamp, back along the path to the ring, at a walker's pace (bWalks: R113); then
           their faces tip up, each once it stands there */
        const BW = bWalks(T);
        BST.others.forEach((n) => { const w = BW[n]; if (!w) return; bWalkF(cast[n], n, w, t);
          const j = BST.tipOrder.indexOf(n), tip = Math.max(T.ring + 0.6 + 0.55 * j, w.arrive + 0.5);
          if (cast[n] && cast[n].ready && t > tip) lookNow(cast[n], crownPt(), smo(c01((t - tip) / 0.8)), 0.95, 0); });
      }, (t) => {
        hairFilm(t < T.walk, c01((t - T.blow - 0.3) / 0.6), t);
        /* the breath: from his mouth to Ryan's face */
        if (t > T.blow - 0.1 && t < T.blow + 1.4) { camera.getWorldPosition(_fvC); const f = ryanFace(); breathFilm(t, T.blow, [_fvC.x + (f[0] - _fvC.x) * 0.12, _fvC.y - 0.12, _fvC.z + (f[2] - _fvC.z) * 0.12], f); }
        else breathFilm(t, -99, [0, 0, 0], [0, 0, 0]);
      }, () => { hairFilm(false); morningOff(); breathFilm(0, -99, [0, 0, 0], [0, 0, 0]); });
    }
    /* ================================================================ ENDING C (15 Dec 2026, the tracker's CP7.7; the plan's
       11 C): he goes up beside Ryan, close, and asks it low: "Ryan. What do you see?" Ryan answers without taking his face off
       the tree. Behind them Jason comes forward along the path, looking up; Lily's "Jason, don't—". "Sitting how?" Ryan's head
       tips over, slowly, too far. Faces tip up along the line. THEN HIS OWN EYES RISE (the one look into the branches any film
       of the chapter makes, and the plan's own: the lowest limb, a fern, a darker place between two limbs; six tenths of a
       second) and he pulls them down, the picture pressing in from its edges. "It's looking at me." "Enough. Stop." Eyes down */
    const CST = (() => { const R = TURNAT.ryan, side = roadPos(RS.ryan - 0.55, 0.62), limb = roadPos(RS.tree - 6.5, RS.treeD + 3.2);
      return { side, limb: [limb[0], 6.6, limb[1]], fern: [limb[0] + 0.4, 6.2, limb[1] + 0.3] }; })();
    function picEndC(T) {
      WLK.ft = 0;
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z], side = [CST.side[0], EYE, CST.side[1]];
      const others = LINE.back.filter(n => n !== 'ryan'), spot = (n) => { const i = others.indexOf(n), q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return { x, z, ry: q.ry, s: q.s, d: q.d }; };
      /* (M9: he comes forward to the same place in front of the line wherever the line puts him (c_cast.js LINE)) */
      const jA = spot('jason'), jB = roadPos(STATION.turn.line.s + 3.2, jA.d * 0.5), lily = spot('lily');
      /* (build 112: up to him from the film's first moment, arriving as he asks "What do you see?", at a walker's own pace: one
         smooth curve over 4.0 s had run through 3.2 m/s) */
      const goEyeC = () => { const P = walkProf(WLK.ft, 0.02, T.go + 4.8), k = P.u, [x0, z0] = [A.x, A.z], x = lp(x0, side[0], k), z = lp(z0, side[2], k), [bx, by] = wkBob(k * 8.4, P.v); return [x + bx, EYE + by, z]; };
      const lowAt = () => { const [x, z] = roadPos(RS.ryan - 2.4, 0.1); return [side[0] + (x - side[0]) * 0.35, 0, side[2] + (z - side[2]) * 0.35]; };   // (his eyes to the ground a pace ahead: picEndB's lowAt)
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        keyAt(0.02, 'up to him', goEyeC, ryanFace, { fp: 56, fd: 46 }),
        keyAt(T.go + 4.8, 'his face', goEyeC, ryanFace, { fp: 52, fd: 44 }),
        keyAt(T.ry54C1 + 0.4, 'his face', side, ryanFace, { fp: 48, fd: 40 }),
        keyAt(T.js54C1 + 0.2, 'jason', side, () => { const P = cast.jason; if (P && P.ready && P.head) { P.head.getWorldPosition(_fvC); return [_fvC.x, _fvC.y, _fvC.z]; } return [jB[0], 1.6, jB[1]]; }, { fp: 58, fd: 48 }),
        keyAt(T.ly54C1 + 0.15, 'lily', side, [lily.x, 1.5, lily.z], { fp: 58, fd: 48 }),
        keyAt(T.zv54C2 + 0.2, 'his face', side, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ry54C2 + 0.5, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        keyAt(T.up, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        /* his eyes rise: the lowest limb, a fern, the dark between two limbs (0.6 s up, a breath held, pulled down) */
        keyAt(T.up + 0.6, 'the branches', side, CST.limb, { fp: 50, fd: 42 }),
        keyAt(T.up + 0.95, 'the branches', side, CST.fern, { fp: 48, fd: 40 }),
        keyAt(T.up + 1.3, 'his face', side, ryanFace, { fp: 46, fd: 38 }),
        keyAt(T.ry54C3 + 0.6, 'his face', side, ryanFace, { fp: 42, fd: 35 }),
        keyAt(T.zv54C3 + 0.3, 'eyes down', side, lowAt, { fp: 62, fd: 52 }),
        keyAt(T.walk - 0.01, 'eyes down', side, lowAt, { fp: 62, fd: 52 })
      ];
      const rest = picEnd('C', T, true);
      for (const K of rest.keys) if (K.t >= T.walk) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      const tipAt = { jason: T.js54C1 - 0.2, meiling: T.ry54C2 + 0.4, rose: T.ry54C2 + 0.9, benny: T.ry54C2 + 1.4, desmond: T.up - 0.2, lily: T.up + 0.3, ravi: T.ry54C2 + 1.9, mala: T.up + 0.1 };
      return stubFilm('endC', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t >= T.walk) { rest.onFrame(t); return; }
        /* Ryan: his face on the tree all through; at "The head is like this" his head tips over, slowly, too far */
        const P = cast.ryan; standF(P, R.x, R.z, R.ry, t);
        if (P && P.ready) { lookNow(P, crownPt(), 1, 0.95, 0);
          const tip = smo(c01((t - T.ry54C2 - 1.6) / 2.4)) * (1 - smo(c01((t - T.zv54C3) / 1.2)));
          if (tip > 0 && P.head) { P.head.rotateZ(0.62 * tip); P.head.updateMatrixWorld(true); } }
        /* the line where it stood; Jason comes forward, looking up; the faces tip up one by one */
        others.forEach((n) => { const q = spot(n);
          if (n === 'jason') walkF(cast.jason, [q.x, q.z], jB, T.js54C1 - 0.4, T.js54C1 + 2.4, t, q.ry, q.ry);
          else standF(cast[n], q.x, q.z, q.ry, t + others.indexOf(n) * 0.41);
          if (cast[n] && cast[n].ready && t > tipAt[n]) lookNow(cast[n], crownPt(), smo(c01((t - tipAt[n]) / 0.9)), 0.95, 0); });
      }, (t) => {
        hairFilm(t < T.walk, c01((t - (T.walk - 1.2)) / 1.0), t);
      }, () => { hairFilm(false); morningOff(); });
    }
    /* ================================================================ ENDING D (15 Dec 2026, the tracker's CP7.8; the plan's
       11 D): "It's a tree. Everybody, torches." He turns to them; ten cold beams go up from their hands, past the top of the
       frame, over his head toward the tree; "See lah. Nothing." Back to Ryan, alone under it: "Why you all cannot see? It's
       right there." ... "It's not sitting anymore." The scream; a phone drops, its beam spinning on the road; they run. He
       goes after them fast, shouting to walk; ahead, in the dark, Uncle Benny goes down hard and Jason stops for him. The
       beams are light drawn as light (cones of a cold white, added to the picture), never a lamp: v9.4 */
    const DBM = { made: false, list: [], lens: [], phone: null, pool: [], puddle: null, long: null, shadow: null };
    function beamsMake() {
      if (DBM.made) return; DBM.made = true;
      /* (48 round, not 18: drawn to the crown, the wide end's facets showed as steps of light across the sky: build 105's pictures) */
      const geo = new THREE.ConeGeometry(0.85, 9, 48, 1, true); geo.translate(0, -4.5, 0); owned.push(geo); DBM.long = geo;
      const short = new THREE.ConeGeometry(0.45, 3.2, 14, 1, true); short.translate(0, -1.6, 0); owned.push(short);
      /* (build 76's picture: a cone of one even colour reads as a flat white wedge with hard edges, ten paper strips across the
         tree. A torch's beam is brightest at the torch and thins along its length, and is faint at its edges, where the eye looks
         through least of it: its light falls off along the cone (its own v, 1 at the torch) and as its surface turns edge-on to
         the eye. Added to the picture, as before) */
      const beamMat = () => { const m = new THREE.ShaderMaterial({ uniforms: { uOp: { value: 0 }, uCol: { value: new THREE.Color(0xdfe9ff) } },
        vertexShader: 'varying float vV; varying vec3 vN; varying vec3 vE; void main() { vV = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vE = normalize(-mv.xyz); vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform float uOp; uniform vec3 uCol; varying float vV; varying vec3 vN; varying vec3 vE; void main() { float u = 1.0 - clamp(vV, 0.0, 1.0); float along = smoothstep(0.0, 0.12, u) * pow(1.0 - u, 1.2); float edge = pow(abs(dot(normalize(vN), normalize(vE))), 1.6); float a = uOp * along * edge; gl_FragColor = vec4(uCol * a, a); }',
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); mats.push(m); return m; };
      for (let i = 0; i < 10; i++) { const m = beamMat();
        const mesh = new THREE.Mesh(i === 9 ? short : geo, m); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 6; world.add(mesh); DBM.list.push(mesh); }
      /* each torch's own lens: the bright point at the hand that holds it, where its beam starts (a torch at night is seen as its
         lens; the hand round it goes unseen in the glare) */
      for (let i = 0; i < 10; i++) { const m = new THREE.SpriteMaterial({ map: glowTex, color: 0xeef4ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        m.toneMapped = false; mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 7; world.add(sp); DBM.lens.push(sp); }
      /* (R86's pictures, 16 Dec 2026: the lens on the tree, its beams had faded to nothing before they reached it: a haze over the
         crown, no tree lit. Each beam is now as long as the way to the crown, and where it meets the leaves its light lies on them, a
         soft pool swaying with it) */
      for (let i = 0; i < 9; i++) { const m = new THREE.SpriteMaterial({ map: glowTex, color: 0xdfe9ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        m.toneMapped = false; mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 6; world.add(sp); DBM.pool.push(sp); }
      /* (the dropped phone's torch: its light lying on the ground beside it, never a cone laid on the grass, which read as a white blade) */
      { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
        const m = new THREE.MeshBasicMaterial({ map: glowTex, color: 0xdfe9ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); m.toneMapped = false; mats.push(m);
        DBM.puddle = new THREE.Mesh(g, m); DBM.puddle.visible = false; DBM.puddle.renderOrder = 6; DBM.puddle.frustumCulled = false; world.add(DBM.puddle); }
      /* (a body down on the ground lies in its own shadow: Uncle Benny, measured 2 mm into the footway after his fall (tools/probes/
         e5c4fall.mjs), still read from in front as laid on the air, his legs up and nothing dark under him. Painted, as a phone casts no
         shadow (v9.3)) */
      { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31);
        gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        const tx = new THREE.CanvasTexture(c); owned.push(tx); const g2 = new THREE.PlaneGeometry(1, 1); g2.rotateX(-Math.PI / 2); owned.push(g2);
        const m2 = new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }); mats.push(m2);
        DBM.shadow = new THREE.Mesh(g2, m2); DBM.shadow.visible = false; DBM.shadow.renderOrder = 2; DBM.shadow.frustumCulled = false; world.add(DBM.shadow); }
    }
    /* (build 78's picture: each beam began 30 cm in front of the chest at shoulder height, so from his eyes it came out of a man's
       ear, a light out of his head. A torch is in a hand: each beam starts at that one's right hand as the take holds it, a
       little past the wrist, where the torch's lens is) */
    const _hR = new THREE.Vector3();
    function handROf(P, q) {
      if (P && P.ready && P.bone && P.group && P.group.visible) {
        if (!P.handR) for (const n in P.bone) if (/^(mixamorig:?)?RightHand$/.test(n)) P.handR = P.bone[n];
        if (P.handR) { P.group.updateWorldMatrix(true, true); P.handR.getWorldPosition(_hR); return [_hR.x, _hR.y - 0.07, _hR.z]; } }
      return [q.x + Math.cos(q.ry) * 0.25, 0.92, q.z - Math.sin(q.ry) * 0.25];
    }
    function lensAt(i, at, op) { const L = DBM.lens[i]; if (!L) return; L.visible = op > 0.002; if (!L.visible) return; L.position.set(at[0], at[1], at[2]); L.scale.setScalar(0.16); L.material.opacity = Math.min(1, op * 9); }
    function poolAt(i, at, op) { const P = DBM.pool[i]; if (!P) return; P.visible = op > 0.002; if (!P.visible) return; P.position.set(at[0], at[1], at[2]); P.scale.setScalar(2.6); P.material.opacity = Math.min(0.3, op * 1.8); }
    const _bmUp = new THREE.Vector3(0, -1, 0), _bmD = new THREE.Vector3();
    function beamAt(mesh, from, to, op) {
      mesh.visible = op > 0.002; if (!mesh.visible) return;
      mesh.position.set(from[0], from[1], from[2]); _bmD.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]).normalize();
      /* (its light falls off along it and at its edges now: build 77's picture, asked three times over, showed nothing at all in
         the dark; at its torch and its middle it is a strong cold light now, fading to nothing at its far end and its edges) */
      mesh.quaternion.setFromUnitVectors(_bmUp, _bmD); mesh.material.uniforms.uOp.value = op * 12;
      /* (a long beam reaches the point it is aimed at: its cone drawn to that length, its spread kept) */
      if (mesh.geometry === DBM.long) { const s = Math.min(2.8, Math.max(0.6, Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]) / 9)), w = Math.min(s, 1.4); mesh.scale.set(w, s, w); }
    }
    function beamsOff() { for (const m of DBM.list) m.visible = false; for (const L of DBM.lens) L.visible = false; for (const P of DBM.pool) P.visible = false; if (DBM.puddle) DBM.puddle.visible = false; }
    function fallShadow(at, ry, op) { const S = DBM.shadow; if (!S) return; S.visible = op > 0.002; if (!S.visible) return; S.position.set(at[0], 0.012, at[1]); S.rotation.set(0, ry, 0); S.scale.set(1.15, 1, 2.05); S.material.opacity = op; }
    /* A FALL SET DOWN ON THE GROUND MOMENT BY MOMENT (R86's pictures, 16 Dec 2026: Uncle Benny, down after his fall, lay a hand's width
       above the footway. The machinery sets a take down by one height for the whole of it (groundTakes: its lowest contact over all its
       moments), and a fall's lowest is somewhere on its way down, so lying still he hung over where that was. Read as a rise from a seat
       is (P.rise, which personSettle reads at the take's own moment): at 25 moments of the take, the lowest of every 40th point of his
       skin, the body set down on it, GROUND_SOLE into the ground. Once a body; nothing of the take touched) */
    function fallCurve(P, name) {
      if (!P || !P.acts || !P.acts[name] || !P.model || !P.mixer || (P.rise && P.rise[name])) return;
      const skins = []; P.model.traverse(o => { if (o.isSkinnedMesh) skins.push(o); }); if (!skins.length) return;
      const A = P.acts[name], d = A.getClip().duration, N = 25, ts = [], off = [], ks = [], v = new THREE.Vector3(), M = new THREE.Matrix4(), I = new THREE.Matrix4();
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
      P.model.position.set(0, 0, 0);
      for (let i = 0; i < N; i++) { const t = Math.min(d - 1e-3, d * i / (N - 1)); A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
        I.copy(P.group.matrixWorld).invert(); let m = Infinity;
        for (const q of skins) { const pos = q.geometry.attributes.position; M.multiplyMatrices(I, q.matrixWorld);
          for (let j = 0; j < pos.count; j += 40) { q.getVertexPosition(j, v); v.applyMatrix4(M); if (v.y < m) m = v.y; } }
        ts.push(t); off.push(m - GROUND_SOLE); ks.push(0); }
      if (off.every(Number.isFinite)) (P.rise = P.rise || {})[name] = { ts, off, k: ks };
    }
    function picEndD(T) {
      WLK.ft = 0; beamsMake();
      const A = TURNAT.A, R = TURNAT.ryan, eye0 = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const others = LINE.back.filter(n => n !== 'ryan'), spot = (n) => { const i = others.indexOf(n), q = lineSpot(i, others.length, STATION.turn.line.s, STATION.turn.line.dir), [x, z] = roadPos(q.s, q.d); return { x, z, ry: q.ry, s: q.s, d: q.d }; };
      const grp = (() => { const [x, z] = roadPos(STATION.turn.line.s - 1.2, 0.1); return [x, 1.45, z]; })(), grpUp = [grp[0], 2.9, grp[2]];
      const head = (n) => { const q = spot(n); return [q.x, 1.55, q.z]; };
      const treeAt = (y) => [CROWN[0].x, y, CROWN[0].z];
      /* (build 112: after them as he shouts "Don't run! Walk!", at a brisk walk, 1.75 m a second, eased to a stop 3.4 m short of
         Uncle Benny: it had sped to 2.6 m/s, dropped to 1.6 in one frame at 2.5 s, and stopped dead where it was clamped) */
      const runL = () => Math.max(0.01, STATION.turn.at.s - (benAt.s + 3.4)), runP = (t) => walkProf(t, T.zv54D2, T.zv54D2 + runL() / 1.75 + 0.65);
      const runS = (t) => STATION.turn.at.s - runL() * runP(t).u;
      const runEye = () => { const s = runS(WLK.ft), [x, z] = roadPos(s, 0.15), u = Math.max(0, WLK.ft - T.zv54D2), [bx, by] = wkBob((STATION.turn.at.s - s) * 1.15, runP(WLK.ft).v), h = faceOut(s) + Math.PI / 2;
        const sh = 0.012 * Math.sin(WLK.ft * 23) * c01(1 - u / 6); return [x + Math.sin(h) * (bx * 1.6 + sh), EYE + by * 1.5, z + Math.cos(h) * (bx * 1.6 + sh)]; };
      /* (as he comes up to where Uncle Benny is down, his eyes go to him and to Jason beside him: R86's pictures) */
      const runAt = () => { const s0 = runS(WLK.ft), k = smo(c01((benAt.s + 7.4 - s0) / 4)), [x, z] = roadPos(lp(s0 - 9, benAt.s + 0.1, k), lp(0.3, (benAt.d + jasAt.d) / 2, k)); return [x, lp(1.2, 0.45, k), z]; };
      const keys = [
        keyAt(0, 'ryan', eye0, rface, { cut: true, fp: 56, fd: 46 }),
        /* (R86, 16 Dec 2026, Chad: "when player asks them to shine torches, there are no torches in their hands. Instead of showing
           the devotees, why not just have the camera look at the trees instead and many rays of light shine at it": the lens stays on
           the tree from his order to the beams' end, the group behind him, their beams coming in from below the frame and laid on
           its limbs and leaves; Jason's and Uncle Benny's words over it, closer each time on the crown where the beams meet) */
        keyAt(T.zv54D1 + 0.35, 'the tree', eye0, treeAt(6.4), { cut: true, fp: 64, fd: 54 }),
        keyAt(T.beams, 'the tree', eye0, treeAt(7.0), { fp: 62, fd: 52 }),
        keyAt(T.beams + 1.6, 'the tree lit', eye0, treeAt(9.0), { fp: 54, fd: 46 }),
        keyAt(T.js54D1 + 0.25, 'the crown', eye0, treeAt(10.0), { fp: 42, fd: 36 }),
        keyAt(T.bn54D1 + 0.25, 'the crown', eye0, treeAt(10.6), { fp: 34, fd: 29 }),
        keyAt(T.ry54D1, 'ryan', eye0, rface, { cut: true, fp: 52, fd: 44 }),
        keyAt(T.ry54D2 + 0.2, 'ryan', eye0, rface, { fp: 46, fd: 38 }),
        keyAt(T.rs54D1 - 0.02, 'ryan', eye0, rface, { fp: 45, fd: 37 }),
        /* (her face alone as she screams, her hands below the frame: R86) */
        keyAt(T.rs54D1, 'rose', eye0, head('rose'), { cut: true, fp: 22, fd: 18 }),
        keyAt(T.zv54D2 - 0.02, 'rose', eye0, head('rose'), { fp: 24, fd: 20 }),
        keyAt(T.zv54D2, 'after them', runEye, runAt, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.village - 0.01, 'after them', runEye, runAt, { fp: 66, fd: 56 })
      ];
      const rest = picEnd('D', T, true);
      for (const K of rest.keys) if (K.t >= T.village) keys.push(K);
      keys.sort((a, b) => a.t - b.t);
      const tRun = T.rs54D1 + 0.35, tFall = T.js54D2 - 0.9;
      /* (R86's pictures, 16 Dec 2026: Uncle Benny vanished on the frame he went down, in plain sight ahead of the lens, and Jason turned
         back to call to the empty road. Where he goes down is worked out once: where his run has him at tFall, in his lane; where he comes
         to rest is his fall's own travel read from its keys (out-p54benny-fall.glb: at its end the hips 0.70 m behind him and 0.49 m to his
         right, 16 cm off the ground), turned with him: he runs facing out, so behind him is up the road (+s) and his right is -d) */
      /* (R88, 16 Dec 2026, Chad: "When they start running back, there should also be some slight stagger and some variations in the speed
         of the run so not everyone is doing it at the same time which looks very unrealistic"): each one sets off on a moment of their
         own (`j` after their row's turn: the front of each column still first) at a speed of their own (`v`, m/s) picking up over a time
         of their own (`A`); in each column the one in front is never slower than the one behind, so nobody closes on anybody. And when
         Uncle Benny goes down ("everyone else should stop and turn to look at uncle benny's direction, no matter where they are, but
         not all at once"): each one sees it a moment of their own after (`r`: Jason, a step behind him, at once; Auntie Rose, out in
         front, last), slows to a stop where they are over `D` and turns to him. ("Have some try to walk back to benny": Ravi, Mei Ling
         and Desmond walk back and stand round him, AROUND54) */
      const RUN54 = { desmond: { v: 3.15, j: 0.12, A: 0.7, r: 0.55, D: 0.9 }, jason: { v: 3.3, j: 0.05, A: 0.55 }, ravi: { v: 3.45, j: 0.2, A: 0.6, r: 0.35, D: 0.8 },
                      benny: { v: 3.4, j: 0, A: 0.65 }, mala: { v: 3.5, j: 0.26, A: 0.6, r: 0.7, D: 0.9 }, meiling: { v: 3.55, j: 0.1, A: 0.5, r: 0.6, D: 0.85 },
                      rose: { v: 3.85, j: 0, A: 0.45, r: 0.95, D: 1.0 }, lily: { v: 3.75, j: 0.18, A: 0.55, r: 0.85, D: 0.95 } };
      const RUN0 = { v: 3.5, j: 0, A: 0.6, r: 0.6, D: 0.9 }, runOf = (n) => RUN54[n] || RUN0;
      const nrB = Math.ceil(others.length / 2) - 1, startOf = (n) => { const i = others.indexOf(n); return tRun + 0.15 * (nrB - Math.floor(i / 2)) + (i % 2) * 0.07 + runOf(n).j; };
      const iB = others.indexOf('benny'), qB = iB >= 0 ? spot('benny') : null, t0B = startOf('benny');
      const sB = qB ? qB.s - goneBy(tFall - t0B, runOf('benny').v, runOf('benny').A) : RS.lampA - 22, dB = !qB ? 0.5 : qB.d < -0.01 ? qB.d - 0.15 : qB.d > 0.01 ? qB.d + 0.25 : 0;
      /* (Jason kneels at his chest, a full step to his side: the first pictures had his feet among Uncle Benny's) */
      const benAt = { s: sB + 0.70, d: dB - 0.49 }, jasAt = { s: benAt.s + 0.45, d: Math.min(1.15, benAt.d + 1.05) }, chestAt = { s: benAt.s + 0.45, d: benAt.d };
      /* (the three who walk back stand where the lens, stopped behind them, sees them all: Ravi and Desmond on his side away from Jason,
         Mala beyond his head; each 1.0 m or more from him, from Jason and from each other; `w` when each sets off after turning. Not Mei
         Ling: her face smiles as it was made, and the shot held on him stood her smiling over a fallen man, the first pictures of R88) */
      const AROUND54 = { ravi: { s: benAt.s - 0.3, d: -0.75, w: 0.25 }, desmond: { s: benAt.s + 0.8, d: -0.85, w: 0.5 }, mala: { s: benAt.s - 1.5, d: -0.45, w: 0.1 } };
      /* (a runner's distance and how much run is still in his legs: from t0 at v, picking up over A, until tR, then slowing to a stop over
         D, never past Lcap; a turn from ry0 to face Uncle Benny's chest over `dur` from tTurn; where his chest is, to look at) */
      const stopRun = (t, t0, v, A, tR, D, Lcap) => { if (t <= t0) return { dist: 0, mv: 0 };
        let dist, mv; if (t < tR) { dist = goneBy(t - t0, v, A); mv = 1; }
        else { const vR = tR - t0 < A ? v * (tR - t0) / A : v, u = Math.min(D, t - tR); dist = goneBy(tR - t0, v, A) + vR * u - vR * u * u / (2 * D); mv = 1 - smo(c01((t - tR) / D)); }
        return { dist: Lcap != null ? Math.min(Lcap, dist) : dist, mv }; };
      const benXZ = roadPos(chestAt.s, chestAt.d), benLook = () => [benXZ[0], 0.45, benXZ[1]];
      const turnTo = (ry0, x, z, t, tTurn, dur) => { const ryB = Math.atan2(benXZ[0] - x, benXZ[1] - z); return ry0 + angTo(ry0, ryB) * smo(c01((t - tTurn) / dur)); };
      const FALL_END = 2.29, KNEEL_UP = 1.45, KNEEL_DOWN = 0.2, jArr = (L, v, A) => Math.max(A + 0.8, (L - v * A / 2 - v * 0.4) / v + A + 0.8);
      return stubFilm('endD', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t >= T.village) { rest.onFrame(t); beamsOff(); fallShadow(null, 0, 0); return; }
        if (t <= tFall) fallShadow(null, 0, 0);
        /* Ryan: his face up at the tree; he runs after the others when they run, faster than they do (his own run, on the
           footway's left, past his eyes on their left: R86) */
        { const P = cast.ryan, G = gaitOf('ryan', P), t0 = tRun + 0.6, sR = STATION.turn.ryan.s, sE = benAt.s - 2.6;
          if (t < t0 || !G) { if (t < t0 || !P) { standF(P, R.x, R.z, R.ry, t); if (P && P.ready) lookNow(P, crownPt(), 1, 0.95, 0); }
                              else walkF(P, [R.x, R.z], roadPos(sE, -0.5), t0, t0 + 7.2, t, faceOut(sE), R.ry); }
          /* (R88: he too stops where he is when Uncle Benny goes down, half a second after, and turns to him) */
          else { const v = 0.9 * G.r.pace, tR = tFall + 0.5, Dr = 0.9, d = lp(STATION.turn.ryan.d, -1.15, smo(c01((t - t0) / 1.4)));
            const st = stopRun(t, t0, v, 0.6, tR, Dr, sR - sE), s = sR - st.dist, [x, z] = roadPos(s, d);
            const ry0 = R.ry + angTo(R.ry, faceOut(s)) * smo(c01((t - t0) / 0.4)), ry = turnTo(ry0, x, z, t, tR + 0.6 * Dr, 0.7);
            gaitF(P, 'ryan', x, z, ry, st.dist, smo(c01((t - t0) / 0.35)) * st.mv, true, t, 0); if (P && P.ready && t > tR + 0.6 * Dr) lookNow(P, benLook(), smo(c01((t - tR - 0.6 * Dr - 0.2) / 0.6)), 0.95, 0); } }
        /* the eight: where they stood; their faces up with the beams; then they RUN (R86, 16 Dec 2026, Chad: "when they run they look
           clumsy and not like real running, and some clip into each other too": each walked a straight line on its walking take played
           up to three times over, across the others' lines). Each runs its own run, a real run for every one of them, in its own column
           of the line as it stood two by two, the front of each column off first so nobody closes on the one ahead, the two columns
           drawing apart; Uncle Benny goes down ahead, out of the light; Jason stops short of him and turns back. R88 (16 Dec 2026,
           Chad: "when uncle benny falls, everyone else should stop and turn to look at uncle benny 's direction, no matter where they
           are, but not all at once, stagger them slightly ... Have some try to walk back to benny too ... When they start running back,
           there should also be some slight stagger and some variations in the speed of the run"): each sets off a little apart from
           the one beside him (RUN54 `j`) at his own speed (3.15 to 3.85 m a second), and each sees him go down at his own moment
           (`r`, 0.35 to 0.95 s after), slows to a stop where he is (`D`), turns to him and looks at him; three walk back to him */
        others.forEach((n, i) => { const q = spot(n), P = cast[n], t0 = startOf(n);
          if (t < t0) { standF(P, q.x, q.z, q.ry, t + i * 0.41); if (P && P.ready && t > T.beams + 0.2 * i) lookNow(P, crownPt(), smo(c01((t - T.beams - 0.2 * i) / 0.7)), 0.95, 0); return; }
          /* (Uncle Benny goes down where his run has him: Meshy's own fall on his own rig (falling_down, library 366), out of his run in a
             fifth of a second, then still on the ground where it leaves him; never taken out of the picture) */
          if (n === 'benny' && t > tFall && P && P.acts && P.acts.Fall_Down) { const [x, z] = roadPos(sB, dB); P.hidden = false; put(P, x, z, faceOut(sB), 0); if (P.ready) { P.group.visible = true; fallCurve(P, 'Fall_Down'); }
            pose(P, 'Fall_Down', Math.min(FALL_END, t - tFall), false, 'Running', 1 - smo(c01((t - tFall) / 0.2)), 0.1);
            fallShadow(roadPos(benAt.s + 0.3, benAt.d), faceOut(sB), t < T.village ? 0.8 * smo(c01((t - tFall - 0.6) / 0.4)) : 0); return; }
          if (n === 'benny' && t > tFall) { hideF(P); return; }
          /* (Jason, a row behind him in his column, runs to him, comes to a stop at his side and turns to him, and as he calls to him goes
             down on one knee beside him: Meshy's own kneel on his own rig (Kneel_on_One_Knee_and_Stand, library 365), its rising played
             back from its standing to its knee over 1.25 s, then held; his hands as the take holds them, touching nobody) */
          if (n === 'jason' && P && P.acts && P.acts.Kneel_Stand) { const RJ = runOf('jason'), L = Math.max(0.5, q.s - jasAt.s), tau = t - t0, dist = goneBy(tau, RJ.v, RJ.A, L), there = dist >= L - 1e-3;
            const tArr = t0 + jArr(L, RJ.v, RJ.A), lane = q.d < -0.01 ? q.d - 0.15 : q.d > 0.01 ? q.d + 0.25 : 0, s = q.s - dist;
            const d = lp(lp(q.d, lane, smo(c01(tau / 1.4))), jasAt.d, smo(c01((dist - L + 2.5) / 2.5))), [x, z] = roadPos(s, d);
            if (!there) { gaitF(P, n, x, z, q.ry + angTo(q.ry, faceOut(s)) * smo(c01(tau / 0.4)), dist, smo(c01(tau / 0.35)) * (1 - smo(c01((dist - L + 0.6) / 0.6))), true, t + i * 0.41, (i % 3) * 0.17); return; }
            const [bx, bz] = roadPos(chestAt.s, chestAt.d), ryTo = Math.atan2(bx - x, bz - z), ry = faceOut(s) + angTo(faceOut(s), ryTo) * smo(c01((t - tArr) / 0.45));
            const tK = Math.max(tArr + 0.4, T.js54D2 + 0.35), tk = t < tK ? KNEEL_UP : Math.max(KNEEL_DOWN, KNEEL_UP - (t - tK) * (KNEEL_UP - KNEEL_DOWN) / 1.25);
            const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk]; P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
            if (R && t - tArr < 0.35) pose(P, 'Kneel_Stand', tk, false, rk, 1 - smo(c01((t - tArr) / 0.35)), t % R.getClip().duration); else pose(P, 'Kneel_Stand', tk, false);
            return; }
          const G = gaitOf(n, P), RU = runOf(n), sEnd = n === 'benny' ? RS.lampA - 60 : n === 'jason' ? Math.min(q.s - 2, sB + 1.2) : RS.lampA - 30 - (i % 3) * 3;
          if (!G) { walkF(P, [q.x, q.z], roadPos(sEnd, q.d), t0, t0 + 9.5, t, faceOut(sEnd), q.ry); return; }
          const lane = q.d < -0.01 ? q.d - 0.15 : q.d > 0.01 ? q.d + 0.25 : 0, d = lp(q.d, lane, smo(c01((t - t0) / 1.4)));
          /* (Uncle Benny before he goes down, and Jason were his kneel missing: their run as it was, at their own speed) */
          if (!RU.r) { const tau = t - t0, L = q.s - sEnd, dist = goneBy(tau, RU.v, RU.A, L), s = q.s - dist, [x, z] = roadPos(s, d), there = dist >= L - 1e-3;
            const ryEnd = n === 'jason' ? faceIn(sEnd) : faceOut(sEnd), ry = there ? faceOut(s) + angTo(faceOut(s), ryEnd) * smo(c01((tau - (L / RU.v + 0.7)) / 0.6)) : q.ry + angTo(q.ry, faceOut(s)) * smo(c01(tau / 0.4));
            gaitF(P, n, x, z, ry, dist, smo(c01(tau / 0.35)) * (1 - smo(c01((dist - L + 0.6) / 0.6))), true, t + i * 0.41, (i % 3) * 0.17); return; }
          /* (R88: the rest: their run until they see him go down, a stop where they are, a turn to him, their eyes on him; Ravi, Mei Ling
             and Desmond then walk back to him at a walk and stand round him) */
          const tR = tFall + RU.r, Lc = q.s - sEnd, st = stopRun(t, t0, RU.v, RU.A, tR, RU.D, Lc), s = q.s - st.dist, [x, z] = roadPos(s, d), tTurn = tR + 0.6 * RU.D;
          const ry0 = q.ry + angTo(q.ry, faceOut(s)) * smo(c01((t - t0) / 0.4)), W = AROUND54[n], tW = W ? tR + RU.D + 0.35 + W.w : Infinity;
          if (W && t >= tW) { const sS = q.s - stopRun(tR + RU.D + 1e-3, t0, RU.v, RU.A, tR, RU.D, Lc).dist, a = roadPos(sS, lane), b = roadPos(W.s, W.d), L2 = Math.hypot(b[0] - a[0], b[1] - a[1]);
            const ryA = turnTo(faceOut(sS), a[0], a[1], tW, tTurn, 0.65), ryB = Math.atan2(benXZ[0] - b[0], benXZ[1] - b[1]);
            walkF(P, a, b, tW, tW + Math.max(1.2, L2 / 1.25), t, ryB, ryA); if (P && P.ready) lookNow(P, benLook(), 1, 0.95, 0); return; }
          gaitF(P, n, x, z, turnTo(ry0, x, z, t, tTurn, 0.65), st.dist, smo(c01((t - t0) / 0.35)) * st.mv, true, t + i * 0.41, (i % 3) * 0.17);
          if (P && P.ready && t > tTurn) lookNow(P, benLook(), smo(c01((t - tTurn - 0.2) / 0.6)), 0.95, 0); });
      }, (t) => {
        /* the beams: up from their hands toward the tree, swinging as they look; the dropped phone's beam spinning on the road */
        if (t < T.beams || t >= T.village) { beamsOff(); }
        else {
          const k = smo(c01((t - T.beams) / 0.5)), panic = c01((t - T.rs54D1) / 0.4), cp = crownPt();
          others.forEach((n, i) => { const q = spot(n), M = DBM.list[i]; if (!M) return;
            /* (each on its own part of the crown, so the lit patches are many and apart: R86's pictures, ten beams to one point made one white blot) */
            const sw = 0.6 * Math.sin(t * 1.3 + i * 1.7) + panic * 3.5 * Math.sin(t * 7 + i), a = i * 0.79 + 0.4, r = 2.2 + 1.6 * ((i * 5) % 3) / 2;
            const to = [cp[0] + Math.cos(a) * r + sw, cp[1] - 2 + 1.4 * Math.sin(i * 1.3) + Math.cos(t * 0.9 + i) * 0.6, cp[2] + Math.sin(a) * r + sw * 0.6];
            const from = handROf(cast[n], q), off = n === 'rose' ? panic : panic * c01((t - startOf(n)) / 0.6), op = 0.09 * k * (1 - off);
            beamAt(M, from, to, op); lensAt(i, from, op); poolAt(i, to, op); });
          /* (his own, the tenth, from under the lens) */
          camera.getWorldPosition(_fvC); { const M = DBM.list[8], op = 0.06 * k * (1 - panic), to = [cp[0], cp[1] - 1.5, cp[2]]; if (M) beamAt(M, [_fvC.x + 0.25, _fvC.y - 0.35, _fvC.z], to, op); poolAt(8, to, op); }
          /* (the dropped phone: its torch's light on the ground beside it, turning as the phone spins to a stop; its lens a point at the phone) */
          { const q = spot('rose'), sp = c01((t - T.rs54D1 - 0.25) / 0.3), w = 9 * Math.exp(-(t - T.rs54D1) * 0.9) * Math.max(0, t - T.rs54D1), op = 0.5 * sp * c01(1 - (t - T.rs54D1 - 4) / 3);
            const px = q.x + 0.4, pz = q.z + 0.3, U = DBM.puddle; if (DBM.list[9]) DBM.list[9].visible = false;
            if (U) { U.visible = op > 0.002; if (U.visible) { U.position.set(px + Math.cos(w) * 0.9, 0.035, pz + Math.sin(w) * 0.9); U.rotation.set(0, Math.PI / 2 - w, 0); U.scale.set(1.1, 1, 2.0); U.material.opacity = op; } }
            lensAt(9, [px, 0.06, pz], op * 0.2); }
        }
        hairFilm(t < T.walk, c01((t - (T.ry54D2 + 0.4)) / 0.8), t);
      }, () => { hairFilm(false); morningOff(); beamsOff(); fallShadow(null, 0, 0); });
    }
    function picEnd(k, T, parts) {
      if (k === 'A' && !parts) return picEndA(T);
      if (k === 'B' && !parts) return picEndB(T);
      if (k === 'C' && !parts) return picEndC(T);
      if (k === 'D' && !parts) return picEndD(T);
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const vEye = P3(RS.spawn + 4, 0.1, EYE), vAt = P3(RS.spawn - 1, 0, 1.4);
      const keys = [keyAt(0, 'ryan', eye, rface, { cut: true, fp: 56, fd: 46 })];
      if (T.walk != null) { keys.push(keyAt(T.walk - 0.01, 'ryan', eye, rface, { fp: 56, fd: 46 }));
        /* the walk out: his eyes along the footway toward the village, at a walker's pace (1.4 m a second), a cut at each end */
        const s0 = RS.lampA - 2, v = 1.4, s1 = Math.max(RS.spawn + 10, s0 - v * (T.village - T.walk));
        /* (build 112: by walkProf, his look kept 12 m ahead of his feet: one smooth curve had peaked at 2.1 m/s over 3.3 s) */
        const wo = roadWalk(s0, s1, 0.1, 0.1, T.walk, T.village - 0.01), woAt = () => P3(wo.s() - 12, 0.2, 1.2);
        keys.push(keyAt(T.walk, 'walk out', wo, woAt, { cut: true, fp: 66, fd: 56 }));
        keys.push(keyAt(T.village - 0.01, 'walk out', wo, woAt, { fp: 66, fd: 56 })); }
      if (T.village != null) { keys.push(keyAt(T.village, 'village', vEye, vAt, { cut: true, fp: 64, fd: 54 }));
        keys.push(keyAt(T.morning - 0.01, 'village', vEye, vAt, { fp: 62, fd: 52 })); }
      for (const K of morningKeys(k, T)) keys.push(K);
      keys.push(keyAt(T.end, 'last', keys[keys.length - 1].eye, keys[keys.length - 1].at, { fp: keys[keys.length - 1].fp, fd: keys[keys.length - 1].fd }));
      keys.sort((a, b) => a.t - b.t);
      const looks = [[0, 'TREE']]; if (T.walk != null) looks.push([T.walk, 'ROAD']); if (T.village != null) looks.push([T.village, 'VILLAGE']); looks.push([T.morning, 'MORNING']);
      const onFrame = (t) => {
        if (t < (T.walk != null ? T.walk : T.morning)) turnF(t);
        else if (t < (T.village != null ? T.village : T.morning)) { for (const n of NINE) hideF(cast[n]); }
        else if (t < T.morning) lineF(LINE.in, RS.spawn - 0.5, -1, t);
        else morningFrame(k, T, t);
        if (t < T.morning) morningOff();
      };
      if (parts) return { keys, looks, onFrame };
      /* (the hair on Ryan's shoulders until each ending is directed: drawn up in the second before the walk out) */
      const W0 = T.walk != null ? T.walk : T.morning;
      return stubFilm('end' + k, keys, looks, onFrame, (t) => hairFilm(t < W0, c01((t - (W0 - 1.2)) / 1.0), t), () => { hairFilm(false); morningOff(); });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, fence: picFence, turn: picTurn },
      end: picEnd, walkA: { opts: walkAOpts, done: walkADone, state: () => Object.assign({}, WLK, { T: null }) },
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot,
      /* (R102: when the stream begins in the balcony's beat, for the endings' pour sound) */
      pourAt: () => POUR.at
    };
