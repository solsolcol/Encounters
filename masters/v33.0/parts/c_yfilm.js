    /* ================================================================ THE FILMS' PICTURES (masters/v33.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the porch from across the
       drive); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between
       keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen. His face is never in a mirror
       (the plan's 7 and 19: every mirror is seen from the side, or holds the room, never him).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THE M1 SKELETON: each film's beats in order with its lines, its places and a first camera; the direction is M7's (the
       plan's 13: every shot measured on a phone and a desktop before it ships) */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* ================================================================ HER HANDS ON HER LEGS (R21 of this chapter, 20 Dec 2026: his
       three pictures of her borrowed seated takes, the forearms sunk to the wrist in her thighs and her fingers coming out at
       her knees, ringed). The formula that ended this in episode 5 chapter 3 (his R38 to R40 there, c_yfilm.js of masters/
       v31.0, copied whole): after the take has posed her seated, each arm is raised from the shoulder and the elbow (a
       two-bone solve, the elbow kept in its own bend's plane) just enough that no point of the hand or forearm lies inside
       her legs, 8 mm clear; the hand, the wrist and the fingers as the take made them. Read once a take on her posed skin at
       the moments it plays (SLIFT.at), laid after every pose and taken off before the next. Her two seated takes only */
    /* (8 mm clear; read at eight moments of the still stretch: at five, one of Lily's arms still lay 1.4 cm in a thigh at a
       moment between them, build 27's first measure) */
    /* (her takes' moments: Chair_Sit_Idle_M only in its calm stretch, SEAT55.seatWin; Sit_and_Doze_Off played whole, so read
       across all of it, its nods and its jerks awake included) */
    const SLIFT = { gap: 0.008, max: 0.16, near: 0.06, umax: { Chair_Sit_Idle_M: 0.58, Sit_and_Doze_Off: 0.45 }, at: { Sit_Rest: [0, 0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25, 5.9], Chair_Sit_Idle_M: [9.45, 9.6, 9.75, 9.9, 10.05, 10.2, 10.35, 10.5, 10.55],
      Sit_and_Doze_Off: [4.0, 4.4, 4.8, 5.2, 5.6, 6.0, 6.4, 6.8, 7.2] } };
    const _slf = { a: new THREE.Vector3(), e: new THREE.Vector3(), h: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(),
                  u: new THREE.Vector3(), v: new THREE.Vector3(), e2: new THREE.Vector3(), d1: new THREE.Vector3(), d2: new THREE.Vector3(),
                  q: new THREE.Quaternion(), pq: new THREE.Quaternion(), bq: new THREE.Quaternion(), p: new THREE.Vector3() };
    function slBone(P, nm) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }
    /* (R77, 22 Dec 2026: "There is now an even longer pause and stutter when the intro reach 'i traveled with a friend'") THE LIFTS
       READ HERE, ONCE, AND SHIPPED: seatLiftOf reads every point of a body's skin at nine moments, up to four times over; done in
       the game, at the first frame a person sits, it held the picture for seconds (the cut into the car: 10.9 s of a slow
       machine where its neighbours took 1; since build 151 two bodies, before it one). A take's lifts never change, so they are
       numbers: a take each person has, for the near skin (1) and the full one (0): the left hand's lift and elbow's, the right's */
    const SLIFTN = {
      p55cheryl: { Chair_Sit_Idle_M: { 0: [0.1202, 0.0103, 0.1402, 0], 1: [0.1163, 0, 0.135, 0] }, Sit_and_Doze_Off: { 0: [0.1271, 0, 0.1327, 0], 1: [0.1241, 0, 0.1291, 0] } },
      p55zav: { Chair_Sit_Idle_M: { 0: [0.0851, 0.16, 0.0575, 0.16], 1: [0.083, 0.16, 0.0548, 0.16] } } };
    /* the lift each arm needs, read once a person on the posed skin (null where the person has no arms or no skin) */
    function seatLiftOf(P, rest) {
      if (!SLIFT.at[rest]) return null;
      P.sliftBy = P.sliftBy || {};
      const full = !!(P.lv && P.lv[0] && P.lv[0].length), had = P.sliftBy[rest];
      if (had !== undefined && (had === null || had.full === full)) return had;
      P.sliftBy[rest] = null;
      const R0 = {}, NN = SLIFTN[P.key] && SLIFTN[P.key][rest];
      for (const sd of ['Left', 'Right']) { const up = slBone(P, sd + 'Arm'), fo = slBone(P, sd + 'ForeArm'), hd = slBone(P, sd + 'Hand');
        if (!up || !fo || !hd || fo.parent !== up) return null;
        R0[sd] = { up, fo, hd, ul: slBone(P, sd + 'UpLeg'), kn: slBone(P, sd + 'Leg') }; }
      if (NN) { const SN = { byLv: {}, full }; for (const lv in NN) { const q = NN[lv], R = SN.byLv[lv] = {}; let i = 0; for (const sd of ['Left', 'Right']) { R[sd] = { up: R0[sd].up, fo: R0[sd].fo, hd: R0[sd].hd, ul: R0[sd].ul, kn: R0[sd].kn, qUp: new THREE.Quaternion(), qFo: new THREE.Quaternion(), L: q[i++], Le: q[i++], on: false }; } } P.sliftBy[rest] = SN; return SN; }
      /* (R21: read on every skin she has, her near body and her full one: drawn close, the full body's trousers stand wider than
         the near one's, and a lift read on the near alone left her forearms in them, build 123's first pictures) */
      const meshes = [].concat((P.lv && P.lv[1]) || [], (P.lv && P.lv[0]) || []).filter(q => q && q.isSkinnedMesh && q.skeleton);
      if (!meshes.length) return null;
      /* (R21: a lift for EACH skin, laid by the one drawn: read as one, the lift the near body needed held the full body's
         hands a few centimetres over its legs, and the full body's held the near one's) */
      const SL = { byLv: {}, full };
      for (const m of meshes) {
      const lvl = (P.lv && P.lv[0] && P.lv[0].includes(m)) ? 0 : 1;
      const R = {};
      for (const sd in R0) R[sd] = { up: R0[sd].up, fo: R0[sd].fo, hd: R0[sd].hd, ul: R0[sd].ul, kn: R0[sd].kn, qUp: new THREE.Quaternion(), qFo: new THREE.Quaternion(), L: 0, Le: 0, on: false };
      P.sliftLevel = lvl;
      const g = m.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = m.skeleton.bones, n = pos.count;
      /* each vertex by the bone that carries most of it: the arms' (forearm and hand, each side) and the legs' (both thighs) */
      const ARMV = { Left: [], Right: [] }, HANDV = { Left: [], Right: [] }, UPV = { Left: [], Right: [] }, LEG = [], isLeg = new Uint8Array(n);
      for (let i = 0; i < n; i++) { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        const nm = bones[best] ? bones[best].name : '';
        /* (the thighs, and the knees and shins: build 26's measure found the hands in both) */
        if (/(Left|Right)(UpLeg|Leg)$/.test(nm)) { LEG.push(i); isLeg[i] = 1; }
        else if (/LeftForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Left.push(i); }
        else if (/RightForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Right.push(i); }
        else if (/LeftHand$/.test(nm)) { if (i % 2 === 0) HANDV.Left.push(i); }
        else if (/RightHand$/.test(nm)) { if (i % 2 === 0) HANDV.Right.push(i); }
        else if (/LeftArm$/.test(nm)) { if (i % 2 === 0) UPV.Left.push(i); }
        else if (/RightArm$/.test(nm)) { if (i % 2 === 0) UPV.Right.push(i); } }
      if (!LEG.length) continue;                          // (22 Dec 2026: a full body's face and mouth are meshes of their own, with no legs: read last, their nothing stood for the body's lift)
      SL.byLv[lvl] = R;
      /* the legs' own triangles, for their posed normals */
      const ix = g.index ? g.index.array : null, tri = ix ? ix.length / 3 : n / 3, LT = [];
      for (let t = 0; t < tri; t++) { const a = ix ? ix[t * 3] : t * 3, b = ix ? ix[t * 3 + 1] : t * 3 + 1, c = ix ? ix[t * 3 + 2] : t * 3 + 2; if (isLeg[a] && isLeg[b] && isLeg[c]) LT.push(a, b, c); }
      const at = new Float32Array(n * 3), nrm = new Float32Array(n * 3), p = _slf.p;
      /* (R21, build 123's pictures: a point read deep along a sloped normal, at a knee's front, was lifted by twice its depth and
         her hands hung in the air over her knees. A point inside the leg is lifted to THE TOP OF THE LEG OVER IT: the highest
         of the leg's own points facing up within 2.5 cm of it across, a little above it at most 20 cm; the normal's depth
         only where the leg has no top over it) */
      const slTop = (q, cx, cy, cz, H, ck, fall) => { let top = -1e9;
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 4; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
          for (const j of cell) { if (nrm[j * 3 + 1] < 0.3) continue; const dx = at[j * 3] - q.x, dz = at[j * 3 + 2] - q.z, dy = at[j * 3 + 1] - q.y;
            if (dx * dx + dz * dz < 0.025 * 0.025 && dy > -0.01 && dy < 0.2 && at[j * 3 + 1] > top) top = at[j * 3 + 1]; } }
        return top > -1e9 ? Math.max(0, top - q.y) : fall; };
      const put3 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); at[i * 3] = p.x; at[i * 3 + 1] = p.y; at[i * 3 + 2] = p.z; };
      for (const ts of SLIFT.at[rest]) {
        pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
        for (const i of LEG) put3(i);
        for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
        for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
          const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
          const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
        for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
        /* (the legs' points in cells of SLIFT.near, so each arm point asks only the 27 cells round it) */
        const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
        for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
        /* how far a point must rise to leave the legs (0 where it is outside them) */
        const sinkAt = (q) => {
          let best = -1, bd = SLIFT.near * SLIFT.near; const p = q;
          const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
          for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
            for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
          if (best < 0) return 0;
          const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
          if (!(depth > 0)) return 0;
          return slTop(p, cx, cy, cz, H, ck, depth / Math.max(0.5, nrm[best * 3 + 1])); };
        const vtx = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); return p; };
        for (const sd of ['Left', 'Right']) { const r = R[sd];
          /* (R21) where the take lays the hand over the knee, it is first moved BACK ALONG THE THIGH to the middle of it, where a
             resting hand lies and the leg's top is flat (slShift): over a knee's curve a hand can only sink or hang in the air */
          const sh = slShift(r, SLIFT.umax[rest] || 0.58);
          /* the hand: lifted by its own deepest point, so it rests ON the leg (build 27's first cut lifted it by the forearm's,
             and the hands hovered over the laps) */
          let Lh = 0; for (const i of HANDV[sd]) { vtx(i); if (sh) p.add(sh); Lh = Math.max(Lh, sinkAt(p)); }
          Lh = Lh > 0.002 ? Lh + SLIFT.gap : 0;
          /* the forearm: each point rises by its share of the hand's lift and the elbow's (its place from the elbow, u); the
             elbow is raised by what the deepest point still lacks */
          r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h); _slf.d1.subVectors(_slf.h, _slf.e); const fl2 = _slf.d1.lengthSq() || 1;
          let Le = 0; for (const i of ARMV[sd]) { vtx(i);
            const u = Math.max(0, Math.min(1, _slf.d2.subVectors(p, _slf.e).dot(_slf.d1) / fl2));
            if (sh) p.addScaledVector(sh, u);
            const dz = sinkAt(p); if (!(dz > 0)) continue;
            if (u < 0.92) Le = Math.max(Le, (dz + SLIFT.gap - Lh * u) / (1 - u)); }
          r.L = Math.max(r.L, Math.min(SLIFT.max, Lh)); r.Le = Math.max(r.Le, Math.min(SLIFT.max, Le)); } }
      P.sliftBy[rest] = SL;
      /* THE LIFT CHECKED ON ITS OWN RESULT (build 27's first measure: with the hand lifted, one of Lily's elbows came to rest
         1.3 cm in her thigh, the solve having moved it): at every moment again, the lift laid, every point of the hand, the
         forearm and the elbow's half of the upper arm read against the legs; what still lies in raises the hand (a hand's
         point) or the elbow (an arm's point, by the share of the elbow's rise it gets), up to four times */
      for (let round = 0; round < 4; round++) { let more = false;
        for (const ts of SLIFT.at[rest]) {
          pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const i of LEG) put3(i);
          for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
          for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
            const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
            const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
            const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
          for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
          const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
          for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
          const sink2 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
            let best = -1, bd = C * C;
            const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
            for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
              for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
            if (best < 0) return 0;
            const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
            if (!(depth > 0)) return 0;
            return slTop(p, cx, cy, cz, H, ck, depth / Math.max(0.5, nrm[best * 3 + 1])); };
          seatLift(P, rest); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const sd of ['Left', 'Right']) { const r = R[sd];
            let dh = 0; for (const i of HANDV[sd]) dh = Math.max(dh, sink2(i));
            r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); _slf.d1.subVectors(_slf.e, _slf.a); const ul2 = _slf.d1.lengthSq() || 1;
            let de = 0;
            for (const i of ARMV[sd]) { const dz = sink2(i); if (dz > 0.002) de = Math.max(de, dz / 0.7); }
            for (const i of UPV[sd]) { const dz = sink2(i); if (!(dz > 0.002)) continue; const w = _slf.d2.subVectors(p, _slf.a).dot(_slf.d1) / ul2; if (w > 0.45) de = Math.max(de, dz / Math.max(0.45, Math.min(1, w))); }
            if (dh > 0.002) { r.L = Math.min(SLIFT.max, r.L + dh + 0.002); more = true; }
            if (de > 0) { r.Le = Math.min(SLIFT.max, r.Le + de + 0.002); more = true; } }
          seatLiftOff(P); }
        if (!more) break; }
      }
      P.sliftLevel = null;
      return SL;
    }
    /* (R21) how far back along the thigh a hand must go to rest on its middle: the hand's place along the thigh from the hip
       (0) to the knee (1); past `umax` (the take's own, SLIFT.umax: 0.58 for the chair sit, whose hands rest on the thigh's
       top there; 0.45 for the doze, bent forward, whose hands at 0.58 still hung over her knees) it is moved back by the difference, along the thigh's own line (null where it
       lies short of that, or the body has no thigh bones) */
    const _slsh = new THREE.Vector3(), _slhp = new THREE.Vector3(), _slkn = new THREE.Vector3(), _slhd = new THREE.Vector3();
    function slShift(r, umax) {
      if (!r.ul || !r.kn) return null;
      r.ul.getWorldPosition(_slhp); r.kn.getWorldPosition(_slkn); r.hd.getWorldPosition(_slhd);
      _slsh.subVectors(_slkn, _slhp); const l2 = _slsh.lengthSq(); if (!(l2 > 1e-6)) return null;
      const u = _slhd.sub(_slhp).dot(_slsh) / l2; if (!(u > umax)) return null;
      return _slsh.multiplyScalar(-(u - umax));
    }
    /* turn a bone by a rotation given in the world (its parent's frame read from the scene) */
    function slTurn(b, q) { b.parent.getWorldQuaternion(_slf.pq); b.getWorldQuaternion(_slf.bq); _slf.bq.premultiply(q); b.quaternion.copy(_slf.pq.invert().multiply(_slf.bq)); b.updateWorldMatrix(false, true); }
    function seatLift(P, rest) {
      const S = seatLiftOf(P, rest); if (!S) return;
      /* (the drawn skin's own lift: the full body within its distance, else the near body's) */
      const R = S.byLv[P.sliftLevel != null ? P.sliftLevel : (P.lvNow === 0 ? 0 : 1)] || S.byLv[1] || S.byLv[0]; if (!R) return;
      P.sliftOn = R;
      const um = SLIFT.umax[rest] || 0.58;
      for (const sd in R) { const r = R[sd]; if (!(r.L > 0) && !(r.Le > 0) && !slShift(r, um)) continue;
        r.up.updateWorldMatrix(true, true);
        r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        const A = _slf.e.distanceTo(_slf.a), B = _slf.h.distanceTo(_slf.e);
        _slf.t.copy(_slf.h); { const sh = slShift(r, um); if (sh) _slf.t.add(sh); } _slf.t.y += r.L;
        _slf.d1.subVectors(_slf.e, _slf.a);
        let d = _slf.t.distanceTo(_slf.a); d = Math.min(d, (A + B) * 0.999); d = Math.max(d, Math.abs(A - B) * 1.001);
        _slf.u.subVectors(_slf.t, _slf.a).normalize();
        const cA = (A * A + d * d - B * B) / (2 * A * d), sA = Math.sqrt(Math.max(0, 1 - cA * cA));
        /* (the elbow toward where it stood, raised by its own lift: of the circle the two lengths allow, the point nearest it) */
        _slf.n.copy(_slf.e); _slf.n.y += r.Le; _slf.v.subVectors(_slf.n, _slf.a); _slf.v.addScaledVector(_slf.u, -_slf.v.dot(_slf.u));
        if (_slf.v.lengthSq() < 1e-10) continue; _slf.v.normalize();
        _slf.e2.copy(_slf.a).addScaledVector(_slf.u, A * cA).addScaledVector(_slf.v, A * sA);
        r.qUp.copy(r.up.quaternion); r.qFo.copy(r.fo.quaternion); r.on = true;
        _slf.q.setFromUnitVectors(_slf.d1.normalize(), _slf.d2.subVectors(_slf.e2, _slf.a).normalize()); slTurn(r.up, _slf.q);
        r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        _slf.q.setFromUnitVectors(_slf.d1.subVectors(_slf.h, _slf.e).normalize(), _slf.d2.subVectors(_slf.t, _slf.e).normalize()); slTurn(r.fo, _slf.q); }
    }
    /* (taken off before the next pose, so a take's own values are what the mixer reads, and nothing stacks) */
    function seatLiftOff(P) {
      const S = P && P.sliftOn; if (!S) return;
      P.sliftOn = null;
      for (const sd in S) { const r = S[sd]; if (!r.on) continue; r.fo.quaternion.copy(r.qFo); r.up.quaternion.copy(r.qUp); r.on = false; }
      if (P.group) P.group.updateWorldMatrix(true, true);
    }

    /* (the lift laid on a seated take after its pose; read the first time a take is asked for, then the take posed again at
       this moment, since the reading poses her at each of its own) */
    function seatLiftAt(P, T, t) {
      if (!P || !P.ready || !SLIFT.at[T]) return;
      const S0 = P.sliftBy && P.sliftBy[T], full = !!(P.lv && P.lv[0] && P.lv[0].length);
      if (S0 === undefined || (S0 && S0.full !== full)) { seatLiftOf(P, T); seatLiftOff(P); pose(P, T, t, true); }
      P.group.updateWorldMatrix(true, true); seatLift(P, T);
    }
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, take, y = 0) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, y); if (P.ready) P.group.visible = true;
      const T = take || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) { pose(P, T, t, true); seatLiftAt(P, T, t); }
    }
    function hideF(P) { if (P) { seatLiftOff(P); P.hidden = true; P.group.visible = false; } }
    /* (M7) A PERSON SEATED IN THE TAXI'S CABIN (the opening's back seat): their own rest take, stood where the cabin's frame
       puts them (`pl`, the cabin's own [x, head's height, z]) and lowered until their head bone is at the height the cabin
       gives: a seated body from a standing take, everything below the seat's back and the door's belt line inside the car's
       own seat and floor and never in a shot; facing the car's way; `look` a world point their head turns to (lookNow) */
    const _seV = new THREE.Vector3();
    /* (R12: `take` a seated take of the person's own where they have one, laid `fwd` metres along the way they face; a
       standing take lowered into the seat put her legs through the seat in front: the measure, e5c5clips.mjs) */
    function seatF(P, pl, t, look, reach = 0.75, take = null, fwd = 0) {
      if (!P) return;
      seatLiftOff(P);
      const ry = Math.PI / 2 - WORLD.CAB.th, w = WORLD.cabWorld([pl[0], 0, pl[2]]), wx = w.x + Math.sin(ry) * fwd, wz = w.z + Math.cos(ry) * fwd;
      P.hidden = false; put(P, wx, wz, ry, 0); if (P.ready) P.group.visible = true;
      const T0 = (take && P.acts && P.acts[take]) ? take : ((P.rest && P.rest.take) || 'Idle_3'); if (P.acts && P.acts[T0]) pose(P, T0, t, true);
      if (P.ready && P.head) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_seV);
        const hy = WORLD.cabWorld(pl).y; P.group.position.y += hy - _seV.y; P.group.updateWorldMatrix(true, true); }
      seatLiftAt(P, T0, t);
      if (look) lookNow(P, look, 1, reach, 0);
    }
    /* (R69, R73) SEATED IN THE NEW CABIN: each at his own place in it (b_world.js CAB.seats), the same all through, so the take's own small moves are
       seen (seatF pins the head's height every frame, which made the body move under a still head) */
    /* (R75) THE NECK UPRIGHT UNDER THE HEAD: the borrowed seated take leans it to one side and rocks it. After the look, the head's roll is brought upright by
       `up` about the way it faces, and the neck laid again from the body's own bind over the chest, turned a third of the head's own turn, as a neck goes: the take's
       lean and rocking are out of it. `sway` a small living movement (radians: turn, nod, tip) */
    const _huF = new THREE.Vector3(), _huU = new THREE.Vector3(), _huD = new THREE.Vector3(), _huX = new THREE.Vector3(), _huQ = new THREE.Quaternion(), _huH = new THREE.Quaternion(), _huN = new THREE.Quaternion(), _huC = new THREE.Quaternion(), _huI = new THREE.Quaternion(), _huE = new THREE.Euler();
    function headUp(P, up, sway) {
      if (!P || !P.ready || !P.head || !P.headRest) return; const head = P.head, neck = neckOf(P), chest = neck && neck.parent; if (!P.lkSave || !P.lkSave.on) lookSave(P);     // (laid over a look: saved once, or the look would be put back)
      P.group.updateWorldMatrix(true, true); head.getWorldQuaternion(_huH); _huF.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_huH).normalize(); _huU.set(0, 1, 0).applyQuaternion(P.headRest).applyQuaternion(_huH).normalize();
      _huD.set(0, 1, 0).addScaledVector(_huF, -_huF.y); if (_huD.lengthSq() > 0.05) { _huD.normalize(); _huH.premultiply(_huQ.setFromAxisAngle(_huF, Math.atan2(_huF.dot(_huX.crossVectors(_huU, _huD)), _huU.dot(_huD)) * (up || 0))); }
      const cr = chest && boneRest(P, chest), nr = neck && boneRest(P, neck), hr = boneRest(P, head); if (!cr || !nr || !hr) { head.parent.getWorldQuaternion(_huN); head.quaternion.copy(_huN.invert().multiply(_huH)); return; }
      if (sway) _huH.multiply(_huQ.copy(hr)).multiply(_huC.setFromEuler(_huE.set(sway[1], sway[0], sway[2]))).multiply(_huQ.invert());
      chest.getWorldQuaternion(_huC); _huC.multiply(cr);                                     // (the chest's turn since its bind: what the neck and the head would each have with nothing done)
      _huN.copy(_huH).multiply(hr).multiply(_huQ.copy(_huC).invert()); if (_huN.w < 0) _huN.set(-_huN.x, -_huN.y, -_huN.z, -_huN.w);     // (how far the head has gone from there, in the world)
      _huI.identity().slerp(_huN, 0.36); _huN.copy(_huI).multiply(_huC).multiply(_huQ.copy(nr).invert());
      chest.getWorldQuaternion(_huQ); neck.quaternion.copy(_huQ.invert().multiply(_huN)); head.quaternion.copy(_huN.invert().multiply(_huH));
    }
    function cabSeat(P, nm, t, look, reach, take, up) {
      if (!P) return; const K = WORLD.CAB, q = K.seats[nm]; seatLiftOff(P); const w = WORLD.cabWorld(q), ry = Math.PI / 2 - K.th;
      P.hidden = false; put(P, w.x, w.z, ry, w.y); if (P.ready) P.group.visible = true; if (P.acts && P.acts[take]) pose(P, take, t, true);
      P.group.updateWorldMatrix(true, true); seatLiftAt(P, take, t); if (look) lookNow(P, look, 1, reach, 0); headUp(P, up || 0, up ? [0.012 * Math.sin(t * 0.83 + q[0] * 9), 0.008 * Math.sin(t * 0.97 + q[0] * 5), 0.012 * Math.sin(t * 1.13 + q[0] * 7)] : null);      // (R79: "cheryl head was vibrating in the car": a nod at 1.4 a second stood here for the road's shake)
    }
    /* (R12) THE SEATS' OWN NUMBERS, measured: `cabF` how far along the way she faces her seated take (Sit_Cab) sits in the
       cab's back seat (tools/probes/e5c5cab.mjs: 0 crossings with the seat at 0.3 m, 300 to 7,400 nearer); `dozeDy` up and
       `dozeDf` along the way the armchair faces for her sleeping take, Sleep_Chair, solved by contact (tools/probes/e5c5seat.mjs
       SOLVE: her bottom on the low chair's cushion, her back on its back, her feet on the floor); `dozeLook` where her
       sleeping head would be laid by the neck (forward, to her left, up, a reach): null, the take's own bowed head */
    /* (R14 to R17) `seatWin` [from, span, period]: her seated take (Chair_Sit_Idle_M, borrowed: c_cast.js TAKES) played only
       in its calm upright stretch, eased there and back like a breath (from 1.5 s to 8.5 s of it her right hand goes to her
       chin and her head goes down onto it: measured on her rig, scratch takemeas) */
    /* (R14, build 122, tools/probes/e5c5cab.mjs over the cab's three moments 3, 5 and 6.8 s: her borrowed seat take sits clean
       in the back seat 0.1 m along the way she faces, 0 crossings; 572 at 0, 2,669 at 0.2, 8,131 at the old 0.3) */
    /* (R14, build 122: her borrowed doze in 1203's low armchair, tools/probes/e5c5seat.mjs over -0.06 to 0.12 m along and -0.04 to
       0.08 up: at 0 and 0 her bottom on the cushion and her feet on the floor (lowest point 3 mm under it); higher lifts her
       feet off it. Her shins meet the chair's low front from 0.15 to 0.41 m at every place tried, under the seat and seen
       from no lens of either film: glimpse 2 and C's after look at her from behind her chair, photographed on a phone and a
       desktop) */
    /* (R21) `dozeWin` the doze's steady stretch, its head bowed and its hands still (4.0 to 7.2 s, measured on her rig: the hands
       within 1 cm through it), eased there and back as the seat's is: its nods and its jerks awake moved her hands up to 3 cm,
       and a lift read over all of them held her hands in the air at its quiet moments */
    /* (R22 to R24) her doze tucks her heels back under her thighs, and 1203's low armchair has a closed front: sat at 0 her
       shins went into that front (his ringed pictures). At 0.3 m her bottom was past the cushion's edge, in the air (R24: "Move
       her back by just a little bit so she doesn't clip nor float"). `dozeDf` 0.27 m along the way she faces, measured at 4.0,
       5.6 and 7.2 s of the take (tools/probes/e5c5seat.mjs, her bottom read behind her hip joint): 0 crossings of the chair
       from 0.27 (66 to 122 at 0.26); her bottom over the cushion's front roll from end to end, its lowest point 2 to 3 mm over
       it (at 0.3 only 3 to 10 % of it had the cushion under it); her feet on the floor (lowest point 3 mm under it).
       Photographed from the front, beside and three quarters (tools/probes/e5c5lift.mjs) and through both films' lenses */
    /* (R38, 21 Dec 2026) her sleep in the lobby's chair, made a third shallower (b_world.js): 17 cm further into it than build
       136 sat her, 1.2 cm into its cushion */
    const SEAT55 = { cabF: 0.1, dozeDy: -0.012, dozeDf: 0.10, dozeLook: null, seatWin: [9.45, 1.1, 6.0], dozeWin: [4.0, 3.2, 10.0] };
    const seatT = (t) => { const W = SEAT55.seatWin; return W ? W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2])) : t; };
    const dozeT = (t) => { const W = SEAT55.dozeWin; return W ? W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2])) : t; };
    /* (R12) HER ASLEEP IN AN ARMCHAIR (glimpse 2; ending C's after): her own sleeping take (TAKES.cheryl.doze), seated by
       contact; her eyes are painted open (a generated body has no lids to close) and her hands rest on her stomach, fingers
       apart, so the shots that look at her stand behind her chair: her bowed head and hair, never her face or her hands
       (R17) */
    function dozeF(C, ry, t) {
      const df = SEAT55.dozeDf, P = cast.cheryl; if (P) P.faceDoze = true;            // (R69: her eyes shut, c_zface.js)
      standF(P, C[0] + Math.sin(ry) * df, C[2] + Math.cos(ry) * df, ry, dozeT(t), TAKES.cheryl.doze, SEAT55.dozeDy);
      const L = SEAT55.dozeLook;
      if (L && P && P.ready && P.head) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_seV);
        const s = Math.sin(ry), c = Math.cos(ry);
        lookNow(P, [_seV.x + s * L[0] + c * L[1], _seV.y + L[2], _seV.z + c * L[0] - s * L[1]], 1, L[3], 0); }
    }
    /* (R37, 21 Dec 2026: strictly platonic) HER ASLEEP IN THE LOBBY'S ARMCHAIR, SEEN FROM BEHIND IT: the lens where 1203's shot of
       her asleep stood in its chair's own frame (found from 29 places, R12, so her bowed head and hair show and her painted-open
       eyes and her hands do not): 0.58 m behind the chair's middle and 0.13 m to its own right, at 1.7 m, looking down at its
       seat; easing to 0.56 and 0.12 at 1.68 over the shot. The lobby's chair (b_world.js LOBCHAIR) */
    function chairShot(name, t0, t1, o = {}) {
      const L = WORLD.LOBCHAIR, C = L.at, f = [Math.sin(L.ry), Math.cos(L.ry)], xl = [Math.cos(L.ry), -Math.sin(L.ry)];
      const eye = (b, s, y) => [C[0] + f[0] * b + xl[0] * s, y, C[2] + f[1] * b + xl[1] * s];
      return [keyAt(t0, name, eye(-0.578, 0.127, 1.7), [C[0], 0.85, C[2]], Object.assign({ cut: true, fp: 50, fd: 40 }, o)),
              keyAt(t1, name, eye(-0.56, 0.119, 1.68), [C[0], 0.85, C[2]], { fp: 47, fd: 38 })];
    }
    /* (R33, 21 Dec 2026: the AAA pass's F3, "She looks him in the eye on every line she says to him") HER EYES ON HIS: through
       each line she says to him in a film (`lines`: [name, start, target] with the start on the film's clock and the line's
       length its SECS), her head eased onto his eyes from 0.35 s before she speaks to 0.6 s after it, and back to her take's
       own; every shot of this chapter is his eyes (v24.56), so his eyes are the lens. A line to someone else names its own
       `target` (a function giving a world point: the lobby's clerk). The look is a neck's (lookNow, natLook: the turn shared
       with the neck, never past a neck's range: 0.8 rad, 46 degrees, to either side). A pure function of the film's clock,
       laid AFTER the shot is solved (a film's `post`), so the lens it looks at is this frame's, never the frame before a cut.
       Never in the taxi (R15: her head there is her take's own; she says nothing in it now). `base` a look the picture lays
       there already (A's corridor, where her take turns her head well away: `baseReach` 1.1), kept where it is the stronger,
       one reach throughout so nothing jumps as a line comes and goes. Undone by her next pose (armsBack, lookBack) */
    function herEyes(t, lines, base = 0, baseReach = 0.8) {
      const P = cast.cheryl; if (!P || !P.ready || P.hidden || !P.group.visible || !P.head) return;
      let k = 0, at = 'lens';
      for (const L of lines) { const st = L[1]; if (!Number.isFinite(st)) continue; const len = L[3] != null ? L[3] : (SECS[L[0]] || 2.5);
        const w = smo(c01((t - st + 0.35) / 0.45)) * (1 - smo(c01((t - st - len - 0.1) / 0.6)));
        if (w > k) { k = w; at = L[2] ? L[2]() : 'lens'; } }
      const reach = base > 1e-3 ? Math.max(0.8, baseReach) : 0.8;
      if (base >= k && base > 1e-3) lookNow(P, 'lens', base, reach, 0.03);
      else if (k > 1e-3 && at) lookNow(P, at, k, reach, 0.03);
    }
    /* (R69, R74, R75) A HEAD'S WAY THROUGH A SCENE: `seq` [[from, name], ...] the places it looks at (`places` name -> a point). R75 (22 Dec 2026: "The necks move
       and bend too much in the car"): as a tired passenger turns, a little and slowly. `lim` is how far the head itself goes to either side of the way its body
       faces, `ry` (a glance at someone beside one is mostly the eyes'); up and down by less than half; each turn a second and a half and more, by how far it goes; the
       way between two places through the front, never the long way round. With no `lim`, the place itself: the eyes', a moment ahead of the head */
    const CABDARK = { rim: [0.05, 0.06, 0.08], key: [0.05, 0.045, 0.04], side: 1 }, _hsP = new THREE.Vector3();
    /* (R79 and R100, 22 Dec 2026: "cheryl head was vibrating in the car"; "Why is his neck so bent") `at0` where the head IS this moment (the cabin's own
       place for it), never read from the body as the last frame left it: the cab goes 6.5 m a second, so a head read a frame late stood 10 to 20 cm behind,
       by a different amount each frame, and the look shook by as much; and a film sought to a moment had the head of another street */
    function headTo(P, seq, places, t, s, lim, ry = 0, at0 = null) {
      if (!P || !P.ready || !P.head) return null; let H; if (at0) { const w = at0(); H = [w.x, w.y, w.z]; } else { P.head.getWorldPosition(_hsP); H = [_hsP.x, _hsP.y + 0.08, _hsP.z]; }
      const ang = (n) => { const q = places[n](), d = [q[0] - H[0], q[1] - H[1], q[2] - H[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; let y = Math.atan2(d[0], d[2]) - ry; y = Math.atan2(Math.sin(y), Math.cos(y)); let p = Math.asin(d[1] / l); if (lim) { y = lim * Math.tanh(y / lim); p = Math.max(-0.32, Math.min(0.10, p * 0.45)); } return [y, p]; };
      let i = 0; while (i < seq.length - 1 && t >= seq[i + 1][0]) i++; let a = ang(seq[i][1]);
      if (i > 0) { const b = ang(seq[i - 1][1]), w = lim ? Math.max(s, Math.abs(a[0] - b[0]) / 0.42) : s, k = smo(c01((t - seq[i][0]) / w)); a = [b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k]; }
      const y = a[0] + ry, c = Math.cos(a[1]); return [H[0] + Math.sin(y) * c * 4, H[1] + Math.sin(a[1]) * 4, H[2] + Math.cos(y) * c * 4];
    }
    /* (M7) HER PHONE'S LIGHT ON HER FACE (the back seat): a cool light from her lap, laid by her own materials' shader on
       what faces it and by her own paint's colour, so her dark hair stays dark (build 42 added a flat cool emissive to all
       of her and turned her hair blue): painted, never a light (v15.1). Each material's program is built once, the first
       time it is asked for (the opening's black); `k` 0 lays nothing. `dirW` the way from her face to the light.
       (build 45, a desktop's close shot: a white line ran along her hairline and pale patches lay under her eyes and on
       her ears' rims; with the light laid off they went, measured by the same picture: the hair's lower edge faces the
       phone and its border texels are her skin's. So the light is laid only on her face UNDER her eyes, `yCut` the world
       height it fades out over, 3 cm: a phone held low lights the chin, the lips and under the nose) */
    const PHL = { c: { value: new THREE.Color(0, 0, 0) }, d: { value: new THREE.Vector3(0, -1, 0) }, y: { value: -1e4 } };
    const phoneHook = function (sh) {
      sh.uniforms.uPhC = PHL.c; sh.uniforms.uPhD = PHL.d; sh.uniforms.uPhY = PHL.y;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vPhY;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvPhY = (modelMatrix * vec4(transformed, 1.0)).y;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uPhC;\nuniform vec3 uPhD;\nuniform float uPhY;\nvarying float vPhY;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nPh = inverseTransformDirection(normal, viewMatrix); totalEmissiveRadiance += uPhC * diffuseColor.rgb * max(dot(nPh, uPhD), 0.0) * smoothstep(uPhY + 0.03, uPhY, vPhY); }');
    };
    function phoneLight(P, k, dirW, yCut, rgb) {
      if (!P || !P.group) return;
      P.group.traverse(o => { if (!o.isMesh || !o.material) return; for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
        if (!m.isMeshStandardMaterial || m.userData.phHook) continue;
        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '';
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); phoneHook.call(this, sh); };
        m.customProgramCacheKey = () => 'phoneLight:' + pk;
        m.userData.phHook = true; m.needsUpdate = true; } });
      if (rgb) PHL.c.value.setRGB(rgb[0] * k, rgb[1] * k, rgb[2] * k); else PHL.c.value.setRGB(0.5 * k, 0.72 * k, 1.05 * k); if (dirW) PHL.d.value.copy(dirW).normalize();
      PHL.y.value = yCut != null ? yCut : -1e4;
    }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* `post`, laid on the lens AFTER the track has written it (a shake, a function of the clock like everything else);
       `onEnd`, what the film gives back as it ends */
    /* ================================================================ THE CAMERA'S LIFE (R32 and R33, 21 Dec 2026: the AAA pass's B1
       and B2; docs/research/V33.0-UNTILDAWN.md §2: every scene composed, a lens that is never a dead hold). Laid on every film
       after its shot is solved, a pure function of the film's clock (v6.4: a seek, a skip and a slow phone land on the same
       picture): a held shot (its two keys' eye and aim the same) pushes in a little over its length (HOLDPUSH of the way to
       what it looks at); the lens breathes, a slow drift of its turn, tilt and roll far smaller than a hand would make,
       stronger where the film is frightening (LIFE, by film); and the lens is focused on what the shot looks at, the room
       behind softened by how near that is (the engine's ninety-fifth seam, kit.focus; a key's `focus: false` keeps a shot
       sharp throughout), never on a wide shot. Taken back by the next frame's shot, which writes the lens whole */
    /* (R40, 21 Dec 2026: "some scenes have way overdone blur and depth of field, like the hotel room corridor, and the lift
       inside the lift, etc, it should be tastefully done, not blanket blurring like this". The lens was the same on every
       shot, a point a whole 1/metre off the focus softened to 8 pixels at an 800-pixel-tall screen: in a corridor or a lift,
       where every wall is a step or two from the lens, everything but the one point looked at went soft. Now the focus is a
       close shot's: its whole strength only where the shot looks at something within FOCUSNEAR metres, none past FOCUSFAR
       (a wide shot, a corridor looked down, the street, all sharp), a gentler lens (2^FOCUSLENS, 3.5 pixels at the most),
       and a deeper sharp band (FOCUSBAND: a face, its shoulders and what stands just round it)) */
    const HOLDPUSH = 0.04, FOCUSLENS = 1.8, FOCUSNEAR = 1.5, FOCUSFAR = 3.0, FOCUSBAND = [0.15, 0.1];
    const LIFE = { open: 0.45, knock: 0.85, knockB: 0.85, mirror: 1.0, mirrorB: 1.0, glimpse1: 0.7, glimpse2: 0.7, glimpse3: 0.7,
                   endA: 0.8, endB: 0.8, endC: 0.9, endD: 0.9 };
    const _flE = new THREE.Vector3(), _flA = new THREE.Vector3();
    const lifeN = (t, a, b, c) => 0.5 * Math.sin(t * a + 1.3) + 0.3 * Math.sin(t * b + 4.1) + 0.2 * Math.sin(t * c + 2.2);
    function filmLife(name, t, keys) {
      let i = 0; while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
      const nar = isNarrow(), A = f1Shape(keys[i], nar), B = f1Shape(keys[i + 1], nar);
      let at = null;
      if (A && A.at) { at = f1v(A.at); if (B && !B.cut && B.at) { const bt = f1v(B.at), u = c01((t - A.t) / Math.max(1e-3, B.t - A.t)); at = lp3(at, bt, smo(u)); } }
      /* the hold's push */
      if (A && B && !B.cut && A.at && B.at && A.eye && B.eye && A.yaw == null && B.yaw == null) {
        const ea = f1v(A.eye), eb = f1v(B.eye), ta = f1v(A.at), tb = f1v(B.at);
        if (Math.hypot(ea[0] - eb[0], ea[1] - eb[1], ea[2] - eb[2]) < 0.01 && Math.hypot(ta[0] - tb[0], ta[1] - tb[1], ta[2] - tb[2]) < 0.01) {
          const u = smo(c01((t - A.t) / Math.max(1e-3, B.t - A.t))), k = HOLDPUSH * u * (A.push != null ? A.push : 1);
          yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k);
        }
      }
      /* the lens breathing */
      const L = LIFE[name] != null ? LIFE[name] : 0.6;
      yaw.rotation.y += 0.0032 * L * lifeN(t, 0.41, 0.93, 1.71);
      pitch.rotation.x += 0.0026 * L * lifeN(t + 7.3, 0.37, 0.81, 1.53);
      camera.rotation.z += 0.0016 * L * lifeN(t + 3.1, 0.29, 0.67, 1.27);
      /* the focus, on what the shot looks at */
      if (kit && kit.focus) {
        const f = A ? A.focus : undefined;
        if (f === false || !at) kit.focus(null, { secs: 0 });
        else {
          camera.getWorldPosition(_flE); _flA.set(at[0], at[1], at[2]);
          /* (a focus pulled, never snapped: coming from a key held sharp it comes in over 0.6 s; going to one, it goes over the
             last 0.6 s before it, unless a cut stands between) */
          const P0 = i > 0 ? keys[i - 1] : null;
          let pull = P0 && P0.focus === false && !A.cut ? smo(c01((t - A.t) / 0.6)) : 1;
          if (B && B.focus === false && !B.cut) pull *= 1 - smo(c01((t - (B.t - 0.6)) / 0.6));
          /* (R36, 21 Dec 2026: "The depth of field blur effect is abit too unnatural, it should be more natural and distance based
             like a real AAA game". It was a step: sharp to half a metre behind the focus, then the whole room at the same blur,
             which the focus's distance then cut down by hand. Now ONE LENS for every shot: a point a whole 1/metre off the focus
             softens to 2^FOCUSLENS pixels at an 800-pixel-tall screen, and the engine's thin-lens circle does the rest by
             distance (the room behind her a little soft at a step, more at ten; what is nearer than the focus soft too; a far
             focus softens the far room less, as a real lens does); the sharp band a face and its shoulders deep; the pull eases
             the blur's size in pixels, never in its log) */
          const d = _flE.distanceTo(_flA), near = 1 - smo(c01((d - FOCUSNEAR) / Math.max(0.01, FOCUSFAR - FOCUSNEAR)));
          const px = pull * near * Math.pow(2, f && f.blur != null ? f.blur : FOCUSLENS);
          if (px < 0.75) kit.focus(null, { secs: 0 });
          else kit.focus({ at, range: f && f.range != null ? f.range : FOCUSBAND[0] + FOCUSBAND[1] * d, blur: Math.log2(px) }, { secs: 0 });
        }
      }
    }
    /* (R78, 22 Dec 2026: "The way the camera moves and siwtches direction is not eased in, it still moves in very abrupt manner")
       EVERY MOVE EASED, BY ONE RULE FOR EVERY FILM. The track above goes from key to key: at a key its speed is one thing before and
       another after (a walk's corner, a look that leaves one thing for the next, a move that starts or stops at full speed), and
       that is what is felt as a jerk. The lens is now drawn at the mean of where the track has it from EASEW before this moment
       to EASEW after it (a bell, nine readings), so it leaves before the turn and arrives after it, as a hand on a camera does:
       no start, stop or change of direction is ever sudden. Never across a cut (the bell narrows to nothing toward it), and
       exactly the track's own at a film's first and last instants, where play has the same picture. A key marked `snap` (a
       flinch) keeps a third of the bell. A pure function of the clock, as every picture here is */
    const EASEW = 0.6, EASEN = 4, _ez = { p: new THREE.Vector3(), d: new THREE.Vector3(), k: [] };
    for (let i = -EASEN; i <= EASEN; i++) _ez.k.push(0.5 + 0.5 * Math.cos(Math.PI * i / (EASEN + 0.8)));
    function f1Eased(t, keys) {
      let a = 0, b = keys[keys.length - 1].t, sn = 1; for (let j = 0; j < keys.length; j++) { const K = keys[j]; if (K.t <= t) { if (K.cut) a = K.t; sn = K.snap || (keys[j + 1] && keys[j + 1].snap) ? 0.33 : 1; } else if (K.cut) { b = K.t; break; } }
      const h = Math.min(EASEW * sn, t - a, b - t), t0 = FT55; if (!(h > 0.03)) { f1Track(t, keys); return; }
      let W = 0, px = 0, py = 0, pz = 0, dx = 0, dy = 0, dz = 0, ro = 0, fo = 0, shot = '';
      for (let i = -EASEN; i <= EASEN; i++) { const w = _ez.k[i + EASEN], q = t + h * i / EASEN; FT55 = q; f1Track(q, keys); if (i === 0) shot = F1.shot; const ry = yaw.rotation.y, rx = pitch.rotation.x, c = Math.cos(rx);
        W += w; px += w * yaw.position.x; py += w * yaw.position.y; pz += w * yaw.position.z; dx -= w * Math.sin(ry) * c; dy += w * Math.sin(rx); dz -= w * Math.cos(ry) * c; ro += w * camera.rotation.z; fo += w * camera.fov; }
      FT55 = t0; F1.shot = shot; yaw.position.set(px / W, py / W, pz / W); yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz)); camera.rotation.z = ro / W; f1Lens(fo / W); yaw.updateMatrixWorld(true);
    }
    /* (R87 and R91, 22 Dec 2026: "There are some parts when cheryl's body instantly siwtch direction or position abruptly
       instead of easing in"; "her body animations needs to be eased into each other rather than abruptly moving or switching
       poses") NOBODY SNAPS, BY ONE RULE FOR EVERY PERSON: in films, in play, and across the joins between them. Once a frame's
       pose is laid, each body is read against the frame before: where its pose, its turn or its place has jumped further than a
       body moves in that time (another take, a film begun or ended, a corner in a path), what was drawn last is kept as a
       difference from the new pose, bone by bone, and let go over about half a second (a turn of the body at no more than 150
       degrees a second or so): the body goes on from exactly where it was into what it does next. Laid last and taken off first (blendBack, before anything
       writes a pose), so no other layer ever reads it. Never across a cut, a seek, or on a body just come into the picture */
    const EB = { q: new THREE.Quaternion(), q2: new THREE.Quaternion(), v: new THREE.Vector3(), off: false, log: null };
    const EB_MAIN = /(hips|spine|neck|head|shoulder|arm|hand|leg|foot)/i, RADS = Math.PI / 180;
    function blendOf(P) {
      if (P.eb) return P.eb;
      const B = Object.values(P.bone || {}).filter(b => b && b.isBone), Q = () => B.map(() => new THREE.Quaternion());
      return P.eb = { B, main: B.map(b => EB_MAIN.test(b.name)), hips: B.find(b => /hips$/i.test(b.name)) || null, S: Q(), D: Q(), O: Q(), hS: new THREE.Vector3(), hD: new THREE.Vector3(), hO: new THREE.Vector3(),
        gS: new THREE.Vector3(), gD: new THREE.Vector3(), gO: new THREE.Vector3(), yS: 0, yD: 0, yO: 0, u: 1, T: 0.5, yu: 1, yT: 0.6, pu: 1, pT: 0.6, seen: false, on: false, t: null, film: null };
    }
    function blendBack(P) {
      const E = P && P.eb; if (!E || !E.on) return; lookBack(P);
      for (let i = 0; i < E.B.length; i++) E.B[i].quaternion.copy(E.S[i]);
      if (E.hips) E.hips.position.copy(E.hS); P.group.position.copy(E.gS); P.group.rotation.y = E.yS; E.on = false;
    }
    function easePeople(dt, film, t, cut = false) {
      for (const P of people) {
        if (!P.ready || !P.group) continue; const E = blendOf(P); if (!E.B.length) continue;
        if (!P.group.visible || EB.off) { E.seen = false; continue; }
        const G = P.group, step = film ? (E.film && E.t != null ? t - E.t : 1 / 60) : dt, seek = film && E.film && (step < -1e-3 || step > 0.35), d = Math.max(0, Math.min(0.35, step));
        E.t = film ? t : null; E.film = film;
        const y = G.rotation.y;
        if (!E.seen || seek || cut) { E.seen = true; E.u = E.yu = E.pu = 1; }
        else {
          let sum = 0, mx = 0, n = 0;
          for (let i = 0; i < E.B.length; i++) if (E.main[i]) { const a = 2 * Math.acos(Math.min(1, Math.abs(E.S[i].dot(E.B[i].quaternion)))); sum += a; n++; if (a > mx) mx = a; }
          const hj = E.hips ? E.hS.distanceTo(E.hips.position) : 0;
          if (n && (sum / n > (3 + 110 * d) * RADS || mx > (14 + 520 * d) * RADS || hj > 0.03 + 1.2 * d)) {
            let m2 = 0; for (let i = 0; i < E.B.length; i++) { E.O[i].copy(E.B[i].quaternion).invert().premultiply(E.D[i]); if (E.O[i].w < 0) E.O[i].set(-E.O[i].x, -E.O[i].y, -E.O[i].z, -E.O[i].w); if (E.main[i]) m2 = Math.max(m2, 2 * Math.acos(Math.min(1, E.O[i].w))); }
            if (E.hips) E.hO.copy(E.hD).sub(E.hips.position); E.u = 0; E.T = Math.max(0.5, Math.min(0.95, 0.4 + m2 / (200 * RADS)));
            if (EB.log) EB.log.push([P.key, 'pose', film ? +t.toFixed(2) : 'play', +(sum / n / RADS).toFixed(1), +(mx / RADS).toFixed(0)]);
          }
          const dy = angDiff(E.yS, y);
          if (Math.abs(dy) > (4 + 250 * d) * RADS) { E.yO = angDiff(y, E.yD); E.yu = 0; E.yT = Math.max(0.5, Math.abs(E.yO) / (115 * RADS)); if (EB.log) EB.log.push([P.key, 'turn', film ? +t.toFixed(2) : 'play', Math.round(dy / RADS)]); }
          const gp = E.gS.distanceTo(G.position);
          if (gp > 0.05 + 2.6 * d) { EB.v.copy(E.gD).sub(G.position); if (EB.v.length() < 0.8) { E.gO.copy(EB.v); E.pu = 0; E.pT = Math.max(0.6, EB.v.length() / 0.7); } else { E.u = E.yu = E.pu = 1; }
            if (EB.log) EB.log.push([P.key, 'place', film ? +t.toFixed(2) : 'play', +gp.toFixed(2)]); }
        }
        /* what the pose is, kept; then what is left of the differences laid on it */
        for (let i = 0; i < E.B.length; i++) E.S[i].copy(E.B[i].quaternion);
        if (E.hips) E.hS.copy(E.hips.position); E.gS.copy(G.position); E.yS = y;
        E.u = Math.min(1, E.u + d / E.T); E.yu = Math.min(1, E.yu + d / E.yT); E.pu = Math.min(1, E.pu + d / E.pT);
        const k = 1 - smo(E.u), ky = 1 - smo(E.yu), kp = 1 - smo(E.pu);
        if (k > 1e-4) { for (let i = 0; i < E.B.length; i++) { EB.q.identity().slerp(E.O[i], k); E.B[i].quaternion.premultiply(EB.q); } if (E.hips) E.hips.position.addScaledVector(E.hO, k); E.on = true; }
        if (ky > 1e-4) { G.rotation.y = y + E.yO * ky; E.on = true; }
        if (kp > 1e-4) { G.position.addScaledVector(E.gO, kp); E.on = true; }
        for (let i = 0; i < E.B.length; i++) E.D[i].copy(E.B[i].quaternion);
        if (E.hips) E.hD.copy(E.hips.position); E.gD.copy(G.position); E.yD = G.rotation.y;
        if (E.on) G.updateMatrixWorld(true);
      }
    }
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      let lastT = null;
      (F1.keysOf = F1.keysOf || {})[name] = keys;     // (a film's shots, for the lab: tools/probes/lab.mjs)
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          /* (an ending's knock aside is laid on the lens's own turn after the shot; taken off before the shot is solved, or the
             hold measured the knocked view and threw its lens 4.6 degrees as she shook him in C, filmpace LENS=1) */
          camera.rotation.y = 0;
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          for (const P of people) blendBack(P);
          pullOff(); for (const n in HEADH) headRead(n);
          if (onFrame) onFrame(t);
          { let cut = false; if (lastT != null) for (const K of keys) if (K.cut && K.t > lastT && K.t <= t) cut = true; lastT = t; easePeople(0, true, t, cut); }
          f1Eased(t, keys);
          /* (the shot's own segment, for a measure: the last key at or before t that is a cut. Two moments in different
             segments are either side of a cut, however near their eyes stand: filmpace read the knock's cut of 0.87 m as a
             glide and its lens change as a jump) */
          let seg = 0; for (let j = 0; j < keys.length; j++) if (keys[j].t <= t && keys[j].cut) seg = j;
          F1.seg = seg;
          filmLife(name, t, keys);
          if (post) post(t);
          f1Levels();
        },
        /* (the lens's own turn, which only an ending's knock aside writes, given back however the film ends: a skip in the
           middle of a knock leaves no frame after it to take it back) */
        end() { F1.film = ''; camera.rotation.y = 0; if (kit && kit.press) kit.press(0); if (kit && kit.hush) kit.hush(0, { secs: 0 }); for (const n of Object.keys(WORLD.ROOMS)) { WORLD.mirrorPose(n, 'hang'); WORLD.mirrorAt(n, 0); if (WORLD.mirrorMarks) WORLD.mirrorMarks(n, null); } exRoomOff(); exReset(); if (onEnd) onEnd(); }
      };
    }
    /* (M6) THE EXCHANGE'S LIVE STATE (the plan's 9.5; written by y_endings.js's exchange as he answers, read by the ending's
       picture every frame): while a round of ANSWER IT or DON'T MOVE is open the film's own clock stands still (eventWait),
       so what moves then (the mirror's shake and its rippling glass, the shape pressing out of it, Cheryl's pull on his arm)
       moves on the wall clock from here. `on` the exchange under way; `shake` and `ripple` the room speaking; `press` the
       shape (0..1) at `pc`; `crack` where it touched; `tilt` the mirror off a hook; `pose` its end (hang, in, broken);
       `jolt` a pull on his arm (its strength, easing off). R28 and R29 (20 Dec 2026), ANSWER IT's: `echo` a round open,
       `cue` its answer asked for, `bangAt` and `tapAt` the wall clock's last knock and last tap, `ep` the shape pressed by
       the call (eased toward `epT`), `ans` his answer's turn (0..1, his chant up under it), `ewLast` the wall clock's last
       frame of the exchange's track */
    const EX0 = () => ({ on: false, shake: 0, ripple: 0, press: 0, pc: [0.44, 0.58], crack: 0, crackS: 2.4, tilt: 0, pose: 'hang', jolt: 0, joltAt: 0,
                         black: false, late: false, flinch: false, flinch1At: null, flinch2At: null, lastT: 0, pulled: false,
                         voice: 0, echo: false, cue: false, bangAt: -9, tapAt: -9, ep: 0, epT: 0, ans: 0, ewLast: 0,
                         mk: null, mkEnd: -9, eph: '', eh: 0, esh: null, hurtAt: -9, rn: 0, zbT: 0 });
    const EX = EX0();
    function exReset() { Object.assign(EX, EX0()); if (EXGR.on && WORLD.gradeOver) { EXGR.on = false; WORLD.gradeOver(null, 0); } }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C1, ANSWER IT ON THE GLASS) THE KNOCKS' MARKS, from the round's live state (EX.mk,
       laid by y_endings.js; the engine's echo kind `bare`, its `onFrame` giving the round's phase and its light's place): each
       mark blooms where its knock lands and waits dimmed once his turn comes; a ring closes on it as his answer to it comes
       due; it burns white as he answers it, splits red where he let it pass; the last two rounds' knocks come from the room
       (the headboard, the ceiling, the door), and their marks only rise on the glass as his turn comes. Gone over half a
       second after the round */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C3, THE ROOM ANSWERS HOW HE PLAYS) each knock let pass and each round lost is
       felt in her room (EX.hurtAt, the night's record REC): her lamps dip and stutter and come back; the television comes on to
       static (seen in the glass, behind him) and stays on once a round is lost; her curtain stirs as if a window had opened;
       clean rounds let them settle; and after the exchange the room keeps what the night did (her lamps low after many
       misses, out after five; the set left hissing after a lost round). A function of the wall clock while the exchange runs,
       of the record after it; given back at the film's end */
    const ROOMFX = { lamp: 1, c0: null };
    function exRoom(now, t, during, after) {
      const R = WORLD.ROOMS && WORLD.ROOMS.r916; if (!R || !WORLD.tvStatic) return;
      let lamp = 1, snow = 0, sway = 0;
      if (during) { const dt = Math.max(0, now - EX.hurtAt), hit = Math.exp(-dt * 1.8);
        lamp = (1 - 0.75 * hit * (0.55 + 0.45 * Math.sin(now * 41) * Math.sin(now * 17.3))) * (1 - 0.06 * Math.min(6, REC.missed));
        snow = REC.held > 0 ? 0.5 + 0.3 * Math.exp(-dt * 1.2) : (REC.missed > 0 ? 0.65 * Math.exp(-dt * 2.4) : 0);
        sway = 0.07 * Math.exp(-dt * 0.9) * Math.sin(now * 3.1) * (REC.missed > 0 ? 1 : 0); }
      else if (after) { lamp = REC.missed >= 5 ? 0.04 : 1 - 0.07 * Math.min(4, REC.missed); snow = REC.held > 0 ? 0.32 : 0; }
      if (Math.abs(lamp - ROOMFX.lamp) > 0.01) { ROOMFX.lamp = lamp; WORLD.light('r916Lamp', lamp >= 0.995 ? null : lamp); }
      WORLD.tvStatic('r916', snow, now);
      if (ROOMFX.c0 == null && Math.abs(sway) > 0.001) ROOMFX.c0 = R.drawn || 0;
      if (ROOMFX.c0 != null) { WORLD.curtainsAt('r916', ROOMFX.c0 + sway); if (Math.abs(sway) < 0.001) ROOMFX.c0 = null; }
    }
    function exRoomOff() { if (ROOMFX.lamp !== 1) { ROOMFX.lamp = 1; WORLD.light('r916Lamp', null); } if (WORLD.tvStatic) WORLD.tvStatic('r916', 0); if (ROOMFX.c0 != null) { WORLD.curtainsAt('r916', ROOMFX.c0); ROOMFX.c0 = null; } }
    function exMarks(now) {
      const M = EX.mk; if (!M) return null;
      const fade = EX.mkEnd > 0 ? 1 - c01((now - EX.mkEnd) / 0.6) : 1;
      if (fade <= 0) { EX.mk = null; return null; }
      const ans = EX.eph === 'answer' || EX.eph === 'done';
      return M.map((m, j) => {
        const callK = m.callAt != null ? c01((now - m.callAt) / 0.12) : 0;
        const frost = m.byEar ? (EX.eph === 'cue' || ans ? 0.55 : 0) : callK * (EX.eph === 'call' ? 1 : 0.55);
        let ring = 0;
        if (EX.eph === 'answer' && m.hitAt == null && m.missAt == null && EX.esh && Number.isFinite(EX.esh[j])) { const d = EX.esh[j] - EX.eh; ring = d >= -0.03 ? 1 - c01(d / 0.2) : 0; }
        const hit = m.hitAt != null ? (m.g === 'perfect' || m.g === 'great' ? 1 : 0.7) * (0.45 + 0.55 * Math.exp(-(now - m.hitAt) * 2.2)) : 0;
        const miss = m.missAt != null ? c01((now - m.missAt) / 0.15) : 0;
        return { x: m.x, y: m.y, frost: frost * fade, ring: ring * fade, hit: hit * fade, miss: miss * fade, seed: m.seed };
      });
    }
    /* (R32 and R33, 21 Dec 2026: the AAA pass's A1, each moment its own colour) THE EXCHANGE'S OWN LOOK: the room goes cold as
       the glass takes him (its shadows blue, its colour drained a little, the edges closing), whitens as the connection comes
       (the glow up, the highlights softer: "I could see, I could hear ... but I couldn't control my body"), and is given back
       in the quiet. A function of the film's clock laid over the room's own look each frame (WORLD.gradeOver; endPic's exGrade),
       taken off whenever the exchange's state is put back */
    /* (R32 and R33, 21 Dec 2026: the AAA pass's C4) THE MOMENTS TAUGHT WHERE THEY FIRST COME: the kinds taught this sitting
       (a quick moment's brief, with START, at the first quick moment of the sitting; after a reload, at the first again) */
    const TAUGHT55 = new Set();
    /* A QUICK MOMENT MADE BIG: while its ring closes the film runs on at a fifth of its pace (the engine's ninety-sixth seam,
       `slow`), the colour drains from the edges in and his heart is heard; all of it given back as it resolves (`back` the
       cold to return to: DON'T MOVE's own where a quick moment comes inside it, whose heart then beats on) */
    const QUICKSLOW = { k: 0.2, w: 0.35 };
    function quickOpen(K, o, back = 0) {
      if (!TAUGHT55.has('quick')) { TAUGHT55.add('quick'); const fine = !!(document.body && document.body.classList.contains('finePtr'));
        Object.assign(o, { label: DATA.words.quickTitle, brief: fine ? DATA.words.quickBriefKey : DATA.words.quickBrief }); }
      if (!K) return;
      if (K.chill) K.chill(0.55, { secs: 0.15, cine: true });
      if (K.pulse && !back) K.pulse({ bpm: 140, erratic: 0.1, secs: 0.4, sound: 'u55heart', vol: 0.6 });
    }
    function quickShut(K, back = 0) { if (!K) return; if (K.chill) K.chill(back, { secs: 0.5, cine: true }); if (K.pulse && !back) K.pulse(null); }
    const EXGR = { on: false, cold: { contrast: 0.38, sat: 0.82, glow: 0.6, vignette: 0.52, shadow: [0.8, 0.93, 1.18], high: [0.94, 1.0, 1.1] } };
    /* THE NIGHT'S RECORD of the exchange (the card at the end reads it: the plan's 9.6; CP6.3): clean answers of seven, held
       past the window, early, flinches, the mirror caught (true, false or null where there was no catch), A's door, a
       black-out, the instinct pressed. Kept past the film's end; put back by the chapter's reset (storyReset) */
    const REC0 = () => ({ clean: 0, held: 0, missed: 0, flinch: 0, mirror: null, door: null, black: false, changed: false, rank: null });
    const REC = REC0();
    function recReset() { Object.assign(REC, REC0()); }
    /* where the exchange's quick moments are marked: the mirror's hook on its struck side (his left as he faces it), and her
       door's handle (A, with the pipes) */
    const _hk = new THREE.Vector3();
    const hookAt = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); M.g.localToWorld(_hk.set(-0.36, 0.5, 0.06)); return { x: _hk.x, y: _hk.y, z: _hk.z }; };
    const doorAt = () => ({ x: FL9.x + RIN.x0 + 0.3, y: 1.05, z: FL9.z + doorZ(B916) });
    /* (M7) THE NIGHT CLERK in a film: behind his desk (STATION.lobby), in his rest; and where she stands at it, on the guests'
       side, a step from the counter (the opening's draft and the endings' stood her behind it, out of sight, and he was never
       placed in a film at all) */
    const HER_DESK = { x: DESK.x1 + 0.45, z: LOB.z - 3.95 };
    function clerkAt(t) { const C = STATION.lobby.clerk; standF(cast.clerk, C.x, C.z, C.ry, t); }
    /* where Cheryl stands in a film: her station's place, else a point given */
    const herAt = (x, z, ry, t) => standF(cast.cheryl, x, z, ry, t);

    /* ================================================================ (M7) WALKS AT A WALKER'S OWN PACE. A walk eased end to end
       by one smoothstep runs half as fast again as its mean through its middle (episode 5 chapter 4's R104, build 112: a
       scurry of little steps); a person gets up to pace in about half a second, keeps it, and slows over three quarters of
       one. walkProf: at the film's moment t of a walk from t0 to t1, the share of the way covered (u) and the speed as a share
       of the cruise (v); a pure function of the clock (v6.4) */
    function walkProf(t, t0, t1, ta = 0.55, td = 0.75) {
      const D = Math.max(1e-3, t1 - t0), a = Math.min(ta, D * 0.35), d = Math.min(td, D * 0.4), vm = 1 / (D - a / 2 - d / 2), x = t - t0;
      if (x <= 0) return { u: 0, v: 0 };
      if (x >= D) return { u: 1, v: 0 };
      if (x < a) return { u: vm * x * x / (2 * a), v: x / a };
      if (x > D - d) { const r = D - x; return { u: 1 - vm * r * r / (2 * d), v: r / d }; }
      return { u: vm * (a / 2 + (x - a)), v: 1 };
    }
    /* a polyline of world [x, z] points: its length, and the point and heading at share u of it */
    const lenPts = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
    function alongPts(pts, u) {
      const L = lenPts(pts); let s = c01(u) * L;
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (s <= d || i === pts.length - 1) { const f = d > 1e-6 ? c01(s / d) : 0; return [lp(a[0], b[0], f), lp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; }
        s -= d; }
      const e = pts[pts.length - 1]; return [e[0], e[1], 0];
    }
    /* (R87 and R93, 22 Dec 2026) the same way with its corners rounded, as a person walks them: the place the mean of the way
       from WAYR metres before to WAYR after, the heading the way that mean goes; nothing at the two ends, which stay the ends */
    const WAYR = 0.5;
    function alongSoft(pts, u) {
      const L = lenPts(pts), s = c01(u) * L, r = Math.min(WAYR, s, L - s); if (!(r > 0.02) || pts.length < 3) return alongPts(pts, u);
      let x = 0, z = 0, W = 0; for (let i = -3; i <= 3; i++) { const w = 4 - Math.abs(i), a = alongPts(pts, (s + r * i / 3) / L); x += a[0] * w; z += a[1] * w; W += w; }
      const a = alongPts(pts, (s - r) / L), b = alongPts(pts, (s + r) / L); return [x / W, z / W, Math.atan2(b[0] - a[0], b[1] - a[1])];
    }
    /* the seconds a walk of these points takes at a pace (metres a second at the cruise), with its easing in and out */
    const walkSecs = (pts, mps = 1.2) => lenPts(pts) / mps + 0.65;
    /* A PERSON WALKED along `pts` from t0 to t1: her walk take's time from the ground covered (P.pace, its own metres a second),
       blended into her rest as she starts and stops, turned along the way; before t0 standing turned to `ry0`, after t1 turned
       to `ryEnd` over 0.6 s */
    function walkP(P, pts, t0, t1, t, ryEnd, ry0, take = TAKES.cheryl.walk, rest = TAKES.cheryl.rest) {
      if (!P) return;
      const pr = walkProf(t, t0, t1), [x, z, hd] = alongSoft(pts, pr.u), L = lenPts(pts);
      let ry = hd;
      /* (a turn takes what a body takes to turn that far, about 130 degrees a second, never a fixed half second: at her door she
         spun round at 440) */
      if (t <= t0) ry = ry0 != null ? ry0 : hd;
      else if (t >= t1) { const a = ryEnd != null ? angTo(hd, ryEnd) : 0; ry = hd + a * smo(c01((t - t1) / Math.max(0.6, Math.abs(a) / 2.3))); }
      else if (ry0 != null) { const a = angTo(ry0, hd), Ts = Math.max(0.5, Math.abs(a) / 2.3); if (t < t0 + Ts) ry = ry0 + a * smo(c01((t - t0) / Ts)); }
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const pace = (P.pace && P.pace[take]) || 1.1;
      if (P.acts && P.acts[take] && P.acts[rest] && pr.v > 0.001) pose(P, take, (L * pr.u) / pace, true, rest, 1 - pr.v, t);
      else if (P.acts && P.acts[rest]) pose(P, rest, t, true);
    }
    /* HIS EYES WALKED along `pts` from t0 to t1, for a film key (an eye or an aim may be a function: f1v): FT55 is the film's
       moment, set by each film's frame before its keys are read. The walker's bob is laid after the track by walkBob, from
       the same walks, so a key and its bob never disagree */
    let FT55 = 0;
    function eyeWalk(pts, t0, t1, y = EYE) {
      const f = () => { const a = alongPts(pts, walkProf(FT55, t0, t1).u); return [a[0], y, a[1]]; };
      f.walk = { pts, t0, t1 }; return f;
    }
    /* a point ahead along a walk (where his eyes go as he walks): `ahead` metres on along the way, at the height given */
    function aheadWalk(pts, t0, t1, ahead = 3, y = 1.45) {
      const L = lenPts(pts), n = pts.length, ex = pts[n - 1][0] - pts[n - 2][0], ez = pts[n - 1][1] - pts[n - 2][1], el = Math.hypot(ex, ez) || 1;
      /* (past the walk's end it runs on along the last piece: aimed at the end itself, the look went straight down onto the
         carpet as he reached it, build 38) */
      return () => { const u = walkProf(FT55, t0, t1).u, s = u * L + ahead;
        if (s <= L) { const a = alongPts(pts, s / Math.max(0.1, L)); return [a[0], y, a[1]]; }
        const o = s - L; return [pts[n - 1][0] + ex / el * o, y, pts[n - 1][1] + ez / el * o]; };
    }
    /* the bob of a walk (episode 5 chapter 4's numbers: a step every 0.74 m, up 22 mm, aside 12, a roll and a nod), by the share
       of the cruise it is going at, so it starts and stops with the walk */
    const FBOB = { step: 0.74, up: 0.022, side: 0.012, roll: 0.005, nod: 0.004 };
    function walkBob(t, walks) {
      for (const w of walks) {
        if (!(t > w.t0 && t < w.t1)) continue;
        const pr = walkProf(t, w.t0, w.t1), s = pr.u * lenPts(w.pts), ph = (s / FBOB.step) * Math.PI, k = pr.v;
        yaw.position.y += (Math.abs(Math.sin(ph)) - 0.5) * FBOB.up * 2 * k;
        yaw.position.x += Math.sin(ph * 0.5) * FBOB.side * k * Math.cos(yaw.rotation.y);
        yaw.position.z -= Math.sin(ph * 0.5) * FBOB.side * k * Math.sin(yaw.rotation.y);
        camera.rotation.z += Math.sin(ph * 0.5) * FBOB.roll * k; pitch.rotation.x += Math.sin(ph) * FBOB.nod * k;
        camera.updateMatrixWorld(true); return;
      }
    }

    /* ================================================================ (R73, R81, R85, R86 and R89, 22 Dec 2026) HOW A FILM OF THIS CHAPTER IS SHOT. Both of them are in the
       picture. Each scene is covered as a scene is: where it is first, wide, the people small in it; nearer as they speak, over one's shoulder at the other, the closest
       kept for what matters most; wide again as it ends. One side of the line between them is kept, so each always looks the same way across the cut. A cut lands on a
       sound, a word or a move; inside a shot the lens goes a little and slowly toward what the scene is about (docs/research/V33.0-CINEMATOGRAPHY.md;
       docs/V33.0-E5C5-SHOTS.md). `shotF`: one shot, from t0 to t1: its eye, aim and [phone, desk] lens at each end; `o.p` [eye, aim] a phone's own */
    const shotF = (t0, t1, name, e0, a0, f0, e1, a1, f1, o = {}) => { const { p, ...q } = o, ph = p ? Object.assign({}, p[0] ? { eyeP: p[0] } : {}, p[1] ? { atP: p[1] } : {}) : {}, ph1 = p && (p[2] || p[3]) ? { eyeP: p[2] || p[0], atP: p[3] || p[1] } : ph;
      return [keyAt(t0, name, e0, a0, Object.assign({ cut: true, fp: f0[0], fd: f0[1] }, q, ph)), keyAt(t1 - 0.01, name, e1, a1, Object.assign({ fp: f1[0], fd: f1[1], ease: 'lin' }, q, ph1))]; };
    /* WHOM EACH LOOKS AT, on their feet: `seq` [[from, place], ...] over `places` (a name -> a point of the scene; another's head among them: where he stands, never his
       living head, v25.5). The head goes a neck's turn toward it, its lean brought upright; the eyes are there first and all the way */
    const HEADH = { cheryl: 1.49, zavier: 1.62, clerk: 1.60 };
    /* WHERE A STANDING PERSON'S FACE IS, for a shot's aim and for another's eyes: over where they stand, by how far their own takes hold it from there (a stance leans: her talking take's
       head is a hand's length ahead of her feet and lower: a phone's single aimed over her feet had her face at its edge, the opening's first phone pictures). The mean of their
       rest and their talking take, read once (headRead, before anything is posed): never the living head, so a shot never sways with a take (v25.5) */
    const HEADM = {}, _hmV = new THREE.Vector3(), _hmM = new THREE.Matrix4();
    function headRead(who) {
      const P = cast[who]; if (HEADM[who] || !P || !P.ready || !P.head) return; const o = [0, 0, 0]; let n = 0;
      for (const tk of [P.rest && P.rest.take, who === 'clerk' ? null : TAKES.cheryl.talk]) { const A = tk && P.acts && P.acts[tk]; if (!A) continue; const D = A.getClip().duration;
        for (let i = 0; i < 10; i++) { pose(P, tk, D * (i + 0.5) / 10, true); P.group.updateWorldMatrix(true, true); _hmM.copy(P.group.matrixWorld).invert(); P.head.getWorldPosition(_hmV).applyMatrix4(_hmM); o[0] += _hmV.x; o[1] += _hmV.y; o[2] += _hmV.z; n++; } }
      if (n) HEADM[who] = [o[0] / n, o[1] / n + 0.085, o[2] / n + 0.04];                    // (the head's bone is at the skull's foot: the face 8 cm over it and 4 ahead)
    }
    const headAt = (who, up = 0) => () => { const P = cast[who], g = P && P.group ? P.group.position : { x: 0, y: 0, z: 0 }, M = HEADM[who]; if (!M || !P.group) return [g.x, g.y + HEADH[who] + up, g.z];
      const r = P.group.rotation.y, c = Math.cos(r), n = Math.sin(r); return [g.x + M[0] * c + M[2] * n, g.y + M[1] + up, g.z - M[0] * n + M[2] * c]; };
    function eyesF(who, seq, places, t, o = {}) {
      const P = cast[who]; if (!P || !P.ready || P.hidden || !P.group.visible) return; const g = P.group.position, ry = P.group.rotation.y, H = () => { const q = headAt(who)(); return { x: q[0], y: q[1], z: q[2] }; };
      lookNow(P, headTo(P, seq, places, t, o.s || 1.1, o.lim || 0.95, ry, H), 1, o.reach || 1.0, 0); headUp(P, o.up != null ? o.up : 0.75, null);
      P.faceGaze = 0.92; (F1.eyesOn = F1.eyesOn || {})[who] = () => headTo(P, seq, places, t + 0.16, 0.32, null, 0, H);
    }
    /* HER RIGHT ARM DRAWN BACK, as an arm that pulls a case: one moment of her own walk (Meshy's take, where its right hand is furthest behind her), held over the walk, and
       taken off before anything poses her again; and the case's grip in that hand. Read once, from the take itself */
    const PULL = { B: null, Q: null, S: null, on: false, v: new THREE.Vector3(), w: new THREE.Vector3(), g: new THREE.Vector3() };
    function pullRead(P) {
      const W = TAKES.cheryl.walk, A = P.acts && P.acts[W]; if (!A) return false; PULL.B = ['RightShoulder', 'RightArm', 'RightForeArm', 'RightHand'].map(n => slBone(P, n)); if (PULL.B.some(b => !b)) { PULL.B = null; return false; }
      const D = A.getClip().duration, inv = new THREE.Matrix4(); let best = 1e9;
      for (let i = 0; i < 48; i++) { pose(P, W, D * i / 48, true); P.group.updateWorldMatrix(true, true); inv.copy(P.group.matrixWorld).invert(); PULL.B[3].getWorldPosition(PULL.v).applyMatrix4(inv); PULL.B[1].getWorldPosition(PULL.w).applyMatrix4(inv);
        const z = PULL.v.z - PULL.w.z; if (z < best) { best = z; PULL.Q = PULL.B.map(b => b.quaternion.clone()); } }
      return true;
    }
    function pullOff() { if (PULL.on && PULL.S) { PULL.B.forEach((b, i) => b.quaternion.copy(PULL.S[i])); PULL.on = false; } }
    /* (after her pose) `k` how surely: her arm on the case, and the case where the hand is; `y0` the floor */
    function pullCase(P, k, y0 = 0) {
      if (!P || !P.ready || !PULL.Q || !(k > 0)) { if (WORLD.caseRoll) WORLD.caseRoll(null); return; }
      PULL.S = PULL.B.map(b => b.quaternion.clone()); PULL.B.forEach((b, i) => b.quaternion.slerp(PULL.Q[i], k)); PULL.on = true;
      P.group.updateWorldMatrix(true, true); PULL.B[3].getWorldPosition(PULL.v); PULL.B[2].getWorldPosition(PULL.w); PULL.g.subVectors(PULL.v, PULL.w).normalize().multiplyScalar(0.075).add(PULL.v);
      WORLD.caseRoll(PULL.g, P.group.rotation.y, y0);
    }
    /* his backpack where his back is: his upper spine's own place and turn since its bind */
    const PKQ = new THREE.Quaternion(), PKV = new THREE.Vector3(), PKO = new THREE.Vector3();
    function packOn(P, on) {
      if (!WORLD.packAt) return; const b = on && P && P.ready && P.group.visible ? slBone(P, 'Spine') : null, r = b && boneRest(P, b); if (!b || !r) { WORLD.packAt(null); return; }
      P.group.updateWorldMatrix(true, true); b.getWorldQuaternion(PKQ).multiply(r); b.getWorldPosition(PKV); PKO.set(0, -0.385, -0.115).applyQuaternion(PKQ).add(PKV); WORLD.packAt(PKO, PKQ);
    }
    /* the corridor's lamp nearest a place down it (its number in the floor's list, -1 for none) */
    const LAMPW = { i: null }, lampBy = (L, z) => { let b = -1, d = 1e9; (L || []).forEach((q, i) => { const w = q.z != null ? q.z : q.pos ? q.pos[2] : NaN; if (Number.isFinite(w) && Math.abs(w - z) < d) { d = Math.abs(w - z); b = i; } }); return b; };
    const ZSHARE0 = ZSHARE;

    /* ================================================================ F0 · ARRIVAL (the plan's 8; its clock OP55 is z_tail.js's):
       (M4: the taxi's back seat, the city streaming over its window; until then) the porch from across the drive as the taxi
       turns in under it; the lobby, the desk and the two key cards; the lift's numbers climbing; the ninth floor's corridor,
       their two doors; his door opening; play begins in his room, on its light */
    function picOpen(T) {
      /* (R68 to R86, 21 and 22 Dec 2026: "You barely improved anything in the intro cutscene"; "Ok show zavier"; "You can vary between wide shots, close ups, all kinds
         of framing, zoomed out shots, showing both characters from a distance etc. in a way that makes complete cinematic creative sense. Right now its all straight on
         framing that is really bad") THE ARRIVAL SHOT AS A FILM, the two of them in it from outside their eyes. What each picture is for:
           the wet road, and the street rising under it as he begins (R72)
           THE CAB, five sides of one tired talk: her through the rain on her window; the two of them; her; him; the road from outside, small under the train he names;
             and from behind them as the hotel comes into the windscreen
           THE HOTEL over them: from the wet road, low; the taxi goes and they are left there, small before the lit doors, and the lens climbs the dark tower
           THE DESK as a scene: the whole empty lobby; over the clerk's shoulder at them; over theirs at him; the two key cards; each face as it speaks
           THE NINTH FLOOR: the lift from its top corner; the doors opening past their two backs; the whole corridor from its far end, the two of them tiny in it; walking
             before them; and at their own doors, seven metres apart, over one's shoulder at the other
           THE WALL: both doors shut, the corridor empty, and the lens goes slowly to the wall between the two doors: what the night is about */
      const PL = WORLD.place, PO = PL.ST.porch, dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916), TR = WORLD.TAXI_REST, CV = 6.5, CX1 = LOB.x - 24, T_IN = T.zv55o1 + 1.85;
      const CW = (p) => () => { const v = WORLD.cabWorld(p); return [v.x, v.y, v.z]; }, P3 = (a) => a;
      /* THE CAB'S PACE down the street: a night taxi's while the crane goes with it, then the jam (R96: "we're still stuck in traffic"), and off again toward the hotel;
         its place the pace's own integral, so nothing jumps */
      const SPD = [[-60, 6.8], [T_IN + 0.3, 6.8], [T_IN + 2.2, 2.2], [T.zv55o8 + 0.8, 2.2], [T.zv55o8 + 4.0, CV], [1e4, CV]];
      const gone = (t) => { let d = 0; for (let i = 1; i < SPD.length; i++) { const [a, va] = SPD[i - 1], [b, vb] = SPD[i], L = b - a, u = c01((t - a) / L); d += va * L * u + (vb - va) * L * (u * u * u - u * u * u * u / 2); if (u < 1) break; } return d; };
      const D_P = gone(T.porch), cabX = (t) => CX1 - (D_P - gone(Math.min(t, T.porch)));
      const jamK = (t) => smo(c01((t - T_IN - 0.3) / 2.2)) * (1 - smo(c01((t - T.zv55o8 - 0.9) / 3.0)));
      const JAM = (t) => (t < T.out ? { x: t < T.porch ? cabX(t) : CX1 + CV * (t - T.porch), k: jamK(t), brake: jamK(t) * (0.55 + 0.45 * Math.max(0, Math.sin(t * 0.9))) } : null);
      /* (the cars the other way: one passes him as she speaks, one her last question; one goes by behind the hotel's picture) */
      for (const R of WORLD.TRAF55 || []) { const at = { red: [T.ch55o7 + 1.2, null], white: [T.ch55o8 + 0.6, null], suv: [T.out + 1.0, LOB.x + 30] }[R.name]; if (at) R.x0 = (at[1] != null ? at[1] : cabX(at[0])) - LOB.x + R.v * at[0]; }
      /* WHERE EACH OF THEM LOOKS in the cab, from when: a turn of the head eased over most of a second, its eyes there first */
      /* (R76, 22 Dec 2026: "They dont really have to look directly at each other, just make it more pensive") each keeps to their own window, tired, thinking; they talk
         without turning to one another: her eyes from her phone to the shops going by, ahead for the hotel; his out at the road, up to the viaduct as he names the train */
      const CL = { phone: CW([-0.40, 0.90, 0.44]), win: CW([-2.6, 1.02, -1.3]), far: CW([-0.30, 1.10, -6.0]), glass: CW([-2.0, 1.12, -3.2]), hisWin: CW([2.8, 1.05, -1.5]), low: CW([0.44, 0.84, -1.6]), up: CW([2.6, 1.42, -2.6]), road: CW([0.34, 1.12, -6.0]), drv: CW([0.3, 1.2, -0.5]) };
      const HERL55 = [[-9, 'phone'], [T.ch55o7 - 1.3, 'win'], [T.ch55o8 - 0.9, 'far'], [T.zv55o8 + 1.9, 'win'], [T.porch + 1.4, 'glass']];
      const HISL55 = [[-9, 'hisWin'], [T.zv55o7 - 0.5, 'low'], [T.zv55o7 + 1.9, 'hisWin'], [T.zv55o8 - 0.3, 'up'], [T.porch + 0.4, 'road'], [T.zv55o10 - 0.4, 'drv']];
      /* the taxi off the road and into the porch: a curve from the lane to its rest, at the cab's speed slowing to a stop (R87: its sides 0.84 m clear of the porch's
         front column); and away again once they are out of it, through the porch and back to the road */
      const P0 = [CX1, CAB.z], P1 = [LOB.x - 13, CAB.z], P2 = [LOB.x - 10, TR.z], P3a = [TR.x, TR.z], TD = 5.0;
      const bz = (u, a, b, c, d) => (1 - u) * (1 - u) * (1 - u) * a + 3 * (1 - u) * (1 - u) * u * b + 3 * (1 - u) * u * u * c + u * u * u * d;
      const bzd = (u, a, b, c, d) => 3 * (1 - u) * (1 - u) * (b - a) + 6 * (1 - u) * u * (c - b) + 3 * u * u * (d - c);
      const onBz = (u, A, B, E, F) => { const x = bz(u, A[0], B[0], E[0], F[0]), z = bz(u, A[1], B[1], E[1], F[1]), q = Math.max(0.005, Math.min(u, 0.995)), dx = bzd(q, A[0], B[0], E[0], F[0]), dzz = bzd(q, A[1], B[1], E[1], F[1]);
        return { x, z, y: GY_ROAD + (GY_DRIVE - GY_ROAD) * smo(c01((PL.ST.road[0] + 0.4 - z) / 0.8)), th: Math.atan2(dzz, dx) }; };
      const TL = 27.5, v0n = CV * TD / TL, taxiU = (t) => { const u = c01((t - T.porch) / TD); return Math.min(1, -2 * u * u * u + 3 * u * u + v0n * (u * u * u - 2 * u * u + u)); };
      const taxiPos = (t) => onBz(taxiU(t), P0, P1, P2, P3a), tl0 = T.out + 0.45, taxiOff = (t) => { const w = Math.max(0, t - tl0), u = 0.85 * w * w / 27; return u >= 1 ? null : onBz(u, P3a, [TR.x + 9.5, TR.z], [TR.x + 13, CAB.z], [TR.x + 26, CAB.z]); };
      /* THE TWO OF THEM ON FOOT, she on the wall's side of the corridor their doors are on, he a shoulder from her: out of the taxi and in; in from the doors; to the lift; along the
         ninth floor. `HD` the lens's point on a standing body */
      const HER = 'Listening_Gesture', walkZ = TAKES.zavier.walk, restZ = TAKES.zavier.rest, HD = (w, h) => () => { const g = cast[w].group.position; return [g.x, g.y + h, g.z]; };
      const walk2 = (hp, zp, t0, v, t, ry0, ryE) => { walkP(cast.cheryl, hp, t0, t0 + walkSecs(hp, v), t, ryE, ry0); walkP(cast.zavier, zp, t0 + 0.35, t0 + 0.35 + walkSecs(zp, v), t, ryE, ry0, walkZ, restZ); };
      const HO = [[LOB.x - 0.62, TR.z - 1.75], [LOB.x - 0.5, PO + 1.4], [LOB.x - 0.45, PO - 1.6]], ZO = [[LOB.x + 0.62, TR.z - 1.65], [LOB.x + 0.5, PO + 1.5], [LOB.x + 0.42, PO - 1.6]];
      const HI = [[LOB.x - 0.42, PO + 1.3], [LOB.x - 0.45, PO - 1.6], [LOB.x - 2.5, LOB.z - 1.4], [HER_DESK.x, HER_DESK.z]], ZI = [[LOB.x + 0.42, PO + 1.7], [LOB.x + 0.38, PO - 1.4], [LOB.x - 1.6, LOB.z - 0.8], [HER_DESK.x, HER_DESK.z + 1.12]];
      /* (R37, strictly platonic: their first picture at the desk had their two hands meeting between them: 1.3 m apart there, 0.8 in the corridor and the lift) */
      const DSK = { h: [HER_DESK.x, HER_DESK.z - 0.18], z: [HER_DESK.x + 0.04, HER_DESK.z + 1.12] };
      const HL = [DSK.h, [LOB.x - 1.6, LOB.z - 5.9], [LOB.x + 0.2, PL.LB.z0 + 1.0]], ZL = [DSK.z, [LOB.x - 2.1, LOB.z - 5.0], [LOB.x - 0.42, PL.LB.z0 + 1.25]];
      const CARH = [FL9.x + 0.40, FL9.z + 4.12], CARZ = [FL9.x - 0.42, FL9.z + 4.30], hw0 = T.hall + 0.7, VW = 1.12;
      const H9 = [CARH, [FL9.x + 0.38, FL9.z + 2.4], [FL9.x + 0.38, FL9.z - 12]], Z9 = [CARZ, [FL9.x - 0.40, FL9.z + 2.2], [FL9.x - 0.40, FL9.z - 12]];
      /* (before them down the corridor: the two at their cruise from before the cut to after it, the lens as far ahead of them all the way) */
      const tk0 = T.zv55o11 - 0.25, tz0 = FL9.z - 9, HTK = [[FL9.x + 0.39, tz0 + VW * 1.5], [FL9.x + 0.39, tz0 - 14]], ZTK = [[FL9.x - 0.40, tz0 + 0.12 + VW * 1.5], [FL9.x - 0.40, tz0 - 14]], trackZ = () => tz0 - VW * (FT55 - tk0);
      const D4 = [FL9.x + 0.12, dz + 0.12], D6 = [FL9.x + 0.22, dz6 + 0.05], HIN = [D6, [FL9.x + 0.75, dz6], [FL9.x + 2.3, dz6 + 0.12]], ZIN = [D4, [FL9.x + 0.7, dz], [FL9.x + 2.3, dz + 0.12]];
      const hi0 = T.zv55o9 + 1.1, zi0 = T.shut - 0.1;
      /* the first of the season's pictures (R72): the lens a hand's length off the wet asphalt; the pink taxi goes by close enough to touch; and it rises after it */
      const X0 = cabX(1.15) + 0.9, X1 = cabX(T_IN) - 10.5, RW = (t) => { const w = c01((t - 1.25) / (T_IN - 1.25)); return w * w * (1.45 - 0.45 * w); };
      const CRE = () => { const t = F1.t != null ? F1.t : 0, u = RW(t); return [lp(X0 + 0.25 * t, X1, u), GY_ROAD + lp(0.30, 5.4, u * (0.55 + 0.45 * u)), lp(CAB.z + 1.74, CAB.z + 0.5, u)]; };
      const CRA0 = (d) => () => { const t = F1.t != null ? F1.t : 0, k = smo(c01((t - 1.1) / 2.2)); return [lp(X0 + 17, cabX(t) + 3.2, k), GY_ROAD + lp(1.75, 1.0, k), lp(CAB.z - d, CAB.z - 0.2, k)]; };
      const PANP = () => { const u = smo(c01(((F1.t != null ? F1.t : 0) - T.zv55o7 + 0.45) / 0.95)); return CW([lp(-0.37, 0.37, u), lp(1.235, 1.245, u), 0.87])(); };
      /* (the train's picture stands on the kerb just short of a street lamp's post, the nearest to where the cab comes in it: b_world.js LAMPX) */
      const LX0 = (() => { const x = cabX(T.zv55o8 + 1.62) + 9.5; let b = 1e9; for (let i = 0; i < 16; i++) { const q = LAMPX(i) - 1.7; if (q >= x && q < b) b = q; } return b < x + 22 ? b : x + 4; })();
      const c1 = T.ch55o7 + 3.72, tr0 = T.zv55o8 + 1.62, tr1 = T.zv55o8 + 3.62, EXT = (t) => t < T_IN || (t >= tr0 && t < tr1);
      const SH = shotF, xT = (d) => () => cabX(FT55) + d, dT = T.desk, o2 = T.ck55o1 + 3.28;
      const keys = [].concat(
        SH(0, T_IN, 'crane', CRE, CRA0(1.6), [62, 46], CRE, CRA0(1.6), [60, 48], { atP: CRA0(3.2), focus: false, ease: null }),
        /* THE CAB. 1 · from the road beside her window, through the rain on it: her face lit by her phone, him a shape beyond her */
        SH(T_IN, c1, 'window', CW([-1.66, 1.25, 0.40]), CW([0.02, 1.235, 0.83]), [38, 28], CW([-1.30, 1.25, 0.54]), CW([0.0, 1.235, 0.86]), [35.5, 26], { p: [null, CW([-0.36, 1.235, 0.80])], focus: false }),
        /* 2 · between the front seats, looking back at the two of them, the car behind them in the rear glass (a phone's narrow picture turns from her to him as he answers) */
        SH(c1, T.ch55o8 - 0.35, 'two', CW([0.0, 1.25, -0.34]), CW([0.0, 1.215, 0.9]), [42, 34], CW([0.0, 1.25, -0.27]), CW([0.0, 1.215, 0.9]), [40, 33], { p: [null, PANP], focus: false }),
        /* 3 · hers alone, turned to her window and the wet lights in it, room in the picture where she looks */
        SH(T.ch55o8 - 0.35, T.zv55o8 - 0.2, 'hers', CW([0.17, 1.275, 0.22]), CW([-0.45, 1.235, 0.80]), [40, 31], CW([0.12, 1.275, 0.27]), CW([-0.455, 1.24, 0.80]), [38.5, 30], { p: [null, CW([-0.40, 1.24, 0.85])] }),
        /* 4 · his: "Not far now.", his eyes going up; and what he sees, from the road: the train over them, the taxi small in the jam under it */
        SH(T.zv55o8 - 0.2, tr0, 'his', CW([-0.22, 1.255, 0.24]), CW([0.45, 1.255, 0.76]), [41, 32], CW([-0.19, 1.255, 0.265]), CW([0.452, 1.257, 0.765]), [40, 31.2], { p: [null, CW([0.40, 1.255, 0.81])] }),
        SH(tr0, tr1, 'train', [LX0, 0.72, CAB.z - 2.9], [LX0 - 17, 7.2, CAB.z + 5.1], [76, 65], [LX0 + 0.25, 0.78, CAB.z - 2.9], [LX0 - 17, 7.7, CAB.z + 5.1], [75, 64], { focus: false }),
        SH(tr1, T.porch, 'his', CW([-0.17, 1.255, 0.285]), CW([0.453, 1.258, 0.767]), [39.5, 30.8], CW([-0.14, 1.255, 0.31]), CW([0.455, 1.26, 0.77]), [38.5, 30], { p: [null, CW([0.40, 1.258, 0.81])] }),
        /* 5 · from behind them both, on the shelf under the rear glass: their heads dark at the picture's sides, the garland swinging; the cab turns in, the lobby's lit glass swinging into the windscreen */
        SH(T.porch, T.dr55o1 - 0.2, 'behind', CW([0.0, 1.25, 1.46]), CW([-0.02, 1.13, -2.4]), [66, 50], CW([0.0, 1.27, 1.06]), CW([-0.10, 1.13, -2.4]), [62, 47], { focus: false }),
        /* and past her, dark against it: the lobby's lit glass drawing up at her window: "This is your hotel." */
        SH(T.dr55o1 - 0.2, T.zv55o10 - 0.12, 'arrive', CW([0.50, 1.27, 0.62]), CW([-1.2, 1.17, 0.86]), [50, 40], CW([0.46, 1.27, 0.64]), CW([-1.2, 1.17, 0.86]), [48, 38.5], { focus: false }),
        SH(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.20, 1.26, 0.20]), CW([0.44, 1.255, 0.78]), [41, 32], CW([-0.17, 1.26, 0.23]), CW([0.445, 1.257, 0.78]), [40, 31], { p: [null, CW([0.39, 1.256, 0.82])] }),
        /* THE HOTEL: low on the wet road; the taxi pulls away and there they are, small before the lit doors; the lens climbs the tower over them */
        [keyAt(T.out, 'hotel', [LOB.x + 7.6, GY_ROAD + 0.62, LOB.z + 17.4], [LOB.x + 0.1, 1.5, PO + 1], { cut: true, fp: 50, fd: 40, focus: false }),
         keyAt(T.out + 2.5, 'hotel', [LOB.x + 7.3, GY_ROAD + 0.75, LOB.z + 17.6], [LOB.x - 0.1, 1.9, PO + 0.6], { fp: 52, fd: 42, focus: false }),
         keyAt(T.in - 0.01, 'hotel', [LOB.x + 7.0, 1.0, LOB.z + 18.4], [LOB.x - 1.4, 18.0, PO - 0.5], { fp: 66, fd: 55, focus: false })],
        /* INSIDE: the doors slide apart and they come in out of the night, toward the lens */
        SH(T.in, T.desk, 'in', [LOB.x + 1.0, 1.22, LOB.z - 3.7], [LOB.x + 0.02, 1.3, PO], [46, 36], [LOB.x + 0.85, 1.24, LOB.z - 3.8], [LOB.x - 1.0, 1.3, PO - 2.4], [48, 38], { focus: false }),
        /* THE DESK. the whole lobby, empty but for the three of them, and the lens coming in */
        SH(dT, T.zv55o12 + 2.18, 'lobby', [LOB.x + 2.4, 0.8, LOB.z - 9.1], [LOB.x - 3.6, 1.32, LOB.z - 2.7], [62, 46], [LOB.x + 1.9, 0.9, LOB.z - 8.5], [LOB.x - 3.7, 1.34, LOB.z - 2.8], [58, 43], { focus: false }),
        /* over the clerk's shoulder at the two of them */
        SH(T.zv55o12 + 2.18, T.ck55o1 - 0.12, 'atThem', [DESK.x0 - 0.62, 1.66, LOB.z - 4.42], [HER_DESK.x, 1.43, HER_DESK.z + 0.52], [44, 36], [DESK.x0 - 0.56, 1.66, LOB.z - 4.40], [HER_DESK.x, 1.44, HER_DESK.z + 0.53], [42, 34.5], { p: [null, headAt('zavier', -0.12)] }),
        /* over theirs at him, until the numbers: the two key cards */
        SH(T.ck55o1 - 0.12, T.ck55o1 + 1.52, 'atHim', [LOB.x - 2.95, 1.62, LOB.z - 4.78], [DESK.x0 - 0.34, 1.47, LOB.z - 3.42], [44, 34], [LOB.x - 3.0, 1.62, LOB.z - 4.74], [DESK.x0 - 0.34, 1.47, LOB.z - 3.42], [43, 33], {}),
        SH(T.ck55o1 + 1.52, T.ch55o12 - 0.2, 'cards', [DESK.x1 + 0.27, DESK.top + 0.27, LOB.z - 3.62], [DESK.x1 - 0.045, DESK.top + 0.045, LOB.z - 3.67], [70, 33], [DESK.x1 + 0.24, DESK.top + 0.24, LOB.z - 3.79], [DESK.x1 - 0.045, DESK.top + 0.045, LOB.z - 3.755], [66, 31], { focus: false }),
        /* her, and she turns to him on the last of it */
        SH(T.ch55o12 - 0.2, T.ch55o11 - 0.15, 'her', [DESK.x0 - 0.18, 1.56, LOB.z - 4.30], headAt('cheryl', -0.05), [38, 30], [DESK.x0 - 0.08, 1.55, LOB.z - 4.27], headAt('cheryl', -0.05), [36, 28], {}),
        SH(T.ch55o11 - 0.15, T.lift, 'atThem', [DESK.x0 - 0.62, 1.66, LOB.z - 4.42], [HER_DESK.x, 1.43, HER_DESK.z + 0.48], [44, 36], [DESK.x0 - 0.68, 1.66, LOB.z - 4.44], [HER_DESK.x, 1.42, HER_DESK.z + 0.44], [46, 37.5], { p: [null, headAt('cheryl', -0.08)] }),
        /* across the lobby after them to the brass doors */
        SH(T.lift, T.ride, 'liftL', [LOB.x + 2.7, 1.05, LOB.z + 1.6], [LOB.x - 1.7, 1.25, PL.LB.z0 + 1], [50, 40], [LOB.x + 2.3, 1.1, LOB.z + 0.6], [LOB.x - 0.1, 1.25, PL.LB.z0], [46, 37], { focus: false }),
        /* THE LIFT, from its top corner, nobody speaking */
        SH(T.ride, T.hall - 0.35, 'car', [FL9.x + 0.68, 2.22, FL9.z + 3.46], [FL9.x - 0.1, 1.12, FL9.z + 4.42], [78, 64], [FL9.x + 0.66, 2.16, FL9.z + 3.48], [FL9.x - 0.1, 1.16, FL9.z + 4.42], [76, 62], { focus: false }),
        /* past their two backs, the doors opening on the length of the corridor */
        SH(T.hall - 0.35, T.hall + 1.7, 'out9', [FL9.x + 0.02, 1.36, FL9.z + 4.84], [FL9.x, 1.28, FL9.z - 6], [72, 60], [FL9.x + 0.02, 1.34, FL9.z + 4.70], [FL9.x, 1.26, FL9.z - 6], [70, 58], { focus: false }),
        /* the whole of it from the far end, the two of them tiny in it */
        SH(T.hall + 1.7, tk0, 'far', [FL9.x, 0.95, FL9.z - 32.4], [FL9.x, 1.12, FL9.z + 3.2], [20, 17], [FL9.x, 0.97, FL9.z - 32.0], [FL9.x, 1.12, FL9.z + 3.2], [19, 16], { focus: false }),
        SH(tk0, T.doors, 'before', () => [FL9.x - 0.10, 1.36, trackZ() - 2.35], () => [FL9.x + 0.02, 1.38, trackZ()], [46, 38], () => [FL9.x - 0.10, 1.37, trackZ() - 2.05], () => [FL9.x + 0.02, 1.39, trackZ()], [45, 36.5], {}),
        /* AT THEIR DOORS, seven metres apart: over his shoulder at her; over hers at him; her; him, and the corridor he looks down */
        SH(T.doors, T.zv55o4 - 0.18, 'toHer', [FL9.x - 0.56, 1.52, dz + 1.75], [FL9.x + 0.10, 1.40, dz6], [38, 30], [FL9.x - 0.56, 1.52, dz + 1.60], [FL9.x + 0.10, 1.41, dz6], [37, 29], { focus: false, p: [null, [FL9.x + 0.2, 1.40, dz6]] }),
        SH(T.zv55o4 - 0.18, T.ch55o10 - 0.18, 'toHim', [FL9.x - 0.56, 1.50, dz6 - 1.35], [FL9.x + 0.14, 1.42, dz], [38, 30], [FL9.x - 0.56, 1.50, dz6 - 1.22], [FL9.x + 0.14, 1.43, dz], [37, 29], { focus: false, p: [null, [FL9.x + 0.12, 1.45, dz]] }),
        SH(T.ch55o10 - 0.18, T.zv55o9 - 0.18, 'her', [FL9.x - 0.42, 1.50, dz6 + 2.35], [FL9.x + 0.12, 1.45, dz6], [38, 30], [FL9.x - 0.40, 1.50, dz6 + 2.15], [FL9.x + 0.12, 1.455, dz6], [36, 28.5], { p: [null, headAt('cheryl', -0.06)] }),
        SH(T.zv55o9 - 0.18, T.shut, 'him', [FL9.x - 0.46, 1.55, dz - 2.25], [FL9.x + 0.02, 1.55, dz + 0.1], [38, 30], [FL9.x - 0.45, 1.55, dz - 1.95], [FL9.x + 0.03, 1.56, dz + 0.1], [36, 28.5], { p: [null, headAt('zavier', -0.06)] }),
        /* THE WALL BETWEEN THEM: his door shuts after hers; nobody; and slowly nearer to it, to the black */
        [keyAt(T.shut, 'wall', [FL9.x - 0.60, 1.46, dz + 3.5], [FL9.x + 0.62, 1.22, dz6 + 0.8], { cut: true, fp: 58, fd: 44, focus: false, atP: [FL9.x + 0.72, 1.24, dz6 + 2.4] }),
         keyAt(T.shut + 2.9, 'wall', [FL9.x - 0.58, 1.46, dz + 3.0], [FL9.x + 0.66, 1.23, dz6 + 1.2], { fp: 57, fd: 43.5, focus: false, atP: [FL9.x + 0.76, 1.25, dz6 + 2.6] }),
         keyAt(T.end, 'wall', [FL9.x - 0.62, 1.42, dz - 1.0], [FL9.x + COR.x1, 1.30, FL9.z + ZSHARE0], { fp: 52, fd: 40, focus: false })]
      );
      /* WHOM EACH LOOKS AT once they are on their feet */
      const PT = { ck: headAt('clerk'), ch: headAt('cheryl'), zv: headAt('zavier'), cards: P3(() => [DESK.x1 - 0.1, DESK.top, LOB.z - 3.5]), doorsIn: () => [LOB.x, 1.5, PO], tower: () => [LOB.x - 0.5, 9, PO], room: () => [LOB.x + 2.5, 1.6, LOB.z - 6], lift: () => [LOB.x, 1.5, PL.LB.z0],
        num: () => [FL9.x, 2.2, FL9.z + COR.zl], floor: () => [FL9.x + 0.1, 0.2, FL9.z + 2.4], ahead: () => [FL9.x, 1.45, FL9.z + COR.ze], aheadL: () => [FL9.x - 0.5, 1.45, trackZ() - 7], floorA: () => [FL9.x + 0.3, 0.35, trackZ() - 4], doorsL: () => [FL9.x + 1.0, 1.5, trackZ() - 3.4], handle6: () => [FL9.x + 1.0, 1.05, dz6 + 0.3], handle4: () => [FL9.x + 1.0, 1.05, dz + 0.3], end: () => [FL9.x + 0.1, 1.5, FL9.z + COR.ze + 1] };
      const LKH = [[-9, 'doorsIn'], [T.in + 1.2, 'room'], [T.desk - 0.4, 'ck'], [T.zv55o12 + 0.6, 'zv'], [T.ck55o1 - 0.1, 'ck'], [T.ck55o1 + 3.3, 'cards'], [T.ch55o12 - 0.25, 'ck'], [T.ch55o11 + 2.55, 'lift'], [T.ride, 'num'], [T.hall + 0.2, 'ahead'],
        [T.zv55o11 + 1.0, 'floorA'], [T.zv55o11 + 3.1, 'aheadL'], [T.doors, 'zv'], [T.ch55o10 + 3.0, 'handle6'], [T.ch55o10 + 3.7, 'zv']];
      const LKZ = [[-9, 'doorsIn'], [T.in + 2.0, 'ck'], [T.ck55o1 + 1.5, 'cards'], [T.ck55o1 + 3.5, 'ck'], [T.ch55o12 + 0.3, 'ch'], [T.ck55o2, 'ck'], [T.ch55o11 + 2.8, 'lift'], [T.ride, 'num'], [T.hall + 0.2, 'ahead'], [T.zv55o11 + 0.3, 'doorsL'], [T.zv55o11 + 2.6, 'ahead'], [T.ch55o13 + 0.8, 'ch'], [T.ch55o13 + 2.2, 'ahead'], [T.doors, 'ch'], [T.zv55o9 + 2.55, 'end'], [T.shut - 0.35, 'handle4']];
      const LKC = [[-9, 'doorsIn'], [T.desk, 'zv'], [T.ck55o1 + 3.0, 'ch'], [T.ch55o11 + 2.9, 'zv']];
      /* (their faces full where the lens is near enough to see them: the full body asked for by the shot, never by the lens's distance alone: a long lens is near) */
      const NEARF = new Set(['atThem', 'her', 'him', 'car', 'before', 'toHer', 'toHim']);
      const DOORK = (t) => smo(c01((t - (T.out + 2.3)) / 0.9)) * (1 - smo(c01((t - (T.in + 2.6)) / 1.0)));
      return stubFilm('open', keys, [[0, 'TAXI'], [T.out, 'STREET'], [T.in, 'LOBBY'], [T.ride, 'HALL']], (t) => {
        F1.t = t; FT55 = t; const C = cast.cheryl, Z = cast.zavier; if (!PULL.Q && C && C.ready) pullRead(C);
        /* (M8) the places' own sound under the arrival's music (its cue: z_tail.js), each eased in and out as its place comes and goes, a function of the film's clock */
        { const into = (a, w) => smo(c01((t - a) / w)), outof = (b, w) => 1 - smo(c01((t - b) / w)), tx = into(tr0 - 0.05, 0.15) * outof(tr1 - 0.05, 0.15);
          bedsFilm({ taxi: 0.55 * into(T_IN - 0.15, 0.3) * outof(T.out - 0.1, 0.3) * (1 - 0.7 * tx), street: 0.5 * outof(T_IN - 0.15, 0.3) + 0.45 * tx + 0.55 * into(T.out - 0.1, 0.3) * outof(T.in - 0.1, 0.4) + 0.2 * into(T.in - 0.1, 0.4) * outof(T.in + 3.4, 1.0),
                     lobby: 0.45 * into(T.in - 0.1, 0.5) * outof(T.ride - 0.1, 0.3), cor: 0.45 * into(T.ride - 0.1, 0.3) }); }
        const S0 = (k => k ? k.name : '')(keys.filter(k => k.cut && k.t <= t).pop());
        if (EXT(t)) {
          /* (R33, B1; R96) the taxi seen from outside on its way, its back seat not drawn, nobody in it seen */
          WORLD.roadMirror(true); WORLD.cabAt(null); WORLD.taxiAt(cabX(t), CAB.z, 0, GY_ROAD, jamK(t) * 0.7); WORLD.skyTrain(t < T.zv55o8 ? -400 : cabX(t) + 96 - 34 * (t - T.zv55o8));
          phoneLight(C, 0); hideF(C); hideF(cast.driver); hideF(Z); cabPeople(null); filmLightSet(null); WORLD.caseRoll(null); WORLD.packAt(null);
        } else if (t < T.out) {
          WORLD.caseRoll(null); WORLD.packAt(null);
          WORLD.roadMirror(false);
          CAB.lampK = 1 - 0.72 * jamK(t);                                                    // (crawling under them, a lamp's patch stands on a face for seconds: a quarter of its light)
          if (t < T.porch) WORLD.cabAt(cabX(t), 0, t);
          else { const q = taxiPos(t); WORLD.cabAt(q.x, q.th, t, q.z, q.y, smo(c01((t - T.porch - 2.2) / 1.6))); }
          WORLD.taxiAt(null); WORLD.skyTrain(t < T.zv55o8 ? -400 : t < T.porch ? cabX(t) + 96 - 34 * (t - T.zv55o8) : LOB.x - 40 + 16 * (t - T.porch));     // (R69: a train over the road the other way, as he says it)
          CAB.brake = 0; CAB.phone = smo(c01((t - T_IN + 1.0) / 0.4)) * (1 - smo(c01((t - T.ch55o7 - 0.2) / 0.7)));
          CAB.train = smo(c01((t - T.zv55o8 - 0.35) / 0.5)) * (1 - smo(c01((t - T.zv55o8 - 2.9) / 0.8)));
          const HH = () => WORLD.cabWorld(CAB.her), HZ = () => WORLD.cabWorld(CAB.him);
          cabSeat(C, 'cheryl', seatT(t), headTo(C, HERL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HH), 0.95, TAKES.cheryl.seat, 0.92);
          cabSeat(Z, 'zavier', seatT(t + 3.1), headTo(Z, HISL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HZ), 0.95, TAKES.zavier.seat, 0.95);
          for (const [P, q] of [[C, HERL55], [Z, HISL55]]) if (P) { P.force = 0; P.faceGaze = 0.92; F1.eyesOn = F1.eyesOn || {}; F1.eyesOn[P === C ? 'cheryl' : 'zavier'] = () => headTo(P, q, CL, t + 0.18, 0.34, null, 0, P === C ? HH : HZ); }
          phoneLight(C, 0);                                                                  // (since R69 the cabin's own lamps light her: cabPeople)
          { const ah = WORLD.cabWorld([CAB.drv[0], 1.2, -6.0]); cabSeat(cast.driver, 'driver', 0.75 + 0.5 * Math.sin(t * 0.55), [ah.x, ah.y, ah.z], 0.8, TAKES.driver.rest, 0.7); }
          filmLightSet(CABDARK); cabPeople({ cheryl: 'her', zavier: 'him', driver: 'drv' });
        } else {
          WORLD.cabAt(null); phoneLight(C, 0); hideF(cast.driver); cabPeople(null); filmLightSet(null); WORLD.roadMirror(t < T.in);
          for (const P of [C, Z]) if (P) P.force = NEARF.has(S0) ? 0 : null;
          if (t < T.ride) { const q = taxiOff(t); if (q) WORLD.taxiAt(q.x, q.z, q.th, q.y, t < tl0 ? 1 : 0); else WORLD.taxiAt(null); WORLD.skyTrain(LOB.x - 40 + 16 * (t - T.porch)); }
          else { WORLD.taxiAt(null); WORLD.skyTrain(null); }
          /* THE TWO OF THEM */
          if (t < T.in) walk2(HO, ZO, T.out + 1.5, 1.12, t, Math.PI, null);
          else if (t < T.desk) walk2(HI, ZI, T.in - 0.6, 1.16, t, Math.PI, -Math.PI / 2);
          else if (t < T.lift) { standF(C, DSK.h[0], DSK.h[1], -Math.PI / 2 + 0.16 + 0.5 * smo(c01((t - T.ch55o11 - 2.5) / 0.9)) * 0, t, t >= T.ch55o12 - 0.3 && t < T.ch55o11 + 3.0 ? HER : null); standF(Z, DSK.z[0], DSK.z[1], -Math.PI / 2 - 0.12, t, t >= T.zv55o12 - 0.3 && t < T.zv55o12 + 4.2 ? HER : null); }
          else if (t < T.ride) walk2(HL, ZL, T.lift - 0.25, 1.15, t, -Math.PI / 2, Math.PI);
          else if (t < T.hall + 0.3) { standF(C, CARH[0], CARH[1], Math.PI, t); standF(Z, CARZ[0], CARZ[1], Math.PI, t + 2.4); }
          else if (t < tk0) walk2(H9, Z9, hw0, VW, t, Math.PI, null);
          else if (t < T.doors) walk2(HTK, ZTK, tk0 - 1.5, VW, t, Math.PI, null);
          else {
            const hw1 = hi0 + walkSecs(HIN, 0.95), zw1 = zi0 + walkSecs(ZIN, 0.95);
            if (t < hi0) standF(C, D6[0], D6[1], 0.30, t, (t >= T.ch55o6 - 0.2 && t < T.ch55o6 + 4.6) || (t >= T.ch55o10 - 0.2 && t < T.ch55o10 + 3.4) ? HER : null); else if (t < hw1 + 0.1) walkP(C, HIN, hi0, hw1, t, null, 0.30); else hideF(C);
            if (t < zi0) standF(Z, D4[0], D4[1], Math.PI - 0.30, t + 1.3); else if (t < zw1 + 0.1) walkP(Z, ZIN, zi0, zw1, t, null, Math.PI - 0.30, walkZ, restZ); else hideF(Z);
          }
          eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t);
          /* (the drive lies 15 cm under the lobby's floor) */
          for (const P of [C, Z]) if (P && P.group.visible && t < T.desk) P.group.position.y = GY_DRIVE * smo(c01((P.group.position.z - PO - 0.05) / 0.5));
          /* HER CASE AND HIS BAG: pulled as she walks, stood by her where she stands; his bag on his back until his door has shut on him */
          const wk = t < T.in ? smo(c01((t - T.out - 1.3) / 0.5)) : t < T.desk ? 1 : t < T.lift ? 0 : t < T.ride ? smo(c01((t - T.lift + 0.1) / 0.5)) : t < hw0 ? 0 : t < T.doors ? smo(c01((t - hw0) / 0.5)) : t < hi0 ? 0 : 1;
          if (C && C.group.visible && wk > 0.02) pullCase(C, wk, C.group.position.y);
          else if (C && C.group.visible) { const q = t < T.in ? [LOB.x - 1.05, TR.z - 1.95, Math.PI, GY_DRIVE] : t < T.lift ? [HER_DESK.x + 0.12, HER_DESK.z - 0.66, -Math.PI / 2, 0] : t < T.doors ? [CARH[0] + 0.02, CARH[1] + 0.42, Math.PI, 0] : [D6[0] - 0.42, D6[1] + 0.02, 0.1, 0]; WORLD.caseStand(q[0], q[1], q[2], q[3]); }
          else WORLD.caseRoll(null);
          packOn(Z, Z && Z.group.visible);
        }
        if (t >= T.in && t < T.ride) { clerkAt(t); eyesF('clerk', LKC, PT, t, { lim: 0.7 }); } else hideF(cast.clerk);
        /* (R33, the AAA pass's A4) the street's traffic, both ways, while the street is in sight; (R65) and its people near midnight */
        if (WORLD.streetTraffic) WORLD.streetTraffic(t < T.ride ? t : null, JAM(t));
        if (WORLD.streetPeople) WORLD.streetPeople(t < T.ride ? t : null);
        if (WORLD.keyCardsOn) WORLD.keyCardsOn(t >= T.ck55o1 + 0.9 && t < T.ch55o11 + 1.2);
        /* the glass doors for the two of them, the lift's in the lobby at its bell, the car's shut as it goes up and opening on the corridor; its number climbing */
        if (WORLD.lobbyDoors) WORLD.lobbyDoors(t < T.ride ? DOORK(t) : 0);
        WORLD.liftDoors('L', t < T.ride ? smo(c01((t - T.lift - 0.7) / 1.0)) : 0);
        WORLD.liftNum(t < T.ride ? 'G' : t < T.ride + 0.9 ? '5' : t < T.ride + 1.8 ? '7' : '9', t >= T.ride && t < T.hall - 0.4 ? 1 : 0);
        WORLD.liftDoors(9, t < T.ride ? 1 : smo(c01((t - T.hall) / 1.0)));
        /* their two doors: each card read green, each opened before they go in, each shut behind them */
        WORLD.doorOpen(9, 916, smo(c01((t - T.zv55o9 + 0.7) / 1.0)) * (1 - smo(c01((t - T.shut - 0.35) / 1.25))));
        WORLD.doorOpen(9, 914, smo(c01((t - T.shut + 1.15) / 0.9)) * (1 - smo(c01((t - T.shut - 2.2) / 1.25))));
        WORLD.doorLed(9, 916, t >= T.ch55o10 + 3.3 && t < T.shut + 1.6);
        WORLD.doorLed(9, 914, t >= T.shut - 1.35 && t < T.shut + 3.0);
        /* (the lamp by that wall dips once, as if something had leaned on it, before the black) */
        { const L9 = WORLD.FLOORS['9'].lamps; if (LAMPW.i == null) LAMPW.i = lampBy(L9, FL9.z + ZSHARE0); if (LAMPW.i >= 0) { const d = t - (T.end - 3.1); WORLD.lampK(9, LAMPW.i, d > 0 && d < 0.9 ? 1 - 0.75 * Math.pow(Math.sin(Math.PI * d / 0.9), 2) * (0.6 + 0.4 * Math.sin(d * 46)) : 1); } }
      }, () => { WORLD.cabEye(); }, () => { WORLD.roadMirror(false); cabPeople(null); filmLightSet(null); F1.eyesOn = null; hideF(cast.zavier); hideF(cast.cheryl); for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } WORLD.cabAt(null); WORLD.taxiAt(null); WORLD.skyTrain(null); WORLD.caseRoll(null); WORLD.packAt(null); pullOff(); if (WORLD.streetTraffic) WORLD.streetTraffic(null); if (WORLD.streetPeople) WORLD.streetPeople(null); if (WORLD.keyCardsOn) WORLD.keyCardsOn(false); if (WORLD.lobbyDoors) WORLD.lobbyDoors(0); WORLD.liftDoors('L', 0); WORLD.liftDoors(9, 1); WORLD.doorOpen(9, 914, 0); WORLD.doorOpen(9, 916, 0); if (LAMPW.i >= 0) WORLD.lampK(9, LAMPW.i, 1); phoneLight(cast.cheryl, 0); hideF(cast.driver); hideF(cast.clerk); });
    }

    /* ================================================================ F1 · THE KNOCK (the plan's 8; its clock KN55): his door
       opens; Cheryl in the corridor in the hotel's slippers, arms folded, half laughing; her two questions and his answer;
       through her open door a blow inside her wall; she turns to look; he follows her into her room. Play takes it just
       inside her door */
    /* (the knock is TWO films, its choice made in play between them, she waiting at his door: the night's second CHOOSE,
       the plan's 9.3. The first ends on play's own view from the door station, STATION.door; the second begins on it) */
    /* (R54 and R57, 21 Dec 2026: "not with so many jerky cuts, static camera looking at faces, loss of context by jumping around
       frames and scenes instead of a seamless connected movie") ONE TAKE FROM WHERE THE KNOCK FOUND HIM: his eyes begin on
       play's own picture; he turns to his door and goes to it at a walker's pace (round the bed's foot where it stands
       between); the door swings open on her in the corridor and his eyes rise through the opening to her face; he steps
       into the doorway as she talks; no cut. knockWay is read once as the film is made: knockLead (z_tail.js knockClock) is
       how long all that takes before her first line */
    function knockWay() {
      const dz = FL9.z + doorZ(B914), H = playView('home'), IN = [WORLD_AT.spawn.x + 0.5, dz];
      const way = wayTo([H.eye[0], H.eye[2]], IN, [[R9.X(4.85), R9.Z(2.6)], [R9.X(2.3), R9.Z(2.6)]]) || [[H.eye[0], H.eye[2]], IN];
      const L = lenPts(way), walk = L > 0.3 ? walkSecs(way, 1.3) : 0;
      return { H, IN, way, walk, open: 0.25 + Math.max(0.3, walk - 0.3) };
    }
    const knockLead = () => knockWay().open + 1.25;
    /* (R73, R85, R86 and R89, 22 Dec 2026) THE KNOCK AS A SCENE: his own eyes to the door, until it is open on her and she has asked; then the corridor itself, the two of them in it:
       her at his door from down the corridor; over his shoulder at her, over hers at him, the size closing as it stops being a joke; the long empty corridor as she says there was
       nobody in it; and on "who was knocking?" the picture is from beside HER open door, with nobody in the room behind it. Then his own eyes again, for the choice */
    const KNK = { z: { x: FL9.x + 1.02, z: FL9.z + doorZ(B914) - 0.02 }, ry: -Math.PI / 2 };
    const FAR9 = (x, y, dz) => [FL9.x + x, y, FL9.z + doorZ(B916) + dz];
    function picKnock(T) {
      const dz = FL9.z + doorZ(B914), D = STATION.door, W = knockWay(), HX = D.cheryl.x, HZ = D.cheryl.z;
      const walks = [], w0 = 0.25, w1 = w0 + W.walk;
      const fW = W.walk > 0 ? (() => { const f = eyeWalk(W.way, w0, w1); walks.push(f.walk); return f; })() : null;
      /* the door's face from inside, at a handle's height; her real head in the corridor */
      const DOORF = [FL9.x + RIN.x0 + 0.05, 1.35, dz], herLive = () => headLive(cast.cheryl, [D.cheryl.x, 1.5, D.cheryl.z]);
      const cA = T.ch55k1 + 1.42, bk = T.hold + 0.85, k7b = T.ch55k7 + 4.62, k2b = T.ch55k2 + 5.75;
      let keys = [];
      const k = (t, name, eye, at, fp, fd) => { const last = keys.length ? keys[keys.length - 1].t : -1;
        keys.push(keyAt(Math.max(t, last + 0.15), name, eye, at, { fp, fd, flow: true })); };
      k(0, 'home', W.H.eye, W.H.at, 72, 72);
      if (fW) { k(w0 + 0.4, 'go', fW, DOORF, 66, 58); k(w1, 'go', fW, DOORF, 62, 52); }
      else k(0.5, 'door', [W.IN[0], EYE, W.IN[1]], DOORF, 62, 52);
      /* the door opens on her: his eyes up through the opening to her face, and into the doorway */
      k(W.open + 0.9, 'open', [W.IN[0] - 0.15, EYE, W.IN[1]], herLive, 56, 46);
      k(T.her, 'her', [D.at.x + 0.1, EYE, dz], herLive, 52, 42);
      k(cA - 0.02, 'her', [D.at.x, EYE, dz], herLive, 50, 40);
      const SH = shotF, BH = [FL9.x + 2.12, 1.60, dz - 0.20], TH = headAt('cheryl', -0.07), BC = [HX - 0.60, 1.52, HZ - 0.62], TZ = headAt('zavier', -0.12);
      keys = keys.concat(
        SH(cA, (L => Number.isFinite(L) ? L : T.zv55k1)(T.ch55k0) - 0.15, 'two', [FL9.x - 0.42, 1.36, dz - 2.7], [FL9.x + 0.40, 1.30, dz], [50, 42], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.31, dz], [48, 40], { p: [null, [FL9.x + 0.30, 1.32, dz]] }),
        Number.isFinite(T.ch55k0) ? SH(T.ch55k0 - 0.15, T.zv55k1 - 0.15, 'toHer', BH, TH, [44, 34], [BH[0] - 0.08, BH[1], BH[2]], TH, [42, 32], {}) : [],
        SH(T.zv55k1 - 0.15, T.ch55k7 - 0.15, 'toHim', BC, TZ, [48, 40], [BC[0] + 0.04, BC[1], BC[2] + 0.03], TZ, [46, 38], {}),
        SH(T.ch55k7 - 0.15, k7b, 'toHer', BH, TH, [42, 32], [BH[0] - 0.14, BH[1], BH[2] + 0.02], TH, [39, 29], {}),
        /* "and there was nobody outside." */
        SH(k7b, T.zv55k5 - 0.15, 'empty', [FL9.x + 0.02, 1.02, FL9.z + 2.6], [FL9.x, 1.12, dz - 2], [24, 20], [FL9.x + 0.02, 1.02, FL9.z + 2.1], [FL9.x, 1.12, dz - 2], [23, 19], { focus: false }),
        SH(T.zv55k5 - 0.15, T.ch55k2 - 0.15, 'toHim', [BC[0] + 0.10, BC[1], BC[2] + 0.08], TZ, [42, 34], [BC[0] + 0.16, BC[1], BC[2] + 0.13], TZ, [40, 32], {}),
        SH(T.ch55k2 - 0.15, k2b, 'close', [FL9.x + 0.98, 1.50, dz - 0.36], headAt('cheryl', -0.03), [40, 32], [FL9.x + 0.80, 1.49, dz - 0.35], headAt('cheryl', -0.03), [37, 29], {}),
        /* "who was knocking?" from beside her own open door, and it goes on a moment after her */
        SH(k2b, bk, 'behind6', FAR9(-0.52, 1.18, -1.22), [FL9.x + 0.40, 1.24, dz], [44, 34], FAR9(-0.34, 1.12, -1.10), [FL9.x + 0.46, 1.24, dz], [42, 32], { focus: false }),
        [Object.assign(keyAt(bk, 'her', [D.at.x, EYE, D.at.z], herLive, { cut: true, fp: 58, fd: 50 }), {}),
         /* (onto play's own look from the door station: yaw a quarter turn, the pitch a little down) */
         keyAt(T.end, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 })]);
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), lens: () => [D.at.x, EYE, D.at.z], hall: () => [FL9.x, 1.3, dz - 6], lift: () => [FL9.x - 0.2, 1.4, dz + 8], room: () => [FL9.x + 0.2, 0.9, dz - 1.5], floor: () => [FL9.x + 0.4, 0.4, dz], door6: () => [FL9.x + 0.9, 1.4, FL9.z + doorZ(B916)] };
      const LKH = [[-9, 'zv'], [T.ch55k7 + 2.3, 'hall'], [T.ch55k7 + 3.4, 'zv'], [T.ch55k7 + 4.9, 'lift'], [T.zv55k5 + 0.6, 'zv'], [T.ch55k2 + 1.5, 'room'], [T.ch55k2 + 3.1, 'zv'], [T.ch55k2 + 6.0, 'door6'], [T.hold + 0.2, 'zv']];
      const LKZ = [[-9, 'ch'], [T.ch55k7 + 5.0, 'lift'], [T.zv55k5 - 0.2, 'ch'], [T.zv55k5 + 2.5, 'floor'], [T.ch55k2 - 0.2, 'ch'], [T.ch55k2 + 6.3, 'door6']];
      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her, 'HALL']], (t) => {
        FT55 = t; const C = cast.cheryl, Z = cast.zavier, out = t >= cA && t < bk;
        /* (M8) his room's air, the corridor coming in as his door opens, his room's music under the knock's own (z_tail.js) */
        bedsFilm({ ac: 0.3, cor: 0.45 * smo(c01((t - W.open) / 1.1)), room: 0.55, herb: 0.4 * smo(c01((t - W.open - 0.6) / 0.8)) });   // (R33's E3: her breath, frightened, at his door)
        WORLD.doorOpen(9, 914, smo(c01((t - W.open) / 1.1)));
        WORLD.doorOpen(9, 916, 1);
        const said = (n, a = 0.25, b = 0.2) => Number.isFinite(T[n]) && t >= T[n] - a && t < T[n] + (SECS[n] || 2.5) - b;
        standF(C, D.cheryl.x, D.cheryl.z, D.cheryl.ry, t, said('ch55k0') || said('ch55k7') || said('ch55k2') ? TAKES.cheryl.talk : null);
        if (C) C.force = out ? 0 : null;
        if (out) { standF(Z, KNK.z.x, KNK.z.z, KNK.ry, t + 1.7, said('zv55k5') ? TAKES.cheryl.talk : null); if (Z) Z.force = 0;
          eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t); }
        else { hideF(Z); F1.eyesOn = null; for (const P of [C, Z]) if (P) P.faceGaze = null; }
      }, (t) => { if (t < cA) walkBob(t, walks); if (t < cA || t >= bk) herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }, () => { hideF(cast.zavier); F1.eyesOn = null; for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
    }
    /* THE SECOND: over her shoulder, his answer; her face as she takes it; and the blow, seen from beside her door, both their heads coming round to it. "Come and listen for yourself." is said with
       her back to him, her eyes on her own door; the two of them come down the corridor toward it, and into her room, seen from her window: the empty room they come into. Play takes it just inside her door */
    function picKnockB(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916), D = STATION.door, HS = STATION.hers, HX = D.cheryl.x, HZ = D.cheryl.z, SH = shotF;
      const ans = Number.isFinite(T.zv55k3) ? 'zv55k3' : 'zv55k2', rep = Number.isFinite(T.ch55k4) ? 'ch55k4' : 'ch55k3';
      const BC = [HX - 0.52, 1.52, HZ - 0.55], TZ = headAt('zavier', -0.10), blow = T.turn - 0.37, in6 = T.follow + 2.5;
      /* (corners a walker takes: out of the doorway, down the corridor, in at her door's middle, past the bed's foot) */
      const HERK = [[HX, HZ], [FL9.x + 0.16, dz - 2.4], [FL9.x + 0.22, dz6 + 1.0], [FL9.x + 0.55, dz6 + 0.1]], HISK = [[KNK.z.x, KNK.z.z], [FL9.x + 0.30, dz - 0.5], [FL9.x - 0.22, dz - 2.6], [FL9.x - 0.15, dz6 + 1.0], [FL9.x + 0.5, dz6 + 0.1]];
      const HERI = [[FL9.x + 0.30, dz6 + 0.25], [R6.X(0.5), dz6 + 0.02], [R6.X(1.4), R6.Z(3.15)], [R6.X(4.7), R6.Z(2.75)], [HS.cheryl.x, HS.cheryl.z]], HISI = [[FL9.x - 0.05, dz6 + 0.75], [FL9.x + 0.55, dz6 + 0.08], [R6.X(0.6), dz6 + 0.02], [R6.X(1.5), R6.Z(3.12)]];
      const h0 = T.follow - 0.1, hv = 1.15;
      const keys = [].concat(
        SH(0, T[rep] - 0.15, 'toHim', BC, TZ, [44, 35], [BC[0] + 0.14, BC[1], BC[2] + 0.11], TZ, [41, 32], {}),
        SH(T[rep] - 0.15, blow, 'close', [FL9.x + 0.90, 1.50, dz - 0.36], headAt('cheryl', -0.03), [40, 31], [FL9.x + 0.76, 1.49, dz - 0.35], headAt('cheryl', -0.03), [37, 28.5], {}),
        /* the blow */
        SH(blow, T.ch55k6 - 0.12, 'behind6', FAR9(-0.46, 1.16, -1.05), [FL9.x + 0.42, 1.28, dz], [42, 32], FAR9(-0.40, 1.15, -0.98), [FL9.x + 0.42, 1.28, dz], [41, 31], { focus: false }),
        SH(T.ch55k6 - 0.12, T.follow, 'strange', [FL9.x - 0.40, 1.44, dz - 2.35], [HX + 0.18, 1.42, HZ], [42, 33], [FL9.x - 0.36, 1.44, dz - 2.12], [HX + 0.18, 1.425, HZ], [40, 31.5], { p: [null, headAt('cheryl', -0.05)] }),
        SH(T.follow, in6, 'down', FAR9(-0.55, 0.86, -1.35), [FL9.x + 0.02, 1.14, dz - 1.4], [54, 42], FAR9(-0.55, 0.92, -1.45), [FL9.x + 0.05, 1.20, dz6 + 2.2], [56, 44], { focus: false }),
        SH(in6, T.end, 'in6', [R6.X(6.25), 1.62, R6.Z(2.95)], [R6.X(0.2), 1.12, R6.Z(2.75)], [60, 46], [R6.X(6.05), 1.58, R6.Z(2.90)], [R6.X(0.2), 1.12, R6.Z(2.75)], [58, 44], { focus: false }));
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), door6: () => [FL9.x + 0.9, 1.4, dz6], floor: () => [FL9.x + 0.4, 0.4, dz], wall: () => [FL9.x + 0.95, 1.5, dz - 3], glass: () => [R6.mirror.at[0], 1.4, R6.mirror.at[2]], in: () => [R6.X(2.5), 1.3, R6.Z(2.6)] };
      const LKH = [[-9, 'zv'], [T[rep] + 0.1, 'zv'], [T.turn - 0.28, 'door6'], [T.ch55k6 + 1.7, 'zv'], [T.ch55k6 + 3.1, 'door6'], [in6, 'in'], [in6 + 1.2, 'glass']];
      const LKZ = [[-9, 'ch'], [T[ans] + 2.4, 'wall'], [T[ans] + 3.9, 'ch'], [T.turn - 0.2, 'door6'], [T.ch55k6 + 0.4, 'ch'], [T.follow, 'door6'], [in6 + 0.6, 'glass']];
      return stubFilm('knockB', keys, [[0, 'HALL'], [in6, 'LAMPS']], (t) => {
        FT55 = t; const C = cast.cheryl, Z = cast.zavier;
        /* (M8) the corridor, then her room's air as he follows her in; his room's music on under it all */
        { const inn = smo(c01((t - T.follow) / 2.0)); bedsFilm({ cor: 0.45 * (1 - inn), ac: 0.5 * inn, room: 0.9, herb: 0.32 * (1 - inn) }); }
        WORLD.doorOpen(9, 914, 1);
        WORLD.doorOpen(9, 916, 1);
        const said = (n, a = 0.25, b = 0.2) => Number.isFinite(T[n]) && t >= T[n] - a && t < T[n] + (SECS[n] || 2.5) - b, tn = smo(c01((t - T.turn + 0.22) / 0.75));
        if (t < h0) standF(C, HX, HZ, D.cheryl.ry + angTo(D.cheryl.ry, Math.PI - 0.12) * tn, t, said(rep) ? TAKES.cheryl.talk : null);
        else if (t < in6) walkP(C, HERK, h0, h0 + walkSecs(HERK, hv), t, null, Math.PI - 0.12);
        else walkP(C, HERI, in6 - 0.5, in6 - 0.5 + walkSecs(HERI, hv), t, HS.cheryl.ry, null);
        const z0 = T.follow + 0.35, zr = KNK.ry - 0.5 * tn;
        if (t < z0) standF(Z, KNK.z.x - 0.10 * tn, KNK.z.z, zr, t + 1.7, said(ans) ? TAKES.cheryl.talk : null);
        else if (t < in6) walkP(Z, HISK, z0, z0 + walkSecs(HISK, hv), t, null, zr, TAKES.zavier.walk, TAKES.zavier.rest);
        else walkP(Z, HISI, in6 + 0.25, in6 + 0.25 + walkSecs(HISI, hv), t, null, null, TAKES.zavier.walk, TAKES.zavier.rest);
        for (const P of [C, Z]) if (P) P.force = t < T.follow ? 0 : null;
        eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t);
      }, (t) => { flinch(t, [T.turn - 0.35], 1.2); }, () => { hideF(cast.zavier); F1.eyesOn = null; for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
    }

    /* ================================================================ THE GLIMPSES (the plan's 9.1 and 9.3: Until Dawn's totems
       made this night's own): three things glowing faintly in Spirit Vision; pressed, his sight goes white and a few seconds
       of what may come plays through it, bleached and cold; then his own view again as the white clears. 1: a run down the
       corridor's carpet toward the lift, low, breathing (it may come in D); 2: a woman asleep in an armchair in another
       room, every lamp on (it may come in C); 3: her mirror coming off its hooks (it warns of the catch to come). Its clock
       GL55 is z_tail.js's. M7 directs them, M8 gives them their sound; here their beats, places and first camera */
    function picGlimpse(n, T) {
      const ry = yaw.rotation.y, p = pitch.rotation.x, fx = -Math.sin(ry) * Math.cos(p), fz = -Math.cos(ry) * Math.cos(p);
      const home = [yaw.position.x, yaw.position.y, yaw.position.z], homeAt = [home[0] + fx * 4, home[1] + Math.sin(p) * 4, home[2] + fz * 4];
      const was = lookName, dz6 = FL9.z + doorZ(B916);
      const ends = [keyAt(T.back, 'home', home, homeAt, { cut: true, fp: 72, fd: 72 }), keyAt(T.end, 'home', home, homeAt, { fp: 72, fd: 72 })];
      /* (R54 and R57: "the glimpse grows out of it in the same move") HIS EYES DRAWN TO THE THING THAT SHIMMERS: from where he
         stands, a slow push toward it (a third of the way, never nearer than 0.8 m), the lens closing on it, and the white rises
         over the last half second: the vision comes out of the thing he looked at */
      const G = [null, { p: SPOT.slippers, y: 0.12 }, { p: SPOT.glass, y: 0.66 }, { p: SPOT.mbag, y: 0.86 }][n] || null;
      const itemAt = G ? [G.p.x, G.y, G.p.z] : homeAt;
      const pushEye = G ? (() => { const dx = G.p.x - home[0], dz = G.p.z - home[2], L = Math.hypot(dx, dz) || 1, m = Math.max(0, Math.min(L * 0.33, L - 0.8));
        return [home[0] + dx / L * m, home[1] - 0.06, home[2] + dz / L * m]; })() : home;
      let keys = [keyAt(0, 'home', home, homeAt, { fp: 72, fd: 72 }), keyAt(T.vis - 0.01, 'push', pushEye, itemAt, { fp: 46, fd: 40 })], look = 'HALL', onFrame = null, post = null;
      if (n === 1) {
        keys.push(keyAt(T.vis, 'run', [FL9.x + 0.25, 0.62, dz6 + 2.0], [FL9.x + 0.1, 0.55, FL9.z + COR.zl], { cut: true, fp: 64, fd: 54 }),
                  keyAt(T.out, 'run', [FL9.x - 0.1, 0.6, dz6 + 12.0], [FL9.x, 0.55, FL9.z + COR.zl], { fp: 64, fd: 54 }));
        /* (a run: the lens low and bobbing, a step every 0.21 s) */
        post = (t) => { if (t > T.vis && t < T.out) { const ph = (t - T.vis) * 15; camera.position.y += Math.abs(Math.sin(ph)) * 0.05 - 0.025; camera.position.x += Math.sin(ph * 0.5) * 0.02; } };
        onFrame = (t) => hideF(cast.cheryl);
      } else if (n === 2) {
        /* (R37, 21 Dec 2026: what it foretells is ending C's last place, now the lobby at first light, the night clerk at his
           desk, not his room) */
        const L = WORLD.LOBCHAIR;
        /* (R12: the lens stood at X 1.0, inside the bathroom's walls, its whole picture the bathroom's wall. Then from in front
           she was a woman looking down at her lap: her eyes are painted open, a generated body's are; so the lens stands behind
           her chair by the window, her head bowed, her hair over her face, her folded arms and her hands hidden by her own body:
           asleep. From behind her right shoulder her left hand showed on her stomach, its fingers apart (R20): from her back, and
           narrower on a desktop, whose picture is wider. Tried from 29 places in the room, tools/probes/e5c5seat.mjs LENSES) */
        keys.push(...chairShot('asleep', T.vis, T.out));
        look = 'MORNING';
        /* (M7: her own sleeping take in the armchair the way it faces, dozeF: the draft asked for a take she does not have and
           stood her through the chair in her rest) */
        onFrame = (t) => { if (t > T.in && t < T.back) { dozeF(L.at, L.ry, t); clerkAt(t); } else { hideF(cast.cheryl); hideF(cast.clerk); } };
      } else {
        const R = ROOMS.r916, M = R.mirror.at;
        keys.push(keyAt(T.vis, 'glass', [R.X(4.4), EYE, R.Z(1.6)], [M[0], 1.35, M[2]], { cut: true, fp: 52, fd: 44 }),
                  keyAt(T.out, 'glass', [R.X(4.6), EYE - 0.05, R.Z(1.5)], [M[0], 1.15, M[2]], { fp: 48, fd: 40 }));
        look = 'LAMPS';
        onFrame = (t) => { hideF(cast.cheryl); const k = c01((t - T.vis - 0.6) / (T.out - T.vis - 0.6)); WORLD.mirrorAt('r916', t < T.out ? 0.8 * (1 - k) : 0, t, -1, smo(k)); };
      }
      keys = keys.concat(ends);
      /* (R33, the AAA pass's C4: "play as visions") THE VISION'S OWN LOOK over the place's while it shows (GRADES.VISION: drained,
         cold, its light blooming, a heavy dark edge, coarse grain), laid on its cut and given back on the cut home; its flicker,
         its shutter and its sound are the film's (z_tail.js filmGlimpse) */
      const post0 = post, visGr = { on: false };
      post = (t) => { if (post0) post0(t);
        const v = t >= T.vis && t < T.back;
        if (v !== visGr.on && WORLD.gradeOver) { visGr.on = v; WORLD.gradeOver(v ? GRADES.VISION : null, 0); } };
      return stubFilm('glimpse' + n, keys, [[0, was], [T.vis, look], [T.back, was]], onFrame, post, () => { WORLD.mirrorAt('r916', 0); hideF(cast.cheryl);
        if (visGr.on && WORLD.gradeOver) { visGr.on = false; WORLD.gradeOver(null, 0); } });
    }

    /* ================================================================ F2 · THE MIRROR (the plan's 8; its clock MR55): his look
       taken to her mirror; a blow, and its left side shakes in its frame; another; another; she takes hold of his sleeve;
       the blows settle into a rhythm; the city's sound thins; the familiar feeling (white at the edges of his sight: M7);
       her face; the question opens */
    /* (THE MIRROR is TWO films, its first quick moment between them, the plan's 9.3: as she backs away from the shaking
       glass her heel catches her open suitcase, and the first film stops on it while the ring closes on her (eventWait,
       z_tail.js); the second plays what followed (caught: she lands against his shoulder; missed: she is on the carpet,
       her wrist hurt, the ledger's X) and goes on to the feeling and the question) */
    /* (M7) THE MIRROR, STAGED: he to the side of her mirror (WORLD_AT.ask: the glass never shows where he stands); she before
       it, a step to his left; as she backs away from the shaking glass she comes past his left shoulder and her heel catches
       there (HER_BACK: where she stands for the question after, STATION.ask's), the ring on her head. Caught: steadied there
       (no hands drawn: R17); missed: down on the carpet beside him, her wrist hurt, and up again */
    const HER_ASK = STATION.ask.cheryl, HER_BACK = { x: HER_ASK.x, z: HER_ASK.z };
    const ASKEYE = () => [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z];
    /* (R52 and R57, build 138's pictures: backing to HER_BACK she came within half a metre of his eyes, the picture the top of
       her head; and falling from there she went down behind him. WHERE HER HEEL CATCHES is 0.8 m to his right, a step back
       from the glass toward the window: she backs past him at arm's length, falls across his sight toward the bed's foot (0.6 m
       clear of where he stands, the bed's foot and the armchair), and he can reach her arm from where he is. Where she stands
       for the question after (HER_BACK) she is put while his eyes are on the glass, never in a shot) */
    const HER_TRIP = { x: R6.X(5.78), z: R6.Z(1.74) };
    /* (R58, R59 and R60, 21 Dec 2026: "You think these arms like that is acceptable?", of her lying with her right arm folded
       up behind her head; then "what the hell are these things on her arms", of a lump of skin hanging under each upper arm)
       HER FALL IS MESHY'S Shot_and_Slow_Fall_Backward ON HER OWN RIG (the 185th of its library, bought on her new rig
       p55cheryl2 and copied onto her file). Measured whole, 20 falls and get-ups: by the joints (tools/probes/filejoints.mjs)
       and by HER OWN SKIN on the body the game draws her with up close (tools/probes/skinfold.mjs, her full body): a fall with
       her arms out wide stretches and folds the skin of her armpits into flaps (dying_backwards, lying: 350 cm2 of it on her
       arms, the lumps he ringed); this one keeps her arms low, sways her back and down onto her back, her left hand coming to
       rest on her chest and her right arm out on the floor (90 cm2 on the arms, none of it a flap: photographed full size).
       FALL_U0 where in it the sway begins (it stands before); FALL_TURN how far she turns as she goes, so that she lies clear
       of the armchair, of the bed's foot and of him; FALL_LAND her hips on the floor (the thud); FALL_END lying still */
    const FALL_TAKE = 'Shot_and_Slow_Fall_Backward', FALL_U0 = 1.8, FALL_TURN = 0.3, FALL_LAND = 2.74, FALL_END = 4.4;
    /* (R58) WHERE SHE STANDS AT HER GLASS, from where her fall begins: her step back is her Step_Back take played once at its
       own pace, its own travel carrying her (its hips at its end 0.04 across and 0.48 back of where they began; the fall's at
       FALL_U0 0.06 to her right and 0.13 back: both measured on her rig), so HER_GLASS is HER_TRIP less that difference,
       turned as she faces the glass, and her hips go on from one take to the next where they were. It stands her 0.12 m
       behind the dressing table's stool: where she stood at build 138 her shins were through its seat (the clip measure,
       tools/probes/e5c5clips.mjs) */
    const STEP_END = [0.04, -0.48], FALL_HIPS = [-0.06, -0.13], STEP_SECS = 0.87;
    const HER_GLASS = (() => { const D0 = STEP_END[0] - FALL_HIPS[0], D1 = STEP_END[1] - FALL_HIPS[1], MX = R6.X(5.85), MZ = R6.Z(0.02);
      let g = { x: HER_TRIP.x, z: HER_TRIP.z + 0.4 };
      for (let i = 0; i < 5; i++) { const r = Math.atan2(MX - g.x, MZ - g.z), c = Math.cos(r), sn = Math.sin(r);
        g = { x: HER_TRIP.x - (D0 * c + D1 * sn), z: HER_TRIP.z - (-D0 * sn + D1 * c) }; }
      return g; })();
    /* (R58 to R60) on the floor after it she lies as the fall left her (its last pose; her head turned to him as she speaks):
       every get-up of Meshy's library that begins on her back has her arms out wide or folds her elbows past a real arm */
    /* (R52 and R57) as she backs toward him he takes half a step back and aside, out of her way (a quarter of a metre toward
       the bed's side): she passes a metre from his eyes, never half a metre; held, his eyes go a third of the way to her as he
       catches her arm (FT55, the film's clock; the answer's moment FALL55.at), and stay there */
    const ASK2 = () => [WORLD_AT.ask.x - 0.25, EYE, WORLD_AT.ask.z - 0.15];
    const lungeEye = () => { const A = ASK2(), a = FALL55.res === true && FALL55.at !== null ? smo(c01((FT55 - FALL55.at) / 0.35)) : 0;
      return [A[0] + (HER_TRIP.x - A[0]) * 0.3 * a, EYE - 0.05 * a, A[2] + (HER_TRIP.z - A[2]) * 0.3 * a]; };
    const toward = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
    /* where she is as her legs go: the ring's mark is at her head, and FOLLOWS it down as she sags (R58: build 138's first
       picture of the new fall had the mark half a metre over her bowed head, in the film's top bar; the engine reads this
       one object every frame, fallAt moves it) */
    const TRIPAT = { x: HER_TRIP.x, y: 1.45, z: HER_TRIP.z };
    const tripAt = () => TRIPAT;
    /* (R54 and R57) A WAY FOR HIS EYES ACROSS A ROOM IN ONE TAKE: straight where nothing solid stands between, else round the
       bed's foot; never through a solid (d_play.js BX55: every solid's column as the engine collides with it) */
    const _segV = new THREE.Vector3();
    function segClear(a, b) {
      if (typeof BX55 === 'undefined' || !BX55) return true;
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.ceil(L / 0.08));
      for (let i = 1; i < n; i++) { const u = i / n; _segV.set(a[0] + (b[0] - a[0]) * u, 1.0, a[1] + (b[1] - a[1]) * u);
        for (const bb of BX55.values()) if (!bb.isEmpty() && bb.containsPoint(_segV)) return false; }
      return true;
    }
    function wayTo(from, to, vias) {
      if (Math.hypot(to[0] - from[0], to[1] - from[1]) < 0.3 || segClear(from, to)) return [from, to];
      for (const v of vias) if (segClear(from, v) && segClear(v, to)) return [from, v, to];
      for (const v of vias) for (const w of vias) if (v !== w && segClear(from, v) && segClear(v, w) && segClear(w, to)) return [from, v, w, to];
      return null;
    }
    /* (R54 and R57) WHERE PLAY LEAVES HIS EYES, as a film's first key: a film from play begins on exactly the picture play was
       drawing (its place, its look, its lens), never a cut to a place of the film's own */
    function playView(name = 'home') {
      const ry = yaw.rotation.y, p = pitch.rotation.x, e = [yaw.position.x, yaw.position.y, yaw.position.z];
      return { eye: e, at: [e[0] - Math.sin(ry) * Math.cos(p) * 4, e[1] + Math.sin(p) * 4, e[2] - Math.cos(ry) * Math.cos(p) * 4], name };
    }
    /* (R54 and R57: "the camera should track her ... a seamless connected movie") A FLINCH AT A BLOW, laid on the shot after it
       is solved (a film's `post`): his head jerks a little back and away from the wall as it is struck and comes back over
       half a second, a damped kick, nothing the shot itself owns */
    function flinch(t, times, k = 1) {
      let e = 0; for (const tb of times) { const d = t - tb; if (d >= 0 && d < 0.8) e += Math.exp(-d * 7) * Math.sin(d * 24); }
      if (!e) return;
      pitch.rotation.x += 0.012 * k * e; yaw.rotation.y -= 0.007 * k * e; camera.rotation.z += 0.004 * k * e;
      camera.updateMatrixWorld(true);
    }
    /* (R52) THE FALL'S STATE: `res` the ring's answer (null while open; true held, false not), `at` the film's time of the first
       frame after it (the fall's own time there is `at` - the trip), `off` where her hips lie at the fall's end, from where
       mirrorB's floor takes go on (measured on her own posed bones, once) */
    const FALL55 = { res: null, at: null, off: null, thud: false };
    const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
    /* where a take's hips stand against another's at their own times, on her posed bones (world x and z): laid at that
       difference, the second take goes on with her hips exactly where the first left them */
    function hipsOff(P, a, ta, b, tb) {
      const H = slBone(P, 'Hips'); if (!H) return [0, 0];
      pose(P, a, ta, false); H.updateWorldMatrix(true, false); const A = H.getWorldPosition(new THREE.Vector3());
      pose(P, b, tb, false); H.updateWorldMatrix(true, false); const B = H.getWorldPosition(new THREE.Vector3());
      return [A.x - B.x, A.z - B.z];
    }
    const _hlV = new THREE.Vector3();
    function headLive(P, fb) {
      if (!P || !P.ready || !P.group.visible) return fb;
      const b = slBone(P, 'Head'); if (!b) return fb;
      b.updateWorldMatrix(true, false); b.getWorldPosition(_hlV); return [_hlV.x, _hlV.y, _hlV.z];
    }
    /* her fall from the moment her legs go (u, the film's seconds since it; R58: FALL_TAKE above): held, it runs back over
       0.8 s from where the answer came (she is pulled up), her breath's own take taking her over as she stands; not held,
       it runs on at the film's pace to the floor, turning FALL_TURN as she goes */
    const fallRy = (ry, tk) => ry + FALL_TURN * smo(c01((tk - FALL_U0) / 0.8));
    /* (R58) her step back from the glass: Step_Back once, at its own pace, eased in from her rest over a quarter of a second
       (build 138 looped this 0.87 s take over the 1.1 s of the step and slid her group as well: she went back twice as far
       and jumped back to its start in the middle of the step) */
    function backAt(tb, ry, t) {
      const P = cast.cheryl; if (!P) return;
      seatLiftOff(P); P.hidden = false; put(P, HER_GLASS.x, HER_GLASS.z, ry); if (P.ready) P.group.visible = true;
      const B = TAKES.cheryl.back, R = TAKES.cheryl.rest;
      if (!P.acts || !P.acts[B] || !P.acts[R]) { herAt(HER_GLASS.x, HER_GLASS.z, ry, t); return; }
      const dR = P.acts[R].getClip().duration || 1;
      pose(P, B, Math.min(STEP_SECS, tb), false, R, 1 - smo(c01(tb / 0.25)), ((t % dR) + dR) % dR);
    }
    /* the step's last pose given up to the fall over its first 0.3 s of the fall's own time, her group moved back toward the
       glass by the same share of the difference, so her hips stay where they are */
    const stepW = (u) => 1 - smo(c01(u / 0.3));
    function fallAt(u, ry, t) {
      const P = cast.cheryl; if (!P) return;
      if (FALL55.res !== null && FALL55.at === null) FALL55.at = t;
      seatLiftOff(P); P.hidden = false; put(P, HER_TRIP.x, HER_TRIP.z, ry); if (P.ready) P.group.visible = true;
      if (!P.acts || !P.acts[FALL_TAKE]) { standF(P, HER_TRIP.x, HER_TRIP.z, ry, u, TAKES.cheryl.back); return; }
      const B = P.acts[TAKES.cheryl.back] ? TAKES.cheryl.back : null, DX = HER_TRIP.x - HER_GLASS.x, DZ = HER_TRIP.z - HER_GLASS.z;
      if (FALL55.res === true && FALL55.at !== null) {
        const ua = Math.max(0, FALL55.at - (t - u)), k = smo(c01((t - FALL55.at) / 0.8)), kb = smo(c01((t - FALL55.at - 0.45) / 0.5));
        const k3 = B ? stepW(ua) * (1 - k) : 0;
        /* (and turned from the glass to him as she comes up: mirrorB's first frame has her facing him from where she tripped) */
        const ra = fallRy(ry, FALL_U0 + ua);
        P.group.position.x -= DX * k3; P.group.position.z -= DZ * k3;
        P.group.rotation.y = ra + angDiff(ra, toward(HER_TRIP, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z })) * k;
        pose(P, FALL_TAKE, FALL_U0 + ua * (1 - k), false, TAKES.cheryl.rest, kb, t - FALL55.at, B, k3, STEP_SECS);
      } else {
        const tk = Math.min(FALL_END, FALL_U0 + u), w = B ? stepW(u) : 0;
        P.group.position.x -= DX * w; P.group.position.z -= DZ * w;
        P.group.rotation.y = fallRy(ry, tk);
        pose(P, FALL_TAKE, tk, false, B, w, STEP_SECS);
        { const h = headLive(P, null); if (h) { TRIPAT.x = h[0]; TRIPAT.y = h[1] + 0.06; TRIPAT.z = h[2]; } }
        /* (not held: the sound of her landing, on the take's own moment of it) */
        if (FALL55.res === false && !FALL55.thud && tk >= FALL_LAND) { FALL55.thud = true; sfx55('u55thud', 0.9, 0); }
      }
    }
    function picMirror(T) {
      const MA = R6.mirror.at, MC = { x: MA[0], z: MA[2] }, ASK = ASKEYE(), GLASS = [MA[0] - 0.05, 1.5, MA[2]];
      /* (R52, R54 and R57, 21 Dec 2026: "the moment she falls the camera should track her in slow motion as she falls slowly, and
         let the player do the action"; "not with so many jerky cuts, static camera looking at faces, loss of context by jumping
         around frames and scenes instead of a seamless connected movie"; "build it all out with maximum effort to reach a truly
         cinematic quality") ONE TAKE FROM WHERE PLAY LEFT HIM TO THE FLOOR OR HIS HOLD: his eyes begin on play's own picture;
         she steps to the glass as she asks what they should do, and he crosses to the glass's side (round the bed's foot where it
         stands between) with his eyes on her; "Wait. Listen." and his eyes go to the wall, the lens closing slowly in the quiet
         before the blows; each blow a flinch; "Zavier." his eyes to her and back to the glass, closing in again under his
         thought; "It's moving." on the glass; "Stay back from it." to her; she backs past him at arm's length and her heel
         catches: his eyes ride her real head as she goes over (slowed while the ring closes), pushing in; held, she comes up
         facing him; not held, she lands across his sight. Every key flows into the next (no stop at a key); no cut anywhere */
      FALL55.res = null; FALL55.at = null; FALL55.off = null; FALL55.thud = false;
      TRIPAT.x = HER_TRIP.x; TRIPAT.y = 1.45; TRIPAT.z = HER_TRIP.z;
      const H = playView('home'), HS = STATION.hers.cheryl;
      const herHead = () => f1Head(cast.cheryl, [HER_GLASS.x, 1.45, HER_GLASS.z], 1.45);
      const herLive = () => headLive(cast.cheryl, herHead());
      /* his way to the glass's side, round the bed's foot where it stands between */
      const VIAS = [[R6.X(4.85), R6.Z(2.6)], [R6.X(2.3), R6.Z(2.6)]];
      const way = wayTo([H.eye[0], H.eye[2]], [ASK[0], ASK[2]], VIAS);
      const walks = [], w0 = 0.5, w1 = way && lenPts(way) > 0.3 ? w0 + walkSecs(way, 1.25) : w0;
      const fW = way && w1 > w0 ? (() => { const f = eyeWalk(way, w0, w1); walks.push(f.walk); return f; })() : null;
      /* her two steps to the glass as she asks (from where play stood her) */
      const HERW = [[HS.x, HS.z], [HER_GLASS.x, HER_GLASS.z]], hg0 = 0.2, hg1 = hg0 + walkSecs(HERW, 0.95), ryG = toward(HER_GLASS, MC);
      const keys = [];
      const k = (t, name, eye, at, fp, fd) => { const last = keys.length ? keys[keys.length - 1].t : -1;
        keys.push(keyAt(Math.max(t, last + 0.15), name, eye, at, { fp, fd, flow: true })); };
      k(0, 'home', H.eye, H.at, 72, 72);
      if (fW) { k(w0 + 0.35, 'cross', fW, herLive, 64, 56); k(w1, 'cross', fW, herLive, 60, 50); }
      else k(0.9, 'her', ASK, herLive, 60, 50);
      k(T.zv55m5 - 0.2, 'her', ASK, herLive, 60, 50);
      /* "Wait. Listen." his eyes to the wall, and the slow close in the quiet before the blows */
      k(T.zv55m5 + 1.0, 'wall', ASK, GLASS, 58, 48);
      k(T.b1 - 0.05, 'wall', ASK, GLASS, 54, 44);
      /* (held on the glass through the three blows, the subject while it is struck) */
      k(T.b3 + 0.35, 'wall', ASK, GLASS, 52, 42);
      /* "Zavier." her hand on his sleeve: his eyes to her and back to the glass under his thought, closing in */
      k(T.ch55m1 + 0.5, 'her', ASK, herLive, 56, 46);
      k(T.zv55m1 + 1.0, 'glass', ASK, GLASS, 52, 42);
      k(T.ch55m5 + 0.4, 'glass', ASK, [GLASS[0] - 0.03, 1.5, GLASS[2]], 48, 38);
      /* "Stay back from it." to her: she backs past him, his eyes going with her */
      k(T.zv55m3 + 0.2, 'her', ASK, herLive, 56, 46);
      k(T.back + 0.7, 'back', ASK2(), herLive, 64, 56);
      k(T.trip, 'back', ASK2(), herLive, 60, 52);
      /* the heel catches: the push while she tips (slowed under the ring), opening again as she is held or lands */
      /* (the fall's picture held to her head and shoulders: build 138's first pictures, the lens at 50 on a desktop, took the whole
         of her from above as she lay, her pale trousers in half the frame; R37, strictly platonic) */
      k(T.trip + 0.45, 'fall', lungeEye, herLive, 50, 42);
      k(T.trip + 1.3, 'fall', lungeEye, herLive, 44, 36);
      k(T.end, 'fall', lungeEye, herLive, 46, 38);
      return stubFilm('mirror', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t;
        /* (M8) her room's air; his room's music giving way to the room's turn (THE EXCHANGE's low, struck layer) as the blows
           begin: the night's motif heard first here */
        { const kk = smo(c01((t - T.b1) / 1.4)); bedsFilm({ ac: 0.4, city: 0.1, room: 1 - 0.7 * kk, xlow: 0.8 * kk, herb: 0.42 * kk }); }
        WORLD.doorOpen(9, 916, 0);
        /* she steps to the glass as she asks; backs away from it (her step-back take, still facing it); her heel catches */
        if (t < hg1) walkP(cast.cheryl, HERW, hg0, hg1, t, ryG, HS.ry);
        else if (t < T.back) herAt(HER_GLASS.x, HER_GLASS.z, ryG, t);
        else if (t < T.trip) backAt(t - T.back, ryG, t);
        else fallAt(t - T.trip, ryG, t);
        const b = [T.b1, T.b2, T.b3]; let kk = 0;
        for (const tb of b) if (t >= tb) kk = Math.max(kk, Math.exp(-(t - tb) * 3.2));
        WORLD.mirrorAt('r916', Math.max(kk, t >= T.b3 ? 0.4 : 0), t, -1, 0);
      }, (t) => { walkBob(t, walks); flinch(t, [T.b1, T.b2, T.b3]); herEyes(t, [['ch55m7', T.ch55m7], ['ch55m1', T.ch55m1]]); });
    }
    function picMirrorB(T, missed) {
      const MA = R6.mirror.at, ASK = ASKEYE();
      const herHead = () => f1Head(cast.cheryl, [HER_TRIP.x, 1.5, HER_TRIP.z], missed ? 0.5 : 1.48);
      const herFace = () => f1Head(cast.cheryl, [HER_BACK.x, 1.5, HER_BACK.z], 1.5);
      /* (R52) no cut from the mirror's last frame: the same eye, the same lens, his eyes on her real head (headLive) */
      const herLive = () => headLive(cast.cheryl, herHead());
      const ryF = toward(HER_GLASS, { x: MA[0], z: MA[2] }), ryHim = toward(HER_TRIP, { x: ASK[0], z: ASK[2] });
      /* (R54 and R57) not held: he goes down on one knee beside her, half a metre toward her head and never nearer it than 0.6 m,
         his eyes at a kneeling height, and up again as the blows come back */
      const crouchEye = () => { const A = ASK2(), h = herLive(), dx = h[0] - A[0], dz = h[2] - A[2], L = Math.hypot(dx, dz) || 1, m = Math.max(0, Math.min(0.5, L - 0.6));
        return [A[0] + dx / L * m, 1.05, A[2] + dz / L * m]; };
      const keys = [];
      const k = (t, name, eye, at, fp, fd) => { const last = keys.length ? keys[keys.length - 1].t : -1;
        keys.push(keyAt(Math.max(t, last + 0.15), name, eye, at, { fp, fd, flow: true })); };
      /* (from where the first film left his eyes: half a step aside, or a third of the way to her if he caught her) */
      const E0 = missed ? ASK2() : lungeEye();
      k(0, 'after', E0, herLive, missed ? 46 : 58, missed ? 38 : 50);
      if (missed) { k(0.9, 'kneel', crouchEye, herLive, 50, 42); k(T.rhythm - 0.4, 'kneel', crouchEye, herLive, 52, 44); k(T.rhythm + 0.5, 'rise', ASK, herLive, 58, 48); }
      else k(T.rhythm - 0.01, 'after', E0, herLive, 58, 48);
      /* the blows settle into a rhythm: his eyes go back to the glass, and close in */
      /* (each turn between her face and the glass given a second and a half or more: at 0.9 to 1.1 s they went at 231 to 294
         degrees a second, filmpace LENS=1) */
      k(T.rhythm + 1.6, 'look', ASK, [MA[0], 1.48, MA[2]], 58, 46);
      k(T.face - 0.01, 'close', ASK, [MA[0] - 0.08, 1.52, MA[2]], 44, 34);
      /* her face, then the glass again as the question opens */
      k(T.face + 1.5, 'face', ASK, herFace, 58, 48);
      k(T.end - 1.6, 'face', ASK, herFace, 58, 48);
      k(T.end, 'ask', ASK, [MA[0], 1.45, MA[2]], 62, 52);
      return stubFilm('mirrorB', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t;
        /* (M8) the city's sound thins as the blows settle into their rhythm; the turn's layer under the feeling (the mirror's
           own music rises over it: z_tail.js), gone by her face; his room's music back under the question as it opens */
        { const th = smo(c01((t - T.rhythm) / 3.0)), fl = smo(c01((t - T.face) / 2.0)), q = smo(c01((t - T.end + 2.2) / 2.0));
          bedsFilm({ ac: 0.4 - 0.25 * th, city: 0.1 * (1 - th), room: 0.3 * (1 - th) + q, xlow: 0.8 * (1 - fl), herb: 0.38 * (1 - th) }); }
        WORLD.doorOpen(9, 916, 0);
        /* (R52 and R57) where her heel caught: not held, from the fall's last frame into her lying holding her wrist, her hips
           kept where she fell, until his eyes are on the glass; held, standing there turned to him. When his eyes come back to
           her she stands at his shoulder for the question (HER_BACK): moved while his eyes are on the glass, never in a shot */
        const P = cast.cheryl, there = t < T.rhythm + 1.9;
        if (missed && there && P && P.ready && P.acts && P.acts[FALL_TAKE]) {
          /* (R58 to R60) where she fell, as she fell: the fall's last pose, her head turned to him as she speaks (below) */
          seatLiftOff(P); P.hidden = false; P.group.visible = true;
          put(P, HER_TRIP.x, HER_TRIP.z, ryF + FALL_TURN); pose(P, FALL_TAKE, FALL_END, false);
        } else if (missed && there) standF(cast.cheryl, HER_TRIP.x, HER_TRIP.z, ryHim, t, TAKES.cheryl.rest);
        else if (there) herAt(HER_TRIP.x, HER_TRIP.z, ryHim, t);
        else herAt(HER_BACK.x, HER_BACK.z, HER_ASK.ry, t);
        /* the rhythm: one side of the mirror shaking (as he faces it, its left) */
        let kk = 0.4;
        if (t >= T.rhythm) kk = Math.max(kk, 0.55 + 0.35 * Math.max(0, Math.sin((t - T.rhythm) * Math.PI * 1.4)));
        WORLD.mirrorAt('r916', kk, t, -1, 0);
      }, (t) => herEyes(t, [['ch55m2', T.ch55m2], ['ch55m6', T.ch55m6], ['ch55m3', T.ch55m3], ['zv55m4', T.zv55m4], ['ch55m4', T.ch55m4]]));
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       END55 are y_endings.js's). THE M1 SKELETON: each ending's places in order (her room, the corridor, the lobby, the
       twelfth floor or the breakfast room), its lines over them; THE EXCHANGE (the plan's 9.5) is M6's, played inside each */
    /* (M7) THE ENDINGS, STAGED (the plan's 11 and 4.6; the night's exchange inside each is y_endings.js's):
         A  she goes out of her room alone (with the pipes, P: she argues at the door, he walks her to it and opens it, and
            walks back); the exchange held on the glass from his place at its side; then he goes out to her: she on the
            corridor's carpet, getting up; the lobby; 1203
         B  they walk to her door together; at the door it takes him: the exchange from the doorway across the room, a long
            lens on the glass, she beside him; in the quiet he crosses to the glass (the hook gives as he gets there); then
            back to her at the door as she asks; the lobby; 1203
         C  she at his shoulder, a step behind; the exchange held on the glass; at the fifth she shakes him (the lens knocked);
            after, his eyes back to her, shaking; the lobby; 1203 with her asleep in its armchair, every lamp on
         D  she goes out to his room (914) as A; the exchange alone; her knocks through the wall; then he goes out and she comes
            down the corridor from 914 toward him; the lobby; the breakfast room
       THE EXCHANGE'S SHOT: the whole glass in its frame and the dressing table's top under it held on every screen (its
       points named; the lens widens for a narrow one: f1Hold), seen from the side so it never shows where he stands; the
       camera's only motion his breath (the plan's 13). His walks at a walker's pace with a walker's bob (walkProf, walkBob) */
    /* (R33's F3) her line to him at the desk, by ending */
    const DESK_LINE = { A: 'ch55a5', C: 'ch55c4' };
    function endPic(k, T, L) {
      const MA = R6.mirror.at, R12 = WORLD.ROOMS.r1203, LX = LOB.x, LZ = LOB.z, P = !!(L && L.has && L.has('P'));
      const dz6 = FL9.z + doorZ(B916), dz4 = FL9.z + doorZ(B914), ASK = ASKEYE(), HB = HER_BACK, ryHB = HER_ASK.ry;
      const herHead = (h = 1.5) => () => f1Head(cast.cheryl, [HB.x, h, HB.z], h);
      const MID = [MA[0], 1.38, R6.Z(0.14)];
      const HOLD = [[R6.X(5.37), 2.11, R6.Z(0.02)], [R6.X(6.33), 2.11, R6.Z(0.02)], [R6.X(5.37), 0.99, R6.Z(0.02)], [R6.X(6.33), 0.99, R6.Z(0.02)],
                    [R6.X(5.27), 0.76, R6.Z(0.5)], [R6.X(6.43), 0.76, R6.Z(0.5)]];
      const held = (t, name = 'held', eye = ASK, o = {}) => keyAt(t, name, eye, MID, Object.assign({ fp: 62, fd: 48, hold: HOLD, back: 0.6 }, o));
      /* the ways out: hers from his shoulder past the bed's foot and out through the doorway's middle; his to the corridor */
      const OUT = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.4), dz6], [R6.X(-0.75), dz6]];
      const HOUT = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.35), dz6], [FL9.x + 0.35, dz6]];
      const DOORPT = [R6.X(0.0), 1.35, dz6], CORR = [FL9.x + 0.35, EYE, dz6];
      const walks = [], keys = [], B_GO = 1.2;
      const W = (pts, t0, t1) => { const f = eyeWalk(pts, t0, t1); walks.push(f.walk); return f; };
      /* a walk of his eyes as TWO keys on the same walk (a key eased toward a fixed one would hurry the walk) */
      const walkKeys = (name, pts, t0, t1, at, o) => { const f = W(pts, t0, t1); return [keyAt(t0, name, f, at, o), keyAt(t1, name, f, at, o)]; };
      const ryAtDoor = toward({ x: R6.X(0.4), z: dz6 }, { x: R6.X(1.5), z: R6.Z(3.05) });
      /* her walk out (A, D): starts after his answer, through the door, gone; the door opened as she reaches it and shut after */
      let her0 = 0, her1 = 0, door0 = -1, door1 = -1;
      if (k === 'A' || k === 'D') {
        her0 = k === 'A' ? T.zv55a1 + 0.9 : (P ? T.ch55d2 : T.ch55d8) + 0.3;
        her1 = her0 + walkSecs(OUT, 1.05);
        const toDoor = lenPts(OUT.slice(0, 4)) / lenPts(OUT);
        door0 = her0 + (her1 - her0) * toDoor - 1.0; door1 = her1 + 0.6;
      }
      /* the opening, 0 to the connection */
      keys.push(keyAt(0, 'her', ASK, herHead(), { cut: true, fp: 64, fd: 56 }));
      if (k === 'A' && P) {
        /* with the pipes: she argues at the door; he walks her to it; the quick moment at its handle; he walks back */
        const HD = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.5), R6.Z(3.05)]], t0 = her0 + 0.6, t1 = t0 + walkSecs(HD, 1.25);
        const back = HD.slice().reverse(), b0 = T.door + 0.9, b1 = b0 + walkSecs(back, 1.3);
        keys.push(keyAt(t0 - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('follow', HD, t0, t1, herHead(), { fp: 62, fd: 52 }),
                  keyAt(T.door - 0.3, 'door', [HD[2][0], EYE, HD[2][1]], DOORPT, { fp: 60, fd: 50 }),
                  keyAt(b0 - 0.01, 'door', [HD[2][0], EYE, HD[2][1]], DOORPT, { fp: 60, fd: 50 }),
                  ...walkKeys('back', back, b0, b1, aheadWalk(back, b0, b1, 3, 1.4), { fp: 62, fd: 52 }),
                  keyAt(b1 + 0.6, 'back', ASK, MID, { fp: 62, fd: 50 }));
        her1 = T.door + 1.6; door0 = T.door - 0.05; door1 = T.door + 2.4;
      } else if (k === 'A' || k === 'D') {
        /* he stays; his eyes go with her to the door, rest on it as it shuts, and turn back to the glass */
        /* (the lens the follow's own from the key before it: 60 to 62 degrees in a hundredth of a second was a snap with no cut,
           filmpace LENS=1) */
        keys.push(keyAt(her0, 'her', ASK, herHead(), { fp: 62, fd: 52 }),
                  keyAt(her0 + 0.01, 'follow', ASK, herHead(), { fp: 62, fd: 52 }),
                  keyAt(her1 - 0.4, 'follow', ASK, DOORPT, { fp: 62, fd: 52 }),
                  keyAt(T.link - 1.5, 'door', ASK, DOORPT, { fp: 62, fd: 52 }));
      } else if (k === 'B') {
        /* they go together: she ahead, he after her; at the door she turns: "Zav? Come on." */
        const HB2 = [[ASK[0], ASK[2]], [R6.X(4.7), R6.Z(2.6)], [R6.X(1.45), R6.Z(3.05)]], t0 = T.ch55b1 + 2.0, t1 = t0 + walkSecs(HB2, 1.2);
        keys.push(keyAt(t0 - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('go', HB2, t0, t1, aheadWalk(HB2, t0, t1, 3, 1.35), { fp: 62, fd: 52 }),
                  keyAt(t1 + 0.3, 'door', [HB2[2][0], EYE, HB2[2][1]], herHead(), { fp: 60, fd: 50 }),
                  keyAt(T.link - 0.01, 'door', [HB2[2][0], EYE, HB2[2][1]], herHead(), { fp: 60, fd: 50 }));
      } else {
        keys.push(keyAt(T.link - 0.01, 'her', ASK, herHead(), { fp: 60, fd: 50 }));
      }
      /* THE CONNECTION: his look taken to the glass, and held (B: across the room from the door, a long lens) */
      const BDOOR = [R6.X(1.45), EYE, R6.Z(3.05)], NEAR = [R6.X(5.05), EYE, R6.Z(1.55)];
      if (k === 'B') {
        const IN = [[BDOOR[0], BDOOR[2]], [R6.X(4.7), R6.Z(2.6)], [NEAR[0], NEAR[2]]], w0 = T.walkin, w1 = T.walkin + walkSecs(IN, 1.25);
        const OUTB = IN.slice().reverse(), o0 = T.change + 0.8, o1 = o0 + walkSecs(OUTB, 1.25);
        /* (the lens widens for what it must hold only past a pull: a pull of 0 held nothing, and the glass's top was cut, build 38) */
        /* (filmpace LENS=1: the long lens came in over 1.4 s, a degree and a half a step; and it let go to the walk's lens in a
           hundredth of a second, 31 to 58 degrees with his eye still at the door: it comes in over 2.4 s and widens over 1.5 s
           before he walks) */
        keys.push(held(T.link + 2.4, 'link', BDOOR, { fp: 26, fd: 20, back: 0.05 }),
                  held(w0 - 1.5, 'held', BDOOR, { fp: 26, fd: 20, back: 0.05 }),
                  keyAt(w0 - 0.01, 'widen', BDOOR, MID, { fp: 58, fd: 48 }),
                  ...walkKeys('cross', IN, w0, w1, MID, { fp: 58, fd: 48 }),
                  held(w1 + 0.5, 'held', NEAR, { back: 0.3 }),
                  /* (M7, the pace measure: the hold's 0.3 m pull dropped in a hundredth of a second as his walk back began, and his
                     look whipped from the glass to her at the door in the same instant: both eased before he walks, over 1.6 s since
                     the look's own speed was measured, filmpace LENS=1: 426 degrees a second at 0.9) */
                  held(o0 - 1.6, 'held', NEAR, { back: 0.3 }),
                  keyAt(o0 - 0.01, 'held', NEAR, herHead(), { fp: 60, fd: 50 }),
                  ...walkKeys('toHer', OUTB, o0, o1, herHead(), { fp: 60, fd: 50 }),
                  keyAt(o1 + 0.3, 'her', BDOOR, herHead(), { fp: 58, fd: 48 }),
                  keyAt(T.lobby - 0.01, 'her', BDOOR, herHead(), { fp: 58, fd: 48 }));
      } else {
        /* (M7, the pace measure of build 58: in C his look went from her at his shoulder to the glass, and back, with the hold's
           0.6 m pull made in 1.4 and 1.2 s, a step's speed with no step in it; there each move takes 2.4 s, a lens drifting,
           and he comes back to himself slowly while she speaks. A and D turn from the door over 2.9 s already) */
        keys.push(held(T.link + (k === 'C' ? 2.4 : 1.4), 'link'), held(T.change + 0.8, 'held'));
        if (k === 'C') {
          /* after: his eyes back to her at his shoulder, shaking */
          /* (M7, measured by e5c5shots.mjs HEAD=1: in her talking take her head stands at 1.35 m, a tenth of a metre ahead of her
             feet, half a metre from his eyes, swaying a tenth either way as she talks; aimed at 1.5 m over her feet from his own
             place, her face sat at the frame's foot, half out of it: his eyes take half a step back from her and look at her face) */
          const hv = [ASK[0] - HB.x, ASK[2] - HB.z], hl = Math.hypot(hv[0], hv[1]) || 1, EC = [ASK[0] + hv[0] / hl * 0.35, ASK[1], ASK[2] + hv[1] / hl * 0.35];
          const herFaceC = () => { const g = f1Head(cast.cheryl, [HB.x, 1.4, HB.z], 1.4); return [g[0] + Math.sin(ryHB) * 0.1, g[1], g[2] + Math.cos(ryHB) * 0.1]; };
          keys.push(keyAt(T.change + 3.2, 'her', EC, herFaceC, { fp: 60, fd: 50 }), keyAt(T.lobby - 0.01, 'her', EC, herFaceC, { fp: 60, fd: 50 }));
        } else {
          /* A, D: he goes out to the corridor; A: she on its carpet, getting up; D: she comes down it from 914 */
          const o0 = T.out + 0.6, o1 = o0 + walkSecs(HOUT, 1.3);
          const herC = k === 'A' ? () => f1Head(cast.cheryl, [FL9.x - 0.6, 1.5, dz6 + 0.15], 1.5) : herHead();
          /* (M7: in D she speaks as he opens his door and walks out; a look turned to her as the door opened went into his room's
             wall, she being out in the corridor (build 61's picture): his eyes stay ahead through the doorway, and find her as
             he steps out, as they always did) */
          const outLook = aheadWalk(HOUT, o0, o1, 3, 1.4);
          /* (R33's F3: her first line out here, "I could hear you. Talking." (A) and "There was someone in the mirror." (D), was
             said while his eyes still looked on ahead down the corridor, she at the picture's edge or out of it (measured, build
             133's first pass: 40 degrees off at its edge; out of the frame in D). His eyes now leave the way ahead as he steps
             through the doorway (before it they would look into his room's wall, build 61) and find her face over 1.2 s as he
             walks the last metre, the same walk under them (one walk, four keys: a key eased toward a fixed one hurries it).
             The turn's 1.2 s as before: over 0.6 s it was 221 degrees a second, filmpace LENS=1) */
          const fOut = W(HOUT, o0, o1), tDoor = o0 + (o1 - o0) * (lenPts(HOUT.slice(0, 4)) / lenPts(HOUT));
          const tTurn = Math.max(o0 + 0.4, Math.min(tDoor, o1 - 0.6)), tFace = tTurn + 1.2;
          keys.push(keyAt(o0 - 0.01, 'held', ASK, MID, { fp: 62, fd: 50 }),
                    keyAt(o0, 'out', fOut, outLook, { fp: 62, fd: 52 }),
                    keyAt(tTurn, 'out', fOut, outLook, { fp: 62, fd: 52 }),
                    keyAt(tFace, 'out', fOut, herC, { fp: 58, fd: 48 }),
                    keyAt(Math.max(o1, tFace) + 0.01, 'corridor', CORR, herC, { fp: 58, fd: 48 }),
                    keyAt(T.lobby - 0.01, 'corridor', CORR, herC, { fp: 58, fd: 48 }));
        }
      }
      /* the lobby, then after: 1203 (A, B, C: in C she is asleep in its armchair, every lamp on), D the breakfast room */
      /* (M7, the endings' pictures on a phone: aimed at the clerk alone, she stood at the frame's edge, a shoulder and an arm:
         the two of them now, the lens between his face and hers) */
      const DESK2 = [(FP.desk.at[0] + HER_DESK.x) / 2, FP.desk.at[1], (FP.desk.at[2] + HER_DESK.z) / 2];
      /* (R33's F3: at the desk her line to him (A, C) was said side-on at the picture's edge, 104 and 110 degrees from his eyes,
         measured, build 133's first pass: she turns to him as she speaks (herDeskRy) and his eyes go to her face; C's comes 0.8 s
         after the cut, so the shot opens on her) */
      const DLINE = DESK_LINE[k], dst = DLINE ? T[DLINE] : NaN, herDesk = () => f1Head(cast.cheryl, [HER_DESK.x, 1.5, HER_DESK.z], 1.5);
      /* (R54, R57 and R65, 21 Dec 2026: "a seamless connected movie") the cut to the lobby comes on the lift's bell, heard over
         the last of the floor above (z_tail.js's cues), and the lobby opens MOVING: his last steps from the lift to the desk
         (1.5 m, a walker's pace and bob), arriving as the first words there are said; never a still view of the desk cut to */
      const ARRW = [[FP.desk.eye[0] + 0.5, FP.desk.eye[2] - 1.4], [FP.desk.eye[0], FP.desk.eye[2]]], ar1 = T.lobby + 1.8, ARR = W(ARRW, T.lobby, ar1);
      if (Number.isFinite(dst) && dst - T.lobby < 1.5)
        keys.push(keyAt(T.lobby, 'lobby', ARR, herDesk, { cut: true, fp: 56, fd: 46 }),
                  keyAt(ar1, 'lobby', ARR, herDesk, { fp: 56, fd: 46 }),
                  keyAt(Math.max(T.after - 0.01, ar1 + 0.2), 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], herDesk, { fp: 54, fd: 44 }));
      else if (Number.isFinite(dst)) { const m0 = Math.max(ar1 + 0.1, dst - 0.9), m1 = m0 + 1.0;
        keys.push(keyAt(T.lobby, 'lobby', ARR, DESK2, { cut: true, fp: 60, fd: 50 }),
                  keyAt(ar1, 'lobby', ARR, DESK2, { fp: 60, fd: 50 }),
                  keyAt(m0, 'lobby', [FP.desk.eye[0] - 0.05, EYE, FP.desk.eye[2] - 0.03], DESK2, { fp: 60, fd: 50 }),
                  keyAt(m1, 'lobby', [FP.desk.eye[0] - 0.1, EYE, FP.desk.eye[2] - 0.05], herDesk, { fp: 56, fd: 46 }),
                  keyAt(Math.max(T.after - 0.01, m1 + 0.2), 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], herDesk, { fp: 54, fd: 44 })); }
      else keys.push(keyAt(T.lobby, 'lobby', ARR, DESK2, { cut: true, fp: 60, fd: 50 }),
                     keyAt(ar1, 'lobby', ARR, DESK2, { fp: 60, fd: 50 }),
                     keyAt(Math.max(T.after - 0.01, ar1 + 0.2), 'lobby', [FP.desk.eye[0] - 0.2, EYE, FP.desk.eye[2] - 0.1], DESK2, { fp: 58, fd: 48 }));
      /* D: seated at his table by the coffee shop's window, laid for one (b_world.js's breakfast room). (M7) The shot opens
         on his phone face up beyond his plate, dark; it lights as her message comes (bkScreen, in the frame below) and the
         lens stays on it while her words are read, then lifts to the chair across from him, empty, and the street through
         the window behind it: the street the night began on, in the morning (build 40 looked past an empty chair at a bare
         grey sky) */
      if (k === 'D') { const [tx, tz] = BKT, E0 = [tx, 1.16, tz - 0.6], PH = [tx - 0.07, 0.76, tz + 0.06], OUTV = [tx, 1.02, tz + 3.0];
        const tMsg = Number.isFinite(T.ch55d6) ? T.ch55d6 : T.after + 1.4, tUp = Math.min(T.end - 2.0, tMsg + 1.9);
        keys.push(keyAt(T.after, 'after', E0, PH, { cut: true, fp: 50, fd: 42 }),
                  keyAt(tUp, 'after', E0, PH, { fp: 48, fd: 40 }),
                  keyAt(tUp + 1.6, 'after', [tx, 1.17, tz - 0.64], OUTV, { fp: 62, fd: 52 }),
                  keyAt(T.end, 'after', [tx, 1.17, tz - 0.58], OUTV, { fp: 58, fd: 48 })); }
      else if (k === 'C') {
        /* (R12: his eyes behind her chair, looking down at her asleep, as glimpse 2 showed it: from in front she was looking down at
           her lap, her eyes painted open; from behind her shoulder her hand showed on her stomach. R37, 21 Dec 2026: "Make sure it is
           kept strictly platonic with no room for other interpretation": they wait for the light in the LOBBY, the night clerk at
           his desk, she asleep in its armchair; never his room) */
        /* (R65 and R44 to R54, 21 Dec 2026: no longer one still view from behind her chair for ten seconds. It opens there, on her
           bowed head and hair, and holds while he begins ("I asked her to shake me, and she did."); then, on the rest of his
           thought, his eyes lift slowly off her, over her head, to the glass doors and the street beyond them, where the morning
           has come and the first train is heard far off: the night over, the lens never leaving its place behind her chair) */
        const LC = WORLD.LOBCHAIR, CC = LC.at, fC = [Math.sin(LC.ry), Math.cos(LC.ry)], xC = [Math.cos(LC.ry), -Math.sin(LC.ry)];
        const eyeC = (b, sd, y) => [CC[0] + fC[0] * b + xC[0] * sd, y, CC[2] + fC[1] * b + xC[1] * sd];
        const SEATC = [CC[0], 0.85, CC[2]], DAWNC = [LOB.x + 0.3, 1.95, WORLD.place.ST.porch + 7.0];
        const tu0 = Number.isFinite(T.zv55c3) ? Math.min(T.black - 4.0, T.zv55c3 + 3.4) : T.after + 4.2, tu1 = tu0 + 3.0;
        keys.push(keyAt(T.after, 'after', eyeC(-0.578, 0.127, 1.7), SEATC, { cut: true, fp: 50, fd: 40 }),
                  keyAt(tu0, 'after', eyeC(-0.566, 0.122, 1.69), SEATC, { fp: 49, fd: 39 }),
                  keyAt(tu1, 'dawn', eyeC(-0.6, 0.06, 1.74), DAWNC, { fp: 56, fd: 46 }),
                  keyAt(Math.max(T.end, tu1 + 0.1), 'dawn', eyeC(-0.62, 0.04, 1.75), DAWNC, { fp: 54, fd: 44 })); }
      else {
        /* (R65 and R44 to R54, 21 Dec 2026: A and B's last place as ONE TAKE. It was a still view of 1203 drifting 0.2 m for ten
           seconds while its card and its door were only heard. Now the black lifts on his eyes at 1203's door in the twelfth
           floor's corridor; its card's lamp goes green as the card is heard (y_endings.js, after + 0.15), the door swings in
           (after + 0.55, over a second), and he walks in down the entry between the bathroom and the wardrobe, past the bed's
           foot, to the window and the city below it (6.6 m at 1.3 m/s, a walker's bob: measured from 1203's own solids, each
           leg at least 0.24 m clear of every padded one). A: his eyes come to rest where the window meets the wall her new room
           is behind, as her messages come, and drift a little nearer. B: as her voice comes through that wall (on the phone
           home, laughing a little) his eyes leave the window and turn to it, over the bed's head, and stay, nearing it: the
           wall that knocked all night, carrying a friend's ordinary voice */
        const zD = R12.P.z + doorZ(R12.bi, 12);
        const IN12 = [[R12.X(-1.45), zD], [R12.X(-0.05), zD], [R12.X(1.15), R12.Z(2.89)], [R12.X(2.55), R12.Z(2.79)], [R12.X(3.95), R12.Z(2.79)], [R12.X(4.98), R12.Z(2.34)]];
        const S12 = [IN12[0][0], EYE, IN12[0][1]], DOOR12 = [R12.X(-0.06), 1.25, zD], END12 = IN12[IN12.length - 1], E12 = [END12[0], EYE, END12[1]];
        const w0 = T.after + 1.15, w1 = w0 + walkSecs(IN12, 1.3);
        keys.push(keyAt(T.after, 'after', S12, DOOR12, { cut: true, fp: 60, fd: 50 }),
                  keyAt(w0 - 0.01, 'after', S12, DOOR12, { fp: 60, fd: 50 }),
                  ...walkKeys('in12', IN12, w0, w1, aheadWalk(IN12, w0, w1, 3, 1.4), { fp: 62, fd: 52 }));
        if (k === 'A') {
          const SEAM = [R12.X(RIN.D), 1.3, R12.Z(0.9)];
          keys.push(keyAt(w1 + 1.4, 'win12', E12, SEAM, { fp: 58, fd: 48 }),
                    keyAt(Math.max(T.end, w1 + 1.5), 'win12', [R12.X(5.3), EYE, R12.Z(2.25)], SEAM, { fp: 56, fd: 46 }));
        } else {
          const WIN12 = [R12.X(RIN.D), 1.25, R12.Z(2.0)], WALL12 = [R12.X(3.6), 1.5, R12.Z(0.0)];
          const tb = Number.isFinite(T.ch55b6) ? Math.max(T.ch55b6, w1 + 1.4) : w1 + 2.0;
          keys.push(keyAt(w1 + 1.2, 'win12', E12, WIN12, { fp: 58, fd: 48 }),
                    keyAt(tb + 0.2, 'win12', E12, WIN12, { fp: 58, fd: 48 }),
                    keyAt(tb + 2.6, 'wall12', E12, WALL12, { fp: 54, fd: 46 }),
                    keyAt(Math.max(T.end, tb + 2.7), 'wall12', [R12.X(4.85), EYE, R12.Z(2.05)], WALL12, { fp: 52, fd: 44 }));
        }
      }
      const looks = [[0, 'LAMPS'], [T.lobby, 'LOBBY'], [T.after, k === 'D' || k === 'C' ? 'MORNING' : 'HALL12']];
      /* (R32 and R33, 21 Dec 2026: the AAA pass's B3, THE CLIMAX'S CAMERA BUILDS. The exchange was one held shot of the glass for its
         whole length. Now, laid on the hold: AS THE CONNECTION TAKES HIM, a dolly-zoom, the room stretching away round the glass
         while the glass keeps its size (the lens from wide and near to its own over 3 s: "I could see, I could hear ... but I
         couldn't control my body"); ROUND BY ROUND his eyes drawn nearer the glass and the frame tilting a little further off true;
         EACH KNOCK a small push toward the glass and each of his answers a small give back (the wall clock: a round stands the
         film's own); AS THE SHAPE PRESSES OUT at DON'T MOVE, his eyes drawn in after it. A phone's narrow picture is drawn in less
         (the glass's edges stay in it). All of it gone in the quiet, eased, as his look is his again) */
      const ANS = [1, 2, 3, 4, 6, 7].map(i => T['a' + i]).filter(Number.isFinite);
      const linkHeld = Number.isFinite(T.link) ? T.link + (k === 'C' ? 2.4 : 1.4) : null;
      function exGrade(t) {
        if (!WORLD.gradeOver) return;
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link - 0.2 || t > T.quiet + 2.2) { if (EXGR.on) { EXGR.on = false; WORLD.gradeOver(null, 0); } return; }
        const B0 = GRADES.LAMPS, C = EXGR.cold, c = smo(c01((t - T.link + 0.2) / 1.6)) * (1 - smo(c01((t - T.quiet) / 2.2)));
        const wl = linkHeld != null ? Math.exp(-Math.pow((t - linkHeld + 0.4) / 0.8, 2)) : 0, g = {};
        for (const q of ['black', 'contrast', 'sat', 'glow', 'knee', 'grain', 'vignette', 'split']) g[q] = B0[q] + ((C[q] != null ? C[q] : B0[q]) - B0[q]) * c;
        for (const q of ['shadow', 'high']) g[q] = [0, 1, 2].map(i => B0[q][i] + ((C[q] || B0[q])[i] - B0[q][i]) * c);
        g.glow += 1.1 * wl; g.knee = Math.max(0.3, g.knee - 0.3 * wl); g.black = Math.max(0, g.black - 0.02 * wl);
        EXGR.on = true; WORLD.gradeOver(g, 0);
      }
      const _xe = new THREE.Vector3(), _xd = new THREE.Vector3();
      function exCam(t) {
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link || t >= T.quiet + 2.0 || EX.black) return;
        if (k === 'B' && Number.isFinite(T.walkin) && t >= T.walkin - 1.5) return;
        const nar = isNarrow(), w = performance.now() / 1000;
        const out = 1 - smo(c01((t - T.quiet) / 2.0));
        let rk = 0; for (const a of ANS) rk += smo(c01((t - a + 0.6) / 1.2)); rk = ANS.length ? rk / ANS.length : 0;
        const kb = Math.exp(-Math.max(0, w - (EX.bangAt || -9)) * 6), kt = Math.exp(-Math.max(0, w - (EX.tapAt || -9)) * 9);
        camera.getWorldPosition(_xe); _xd.set(MID[0] - _xe.x, MID[1] - _xe.y, MID[2] - _xe.z); const D = _xd.length(); if (D < 0.3) return; _xd.multiplyScalar(1 / D);
        /* the dolly-zoom as the connection takes him */
        if (linkHeld != null && t >= linkHeld && t < linkHeld + 3.0) {
          const u = smo(c01((t - linkHeld) / 3.0)), z = 1 + 0.45 * (1 - u), F = camera.fov * Math.PI / 180;
          f1Lens(2 * Math.atan(Math.tan(F / 2) * z) * 180 / Math.PI);
          const pull = D - D / z; yaw.position.addScaledVector(_xd, pull);
        }
        const near = (nar ? 0.2 : 0.32) * rk + (nar ? 0.1 : 0.18) * Math.min(1, EX.press || 0) + 0.035 * kb - 0.015 * kt;
        yaw.position.addScaledVector(_xd, Math.min(D - 0.6, near) * out);
        camera.rotation.z += (0.01 + 0.07 * rk) * out;
      }
      /* (M8) THE ENDING'S BEDS, a function of its clock and the exchange's live state: her room's air, the corridor while he is
         out in it (A, D), the lobby, 1203's air and the city (D: the street through the breakfast room's window); his room's
         music to the connection; THE EXCHANGE in its three layers (the plan's 14; R28 and R29: the low struck layer, heard as
         "a marching band", gone): his whispered chant always under it, up as he answers (EX.ans) or the voice in his mouth
         speaks (EX.voice), thin in the last round; the high white pad, never under half (the exchange's music), up as the voice
         answers (EX.voice); both with the shape pressing out at DON'T MOVE (EX.press); the quiet a single held note, from the
         quiet to the instinct; then the ending's own music (a cue: y_endings.js); the cards' bed coming in under the black */
      const endBeds = (t) => {
        const into = (a, w) => Number.isFinite(a) ? smo(c01((t - a) / w)) : 0, w = {};
        w.ac = t < T.lobby ? 0.35 : (t >= T.after && k !== 'D' && k !== 'C' ? 0.4 : 0);
        if ((k === 'A' || k === 'D') && Number.isFinite(T.out) && t < T.lobby) { const c = into(T.out + 1.5, 1.5); w.cor = 0.45 * c; w.ac = 0.35 * (1 - 0.6 * c); }
        if (t >= T.lobby && (t < T.after || k === 'C')) w.lobby = 0.45;
        if (t >= T.after) { if (k === 'D') w.street = 0.3; else if (k === 'C') w.street = 0.12; else w.city = 0.15; }
        w.room = 1 - into(T.link, 2.0);
        const qk = into(T.quiet - 0.3, 1.2), exk = into(T.link + 0.4, 2.0) * (1 - qk) * (t < T.lobby ? 1 : 0), pr = Math.min(1, (EX.press || 0) * 1.5);
        const thin = Number.isFinite(T.a7) && t >= T.a7 - 0.5 ? 0.6 : 1;
        /* (CP8.4, measured as the game plays it: in C, from her shake to the second DON'T MOVE, six seconds with nobody speaking
           and no voice in his mouth, the room's layer sat at its floor, -30 dBFS where a phone plays it: there it stands whole,
           the room thrown by her hands, easing off as the second DON'T MOVE opens) */
        const lurch = k === 'C' && Number.isFinite(T.dm) && Number.isFinite(T.dm2) ? into(T.dm + 2.4, 0.8) * (1 - into(T.dm2 - 0.4, 1.2)) : 0;
        w.xlow = exk * Math.min(1, Math.max((0.5 + 0.35 * Math.max(EX.ans || 0, EX.voice || 0)) * thin + 0.3 * pr, lurch));
        w.xhigh = EX.black && t < T.lobby ? 1 : exk * Math.min(1, 0.5 + 0.5 * (EX.voice || 0) + 0.3 * pr);
        w.xheld = qk * (1 - into(T.change + 1.0, 3.0));
        w.card = into(T.black - 0.4, 1.6);
        /* (R33, 21 Dec 2026: the AAA pass's E2, "music that follows the danger second by second") THE RISE: a layer of tight
           tremolo strings over the exchange, a little louder and higher each round of ANSWER IT (EX.rn, 1 to 6: a semitone up
           every two rounds, its pad with it), held down while a round is open so it never fights the knocks he answers, up with
           the shape pressing out at DON'T MOVE; gone in the quiet */
        const rn = Math.max(0, Math.min(6, EX.rn || 0));
        w.rise = EX.black ? 0 : exk * Math.min(1, (rn ? 0.24 + 0.12 * rn : 0.12) * (EX.echo ? 0.45 : 1) + 0.35 * pr);
        const up = t < T.lobby ? Math.pow(2, 0.5 * Math.max(0, rn - 1) / 12) : 1;
        w._rate = { xhigh: up, rise: up };
        /* (E3: fear heard) her breath close by while she is in the room with it (B at his arm, C beside him), frightened, under
           everything; his own held breath through DON'T MOVE and the moment before the mirror's hook gives (EX.zbT, laid by
           y_endings.js's exchange) */
        if ((k === 'B' || k === 'C') && Number.isFinite(T.link) && Number.isFinite(T.quiet)) w.herb = 0.42 * into(T.link + 0.5, 1.5) * (1 - into(T.quiet + 1.0, 2.0));
        w.zb = EX.zbT || 0;
        return w;
      };
      /* (M8) the doors heard as the picture opens and shuts them: hers as she goes out (A, D) and as they leave (B), hers again as
         he goes out after her (A, D), his own room's as she comes down from it (D). Each once, inside its moment (a seek far past
         it stays silent) */
      const heardDoor = {};
      const doorAt = (key, t, at, name, vol, pan) => { if (!heardDoor[key] && Number.isFinite(at) && t >= at && t < at + 1.2) { heardDoor[key] = true; sfx55(name, vol, pan); } };
      const clerkHead = () => { const C = STATION.lobby.clerk; return f1Head(cast.clerk, [C.x, 1.6, C.z], 1.6); };
      /* ("Okay. Night." and "Fine. Night." in D are said as she turns to go: her walk begins 0.3 s into them, and her eyes go with
         her; measured at 82 degrees off his, build 133's first pass, a look held back over her shoulder as she walked) */
      const EYES = {
        A: [['ch55a1', T.ch55a1], ['ch55a2', T.ch55a2], ['ch55a9', T.ch55a9], ['ch55a3', T.ch55a3], ['ch55a4', T.ch55a4], ['ch55a10', T.ch55a10], ['ch55a11', T.ch55a11], ['ch55a5', T.ch55a5]],
        B: [['ch55b1', T.ch55b1, null, B_GO - 0.1], ['ch55b2', T.ch55b2], ['ch55b3', T.ch55b3], ['ch55b4', T.ch55b4], ['ch55b5', T.ch55b5], ['ch55b7', T.ch55b7]],
        C: [['ch55c1', T.ch55c1], ['ch55c2', T.ch55c2], ['ch55c3', T.ch55c3], ['ch55c4', T.ch55c4], ['ch55c5', T.ch55c5]],
        D: [['ch55d1', T.ch55d1], ['ch55d9', T.ch55d9], ['ch55d3', T.ch55d3], ['ch55d4', T.ch55d4], ['ch55d10', T.ch55d10], ['ch55d5', T.ch55d5, clerkHead]]
      };
      const ryHim = toward(HER_DESK, { x: FP.desk.eye[0], z: FP.desk.eye[2] });
      const herDeskRy = (t) => { const n = DESK_LINE[k], st = n ? T[n] : NaN; if (!Number.isFinite(st)) return -Math.PI / 2;
        return -Math.PI / 2 + angTo(-Math.PI / 2, ryHim) * smo(c01((t - st + 0.7) / 0.7)); };
      const HE = { base: 0 }, DOOR12K = { k: -1 };
      /* (R33's F3, B: "Yes. Okay." said to him before she turns to go, her walk 1.2 s into the line (it was 0.6: at 0.8 s into it she
         was already turned 102 degrees from him, measured, build 133's first pass); 4.9 s of walk, so she still reaches the door
         before it opens at "Zavier? Come on.") */
      return stubFilm('end' + k, keys, looks, (t) => {
        FT55 = t; HE.base = 0;
        bedsFilm(endBeds(t));
        if (door0 >= 0) { doorAt('o', t, door0, 'u55door', 0.6, 0.2); doorAt('s', t, door1 + 0.5, 'u55doorshut', 0.6, 0.2); }
        if (k === 'B') doorAt('b', t, T.ch55b2 - 0.6, 'u55door', 0.6, 0);
        /* (R33's E3) her steps on the carpet as she goes out (A, D) */
        if ((k === 'A' || k === 'D') && her0 > 0) doorAt('hw', t, her0, 'u55herwalk', 0.5, 0.15);
        if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) { doorAt('x', t, T.out + 3.4, 'u55door', 0.55, 0); if (k === 'D') doorAt('d', t, T.out + 0.6, 'u55door', 0.45, 0.4); }
        /* (D: his phone's screen lights a quarter of a second before her words are read) */
        if (k === 'D') WORLD.bkScreen(t >= T.after && Number.isFinite(T.ch55d6) ? smo(c01((t - T.ch55d6 + 0.25) / 0.2)) : 0);
        if (t < T.lobby) {
          /* her room's door: shut but for her going (A, D) and their leaving (B: open from when they reach it) */
          const dk = door0 >= 0 ? smo(c01((t - door0) / 0.7)) * (1 - smo(c01((t - door1) / 1.0))) : 0;
          let open = dk;
          if (k === 'B') open = smo(c01((t - T.ch55b2 + 0.6) / 0.7));
          if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) open = Math.max(open, smo(c01((t - T.out - 3.4) / 0.7)));
          WORLD.doorOpen(9, 916, open);
          WORLD.doorOpen(9, 914, k === 'D' && Number.isFinite(T.out) ? smo(c01((t - T.out - 0.6) / 0.7)) : 0);
          /* her */
          if (k === 'A' || k === 'D') {
            if (t < her1 + 0.05 || (k === 'A' && P && t < T.door)) {
              if (k === 'A' && P) { const IN = OUT.slice(0, 4);
                if (t < T.door + 0.4) walkP(cast.cheryl, IN, her0, her0 + walkSecs(IN, 1.05), t, ryAtDoor, ryHB);
                else walkP(cast.cheryl, OUT.slice(3), T.door + 0.4, her1, t, null, ryAtDoor); }
              else walkP(cast.cheryl, OUT, her0, her1, t, null, ryHB);
            } else if (Number.isFinite(T.out) && t >= T.out) {
              /* (A: waiting in the corridor against its far wall, arms in, as she was told: her Stand_Up1 begins lying flat on her
                 back with her arms out, and stood under his eyes in build 38's corridor) */
              if (k === 'A') { standF(cast.cheryl, FL9.x - 0.6, dz6 + 0.15, Math.PI / 2, t, 'Tremble');
                /* (M7, the endings' pictures: her take keeps her head turned away down the corridor, so as he came out to her
                   she stood in profile, looking past him: she looks to him as he steps out, eased over 0.9 s) */
                const oA = T.out + 0.6 + walkSecs(HOUT, 1.3), lk = smo(c01((t - oA + 1.4) / 0.9));
                /* (her take turns her head well to her right: a neck's 0.75 left her three-quarters away, build 60) */
                HE.base = lk; }   // (laid after the shot, with her lines: herEyes in the post below)
              else { const C4 = [[FL9.x - 0.1, dz4 - 0.6], [FL9.x - 0.1, dz6 + 1.0]], c0 = T.out + 1.0;
                walkP(cast.cheryl, C4, c0, c0 + walkSecs(C4, 1.15), t, toward({ x: FL9.x - 0.1, z: dz6 + 1.0 }, { x: CORR[0], z: CORR[2] }), Math.PI); }
            } else hideF(cast.cheryl);
          } else if (k === 'B') {
            const HBW = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], [R6.X(1.4), R6.Z(3.15)], [R6.X(0.55), dz6]], t0 = T.ch55b1 + B_GO;
            walkP(cast.cheryl, HBW, t0, t0 + walkSecs(HBW, 1.08), t, toward({ x: R6.X(0.55), z: dz6 }, { x: BDOOR[0], z: BDOOR[2] }), ryHB);
          } else standF(cast.cheryl, HB.x, HB.z, ryHB, t, t >= T.change ? TAKES.cheryl.talk : null);   // (C after: speaking to him, never the take that glances away)
          /* (M6) the exchange drives the mirror from its live state; before it and after it, the film's own clock */
          if (EX.on) { const now = performance.now() / 1000;
            WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', EX.shake, now, -1, EX.tilt);
            WORLD.mirrorFx('r916', { ripple: EX.ripple, t: now, side: -1, press: EX.press, pc: EX.pc, crack: EX.crack, crackS: EX.crackS });
            if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', exMarks(now));
            exRoom(now, t, true, false); }
          else { WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', t >= T.link && t < T.quiet ? 0.6 : 0, t, -1, 0); if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', null);
            exRoom(performance.now() / 1000, t, false, Number.isFinite(T.quiet) && t >= T.quiet); }
        } else if (t < T.after) {
          /* the lobby: the clerk behind his desk; she at the counter beside him, on the guests' side (the draft stood her behind
             it, out of sight, and never showed him at all) */
          herAt(HER_DESK.x, HER_DESK.z, herDeskRy(t), t); clerkAt(t);
        } else if (k === 'C') { dozeF(WORLD.LOBCHAIR.at, WORLD.LOBCHAIR.ry, t); clerkAt(t); }
        else hideF(cast.cheryl);
        if (t < T.lobby || (t >= T.after && k !== 'C')) hideF(cast.clerk);
        /* (A and B's last take) 1203's card lamp and door, from the film's clock: green as the card is heard, the door in over a
           second from when it is heard; shut and dim before (a seek back puts them back) */
        if (k === 'A' || k === 'B') {
          const on12 = t >= T.after + 0.15, d12 = t >= T.after ? smo(c01((t - T.after - 0.55) / 1.0)) : 0;
          if (WORLD.doorLed) WORLD.doorLed(12, 1203, on12);
          if (Math.abs(d12 - DOOR12K.k) > 1e-4) { DOOR12K.k = d12; WORLD.doorOpen(12, 1203, d12); }
        }
      }, (t) => {
        /* his walks' bob; his breath while his look is taken (a few millimetres, on the wall clock: the film's own stands
           while a round is open); a pull on his arm (B's second answer) or her shaking (C's fifth): the lens knocked aside
           and easing back on the wall clock */
        walkBob(t, walks);
        if (EX.on && !EX.black) { const w = performance.now() / 1000; yaw.position.y += Math.sin(w * 1.35) * 0.004; pitch.rotation.x += Math.sin(w * 1.35 + 0.6) * 0.0012; }
        exCam(t);
        exGrade(t);
        /* (R33's F3) her eyes on his through every line she says to him; at the desk her room on another floor asked of the clerk */
        herEyes(t, EYES[k] || [], HE.base, 1.1);
        /* (M7, ending C's eye flipping 0.6 m six times through its exchange: the knock aside was ADDED to the lens's own turn
           every frame and never taken back, so the lens stood turned for the rest of the film and the shot's pull went where
           it pointed; the turn is laid fresh each frame from nothing, the roll as before onto the track's own) */
        camera.rotation.y = 0;
        if (!(EX.jolt > 0)) return;
        const u = performance.now() / 1000 - EX.joltAt, k0 = EX.jolt * Math.exp(-u * 3.2);
        if (k0 < 0.002) { EX.jolt = 0; return; }
        camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y = Math.sin(u * 17 + 0.7) * 0.05 * k0;
      });
    }

    /* ================================================================ (R33, the AAA pass's F4) THE SEASON'S CLOSE: dawn over
       Bangkok, after the season's last card (the engine's hundredth seam, `closing`; its clock CL55, z_tail.js). The street
       below the hotel at first light (DAWN: deep blue overhead, peach and gold where the road meets the haze), the night's
       lamps still a little lit; from the porch's level his eyes rise slowly over the road, down the street toward the haze,
       as the first train of the morning slides away along the viaduct; his last thought; the credits roll over the picture
       held dim (never black, v7.7) to the theme's end. Nobody in it: the night is over. The opening's crane came DOWN into
       this street at night; this one goes UP out of it at dawn */
    function picClose(T) {
      const PL = WORLD.place, zc = (PL.ST.road[0] + PL.ST.road[1]) / 2, x0 = LOB.x - 2;
      const E0 = [x0, 1.7, zc + 0.6], A0 = [x0 - 60, 4.2, zc + 0.2];
      const E1 = [x0 - 9, 8.2, zc + 0.9], A1 = [x0 - 90, 9.5, zc];
      const keys = [keyAt(0, 'dawn', E0, A0, { fp: 60, fd: 52, focus: false }),
                    keyAt(T.roll, 'dawn', E1, A1, { fp: 58, fd: 50, focus: false }),
                    keyAt(T.end, 'dawn', [E1[0] - 4, E1[1] + 0.6, E1[2]], A1, { fp: 58, fd: 50, focus: false })];
      return stubFilm('close', keys, [[0, 'DAWN']], (t) => {
        hideF(cast.cheryl);
        if (WORLD.lookName() !== 'DAWN') WORLD.look('DAWN');
        WORLD.skyTrain(x0 - 6 - 7.5 * t);
        bedsFilm({ street: 0.3 });
      }, null, () => { WORLD.skyTrain(null); WORLD.look('ROOM'); });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, knock: picKnock, knockB: picKnockB, mirror: picMirror, mirrorB: picMirrorB, glimpse: picGlimpse, close: picClose, tripAt, hookAt, doorAt, knockLead },
      FALL55, FALLSLOW: { k: 0.3, w: 0.6 },
      /* (R66) every body's paint made ready under the curtain (d_play.js ready), in the order the opening lays it on: the
         street's lamps on hers (phoneLight, the lamp at nothing), then the films' own key and rim on everyone's (c_cast.js
         filmLightHook, which the films' tick otherwise lays the first frame a body is drawn: in the opening, on screen) */
      lampWarm: () => { if (cast.cheryl && cast.cheryl.ready) phoneLight(cast.cheryl, 0);
        for (const P of people) if (P.ready && P.group) filmLightHook(P); },
      end: endPic, ex: EX, exReset, rec: REC, recReset, quickOpen, quickShut, QUICKSLOW,
      /* (R33's C4) a glimpse coming true: the vision's own look laid over the place's for a moment (y_endings.js glimFlash) */
      visionLook: (on, secs = 0) => { if (WORLD.gradeOver) WORLD.gradeOver(on ? GRADES.VISION : null, secs); },
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit, seg: F1.film ? F1.seg : null }),
      people: () => people, shot: () => F1.shot
    };
