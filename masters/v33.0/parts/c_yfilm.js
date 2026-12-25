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
      p55zav: { Chair_Sit_Idle_M: { 0: [0, 0, 0, 0], 1: [0, 0, 0, 0] } },      // (R235: read, it gave 8.5 and 5.8 cm at his hands and 16 at both elbows, SLIFT.max itself: the hem of his cardigan on his lap read as his leg. His hands have places of their own: P.sliftTo, CAB.zavArms)
      /* (R155) the taxi's driver: no lift read on him (his hands have places of their own, P.sliftTo). Since R94 gave him this take he had no row here, so his lift was READ IN THE GAME
         the first frame he sat, at the cut into the car: the very read R77 took out of the game for the other two */
      p55drv: { Chair_Sit_Idle_M: { 1: [0, 0, 0, 0] } } };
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
      /* (R155) SOMEONE WITH PLACES OF HIS OWN FOR HIS HANDS (the taxi's driver: cabSeat, b_world.js CAB.drvFit): each wrist to its place OVER ITS OWN THIGH, given in that thigh's frame
         (the take sways his hips, and a place in his body's frame left the hand 0.4 to 2.1 cm off the leg through the sway: on the thigh it rides with it), the elbow toward its pole
         (his own frame), by the shoulder and the elbow alone as every lift here is; the hand, its wrist and its fingers as the take has them. Given back by seatLiftOff like any lift */
      if (P.sliftTo) { for (const sd in R) { const r = R[sd], q = P.sliftTo[sd]; if (!q || !r.ul) continue; r.up.updateWorldMatrix(true, true); r.ul.updateWorldMatrix(true, false); r.qUp.copy(r.up.quaternion); r.qFo.copy(r.fo.quaternion); r.on = true;
          armTo({ up: r.up, fore: r.fo, hand: r.hd }, r.ul.localToWorld(_slf.t.fromArray(q.at)), P.group.localToWorld(_slf.n.fromArray(q.pole))); } return; }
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
    /* (24 Dec 2026, HUNT-WORLD) THE TAKE ASKED FOR, OR THEIR REST WHERE THEIR BODY HAS NOT GOT IT, and said on the console once (noTake), which stops the motion check: standF passed a missing take over without a word and the body stood dead still in whatever it was last laid in */
    const takeOf = (P, take) => { const R = (P.rest && P.rest.take) || 'Idle_3'; if (!take || !P.ready || !P.acts || P.acts[take]) return take || R; noTake(P, take); return R; };
    function standF(P, x, z, ry, t, take, y = 0) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, y); if (P.ready) P.group.visible = true;
      const T = takeOf(P, take);
      /* (22 Dec 2026, tools/filmcheck: he stands in his rest 1.7 s out of step with her, so the two never breathe as one, and a walk blended its start and its stop with the rest at
         the film's bare clock: every walk of his began and ended with his head 2 cm and his hand 6 cm somewhere else in one frame. What a standing pose adds to the film's clock is
         kept on the person, and his walks blend with the rest at that same moment) */
      if (!take) P.rOff = t - FT55;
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
      const T0 = takeOf(P, take); if (P.acts && P.acts[T0]) pose(P, T0, t, true);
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
    /* (R155) THE DRIVER'S LEGS AND ARMS, his own (b_world.js CAB.drvFit, its numbers in his own frame): the legs handed to the engine's seated legs (P.restLegs: laid in every pose, given
       back before the next, armsBack), the arms to the lift (P.sliftTo). Once, when his file has landed */
    function drvFit(P, F) {
      if (!F || !P.ready || P.restLegs) return;
      const LG = { R: {}, wrote: false };
      for (const sd of ['Left', 'Right']) { const up = slBone(P, sd + 'UpLeg'), fore = slBone(P, sd + 'Leg'), foot = slBone(P, sd + 'Foot'), q = F.legs[sd]; if (!up || !fore || !foot || !q) return;
        LG.R[sd] = { up, fore, foot, ank: new THREE.Vector3().fromArray(q.ank), pole: new THREE.Vector3().fromArray(q.pole), footQ: new THREE.Quaternion().fromArray(q.footQ), qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion() }; }
      P.restLegs = LG; P.sliftTo = F.arms;
    }
    function cabSeat(P, nm, t, look, reach, take, up) {
      if (!P) return; const K = WORLD.CAB, q = K.seats[nm]; P.carried = true; seatLiftOff(P); const w = WORLD.cabWorld(q), ry = Math.PI / 2 - K.th;
      P.hidden = false; put(P, w.x, w.z, ry, w.y); if (q[3]) { P.group.rotation.order = 'YXZ'; P.group.rotation.x = -q[3]; P.tipped = true; }      // (a seat's fourth number: its sitter tipped back about his own left-to-right line, R155)
      if (nm === 'driver') drvFit(P, K.drvFit); if (nm === 'zavier') P.sliftTo = K.zavArms; if (nm === 'cheryl') P.sliftTo = K.herArms;      // (R235: his arms in this seat; the seat's alone, as cabSeat is the only one that sits him)
      if (P.ready) P.group.visible = true; if (P.acts && P.acts[take]) pose(P, take, t, true); else takeOf(P, take);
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
      const df = SEAT55.dozeDf, P = cast.cheryl; if (P) { P.faceDoze = true; P.sliftTo = WORLD.CAB.herLap; }            // (R69: her eyes shut, c_zface.js; her hands on her lap, b_world.js)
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
    function herEyes(t, lines, base = 0, baseReach = 0.8, low = 0.03) {
      const P = cast.cheryl; if (!P || !P.ready || P.hidden || !P.group.visible || !P.head) return;
      let k = 0, at = 'lens';
      for (const L of lines) { const st = L[1]; if (!Number.isFinite(st)) continue; const len = L[3] != null ? L[3] : (SECS[L[0]] || 2.5);
        const w = smo(c01((t - st + 0.35) / 0.45)) * (1 - smo(c01((t - st - len - 0.1) / 0.6)));
        if (w > k) { k = w; at = L[2] ? L[2]() : 'lens'; } }
      const reach = base > 1e-3 ? Math.max(0.8, baseReach) : 0.8;
      if (base >= k && base > 1e-3) lookNow(P, 'lens', base, reach, low);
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
      const ang = (n) => { const q = places[n](), d = [q[0] - H[0], q[1] - H[1], q[2] - H[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; let y = Math.atan2(d[0], d[2]) - ry; y = Math.atan2(Math.sin(y), Math.cos(y)); let p = Math.asin(d[1] / l); if (lim) { let mv = 0; for (const k in P.w) if (/walk/i.test(k)) mv += P.w[k]; const nr = 1 - c01(mv) * (1 - smo(c01((Math.hypot(d[0], d[2]) - 0.3) / 0.45))), go = 1 - smo(c01((Math.abs(y) - 2.6) / 0.45)); y = lim * Math.tanh(y / lim) * nr * go; p = Math.max(-0.32, Math.min(0.10, p * 0.45)) * nr * go; } return [y, p]; };      // (`go`, 24 Dec 2026, R207: she reached her own door while it was still what she looked at, walked by it, and her head was thrown 99 degrees from one shoulder to the other in a frame; and the rule that lets nobody snap held her whole body still for it. What is passed at arm's length, or has gone behind, is let go of)
      let i = 0; while (i < seq.length - 1 && t >= seq[i + 1][0]) i++; let a = ang(seq[i][1]);
      /* (25 Dec 2026, the second hunt) EVERY TURN IS FINISHED, whatever is asked next. A new look began from the whole of the one before it, got to or not: asked for a second and a half into a turn that takes longer, her head was thrown 22 degrees in one picture (the opening, the two of them at
         their doors). What is still under way goes on its own way to its end under the new turn, so neither the place nor the speed of a head ever jumps; where one is over before the next begins, nothing is changed. (A turn takes 4.5 s at the most) */
      for (let m = i, to = a; m > 0 && t - seq[m][0] < 6; m--) { const b = ang(seq[m - 1][1]), d = to[0] - b[0], w = lim ? Math.max(s, Math.abs(d) / 0.42) : s, k = 1 - smo(c01((t - seq[m][0]) / w)); if (k > 0) a = [a[0] - (lim ? d : Math.atan2(Math.sin(d), Math.cos(d))) * k, a[1] - (to[1] - b[1]) * k]; to = b; }      // (the eyes' own turn, R169: by the shorter way round; the head's is held inside a neck's reach already)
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
    /* (R198, 24 Dec 2026: "Your job is to bring everything up to until dawn's standard") AN OPERATOR'S HAND, BY ONE RULE FOR EVERY FILM. Until Dawn's lens and ours were read by one
       instrument (docs/research/V34.0-LENS.md: the background followed picture by picture, the people masked out). Ours was mathematics: over 0.8 of a cycle a second it did not move at
       all, and four shots in five zoomed in at one steady pace, 1.3 per cent a second. Theirs is held by somebody: it leans, breathes and corrects itself, in four bands of pace
       (HANDF, the middle of each), by so many hundredths of the picture's height (HANDX aside, HANDY up and down) and so many degrees of roll (HANDR); half its shots do not push at
       all, they float aside a few millimetres a second. So every shot has a hand of its own, its phases drawn from the shot's own name and moment (the same each time it is seen, a pure
       function of the film's clock), HANDK how unquiet by the film, HANDN by the shot (none in his own eyes, HISEYES: a finger aims there, and his walks have their bob), more after a
       blow (`keys.blows`), nothing at a film's first and last instants, where play has the same picture. The eye drifts a few millimetres too, its look kept on what it looks at: the
       room slides behind a face that stays where it is */
    const HANDF = [0.21, 0.53, 1.12, 2.2], HANDX = [0.110, 0.055, 0.016, 0.0065], HANDY = [0.045, 0.036, 0.010, 0.0045], HANDR = [0.026, 0.018, 0.0075, 0.0035], HANDE = [0.0022, 0.0010, 0.0003, 0.0001], FLOAT = 0.0045;
    const HANDK = { open: 1, knock: 1.6, knockB: 1.9, mirror: 1.8, mirrorB: 2.1, glimpse1: 1.5, glimpse2: 1.0, glimpse3: 2.2, endA: 1.7, endB: 1.8, endC: 1.9, endD: 1.7 };
    const HANDN = { crane: 0.15, hotel: 0.5, run: 0, heel: 0.4, empty: 1.4, behind6: 1.5, strange: 1.2 }, HISEYES = new Set(['held', 'home', 'back', 'fall', 'ask', 'stand']);      // (HISEYES: a shot begun in his own eyes, whatever its later keys are called: no hand there, the breath it always had)
    const OPHANDS = new Map();
    function handOf(id) {
      let H = OPHANDS.get(id); if (H) return H; let h = 2166136261; for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
      const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
      H = { side: rnd() < 0.5 ? -1 : 1, w: [] }; for (let c = 0; c < 6; c++) H.w.push(HANDF.map(f => [0, 1].map(() => [Math.PI * 2 * f * (0.72 + 0.56 * rnd()), Math.PI * 2 * rnd()]))); OPHANDS.set(id, H); return H;
    }
    const handN = (H, c, A, t) => { let v = 0; for (let b = 0; b < 4; b++) { const [p, q] = H.w[c][b]; v += A[b] * (Math.sin(p[0] * t + p[1]) + Math.sin(q[0] * t + q[1])); } return v; };
    /* A FACE KEPT IN ITS PICTURE. (Measured on the live build, on a phone: in every ending the nearest profile of him as the voice speaks, "prof", had the middle of his face at the picture's very
       EDGE, half of it out, for four seconds; the moment he decides, "instinct", a quarter out; his face at its nearest in the glass a fifth. The room a shot leaves on the side a face looks to
       is measured in metres, 9.5 centimetres, which is half of a phone's picture at that nearness.) A shot that looks at somebody (its aim made by headAt: `who`) is turned until their face,
       where they STAND (never the living head: v25.5), is inside it with room for what a head sways; one already well inside is not touched, and the turn is a smooth function of how far out it is */
    function keepFace(A) {
      const w = A && A.at && A.at.who, P = w && cast[w], M = w && HEADM[w]; if (!P || !P.group || !M) return; yaw.updateMatrixWorld(true); camera.updateMatrixWorld(true);
      const g = P.group.position, r = P.group.rotation.y, c = Math.cos(r), n = Math.sin(r), e = camera.matrixWorld.elements, dx = g.x + M[0] * c + M[2] * n - e[12], dy = g.y + M[1] - e[13], dz = g.z - M[0] * n + M[2] * c - e[14];
      const z = -(dx * e[8] + dy * e[9] + dz * e[10]); if (z < 0.3) return; const tw = Math.tan(camera.fov * Math.PI / 360) * camera.aspect, x = (dx * e[0] + dy * e[1] + dz * e[2]) / (z * tw), L = Math.max(0.08, 0.77 - 0.085 / (z * tw)), s = Math.abs(x) / L; if (s <= 0.6 || s > 40) return;
      const x1 = Math.sign(x) * L * (0.6 + 0.4 * Math.tanh((s - 0.6) / 0.4)); yaw.rotation.y -= Math.atan(x * tw) - Math.atan(x1 * tw);
    }
    /* THE FOCUS GOES FROM FACE TO FACE (`rack`: [[from when, a place], ...]) as a line changes hands between two who stand at different depths: over two fifths of a second, by what a lens turns, one over the
       distance, never through the air between them */
    function rackAt(R, t) {
      let j = 0; while (j < R.length - 1 && t >= R[j + 1][0]) j++; yaw.updateMatrixWorld(true); camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements, D = (p) => { const q = f1v(p); return Math.max(0.3, -((q[0] - e[12]) * e[8] + (q[1] - e[13]) * e[9] + (q[2] - e[14]) * e[10])); };
      let d = D(R[j][1]); if (j > 0) d = 1 / lp(1 / D(R[j - 1][1]), 1 / d, smo(c01((t - R[j][0]) / 0.42))); return [e[12] - e[8] * d, e[13] - e[9] * d, e[14] - e[10] * d];
    }
    function handOn(name, t, keys, A, at) {
      let a = 0, b = keys.length - 1; for (let j = 0; j < keys.length; j++) { if (keys[j].t <= t) { if (keys[j].cut) a = j; } else if (keys[j].cut) { b = j; break; } }
      const K0 = keys[a], t0 = K0.t, t1 = keys[b].t; if (HISEYES.has(K0.name)) return false; const kn = K0.hand != null ? K0.hand : HANDN[K0.name] != null ? HANDN[K0.name] : 1; let k = (HANDK[name] || 1) * kn; if (!(k > 0)) return true;
      for (const [tb, w] of keys.blows || []) if (t >= tb) k *= 1 + 0.8 * w * smo(c01((t - tb) / 0.35)) * Math.exp(-(t - tb) / 1.6);
      k *= smo(c01((t - keys[0].t) / 0.9)) * smo(c01((keys[keys.length - 1].t - t) / 0.9)); if (k < 1e-4) return true;
      const H = handOf(name + '|' + (K0.name || '') + '|' + t0.toFixed(1)), th = 2 * Math.tan(camera.fov * Math.PI / 360) / 100;
      if (at && A.yaw == null) {
        /* the eye's own drift, and the float aside of a shot that has no move of its own (`still`), the look kept on what it looks at */
        const Y = yaw.position, look = () => [Math.atan2(Y.x - at[0], Y.z - at[2]), Math.atan2(at[1] - Y.y, Math.hypot(at[0] - Y.x, at[2] - Y.z))], d = Math.hypot(at[0] - Y.x, at[1] - Y.y, at[2] - Y.z), f = Math.max(0.5, Math.min(2.4, d / 1.4)), L0 = look();
        const s = handN(H, 4, HANDE, t) * k * f + (A.still ? H.side * FLOAT * Math.min(3, d) * (t - (t0 + t1) / 2) * Math.min(1, k) : 0), c = Math.cos(yaw.rotation.y), n = Math.sin(yaw.rotation.y);
        Y.x += c * s; Y.z -= n * s; Y.y += handN(H, 5, HANDE, t) * 0.75 * k * f; const L1 = look(); yaw.rotation.y += angDiff(L0[0], L1[0]); pitch.rotation.x += L1[1] - L0[1];
      }
      yaw.rotation.y += handN(H, 0, HANDX, t) * th * k; pitch.rotation.x += handN(H, 1, HANDY, t) * th * k; camera.rotation.z += handN(H, 2, HANDR, t) * k * Math.PI / 180;
      yaw.updateMatrixWorld(true); return true;
    }
    /* (R198, 24 Dec 2026, the second piece: a judge who did not know which was which, of what still kept us below Until Dawn: "it rarely has a reason of its own ... the eyes sit near the middle of
       the frame under a band of ceiling, so the size of the picture never tells you that one moment matters more than another ... when she sways or walks off the lens follows late or not at all")
       WHERE A FACE STANDS IN ITS PICTURE. Read on 306 of Until Dawn's own pictures of one face: the eyes a quarter to a third of the way down where the face is small, two fifths where it fills
       the picture and the crown is out of it (EYEAT: [the face's height, brow to chin, as a share of the picture; the eyes' place from its top]); 0.05 to 0.12 of the width off the middle, the
       room left on the side the face and the eyes are turned to. Ours stood at 0.40 to 0.47 whatever the shot. It is the EYES that are placed, and held there all through a push (the judge of the
       first cut of this: aimed at the head, a push "closes in on cheek, ear and hair"), both of them well inside the picture. The picture here is what the film's bars leave of the screen (SEEN55).
       Turned, never moved; nothing in his own eyes. AND THE LENS GOES WITH THEM: it is held on where the face has been over the last second or so, and what the head does quicker than that (a sway, a
       lean, a start) it follows a tenth of a second behind, never faster than a hand can (FOLLOWA), half of it where the face is small, nearly all where it fills the picture: nobody sways out of a
       close picture, and nobody swings the room (v25.5). A shot of somebody by its aim (headAt); or of those named in `eyes`, up and down only, by where they stand (`lift` how much of it) */
    const SEEN55 = 0.78, FACE55 = 0.19, EYEAT = [[0.05, 0.36], [0.15, 0.31], [0.30, 0.31], [0.42, 0.35], [0.55, 0.385], [0.72, 0.41], [1.2, 0.43]], FOLLOW = [[0.10, 0.45], [0.30, 0.6], [0.55, 0.88], [1.2, 0.92]], FOLLOWA = 3.0;
    const onBend = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) return lp(L[i - 1][1], L[i][1], (x - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; };
    /* (each one's two eyes in the space of their own head's bone, read off the shipped bodies: the middle of the lids) */
    const EYEHB = { zavier: [[0.0220, 0.1254, 0.1075], [-0.0382, 0.1299, 0.0999]], cheryl: [[3.1867, 13.9191, 8.9005], [-2.8592, 13.3796, 9.3802]], clerk: [[0.0362, 0.1221, 0.0904], [-0.0282, 0.1209, 0.0914]] };
    const FRAMED = new Set(['open']);      // (the films directed so; any other keeps the older rule, keepFace)
    const FR55 = { id: '', t: 0, d: [0, 0], v: [0, 0], m: [0, 0], g: [0, 0] }, _ffV = new THREE.Vector3(), _ffE = new THREE.Vector3();
    function frameFace(name, A, t, keys) {
      if (!FRAMED.has(name)) { keepFace(A); return; }
      const one = A && A.at && A.at.who, W = one ? [one] : A && A.eyes; if (!W) return;
      let a = 0; for (let j = 0; j < keys.length && keys[j].t <= t; j++) if (keys[j].cut) a = j; if (HISEYES.has(keys[a].name)) { keepFace(A); return; }
      yaw.updateMatrixWorld(true); camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements, th = Math.tan(camera.fov * Math.PI / 360), tw = th * camera.aspect;
      const see = (x, y, z) => { const dx = x - e[12], dy = y - e[13], dz = z - e[14], q = -(dx * e[8] + dy * e[9] + dz * e[10]); return q > 0.2 ? [(dx * e[0] + dy * e[1] + dz * e[2]) / q, (dx * e[4] + dy * e[5] + dz * e[6]) / q, q] : null; };
      let n = 0, sx = 0, sy = 0, zz = 0, gx = 0, std = !one;
      for (const w of W) { const P = cast[w], M = HEADM[w], EB2 = EYEHB[w]; if (!P || !EB2 || !P.ready || P.hidden || !P.group.visible || !P.head) continue; const g = P.group.position, r = P.group.rotation.y, c = Math.cos(r), s = Math.sin(r);
        P.head.updateWorldMatrix(true, false); P.head.getWorldPosition(_ffV); _ffE.set((EB2[0][0] + EB2[1][0]) / 2, (EB2[0][1] + EB2[1][1]) / 2, (EB2[0][2] + EB2[1][2]) / 2); P.head.localToWorld(_ffE);
        const up = !one && M && !P.carried && _ffV.y - g.y > M[1] - 0.28, L = up ? see(g.x + M[0] * c + (M[2] + 0.06) * s, g.y + M[1] + 0.045, g.z - M[0] * s + (M[2] + 0.06) * c) : see(_ffE.x, _ffE.y, _ffE.z); if (!L) continue;
        if (!up) std = false; n++; sx += L[0]; sy += L[1]; zz += L[2];
        if (one) { const q = F1.eyesOn && F1.eyesOn[w] ? F1.eyesOn[w]() : null, to = (x, z) => (x * e[0] + z * e[2]) / (Math.hypot(x, z) || 1); gx = 0.6 * to(_ffE.x - _ffV.x, _ffE.z - _ffV.z) + (q ? 0.4 * to(q[0] - _ffV.x, q[2] - _ffV.z) : 0); } }
      if (!n) return; sx /= n; sy /= n; zz /= n;
      /* what is followed, and the side they are turned to, on the film's clock; whole on a cut and after a seek */
      const F = FR55, id = name + a, dt = t - F.t; if (F.id !== id || dt < -1e-3 || dt > 0.35) { F.id = id; F.m[0] = sx; F.m[1] = sy; F.g[0] = F.g[1] = gx; F.d[0] = F.d[1] = F.v[0] = F.v[1] = 0; }
      else if (dt > 0) { const k = (T) => 1 - Math.exp(-dt / T), l = [sx, sy], most = FOLLOWA * dt; for (const i of [0, 1]) { F.m[i] += (l[i] - F.m[i]) * k(1.3); const v = (l[i] - F.m[i] - F.d[i]) / Math.max(0.11, dt); F.v[i] += Math.max(-most, Math.min(most, v - F.v[i])); F.d[i] += F.v[i] * dt; }
        F.g[0] += (gx - F.g[0]) * k(0.26); F.g[1] += (F.g[0] - F.g[1]) * k(0.26); }
      F.t = t; if (!std) { sx = F.m[0]; sy = F.m[1]; }
      const size = FACE55 / (2 * zz * th * SEEN55), w = smo(c01((size - 0.035) / 0.05)) * (A.lift != null ? A.lift : 1); if (w < 1e-3) return;
      const hy = A && A.high ? A.high[isNarrow() ? 0 : 1] : null, yw = SEEN55 * (1 - 2 * (hy != null ? hy : onBend(EYEAT, size))) * th; let turn = 0, tip = Math.atan(sy) - Math.atan(yw);
      if (one) { const g = Math.min(1, Math.abs(F.g[1])), nar = isNarrow(), u = 1 / (zz * tw), sd = Array.isArray(A.side) ? A.side[nar ? 0 : 1] : A.side,
          /* (24 Dec 2026, the judge of the opening: the room given to a look "slices off the back of her head at the left edge". A head goes 0.2 m back from its eyes) THE HEAD WHOLE, OR CUT BOLDLY: where the room before a face
             would push the back of its head past the edge, the room gives way (and where it still does not fit, its size is written too large: a phone holds a profile whole to 0.26, a head half turned to 0.33); a face that fills
             the picture, from 0.40 up, is cut, both its eyes well inside */
          back = (0.085 * g + Math.hypot(0.115 * g, 0.09 * Math.sqrt(1 - g * g))) * u, room = lp(Math.max(-0.2, 0.95 - back), Math.max(0, 0.78 - 0.032 * u), smo(c01((size - 0.36) / 0.08))),
          xw = sd != null ? sd : -Math.sign(F.g[1]) * Math.min(g * (nar ? 0.42 : 0.30), nar ? 0.28 : 0.24, room), f = onBend(FOLLOW, size);
        turn = Math.atan(sx) - Math.atan(xw * tw) + f * F.d[0]; tip += f * 0.8 * F.d[1]; }
      yaw.rotation.y -= turn * w; pitch.rotation.x += tip * w; yaw.updateMatrixWorld(true);
    }
    /* (24 Dec 2026, read off the film: at her nearest, "Nobody's touching it", one of her eyes stood past the picture's edge) THE FACE IS PLACED AFTER EVERYTHING THAT MOVES IT: the acting body (src/faces/body.mjs: a chest's lean, the
       hips' sway) is laid after a film's own frame, and the lens had read her head before it, up to six centimetres short. So the turn is worked out last, from the look the shot had before the hand and a blow were laid on it, and added to
       the look as it stands: a start at a knock is never taken back out of the picture */
    const LATE55 = { A: null, name: '', keys: null, t: 0, r: [0, 0, 0] };
    function frameLate(t) {
      const Q = LATE55, A = Q.A; if (!A || Q.t !== t) return; Q.A = null; const y1 = yaw.rotation.y, p1 = pitch.rotation.x, r1 = camera.rotation.z, c1 = camera.rotation.y; yaw.rotation.y = Q.r[0]; pitch.rotation.x = Q.r[1]; camera.rotation.z = Q.r[2]; camera.rotation.y = 0;
      frameFace(Q.name, A, t, Q.keys); yaw.rotation.y = y1 + yaw.rotation.y - Q.r[0]; pitch.rotation.x = p1 + pitch.rotation.x - Q.r[1]; camera.rotation.z = r1; camera.rotation.y = c1; yaw.updateMatrixWorld(true);
    }
    const lateWrap = (films, end) => { const put = (f) => (...a) => { const X = f(...a); if (X && X.late && X.frame) { const g = X.frame; X.frame = (t) => { const r = g.call(X, t); X.late(t); return r; }; } return X; }; for (const n in films) if (typeof films[n] === 'function') films[n] = put(films[n]); if (end && end.end) end.end = put(end.end); };
    /* A PERSON ON THE MOVE, for a shot's aim: where they are now, a tenth of a second behind them (walkLag, kept every frame): `goWith('cheryl', 1.25)`, [aside] more by dx, dz; between two of them, a list */
    const LAG55 = { id: '', t: 0, p: {} };
    function walkLag(name, t, cut) { const G = LAG55, dt = t - G.t, whole = G.id !== name || cut || dt < -1e-3 || dt > 0.35; G.id = name; G.t = t; const k = whole ? 1 : 1 - Math.exp(-Math.max(0, dt) / 0.055);
      for (const n of ['cheryl', 'zavier']) { const P = cast[n], g = P && P.group && P.group.visible && !P.hidden ? P.group.position : null; if (!g) { G.p[n] = null; continue; } const q = G.p[n]; if (!q || whole) { G.p[n] = [g.x, g.y, g.z, g.x, g.y, g.z]; continue; }
        const v = [g.x, g.y, g.z]; for (let i = 0; i < 3; i++) { q[i] += (v[i] - q[i]) * k; q[i + 3] += (q[i] - q[i + 3]) * k; } } }
    const goWith = (who, y, dx = 0, dz = 0, fb = null) => { const W = Array.isArray(who) ? who : [who]; return () => { let n = 0, x = 0, h = 0, z = 0; for (const w of W) { const q = LAG55.p[w]; if (q) { n++; x += q[3]; h += q[4]; z += q[5]; } } return n ? [x / n + dx, h / n + y, z / n + dz] : fb ? f1v(fb) : [dx, y, dz]; }; };
    function filmLife(name, t, keys) {
      let i = 0; while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
      const nar = isNarrow(), A = f1Shape(keys[i], nar), B = f1Shape(keys[i + 1], nar);
      let at = null;
      if (A && A.at) { at = f1v(A.at); if (B && !B.cut && B.at) { const bt = f1v(B.at), u = c01((t - A.t) / Math.max(1e-3, B.t - A.t)); at = lp3(at, bt, smo(u)); } }
      /* the hold's push */
      if (A && B && !B.cut && A.at && B.at && A.eye && B.eye && A.yaw == null && B.yaw == null) {
        const ea = f1v(A.eye), eb = f1v(B.eye), ta = f1v(A.at), tb = f1v(B.at);
        if (Math.hypot(ea[0] - eb[0], ea[1] - eb[1], ea[2] - eb[2]) < 0.01 && Math.hypot(ta[0] - tb[0], ta[1] - tb[1], ta[2] - tb[2]) < 0.01) {
          const u = smo(c01((t - A.t) / Math.max(1e-3, (A.pushT != null ? A.pushT : B.t) - A.t))), k = HOLDPUSH * u * (A.push != null ? A.push : 1);
          yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k);
        }
      }
      /* (23 Dec 2026, the motion check's known list, some 45 of its 66 this and the next one) A HOLD THAT KNOWS WHEN IT ENDS (`pushT`): DON'T MOVE's second picture is slotted into the film's
         keys as it plays, and the hold it cut short lost its whole push in one frame, 6 cm at the glass, 14 from the door in B, a third of a second before the cut */
      else if (A && A.pushT != null && A.at && A.eye && A.yaw == null) { const ta = f1v(A.at), k = HOLDPUSH * smo(c01((t - A.t) / Math.max(1e-3, A.pushT - A.t))) * (A.push != null ? A.push : 1);
        yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k); }
      /* (build 159, found by the motion check in ending D's last scene: a HOLD pushes the lens in by a twenty-fifth of the way to what it looks at, and the push was let go in ONE frame
         wherever the hold ended in a move and not in a cut: the lens thrown back 2 to 3 cm as it set off. The push a hold has reached now goes on into the move after it and is let
         go over that move's first 1.2 s, eased; a cut still ends it at once) */
      if (i > 0 && A && !A.cut && A.eye && A.at && A.yaw == null) {
        const Z = f1Shape(keys[i - 1], nar);
        if (Z && Z.eye && Z.at && Z.yaw == null) {
          const ez = f1v(Z.eye), ea = f1v(A.eye), tz = f1v(Z.at), ta = f1v(A.at);
          if (Math.hypot(ez[0] - ea[0], ez[1] - ea[1], ez[2] - ea[2]) < 0.01 && Math.hypot(tz[0] - ta[0], tz[1] - ta[1], tz[2] - ta[2]) < 0.01) {
            const k = HOLDPUSH * (Z.push != null ? Z.push : 1) * (1 - smo(c01((t - A.t) / Math.min(1.2, Math.max(0.2, (B ? B.t : A.t + 1.2) - A.t)))));
            /* (measured from where the lens IS, as the hold itself measures it, never from the key's bare eye: a hold that stands back for a narrow screen stands further off, and the
               push fell 2 to 3 cm short in the one frame between a hold's last key and the cut after it) */
            yaw.position.set(yaw.position.x + (tz[0] - yaw.position.x) * k, yaw.position.y + (tz[1] - yaw.position.y) * k, yaw.position.z + (tz[2] - yaw.position.z) * k);
          }
        }
      }
      /* the lens breathing */
      /* (R198: the breath stays in his own eyes; every other shot is held by a hand) */
      if (!FRAMED.has(name)) keepFace(A); else { LATE55.A = A; LATE55.name = name; LATE55.keys = keys; LATE55.t = t; LATE55.r = [yaw.rotation.y, pitch.rotation.x, camera.rotation.z]; }      // (a film directed so has its face placed last of all: frameLate)
      if (!handOn(name, t, keys, A, at)) {
        const L = LIFE[name] != null ? LIFE[name] : 0.6;
        yaw.rotation.y += 0.0032 * L * lifeN(t, 0.41, 0.93, 1.71);
        pitch.rotation.x += 0.0026 * L * lifeN(t + 7.3, 0.37, 0.81, 1.53);
        camera.rotation.z += 0.0016 * L * lifeN(t + 3.1, 0.29, 0.67, 1.27);
      }
      /* the focus, on what the shot looks at */
      if (kit && kit.focus) {
        const f = A ? A.focus : undefined, fat = A && A.rack ? rackAt(A.rack, t) : at;
        if (f === false || !fat) kit.focus(null, { secs: 0 });
        else {
          camera.getWorldPosition(_flE); _flA.set(fat[0], fat[1], fat[2]);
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
          else kit.focus({ at: fat, range: f && f.range != null ? f.range : FOCUSBAND[0] + FOCUSBAND[1] * d, blur: Math.log2(px), edge: true }, { secs: 0 });      // (25 Dec 2026: an outline kept: his hair, nose and lips before the soft city were cut in steps of two points)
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
      /* (22 Dec 2026, tools/filmcheck: a film that begins from where he stood in play set off at full speed in its first frame, the look thrown 20 degrees a second in one step)
         A FILM'S FIRST MOVE BEGINS FROM REST: over its first 0.8 s its clock runs from nothing up to its own pace and has caught up by then (u^2 (2 - u): its slope 0 at the start, 1 at
         the end), so every key keeps its time. Not a film that opens on a move already under way (its first key's `ease` null: the opening's crane) */
      { const k0 = keys[0], k1 = keys[1]; if (k1 && k0.ease !== null && t < k0.t + 0.8) { const W = Math.min(0.8, k1.t - k0.t), u = c01((t - k0.t) / W); if (W > 0.05 && u < 1) t = k0.t + W * u * u * (2 - u); } }
      const h = Math.min(EASEW * sn, t - a, b - t - 0.004), t0 = FT55;                  // (never the cut's own instant: that reading was the NEXT shot's lens, a seventieth of it mixed in, and every shot of every film gave a small jump, up to 11 cm, six tenths of a second before its cut: measured 22 Dec 2026, ending D's last close shot of him)
      if (!(h > 0.03)) { f1Track(t, keys); return; }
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
        gS: new THREE.Vector3(), gD: new THREE.Vector3(), gO: new THREE.Vector3(), yS: 0, yD: 0, yO: 0, u: 1, T: 0.5, yu: 1, yT: 0.6, pu: 1, pT: 0.6, seen: false, on: false, t: null, film: null,
        /* (22 Dec 2026, tools/filmcheck) THE MODEL'S OWN ROOT, which each take stands a little elsewhere (the cast grounds and centres every take on it: 3 cm between her rest and her
           talking take, 5 between his): part of the pose like any bone, eased with it */
        root: (() => { const h = B.find(b => /hips$/i.test(b.name)), r = h && h.parent && h.parent.parent; return r && r !== P.group ? r : null; })(), rS: new THREE.Vector3(), rD: new THREE.Vector3(), rO: new THREE.Vector3() };
    }
    function blendBack(P) {
      if (P && P.tipped) { P.tipped = false; P.group.rotation.x = 0; }      // (whoever a seat leaned back stands upright the moment the seat no longer holds them: every frame of a film and of play begins here)
      if (P) P.gl55 = P.hold55 = null;      // (a look back, her hands at the door: a film asks for them on every frame it wants them)
      if (P && P.trunk) FC55.bodyBack(P);      // (the body of a line's own moment, src/faces/body.mjs: laid last of all with the face, so off before anything else)
      const E = P && P.eb; if (!E || !E.on) { feetBack(P); return; } lookBack(P);
      for (let i = 0; i < E.B.length; i++) E.B[i].quaternion.copy(E.S[i]);
      if (E.hips) E.hips.position.copy(E.hS); if (E.root) E.root.position.copy(E.rS); P.group.position.copy(E.gS); P.group.rotation.y = E.yS; E.on = false; feetBack(P);
    }
    const FASTTAKE = /^(Step_Back|Shot_and_Slow_Fall_Backward)$/;
    function easePeople(dt, film, t, cut = false) {
      for (const P of people) {
        if (!P.ready || !P.group) continue; const E = blendOf(P); if (!E.B.length) continue;
        if (!P.group.visible || EB.off) { E.seen = false; continue; }
        const G = P.group, step = film ? (E.film && E.t != null ? t - E.t : 1 / 60) : dt, seek = film && E.film && (step < -1e-3 || step > 0.35), d = Math.max(0, Math.min(0.35, step));
        E.t = film ? t : null; E.film = film;
        const y = G.rotation.y;
        if (!E.seen || seek || cut) { E.seen = true; E.u = E.yu = E.pu = 1; E.gVok = false; E.cur = P.cur; }
        else {
          /* (22 Dec 2026, tools/filmcheck: her startled step back from the glass throws an arm faster than the rule below lets a joint turn in a thirtieth of a second, was read as a
             leap, and was held still for a frame and then eased for half a second: a hitch in the middle of the step, on any phone drawing 30 frames a second) A VIOLENT TAKE'S OWN
             SPEED IS NO LEAP: while the same such take plays on, only its hips and its root are watched; a change of take is watched as ever */
          const sameTake = E.cur === P.cur; E.cur = P.cur; const fast = sameTake && FASTTAKE.test(P.cur || '');
          let sum = 0, mx = 0, n = 0;
          for (let i = 0; i < E.B.length; i++) if (E.main[i] && !fast) { const a = 2 * Math.acos(Math.min(1, Math.abs(E.S[i].dot(E.B[i].quaternion)))); sum += a; n++; if (a > mx) mx = a; }
          /* (R108, 22 Dec 2026: "cheryl is gliding with her suitcase and nit actually walking") THE HIPS IN METRES: her rig's own unit is the centimetre, and read as metres every frame of her walk was a leap of the hips,
             the pose held where it was drawn last, for the whole of every walk of hers: her legs still, her body sliding */
          if (E.hk == null) E.hk = E.hips && E.hips.parent ? E.hips.parent.getWorldScale(EB.v).x : 1;
          const hj = E.hips ? E.hS.distanceTo(E.hips.position) * E.hk : 0;
          /* (22 Dec 2026, tools/filmcheck: at every change between her rest and her talking take her whole body went 3 cm aside in one frame, his 5: two takes that stand a little
             apart are no leap by any of the measures above. It was THE MODEL'S ROOT that moved, which every take stands a little elsewhere: eased with the pose (E.root). A rule
             on the hips' own speed, tried first, held her still for a frame in the middle of her step back and again as the fall's ring closed, where the film's clock changes
             pace under a body that does not: taken out the same day by the check's own reading) */
          const tk = sameTake ? 1 : 0.3;      // (a change of take is eased from a third of that: since her stand and her talk were brought near one another (24 Dec 2026, tools/carriage.mjs) the step between them was too small for the rule and still went in one frame, her hands by four centimetres)
          if ((n || fast) && ((n && (sum / n > tk * (3 + 110 * d) * RADS || mx > tk * (14 + 520 * d) * RADS)) || hj > 0.03 + 1.2 * d || (E.root && !sameTake && E.rS.distanceTo(E.root.position) > 0.006))) {   // (the root is watched only as the take changes: within a take that travels, her step back, it moves of itself, and was read as a jump)
            if (E.root) E.rO.copy(E.rD).sub(E.root.position);
            let m2 = 0; for (let i = 0; i < E.B.length; i++) { E.O[i].copy(E.B[i].quaternion).invert().premultiply(E.D[i]); if (E.O[i].w < 0) E.O[i].set(-E.O[i].x, -E.O[i].y, -E.O[i].z, -E.O[i].w); if (E.main[i]) m2 = Math.max(m2, 2 * Math.acos(Math.min(1, E.O[i].w))); }
            if (E.hips) E.hO.copy(E.hD).sub(E.hips.position); E.u = 0; E.T = Math.max(0.5, Math.min(0.95, 0.4 + m2 / (200 * RADS)));
            if (EB.log) EB.log.push([P.key, 'pose', film ? +t.toFixed(2) : 'play', +(sum / n / RADS).toFixed(1), +(mx / RADS).toFixed(0)]);
          }
          /* (R107, 22 Dec 2026: "Zavier , and the driver are both vibrating like crazy inside the taxi when they are about to reach the hotel") SOMEONE CARRIED moves as what carries them moves: the taxi past a man's own
             pace read as a body leaping, held back a frame at a time and let go, a metre to and fro. Their pose is eased, their place and turn are the seat's */
          if (P.carried) { E.yu = E.pu = 1; } else {
          const dy = angDiff(E.yS, y);
          if (Math.abs(dy) > (4 + 250 * d) * RADS) { E.yO = angDiff(y, E.yD); E.yu = 0; E.yT = Math.max(0.5, Math.abs(E.yO) / (115 * RADS)); if (EB.log) EB.log.push([P.key, 'turn', film ? +t.toFixed(2) : 'play', Math.round(dy / RADS)]); }
          const gp = E.gS.distanceTo(G.position);
          /* (22 Dec 2026, tools/filmcheck: he was put 10 cm aside in one frame as a walk gave way to a stand, under the 14 cm a runner covers in a frame) THE PLACE'S OWN SPEED: where it changes in one
             frame by more than a body's can (1.6 m/s in a frame is 5 g), the place is eased like any other jump */
          if (d > 1e-4) EB.v.copy(G.position).sub(E.gS).multiplyScalar(1 / d); else EB.v.set(0, 0, 0);
          const dgv = E.gVok && d > 1e-4 ? EB.v.distanceTo(E.gV) : 0; (E.gV || (E.gV = new THREE.Vector3())).copy(EB.v); E.gVok = d > 1e-4;
          if (gp > 0.05 + 2.6 * d || (dgv > 1.6 && gp > 0.03)) { E.gVok = false; EB.v.copy(E.gD).sub(G.position); if (EB.v.length() < 0.8) { E.gO.copy(EB.v); E.pu = 0; E.pT = Math.max(0.6, EB.v.length() / 0.7); } else { E.u = E.yu = E.pu = 1; }
            if (EB.log) EB.log.push([P.key, 'place', film ? +t.toFixed(2) : 'play', +gp.toFixed(2)]); } }
        }
        /* what the pose is, kept; then what is left of the differences laid on it */
        for (let i = 0; i < E.B.length; i++) E.S[i].copy(E.B[i].quaternion);
        if (E.hips) E.hS.copy(E.hips.position); if (E.root) E.rS.copy(E.root.position); E.gS.copy(G.position); E.yS = y;
        E.u = Math.min(1, E.u + d / E.T); E.yu = Math.min(1, E.yu + d / E.yT); E.pu = Math.min(1, E.pu + d / E.pT);
        const k = 1 - smo(E.u), ky = 1 - smo(E.yu), kp = 1 - smo(E.pu);
        if (k > 1e-4) { for (let i = 0; i < E.B.length; i++) { EB.q.identity().slerp(E.O[i], k); E.B[i].quaternion.premultiply(EB.q); } if (E.hips) E.hips.position.addScaledVector(E.hO, k); if (E.root) E.root.position.addScaledVector(E.rO, k); E.on = true; }
        if (ky > 1e-4) { G.rotation.y = y + E.yO * ky; E.on = true; }
        if (kp > 1e-4) { G.position.addScaledVector(E.gO, kp); E.on = true; }
        for (let i = 0; i < E.B.length; i++) E.D[i].copy(E.B[i].quaternion);
        if (E.hips) E.hD.copy(E.hips.position); if (E.root) E.rD.copy(E.root.position); E.gD.copy(G.position); E.yD = G.rotation.y;
        if (E.on) G.updateMatrixWorld(true);
      }
    }
    /* (R198, 24 Dec 2026) WHERE A CUT LANDS AGAINST A LINE. Of our cuts that came near a line's start, more than half fell in ONE tenth of a second, 0.12 to 0.15 s before it: the picture
       changed, the mouth opened, every time, like a machine dealing cards. Theirs land anywhere from half a second before a line to well into it: the new face first and a breath, or the
       listener's face still up as the voice begins. So a cut from one talking picture to another (TALKS: both of the same scene, nothing staged on the cut itself) lands a little earlier or
       later than written (LANDS, drawn once from the two shots and their moment), never leaving either picture under 1.4 s. The lines, the walks and every clock stay where they are */
    const TALKS = new Set(['toHim', 'toHer', 'two', 'her', 'him', 'hers', 'his', 'atThem', 'atHim', 'atHim2', 'atBoth', 'cHer', 'cHim', 'cTwo', 'clo', 'close', 'twoB', 'him12']), LANDS = [-0.38, -0.22, 0, 0.28, 0.45, 0.68];
    function landCuts(name, keys) {
      const cuts = []; for (let i = 0; i < keys.length; i++) if (keys[i].cut) cuts.push(i);
      for (let c = 1; c < cuts.length; c++) { const i = cuts[c], K = keys[i], P = keys[i - 1], A = keys[cuts[c - 1]]; if (!TALKS.has(K.name) || !TALKS.has(A.name) || P === A || K.t - P.t > 0.05) continue;
        const end = c + 1 < cuts.length ? keys[cuts[c + 1]].t : keys[keys.length - 1].t, h = handOf('cut|' + name + '|' + A.name + '|' + K.name + '|' + K.t.toFixed(1)), d = Math.max(1.4 - (K.t - A.t), Math.min(end - K.t - 1.4, LANDS[Math.floor(h.w[0][0][0][1] / (Math.PI * 2) * LANDS.length) % LANDS.length]));
        if (K.t - A.t < 1.4 || end - K.t < 1.4) continue; const lo = cuts[c - 1] < i - 2 ? keys[i - 2].t + 0.05 - P.t : -9, hi = keys[i + 1] && !keys[i + 1].cut && keys[i + 2] && !keys[i + 2].cut ? keys[i + 1].t - 0.05 - K.t : 9; if (lo > hi) continue; const q = Math.max(lo, Math.min(hi, d)); P.t += q; K.t += q; }
      return keys;
    }
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      let lastT = null; landCuts(name, keys);
      (F1.keysOf = F1.keysOf || {})[name] = keys;     // (a film's shots, for the lab: tools/probes/lab.mjs)
      return {
        /* (24 Dec 2026, DESK B, found by the recorder: `rOff`, how far ahead of the film's clock somebody stands in his rest (standF, turnF), was whatever the film BEFORE had left on him, and a walk made before a film's first stand settled into that moment of his rest:
           ending A's second road was not the same film first in a sitting and after another. He stands 1.7 s ahead of her in every film but the opening, where his first stand, at the desk, is at the film's own moment; so every film begins with that, and his first walk ends in the
           very moment he then stands in) */
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; F1.looks = null; F1.starts = null; for (const P of people) P.rOff = P === cast.zavier && name !== 'open' ? 1.7 : 0; noHands(); packOn(null, false); },      // (his backpack is on him only where a film puts it on him)
        frame(t) {
          /* (an ending's knock aside is laid on the lens's own turn after the shot; taken off before the shot is solved, or the
             hold measured the knocked view and threw its lens 4.6 degrees as she shook him in C, filmpace LENS=1) */
          camera.rotation.y = 0;
          /* (22 Dec 2026, found by tools/filmcheck's first run over every film: THE LENS ON ITS MOUNT at the start of every frame. The first glimpse's running bob ADDED to camera.position
             every drawn frame and nothing in the chapter or the engine ever took it off: measured, the film left the lens 0.67 m above its mount at 30 frames a second and 1.34 m
             at 60, for the rest of the sitting, play and every later film alike; live since build 121. A film's own offset is laid after this, each frame, from nothing) */
          camera.position.set(0, 0, 0);
          noHands();
          let lk = looks[0][1], ls = 0; for (const [t0, n, w] of looks) if (t >= t0) { lk = n; ls = w && t < t0 + w ? w : 0; }      // (a look's third number: the seconds it comes over, for one laid where the picture is not cut)
          if (F1.litS && !ls) F1.lit = ''; F1.litS = ls; f1Look(typeof lk === 'function' ? lk(t) : lk, ls);      // (its seconds over, it is whole, by the film's own clock)
          for (const P of people) { blendBack(P); P.carried = false; }
          pullOff(); jerkOff(); for (const n in HEADH) headRead(n);
          if (onFrame) onFrame(t);
          { let cut = false; if (lastT != null) for (const K of keys) if (K.cut && K.t > lastT && K.t <= t) cut = true; lastT = t; easePeople(0, true, t, cut); walkLag(name, t, cut); }
          f1Eased(t, keys);
          /* (the shot's own segment, for a measure: the last key at or before t that is a cut. Two moments in different
             segments are either side of a cut, however near their eyes stand: filmpace read the knock's cut of 0.87 m as a
             glide and its lens change as a jump) */
          let seg = 0; for (let j = 0; j < keys.length; j++) if (keys[j].t <= t && keys[j].cut) seg = j;
          F1.seg = seg; F1.segAt = keys.length ? keys[seg].t : 0;      // (and since when: a face does not carry a blink over a cut, src/faces/mix.mjs blinkAt)
          filmLife(name, t, keys);
          if (post) post(t);
          f1Levels(); stepsSound();
        },
        late: frameLate,
        /* (the lens's own turn, which only an ending's knock aside writes, given back however the film ends: a skip in the
           middle of a knock leaves no frame after it to take it back) */
        end() { F1.film = ''; camera.rotation.y = 0; camera.position.set(0, 0, 0); if (kit && kit.press) kit.press(0); if (kit && kit.hush) kit.hush(0, { secs: 0 }); for (const n of Object.keys(WORLD.ROOMS)) { WORLD.mirrorPose(n, 'hang'); WORLD.mirrorAt(n, 0); if (WORLD.mirrorMarks) WORLD.mirrorMarks(n, null); } exRoomOff(); exReset(); if (onEnd) onEnd(); }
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
    function exReset() { Object.assign(EX, EX0()); if (EXGR.on && WORLD.gradeOver) { EXGR.on = false; WORLD.gradeOver(null, 0); filmLightSet(null); } }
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
    /* (R90) a mark's own place in the room: over the glass where it is drawn (its word stands there) */
    const _mkV = new THREE.Vector3();
    function markAt(j) { const m = EX.mk && EX.mk[j], g = R6.mirror.glass; if (!m || !g) return null; g.updateWorldMatrix(true, false); _mkV.set((m.x - 0.5) * 0.86, (m.y - 0.5) * 1.02 + 0.07, 0.03).applyMatrix4(g.matrixWorld); return { x: _mkV.x, y: _mkV.y, z: _mkV.z }; }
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
    const REC0 = () => ({ clean: 0, held: 0, missed: 0, hits: 0, taps: 0, beats: 0, best: 0, flinch: 0, mirror: null, door: null, black: false, changed: false, rank: null });
    const REC = REC0();
    function recReset() { Object.assign(REC, REC0()); }
    /* where the exchange's quick moments are marked: the middle of the falling mirror, and her door's handle (A, with the pipes). (It was the hook that gives, the mirror's upper corner: the lens goes slowly in on the glass as it drops, and that corner left the page
       at once, on a phone and a computer both. To keep it the lens would stand 0.8 m further back on a phone, half as far again, and on a phone turned sideways no distance does. The glass's middle is what the lens looks at, so the ring is whole on every page and on the
       thing he must catch; read where the glass IS, so it goes down with it) */
    const _hk = new THREE.Vector3(), hkOn = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); return M.g.localToWorld(_hk.set(0, 0.05, 0.06)); };
    const hookAt = () => ({ get x() { return hkOn().x; }, get y() { return hkOn().y; }, get z() { return hkOn().z; } });
    const doorAt = () => ({ x: FL9.x + RIN.x0 + 0.3, y: 1.05, z: FL9.z + doorZ(B916) });
    /* (M7) THE NIGHT CLERK in a film: behind his desk (STATION.lobby), in his rest; and where she stands at it, on the guests'
       side, a step from the counter (the opening's draft and the endings' stood her behind it, out of sight, and he was never
       placed in a film at all) */
    /* (tools/filmcheck's skin test, 22 Dec 2026: 0.45 m from the desk's front her talking hands went into its front below the counter, 8 to 26 points of them, through the opening's
       desk scene, and his as he said his own line with the same gesture, 33 points at 0.59 m: 0.70 m, an arm's length from the counter; the shots that stand on the desk go with them) */
    const HER_DESK = { x: DESK.x1 + 0.70, z: LOB.z - 3.95 };
    function clerkAt(t) { const C = STATION.lobby.clerk; standF(cast.clerk, C.x, C.z, C.ry, t, undefined, C.y); }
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
    /* (R108, 22 Dec 2026: "cheryl is gliding with her suitcase and nit actually walking") THE PACE EACH WALK REALLY GOES, read from the toe that is down (tools/lab/stance.py: under a body
       that stays where it is, a planted toe goes back at the pace the body would go forward; the ankle, which the cast's own measure reads, rolls forward over the toe and reads
       slow: 1.20 for 1.35). Her Casual_Walk was never measured at all (the cast measures only takes named Walking) and was played as if it went 1.1 m a second: it goes 0.69,
       so over every metre her feet walked 0.63 and slid the rest. Her stroll where she strolls, her brisker walk where she hurries (over 0.98 m/s) */
    const PACE55 = { cheryl: { Walk_Even: 1.128, Walk_Flee: 1.619 }, zavier: { Walk_Even: 1.306, Walk_Hurry: 1.501 } };
    const VHER = 1.15, VHURRY = 1.85;                              // (m/s. R207, 24 Dec 2026: "she walks slowly. Even during the option when she say lets hurry and leave the room, she still walks slow": it was 0.92 everywhere. An easy indoor walk; and where the story hurries, a hurry. In the opening, with her case behind her, 1.05)
    const nameOf = (P) => P === cast.cheryl ? 'cheryl' : P === cast.zavier ? 'zavier' : '';
    const paceOf = (P, take) => { const M = PACE55[nameOf(P)]; return (M && M[take]) || (P.pace && P.pace[take]) || 1.1; };
    /* HOW A WALK BEGINS, GOES AND ENDS (R207, 24 Dec 2026, looked for in every walk of the night and not only in hers). It began in the middle of a stride, whichever the take's first picture happened to be, went by the ground alone while it was still
       half a standing pose (the feet slid under a body that was setting off), and ended wherever the ground ran out, one foot in the air, melting into her rest. A person sets off from two feet together and stops on two feet together, in whole steps.
       So (1) every walk begins and ends at the moment of its take when the feet pass each other under the body (GAIT55: that moment, and half a stride); (2) its steps are a whole number: a few shorter ones where the ground asks for a part of one, as
       anybody does, the swing smaller by just as much as the steps are quicker, so the planted foot stays where it is; (3) as a body gathers speed it lengthens its step and quickens it, each by the root of the speed: together they are the speed, and
       nothing slides; (4) faster than 1.45 m a second his is the same walk with a longer stride (Walk_Hurry), and hers a frightened one (Walk_Flee: tools/fleewalk.mjs); (5) a turn where someone stands is stepped, not spun: a foot for every fifty degrees or so */
    const GAIT55 = { cheryl: { Walk_Even: [0.540541, 0.540541], Walk_Flee: [0.408163, 0.408163] }, zavier: { Walk_Even: [0, 0.526316], Walk_Hurry: [0, 0.476190] } };      // (his from 25 Dec 2026, R246: the walk whose knees are people's; from the moment his left foot passes, hers from her right: side by side they are never in step)
    function stepClock(t, t0, t1, L, pace, G, ta = 0.55, td = 0.75) {
      const D = Math.max(1e-3, t1 - t0), a = Math.min(ta, D * 0.35), d = Math.min(td, D * 0.4), V = L / (D - a / 2 - d / 2), x = Math.min(D, Math.max(0, t - t0)), A = 2 * a / 3, C = D - a - d, E = 2 * d / 3;
      const F = x < a ? A * Math.pow(x / a, 1.5) : x > D - d ? A + C + E * (1 - Math.pow((D - x) / d, 1.5)) : A + x - a, S = Math.max(1e-4, (A + C + E) * V / pace), n = G ? Math.max(1, Math.ceil(S / G[1] - 0.12)) : 0, s = G ? n * G[1] / S : 1;
      const v = x < a ? x / a : x > D - d ? (D - x) / d : 1; return { ph: (G ? G[0] : 0) + s * F * V / pace, w: Math.min(1, 1 / s) * Math.sqrt(v) * smo(c01(v / 0.35)), n };
    }
    const TSTEP = 0.36, turnSteps = (a) => Math.abs(a) < 0.25 ? 0 : Math.max(1, Math.round(Math.abs(a) / 0.92));      // (measured: 90 degrees in 1.95 steps, 135 in 2.75, 180 in 3.25)
    /* a walk as a function of the film's clock alone: where the body is, which way it faces, which moment of the take and how much of it. `lead`: how long before the first step the turn to the way may begin (a film that asks for the walk from
       before `t0` on gives it; one that stands them there itself till then cannot) */
    function walkOf(P, pts, t0, t1, ryEnd, ry0, take, lead) {
      const L = lenPts(pts), h0 = alongSoft(pts, 0.001)[2], h1 = alongSoft(pts, 0.999)[2], a0 = ry0 != null ? angTo(ry0, h0) : 0; let a1 = ryEnd != null ? angTo(h1, ryEnd) : 0;
      /* (R268, 25 Dec 2026) WHO WALKS SOMEWHERE AND TURNS RIGHT ROUND THERE stops first and then turns as people do, by the recorded turn (TURN55, stepPose): more than a third of the way round, the walk's own feet at a third of their strength went round under a body on a turntable. Less than that is still a last step coming round */
      const own = P.ready && Math.abs(a1) > 1.15 ? turnFor(P, a1) : null, oT = own ? { k: own, a: a1, ry: h1, t0: t1, secs: TURN55[nameOf(P)][own].secs, at: pts[pts.length - 1] } : null; if (oT) { a1 = 0; ryEnd = null; }
      /* (a turn takes what a body takes to turn that far, about 95 degrees a second (a quarter turn in 0.95 s, measured: weightLay), never a fixed half second: at her door she spun round at 440) */
      const Ts = Math.max(0.5, Math.abs(a0) / 1.65), Te = Math.max(0.6, Math.abs(a1) / 1.65), ld = Math.abs(a0) > 1 ? Math.min(lead, Math.max(0, Ts - 0.35)) : 0, tb = t0 - ld, le = Math.abs(a1) > 1 ? Math.max(0, Math.min(0.3, t1 - (ry0 != null ? tb + Ts : t0))) : 0, te = t1 - le + Te, GG = GAIT55[nameOf(P)];      // (`le`: the turn a walk ends in begins in its last step, as people's does)
      const V = L / Math.max(0.2, t1 - t0 - 0.65); if (V > 1.45 && GG && P.acts) { const h = GG.Walk_Flee ? 'Walk_Flee' : 'Walk_Hurry'; if (P.acts[h]) take = h; }      // (hers is a frightened one: tools/fleewalk.mjs)
      const G = GG && P.acts && P.acts[take] ? GG[take] : null, pace = paceOf(P, take), n0 = G && ld > 0 ? Math.max(1, Math.min(turnSteps(a0), Math.floor((ld + 0.3) / 0.4))) : 0, n1 = G ? Math.min(turnSteps(a1), Math.max(1, Math.floor((te - t1) / 0.36))) : 0, n = stepClock(t0, t0, t1, L, pace, G).n;
      const step = (t) => { const c = stepClock(t, t0, t1, L, pace, G); if (!G) return c; let w = c.w, ph = c.ph;
        if (n0) { const u = c01((t - tb) / (ld + 0.3)); ph += n0 * G[1] * (smo(u) - 1); w = 1 - (1 - w) * (1 - TSTEP * Math.sin(Math.PI * u)); } if (n1 && t > t1) { const u = c01((t - t1) / (te - t1)); ph += n1 * G[1] * smo(u); w = 1 - (1 - w) * (1 - TSTEP * Math.sin(Math.PI * u)); } return { ph, w }; };
      const at = (t) => { const [x, z, hd] = alongSoft(pts, walkProf(t, t0, t1).u); return { x, z, ry: t <= tb ? (ry0 != null ? ry0 : hd) : t >= t1 - le ? hd + (ryEnd != null ? angTo(hd, ryEnd) : 0) * smo(c01((t - t1 + le) / Te)) : ry0 != null && t < tb + Ts ? ry0 + (a0 + angTo(h0, hd)) * smo(c01((t - tb) / Ts)) : hd }; };
      return { take, G, pace, tb, te, t0, t1, V, n0, nw: n0 + n, N: n0 + n + n1, step, at, own: oT };
    }
    /* THE FEET STAY WHERE THEY ARE PUT DOWN (R207). A take planted on its own pace holds its feet in the middle of a walk (under 2 cm); as a walk begins, ends or turns, the body speeds up, slows and comes round over feet that were made for an even pace, and
       they slid 5 to 30 cm. So a walk has its footprints: where each foot stands before it, under the body at the middle of each of its steps, and where it stands at the end; between two prints the foot goes as the take's own foot goes (`q`, how much
       of its way to the next print it has done at each moment of a stride, read once from the body itself), lifted as the pose lifts it and a little more where the steps are small; the leg is laid to it (armTo) and the foot keeps the way it pointed.
       All of it a function of the film's clock. Taken off before anything poses them again (feetBack) */
    const _ftA = new THREE.Vector3(), _ftB = new THREE.Vector3(), _ftQ = new THREE.Quaternion(), _ftP = new THREE.Quaternion(), _ftY = new THREE.Quaternion(), _ftU = new THREE.Vector3(0, 1, 0), _ftE = new THREE.Vector3();
    function feetBack(P) { weightBack(P); const F = P && P.ft; if (!F || !F.on) return; for (const r of F.R) { r.up.quaternion.copy(r.sUp); r.fore.quaternion.copy(r.sFore); r.foot.quaternion.copy(r.sFoot); } F.on = false; }
    function feetOf(P, take, rest, G) {
      const F = P.ft || (P.ft = { on: false, T: {}, S: {}, R: ['Left', 'Right'].map(s => { const b = (n) => slBone(P, s + n), up = b('UpLeg'), fore = b('Leg'), foot = b('Foot'); return up && fore && foot ? { up, fore, foot, sUp: new THREE.Quaternion(), sFore: new THREE.Quaternion(), sFoot: new THREE.Quaternion(), tip: (b('ToeBase') || foot.children[0] || { position: _ftU }).position.clone().normalize() } : null; }) }); if (F.R.some(r => !r)) return null;
      const read = () => { P.group.updateWorldMatrix(true, true); return F.R.map(r => { r.foot.getWorldPosition(_ftA); P.group.worldToLocal(_ftA); return [_ftA.x, _ftA.y, _ftA.z]; }); };
      if (!F.S[rest]) { pose(P, rest, 0, true); F.S[rest] = read(); }
      if (!F.T[take]) { const M = 24, X = []; for (let k = 0; k <= M; k++) { pose(P, take, G[0] + 2 * G[1] * k / M, true); X.push(read()); } const st = X[0][0][1] <= X[0][1][1] ? 0 : 1, pc = paceOf(P, take) * 2 * G[1];      // (`st`: the foot that stands as the other swings by it)
        /* (each foot from the middle of its own time on the ground: the standing one from here, the other from half a stride on) */
        const q = [0, 1].map(i => { const o = i === st ? 0 : M / 2, f = (k) => X[(k + o) % M][i][2] + pc * k / M, a = f(0), Q = []; let m = 0; for (let k = 0; k <= M; k++) { m = Math.max(m, Math.min(1, (f(k) - a) / pc)); Q.push(m); } Q[M] = 1; return Q; });
        F.T[take] = { st, q, land: q.map(Q => Q.findIndex(v => v > 0.97) / M), off: [0, 1].map(i => { const p = X[i === st ? 0 : M / 2][i]; return [p[0], p[2]]; }) }; }
      return F;
    }
    /* (all of it read once, under the curtain, as the two of them have landed: d_play.js ready) */
    function feetWarm() { for (const P of [cast.cheryl, cast.zavier]) { if (!P || !P.ready || P.ftWarm) continue; P.ftWarm = true; const GG = GAIT55[nameOf(P)], cur = P.cur; feetBack(P);
      for (const k in GG) if (P.acts[k]) for (const r of ['Rest', 'Shaken']) if (P.acts[r]) feetOf(P, k, r, GG[k]); if (cur && P.acts[cur]) pose(P, cur, P.acts[cur].time, true); P.filmT = null; } }
    /* AN ANKLE OPENS ONLY SO FAR (24 Dec 2026, H-REVIEW: at her turn from the desk one foot pointed along its own shin). A leg sent back to its print, the foot kept at the take's own pitch, could straighten the ankle to 178 degrees where a stride's toe-off
       opens it to 162. Past 148 it gives, softly, and never passes 164: the foot turned about the line across it, the toe drawn up by no more than that takes, nothing else of the body touched. (Laid flat by how far its print was, it moved the foot so fast
       that the rule that eases a snapped body took hold of the whole of it) */
    function ankleHeld(r, yw, hold) {
      r.foot.getWorldPosition(_ftA); r.fore.getWorldPosition(_ftB); _ftB.subVectors(_ftA, _ftB).normalize(); _ftA.copy(r.tip).applyQuaternion(_ftQ); _ftE.set(-Math.cos(yw), 0, Math.sin(yw));      // down the shin, along the foot, across it
      const along = _ftB.dot(_ftA) - _ftB.dot(_ftE) * _ftA.dot(_ftE), x = Math.atan2(_ftB.cross(_ftA).dot(_ftE), along), soft = 0.56, room = 0.28; if (x < soft) { _ftY.setFromAxisAngle(_ftE, (soft - x - room * Math.tanh((soft - x) / room)) * hold); _ftQ.premultiply(_ftY); }
    }
    function feetLay(P, W, t, rest) {
      const G = W.G, F = P.ft, T = F.T[W.take], S = F.S[rest], N = W.N, kap = (u) => (W.step(u).ph - G[0]) / G[1] + W.n0, K = kap(t), hold = smo(c01((t - W.tb) / 0.2)) * Math.max(smo(c01((W.te - t) / 0.2)), smo(c01(W.step(t).w / 0.12))); if (!(hold > 0) || !(N > 0)) return;      // (the last step of a turn: held to its print until the walk has gone out of the pose; let go a fifth of a second before the end, the foot went on with the stride, 6 cm past where it stands, and was pulled back: 25 Dec 2026)
      const when = (k) => { if (k <= 0) return W.tb; if (k >= N) return W.te; let a = W.tb, b = W.te; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (kap(m) < k) a = m; else b = m; } return (a + b) / 2; };
      const print = (i, k) => { const u = when(k), B = W.at(u), w = k <= 0 || k >= N ? 0 : c01(W.step(u).w), x = lp(S[i][0], T.off[i][0], w), z = lp(S[i][2], T.off[i][1], w), c = Math.cos(B.ry), s = Math.sin(B.ry); return [B.x + x * c + z * s, B.z - x * s + z * c, B.ry]; };
      const Q = (i, s) => { const q = T.q[i], x = c01(s) * (q.length - 1), j = Math.min(q.length - 2, Math.floor(x)); return q[j] + (q[j + 1] - q[j]) * (x - j); };
      P.group.updateWorldMatrix(true, true); const B = W.at(t), w = W.step(t).w;
      for (const i of [0, 1]) { const r = F.R[i], par = (W.n0 + (i === T.st ? 0 : 1)) % 2, a = Math.floor((K - par) / 2) * 2 + par, b = a + 2, first = a < 0, last = b > N; let q = Q(i, (K - a) / 2);
        /* (the first step goes from where the foot stands, the last comes in beside the other: each half as long as a whole one, begun and ended softly; the first and the last foot leave only when the other has the weight: a quarter of a second after the body begins to go) */
        if (first && last) q = smo(c01(K / N)); else if (first) q = smo(c01((K - 0.2) / 0.55)); else if (last) q = smo(c01(((K - a) / Math.max(0.3, N - a) - 0.4) / 0.58)); q = c01(q);
        const p0 = print(i, first ? 0 : a), p1 = print(i, last ? N : b), far = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), go = lp(q, smo(q), 1 - w), yw = p0[2] + angTo(p0[2], p1[2]) * go;      // (`go`: where the steps are small, a turn, a start, a stop, a foot is off the floor before it travels)
        r.sUp.copy(r.up.quaternion); r.sFore.copy(r.fore.quaternion); r.sFoot.copy(r.foot.quaternion); r.foot.getWorldPosition(_ftA); r.foot.getWorldQuaternion(_ftQ);
        _ftB.set(lp(_ftA.x, lp(p0[0], p1[0], go), hold), _ftA.y + (0.03 + 0.03 * Math.min(1, far / 0.3)) * 4 * q * (1 - q) * Math.max(1 - w, first || last ? 0.8 : 0) * Math.min(1, far / 0.06), lp(_ftA.z, lp(p0[1], p1[1], go), hold));
        r.fore.getWorldPosition(_ftA); _ftA.x += Math.sin(B.ry) * 0.6; _ftA.z += Math.cos(B.ry) * 0.6; armTo({ up: r.up, fore: r.fore, hand: r.foot }, _ftB, _ftA);
        _ftY.setFromAxisAngle(_ftU, angTo(B.ry, yw) * hold); _ftQ.premultiply(_ftY); ankleHeld(r, yw, hold); r.foot.parent.getWorldQuaternion(_ftP); r.foot.quaternion.copy(_ftP.invert().multiply(_ftQ)); r.foot.updateWorldMatrix(false, true); }
      F.on = true;
    }
    /* EVERY FOOTFALL HEARD AS IT IS SEEN (R207, 24 Dec 2026). Her steps were one recording of a hurried walk, 171 steps a minute, laid under walks of 98 to 149, twice a walk or not at all: the feet heard went nearly twice as fast as the feet seen, and
       his made no sound. The recording is cut into its own single steps (masters/v33.0/sound/steps/make.py), and the foot itself plays them: as the print it is going to is reached (feetLay's own moments), one step, never the same twice running and in no order, a little
       uneven, his lower than hers, softer where someone only turns on the spot, as loud as the picture has them near and on their side of it. One at a time: a step begun ends the one before it, and of two at the same instant the nearer is heard.
       On the hotel's carpet, and on the porch's stone and the lobby's floor (its corridor and its rooms lie 40 m and more from there) */
    const STEPS55 = { carpet: ['u55carp1', 'u55carp2', 'u55carp3', 'u55carp4', 'u55carp5'], tile: ['u55tile1', 'u55tile2', 'u55tile3', 'u55tile4'] }, STEPV = { s: null, at: -1e9, vol: 0, P: null, n: 0, i: 0, due: [] }, _ftV = new THREE.Vector3();
    function footFall(P, k, share) {
      if (getState() !== 'cine') return; const g = P.group.position, his = P === cast.zavier, tile = g.z > LOB.z - 40, set = tile ? STEPS55.tile : STEPS55.carpet, E = camera.matrixWorld.elements, f = Math.tan(camera.fov * Math.PI / 360);
      const size = 1.7 / (2 * f * Math.max(0.5, Math.hypot(E[12] - g.x, E[13] - g.y - 0.9, E[14] - g.z))), odd = (m) => { const s = Math.sin((STEPV.n + 1) * m + k * 7.13) * 43758.5453; return s - Math.floor(s); };
      const vol = (tile ? 0.34 : 0.46) * Math.max(0.22, Math.pow(c01(size / 0.85), 0.45)) * share * (0.8 + 0.3 * odd(12.9898)) * (his ? 1.05 : 1), now = performance.now(); if (now - STEPV.at < 70 && STEPV.P !== P && STEPV.vol >= vol) return;
      _ftV.set(g.x, g.y + 0.5, g.z).applyMatrix4(camera.matrixWorldInverse); const pan = Math.max(-1, Math.min(1, _ftV.x / (f * camera.aspect * Math.max(0.5, Math.abs(_ftV.z))))) * 0.4;
      if (STEPV.s && STEPV.s.__g && now - STEPV.at < 360) STEPV.s.__g.gain.setTargetAtTime(0, STEPV.s.context.currentTime, 0.012);
      STEPV.i = (STEPV.i + 1 + Math.floor(odd(39.4251) * (set.length - 1))) % set.length; STEPV.s = sfx55(set[STEPV.i], vol, pan, (his ? 0.86 : 1) * (0.96 + 0.08 * odd(78.233)) * (tile && g.z > WORLD.place.ST.porch ? 0.94 : 1)); STEPV.n++; STEPV.at = now; STEPV.vol = vol; STEPV.P = P;
    }
    /* where this person's steps stood a picture ago (null where there was none: a film begun, a cut into the middle of a walk, a long wait), kept for the next */
    function heardAt(P, id, t, u) { const H = P.heard55 || (P.heard55 = { id: null, t: 0, u: 0 }), p = H.id === id && t > H.t && t - H.t < 0.4 ? H.u : null; H.id = id; H.t = t; H.u = u; return p; }
    function walkHeard(P, W, t) {
      const G = W.G, T = P.ft && P.ft.T[W.take]; if (!T || !(W.N > 0)) return; const s = W.step(t), K = (s.ph - G[0]) / G[1] + W.n0, p = heardAt(P, W.tb * 100 + W.N, t, K); if (p === null) return;
      for (const i of [0, 1]) for (let b = (W.n0 + (i === T.st ? 0 : 1)) % 2; b < W.N + 2; b += 2) { const a = b - 2, first = a < 0, last = b > W.N; if (b <= 0 || (last && a >= W.N)) continue;
        const k = first && last ? 0.9 * W.N : first ? 0.695 : last ? a + 0.92 * (W.N - a) : a + 2 * (T.land[i] > 0 ? T.land[i] : 0.74); if (k > p && k <= K) STEPV.due.push([P, k, W.turn || k < W.n0 || k > W.nw ? 0.55 : (0.65 + 0.35 * c01(s.w)) * (/Hurry|Flee/.test(W.take) ? 1.2 : 1)]); }
    }
    /* sounded when the picture is whole (a film's frame, last of all): from where the lens has come to rest, and only for someone who is still in the scene (a film may pose a body and then take it away, behind a shut door) */
    function stepsSound() { for (const [P, k, share] of STEPV.due.splice(0)) if (P.group.visible && !P.hidden) footFall(P, k, share); }
    /* THE WEIGHT OF A BODY THAT SETS OFF, STOPS AND TURNS (24 Dec 2026, a blind judge of these walks: "STARTS, STOPS AND TURNS NOT CARRIED BY WEIGHT: a frozen stand and then a full stride"). Nobody lifts a foot they are standing on. Measured on people: the weight goes over the leg that stays for
       0.3 s (setting off as fast as one can) to 0.5 s (at one's ease) before the other heel leaves the floor (Crenna and Frigo 1991, in Frontiers in Neurology 2021, PMC8543010), and the body falls forward over its ankles as it does; turning on the spot the head goes first (0.37 s after
       the word), then the chest (0.43), the hips (0.50), the leading foot (0.55), the other (0.68), and a quarter turn is two steps in 0.95 s, its fastest 124 degrees a second, a half turn 3.25 steps in 2.3 s at 173 (Khobkhun, Hollands and Richards, Applied Sciences 2022, twenty young adults).
       So over whatever the take plays, a function of the film's clock alone: the hips over the leg that stands and lower by a centimetre, the trunk leaning into the first step, back against the last one, and settling after it; the chest a tenth of a second ahead of the hips as they come round.
       (The centimetres and the degrees are ours, set to those times.) The legs are laid to their prints after it (feetLay), so no foot moves; taken off with them (feetBack) */
    const _wtA = new THREE.Vector3(), _wtS = new THREE.Vector3(), _wtQ = new THREE.Quaternion(), _wtP = new THREE.Quaternion(), _wtT = new THREE.Quaternion(), WTUP = new THREE.Vector3(0, 1, 0), WSHARE = [0.3, 0.35, 0.35];
    const bell55 = (x, a, b, c) => smo(c01((x - a) / (b - a))) * (1 - smo(c01((x - b) / (c - b))));
    function weightBack(P) { armsFree(P); const H = P && P.wt55; if (!H || !H.on) return; H.hips.position.copy(H.hp); H.sp.forEach((b, i) => b.quaternion.copy(H.q[i])); H.on = false; }
    /* `x` the hips aside (to their left), `z` forward, `y` up, metres; `p` the trunk bowed, `r` leaned to their left, `y0` turned to their left, radians; `ry` the way the body faces */
    function weightPut(P, ry, x, y, z, p, r, y0) {
      const H = P.wt55 || (P.wt55 = { on: false, hips: slBone(P, 'Hips'), sp: ['Spine', 'Spine01', 'Spine02'].map(n => slBone(P, n)), hp: new THREE.Vector3(), q: [0, 1, 2].map(() => new THREE.Quaternion()) }); if (H.on || !H.hips || H.sp.some(b => !b)) return;
      if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 2e-4 && Math.abs(p) + Math.abs(r) + Math.abs(y0) < 1e-3) return; H.hp.copy(H.hips.position); H.sp.forEach((b, i) => H.q[i].copy(b.quaternion)); H.on = true; const c = Math.cos(ry), s = Math.sin(ry);
      H.hips.parent.getWorldQuaternion(_wtP); H.hips.parent.getWorldScale(_wtS); H.hips.position.add(_wtA.set(c * x + s * z, y, c * z - s * x).applyQuaternion(_wtP.invert()).divide(_wtS));
      H.sp.forEach((b, i) => { const k = WSHARE[i]; _wtT.setFromAxisAngle(WTUP, y0 * k); _wtT.multiply(_wtQ.setFromAxisAngle(_wtA.set(c, 0, -s), p * k)).multiply(_wtQ.setFromAxisAngle(_wtA.set(s, 0, c), -r * k)); b.parent.getWorldQuaternion(_wtP); _wtQ.copy(_wtP).invert().multiply(_wtT).multiply(_wtP); b.quaternion.premultiply(_wtQ); });
    }
    function weightLay(P, W, t, ry = null) {
      const T = P.ft && P.ft.T[W.take]; if (!T || !(W.N > 0)) return; const B = W.at(t); if (ry !== null) B.ry = ry; const K = (W.step(t).ph - W.G[0]) / W.G[1] + W.n0, env = smo(c01((t - W.tb) / 0.26)) * smo(c01((W.te - t) / 0.4)), side = (W.n0 % 2 ? 1 - T.st : T.st) ? -1 : 1, A = P === cast.zavier ? 0.034 : 0.030, n1 = W.nw === undefined ? W.N : W.nw;
      /* (over the standing leg at each step of a start, a stop or a turn; in the middle of a walk the take has its own sway) */
      const mid = W.turn ? 1 : Math.max(K < W.n0 ? 1 : 1 - smo(c01((K - W.n0 - 0.55) / 0.6)), smo(c01((K - n1 + 1.1) / 0.7))), x = side * Math.cos(Math.PI * K) * A * mid * env;
      let y = 0, z = 0, p = 0; if (W.turn) y = -0.008 * Math.sin(Math.PI * c01((t - W.tb) / (W.te - W.tb)));
      else { const u0 = t - W.t0, u1 = t - W.t1, a = bell55(u0, -0.02, 0.28, 0.85), b = bell55(u1, -0.5, -0.14, 0.2), c = bell55(u1, -0.02, 0.24, Math.min(0.6, W.te - W.t1));
        p = (0.038 + 0.038 * W.V) * a - (0.022 + 0.022 * W.V) * b + 0.020 * c; z = 0.016 * a - 0.008 * b + 0.012 * c; y = -0.010 * a - 0.012 * bell55(u1, -0.32, 0.02, 0.6); }
      /* (the chest ahead of the hips where a body comes round on the spot; along a bend it walks whole: led there too it swung from side to side at every corner of a way) */
      const lead = (ry !== null ? 0 : Math.max(-0.17, Math.min(0.17, angTo(B.ry, W.at(t + 0.1).ry)))) * env * (1 - smo(c01((W.step(t).w - TSTEP) / 0.35))), g = glanceOf(P, W, t, B);
      weightPut(P, B.ry, x, y * env, z * env, p * env, -0.9 * x, lead + g);
    }
    /* ONE LOOK BACK OVER THE SHOULDER (the same judge: "not one glance back"): `P.gl55` { t, at }: from that moment, for a second and a quarter, the chest comes round by twenty-odd degrees toward the place, the head as far again as a neck goes, the eyes the rest, and the legs go on
       walking. Which shoulder, and how far, is settled where she stands as it begins (a place straight behind her would throw her from one shoulder to the other as she walked on). The chest's share is laid with the weight; the head's and the eyes' with the look they would have anyway (eyesF, glanceAt) */
    const glanceK = (P, t) => P.gl55 ? smo(c01((t - P.gl55.t) / 0.38)) * (1 - smo(c01((t - P.gl55.t - 0.78) / 0.5))) : 0;
    function glanceOf(P, W, t, B) {
      const G = P.gl55, k = glanceK(P, t); if (!G || !(k > 0)) return 0; const q = G.at(), b = W.at(G.t), a = angTo(b.ry, Math.atan2(q[0] - b.x, q[2] - b.z)), y = B.ry + Math.sign(a) * Math.min(1.95, Math.abs(a));
      G.p = [B.x + Math.sin(y) * 3, q[1], B.z + Math.cos(y) * 3]; G.eye = () => G.p; return 0.40 * k * Math.sign(a);
    }
    /* (one look a frame: a second one laid over the first would begin again from the bare pose, lookSave. So the way they look anyway, `q`, is turned toward the place behind by as much as the glance has come round) */
    function glanceAt(P, q, t) {
      const G = P.gl55, k = q && G && G.p ? glanceK(P, t) : 0; if (!(k > 0)) return q; const g = P.group.position, ry = P.group.rotation.y, a = angTo(ry, Math.atan2(q[0] - g.x, q[2] - g.z)), b = angTo(ry, Math.atan2(G.p[0] - g.x, G.p[2] - g.z)), y = ry + a + (b - a) * k;
      return [g.x + Math.sin(y) * 4, lp(q[1], G.p[1], k), g.z + Math.cos(y) * 4];
    }
    /* HER HAND AT THE DOOR (the same judge: "the door opens with her hands at her sides"). No take anywhere in the game opens one, and no hand is bent by code: for the moment she stands at it, her back to the picture, her arms go as her own hurry carries them when the right one is
       furthest before her, and draw back as the leaf comes (`ph`, a moment of that take; `k`, how surely): whole arms of the take itself, from the shoulder to the hand, over a body that stands. Laid before anything else is, taken off last */
    const ARMS55 = ['LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand'], _a5Q = new THREE.Quaternion();
    function armsFree(P) { const H = P && P.ah55; if (!H || !H.on) return; H.B.forEach((b, i) => b.quaternion.copy(H.q[i])); H.on = false; }
    function armsHold(P, take, ph, k) {
      const A = P.acts && P.acts[take]; if (!A || !(k > 0.001)) return; let H = P.ah55;
      if (!H || H.take !== take) { armsFree(P); const T = A.getClip().tracks, B = ARMS55.map(n => slBone(P, n)), V = B.map(b => { const t = b && T.find(x => x.name === b.name + '.quaternion'); return t ? t.createInterpolant() : null; }); H = P.ah55 = { on: false, take, B, V, D: A.getClip().duration, q: B.map(() => new THREE.Quaternion()), ok: V.every(v => v) }; }
      if (!H.ok || H.on) return; const u = ((ph % H.D) + H.D) % H.D; H.B.forEach((b, i) => { H.q[i].copy(b.quaternion); b.quaternion.slerp(_a5Q.fromArray(H.V[i].evaluate(u)), k); }); H.on = true;
    }
    function walkP(P, pts, t0, t1, t, ryEnd, ry0, take = TAKES.cheryl.walk, rest = TAKES.cheryl.rest, lead = 0) {
      if (!P) return; feetBack(P);
      /* (23 Dec 2026, R93 again: "cheryl's walking animations is very robotic and fast , can you make it more natural and eased?". A rule stood here that put her on the very take he had
         complained of whenever a film's clock asked more than 0.98 m/s of her, and nine of her eleven walks after the opening did. It is gone: every film gives each walk its time) */
      stepPose(P, walkOf(P, pts, t0, t1, ryEnd, ry0, take, lead), t, rest, t + (Number.isFinite(P.rOff) ? P.rOff : 0));
    }
    /* whatever `f` does to a standing body, its feet stay where they were: read before it, the legs laid to them after it (taken off with the rest of it: feetBack) */
    const _fkP = [new THREE.Vector3(), new THREE.Vector3()], _fkQ = [new THREE.Quaternion(), new THREE.Quaternion()];
    function feetKeep(P, f) {
      const F = P.ft, ry = P.group.rotation.y; P.group.updateWorldMatrix(true, true); F.R.forEach((r, i) => { r.foot.getWorldPosition(_fkP[i]); r.foot.getWorldQuaternion(_fkQ[i]); }); f(); P.group.updateWorldMatrix(true, true);
      F.R.forEach((r, i) => { r.sUp.copy(r.up.quaternion); r.sFore.copy(r.fore.quaternion); r.sFoot.copy(r.foot.quaternion); r.fore.getWorldPosition(_ftA); _ftA.x += Math.sin(ry) * 0.6; _ftA.z += Math.cos(ry) * 0.6; armTo({ up: r.up, fore: r.fore, hand: r.foot }, _fkP[i], _ftA);
        r.foot.parent.getWorldQuaternion(_ftP); r.foot.quaternion.copy(_ftP.invert().multiply(_fkQ[i])); r.foot.updateWorldMatrix(false, true); }); F.on = true;
    }
    /* one moment of a walk, or of a turn on the spot, laid on a body: its place and heading, so much of the take, its feet on their prints. (The rest it slows into is its rest as it will stand in it: its own moment of the film's clock, wrapped as a
       standing pose wraps it; given the bare clock it stood at its last frame, and her hands went 5 cm in the frame she stopped) */
    function stepPose(P, W, t, rest, tr) {
      if (W.own && t >= W.own.t0 && P.acts && P.acts[rest]) { const O = W.own, legs = W.G && P.ready && t < W.te ? feetOf(P, W.take, rest, W.G) : null; turnLaid(P, O.k, O.at, O.at, O.ry, O.a, O.t0, O.secs * (W.V > 1.45 ? 0.86 : 1), t, tr, rest);
        if (legs) feetKeep(P, () => weightLay(P, W, t, P.group.rotation.y)); return; }      // (the weight of the stop settles as the turn begins, over feet that stay where they are)
      const B = W.at(t), { ph, w } = W.step(t), dR = P.acts && P.acts[rest] ? P.acts[rest].getClip().duration : 1, legs = W.G && P.ready && t > W.tb && t < W.te && P.acts[rest] ? feetOf(P, W.take, rest, W.G) : null;
      P.hidden = false; put(P, B.x, B.z, B.ry, 0); if (P.ready) P.group.visible = true;
      if (P.acts && P.acts[W.take] && P.acts[rest] && w > 0.001) pose(P, W.take, ph, true, rest, 1 - w, ((tr % dR) + dR) % dR);
      else if (P.acts && P.acts[rest]) pose(P, rest, tr, true);
      if (P.ready && P.hold55) { const h = P.hold55(t); if (h) armsHold(P, h[0], h[1], h[2]); }
      if (legs) { weightLay(P, W, t); feetLay(P, W, t, rest); walkHeard(P, W, t); }
    }
    /* A TURN WHERE SOMEONE STANDS, with no walk in it (she comes round to the noise at his door, he to the way out of her room): stood through it they went round like something on a turntable, their feet with them. Stepped, as the turns a walk begins
       and ends with; before it and after it the plain stand. `from` and `to`: where it is made, and where it ends if it shifts a little; `tt`: the moment of the rest it stands in */
    /* (R273, 25 Dec 2026: "When he is in cheryl's room after cheryl left the room, he rotates in place to face the mirror but that animation of him rotating is so stiff awkward and robotic") HIS TURNS ARE A MAN'S OWN: somebody recorded turning where he stands (CMU 69_17), laid on him at each of the angles the films ask for
       (tools/manturn.mjs): the foot on the side he turns to opens first, the hips and the chest come round over it, the other foot lifts and closes, and past a hundred degrees twice over. `y`: how far round his hips are at each twenty-fourth of it (the film turns the body, the take does the rest: a foot that is down stands still
       on the floor only when both go by the same numbers), `down`: when each foot is set down */
    const TURN55 = { zavier: {
        Turn_132: { a: 132, secs: 2.1, down: [.247, .514, .736, .954], y: [0, .013, .038, .078, .134, .194, .251, .3, .346, .388, .422, .452, .474, .505, .564, .635, .712, .788, .857, .916, .956, .977, .992, 1, 1] },
        Turn_157: { a: 157, secs: 2.3, down: [.247, .514, .736, .954], y: [0, .013, .038, .078, .134, .194, .251, .3, .346, .388, .422, .452, .474, .506, .564, .635, .712, .788, .857, .916, .956, .977, .992, 1, 1] },
        Turn_123: { a: 123, secs: 2, down: [.247, .514, .736, .954], y: [0, .013, .038, .078, .134, .194, .251, .3, .346, .388, .422, .452, .474, .506, .564, .635, .712, .788, .857, .916, .957, .977, .992, 1, 1] },
        Turn_70: { a: 70, secs: 1.3, down: [.417, .867], y: [0, .012, .033, .063, .101, .152, .216, .286, .356, .427, .494, .555, .61, .664, .72, .768, .81, .849, .887, .918, .943, .96, .98, .993, 1] },
        Turn_88R: { a: -88, secs: 1.45, down: [.417, .867], y: [0, .011, .033, .063, .101, .152, .216, .286, .356, .427, .494, .555, .61, .664, .72, .768, .81, .849, .887, .918, .943, .96, .98, .993, 1] },
        Turn_29R: { a: -28.6, secs: 0.9, down: [.417, .867], y: [0, .011, .034, .064, .102, .153, .217, .286, .356, .427, .493, .555, .61, .665, .719, .768, .81, .849, .887, .918, .942, .961, .98, .993, 1] } },
      /* (R268, 25 Dec 2026) hers the same, on her own stand (masters/v33.0/people/woman.sh): she turned as he had, a third of a walk on a turntable */
      cheryl: {
        Turn_83: { a: 83.1, secs: 1.2, down: [.417, .867], y: [0, .011, .033, .063, .101, .152, .216, .286, .356, .427, .494, .555, .61, .664, .72, .768, .81, .849, .887, .918, .943, .96, .98, .993, 1] },
        Turn_45R: { a: -44.8, secs: 0.95, down: [.417, .867], y: [0, .011, .033, .063, .101, .152, .216, .286, .356, .427, .494, .555, .61, .664, .72, .768, .81, .849, .887, .918, .943, .96, .98, .993, 1] },
        Turn_162R: { a: -161.7, secs: 2.1, down: [.247, .514, .736, .954], y: [0, .013, .038, .078, .134, .194, .251, .3, .346, .388, .422, .452, .474, .505, .564, .635, .712, .788, .857, .916, .957, .977, .992, 1, 1] },
        Turn_178: { a: 178.2, secs: 2.3, down: [.247, .514, .736, .954], y: [0, .013, .038, .078, .134, .194, .251, .3, .346, .388, .422, .452, .474, .505, .564, .635, .712, .788, .857, .916, .957, .977, .992, 1, 1] } } };
    const turnFor = (P, a) => { const L = TURN55[nameOf(P)]; if (!L || !P.acts) return null; let q = null, m = 0.22; for (const k in L) { const w = L[k].a * Math.PI / 180, d = w * a > 0 ? Math.abs(Math.log(a / w)) : 9; if (d < m && P.acts[k]) { m = d; q = k; } } return q; };
    function turnLaid(P, k, from, b, ra, a, t0, secs, t, tt, rest) {
      const R = TURN55[nameOf(P)][k], u = c01((t - t0) / secs), i = Math.min(23, Math.floor(u * 24)), y = lp(R.y[i], R.y[i + 1], u * 24 - i), s = smo(u), dR = P.acts[rest].getClip().duration, e = smo(c01((t - t0) / 0.2)) * smo(c01((t0 + secs - t) / 0.26));
      feetBack(P); seatLiftOff(P); P.hidden = false; put(P, lp(from[0], b[0], s), lp(from[1], b[1], s), ra + a * y, 0); P.group.visible = true; pose(P, k, u * R.secs, true, rest, 1 - e, ((tt % dR) + dR) % dR);
      const p = heardAt(P, k, t, u); if (p !== null) for (const d of R.down) if (d > p && d <= u) STEPV.due.push([P, d, 0.55]);
    }
    function turnF(P, from, to, ra, rb, t0, secs, t, tt, take = null) {
      if (!P) return; const a = angTo(ra, rb), b = to || from, K = (q) => smo(c01((q - t0) / secs)), M = GAIT55[nameOf(P)], tk = P === cast.zavier ? TAKES.zavier.walk : TAKES.cheryl.walk, rest = take || (P.rest && P.rest.take) || 'Rest', n = turnSteps(a), own = P.ready ? turnFor(P, a) : null;
      if (own && P.acts[rest] && t > t0 && t < t0 + secs) { if (!take) P.rOff = tt - FT55; turnLaid(P, own, from, b, ra, a, t0, secs, t, tt, rest); return; }
      if (t <= t0 || t >= t0 + secs || !n || !M || !P.ready || !P.acts || !P.acts[tk] || !P.acts[rest]) { const k = K(t); standF(P, lp(from[0], b[0], k), lp(from[1], b[1], k), ra + a * k, tt, take); return; }
      feetBack(P); seatLiftOff(P); if (!take) P.rOff = tt - FT55; const G = M[tk];
      stepPose(P, { take: tk, G, tb: t0, te: t0 + secs, n0: 0, N: n, turn: true, at: (q) => { const k = K(q); return { x: lp(from[0], b[0], k), z: lp(from[1], b[1], k), ry: ra + a * k }; }, step: (q) => { const u = c01((q - t0) / secs); return { ph: G[0] + n * G[1] * smo(u), w: TSTEP * Math.sin(Math.PI * u) }; } }, t, rest, tt);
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
        yaw.position.y -= Math.cos(2 * ph) * FBOB.up * k;                    // (a head rises and falls as a wave: |sin| has a corner at every footfall, a jolt of 0.45 m/s in one frame, tools/filmcheck)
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
    /* (R198, 24 Dec 2026; R89: "learn zooming in framing more, to create more dramatic effects") A SHOT STANDS UNLESS ITS MOVE SAYS SOMETHING. Four of our five shots pushed in, all at one
       pace, so no push meant anything. Until Dawn's stand, or float aside, two times in three, and its pushes are kept for what matters. So a shot goes the way written for
       it only where the move is the point (MOVES, by the shot's name and how much of it, or its own `go`); any other STANDS, or goes a third of it, or gives back a little, drawn once for
       each shot (STANDS), held by the hand and floating a little aside (handOn's `still`) */
    const MOVES = { crane: 1, window: 1, train: 1, behind: 1, arrive: 1, in: 1, lobby: 0.45, liftL: 1, far: 1, before: 1, empty: 1, close: 0.75, behind6: 1, strange: 0.6, down: 1, in6: 0.6, between: 1, edge: 0.5, feel: 1, heel: 1, back: 1, fall: 1, land: 1, instinct: 0.75, himself: 0.6, clo: 0.6, cFar: 0.7,
      comes: 1, lift: 0.6, goesL: 0.6, himD: 0.7, wall12: 0.65, nears: 1, glass: 1, alone: 0.6, glass0: 0.45, glass1: 0.45, glass2: 0.5, glass3: 0.7, glass4: 0.8, after: 0.7, dawn: 0.7, run: 1, door: 1, hook: 1, swing: 1, asleep: 1, face: 1 }, STANDS = [0, 0, 0, 0, 0.3, -0.2];
    /* HOW NEAR A FACE COMES. Theirs, in their talking scenes, are 35 to 50 hundredths of the picture's height across; ours were 17 to 20 on a wide screen, half that size, and three tenths of a
       phone's width with as much again empty on either side. The lens of a shot of one face is longer by so much ([a phone's, a desktop's]: as far as that face, read moment by moment,
       leaves room for it), the longest where it matters most; `tight` a shot's own */
    const TIGHT = { toHim: [0.74, 0.62], toHer: [0.76, 0.62], cHer: [0.66, 0.60], cHim: [0.90, 0.68], her: [1, 0.72], him: [0.86, 0.66], hers: [0.92, 0.80], his: [0.90, 0.80], thanks: [0.92, 0.82], close: [0.86, 0.68], clo: [1, 0.74], strange: [0.72, 1], instinct: [1, 0.76], himself: [1, 0.72], prof: [1, 0.76],
      him12: [1, 0.76], himD: [1, 0.76], atHim: [0.84, 0.80], atHim2: [0.84, 0.80] };
    const partWay = (a, b, g) => (typeof a === 'function' || typeof b === 'function' ? Object.assign(() => lp3(f1v(a), f1v(b), g), a.who && a.who === b.who ? { who: a.who } : {}) : lp3(a, b, g));
    /* (R198, the second piece) THE SIZE OF A PICTURE IS WRITTEN AS A SIZE, AND ITS MOVE HAS A REASON. `s`: how much of the picture a face fills, brow to chin, [a phone's, a desktop's] and, where the shot moves, [.., .., at its
       end]: the lens is worked out from where the eye and that person stand (`of`, else whom it is aimed at). Each film's sizes are one curve, written down before a shot was touched (docs/research/V34.0-LENS.md section 5): small while
       nothing presses, larger as it does, and ONE moment, the one that matters most, larger than all the rest. `on`: [from, to], the film's seconds the move goes between, a word or a look at each end; before
       and after it the shot stands */
    const lensTo = (e, who, S) => { const h = headAt(who); return () => { const p = f1v(e), q = h(); return Math.max(6.5, Math.min(86, 2 * Math.atan(FACE55 / (2 * SEEN55 * S * Math.max(0.25, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])))) * 180 / Math.PI)); }; };
    const sizedBy = (K, who, s) => { for (const [k, e, S] of [['fp', K.eyeP || K.eye, s[0]], ['fd', K.eye, s[1]]]) Object.defineProperty(K, k, { enumerable: true, configurable: true, get: lensTo(e, who, S) }); return K; };
    const shotF = (t0, t1, name, e0, a0, f0, e1, a1, f1, o = {}) => { if (o.s || o.on) { const { p, go, tight, s, on, of, ...q } = o, who = of || (a0 && a0.who), P0 = p ? Object.assign({}, p[0] ? { eyeP: p[0] } : {}, p[1] ? { atP: p[1] } : {}) : {}, P1 = p && (p[2] || p[3]) ? Object.assign({}, p[2] || p[0] ? { eyeP: p[2] || p[0] } : {}, p[3] || p[1] ? { atP: p[3] || p[1] } : {}) : P0, S0 = s ? [s[0], s[1]] : null, S1 = s ? [s[2] != null ? s[2] : s[0], s[3] != null ? s[3] : s[1]] : null;
        const mk = (t, k, x) => { const K = k ? keyAt(t, name, e1, a1, Object.assign({ fp: f1[0], fd: f1[1], push: 0 }, q, P1, x)) : keyAt(t, name, e0, a0, Object.assign({ fp: f0[0], fd: f0[1], push: 0 }, q, P0, x)); return s && who ? sizedBy(K, who, k ? S1 : S0) : K; };
        if (!on) return [mk(t0, 0, { cut: true }), mk(t1 - 0.01, 1, { ease: 'lin' })]; const a = Math.max(t0 + 0.06, Math.min(t1 - 0.6, on[0])), b = Math.max(a + 0.4, Math.min(t1 - 0.06, on[1])); return [mk(t0, 0, { cut: true }), mk(a, 0, {}), mk(b, 1, {}), mk(t1 - 0.01, 1, {})]; }
      const { p, go, tight, ...q } = o, g = go != null ? go : MOVES[name] != null ? MOVES[name] : STANDS[Math.floor(handOf('go|' + name + '|' + t0.toFixed(1)).w[1][0][0][1] / (Math.PI * 2) * STANDS.length) % STANDS.length], ph = p ? Object.assign({}, p[0] ? { eyeP: p[0] } : {}, p[1] ? { atP: p[1] } : {}) : {}; let ph1 = p && (p[2] || p[3]) ? { eyeP: p[2] || p[0], atP: p[3] || p[1] } : ph;
      const tg = tight || (q.focus === false ? null : TIGHT[name]); if (tg) { f0 = f0.map((v, i) => v * tg[i]); f1 = f1.map((v, i) => v * tg[i]); }
      if (g < 1) { if (ph1 !== ph) { ph1 = Object.assign({}, ph1); if (ph.eyeP && ph1.eyeP) ph1.eyeP = partWay(ph.eyeP, ph1.eyeP, g); if (ph.atP && ph1.atP) ph1.atP = partWay(ph.atP, ph1.atP, g); } e1 = partWay(e0, e1, g); a1 = partWay(a0, a1, g); f1 = f0.map((v, i) => lp(v, f1[i], g)); if (MOVES[name] == null && go == null) { q.still = true; q.push = 0; } }
      return [keyAt(t0, name, e0, a0, Object.assign({ cut: true, fp: f0[0], fd: f0[1] }, q, ph)), keyAt(t1 - 0.01, name, e1, a1, Object.assign({ fp: f1[0], fd: f1[1], ease: 'lin' }, q, ph1))]; };
    /* ONE FACE: from `e`, `s` how large ([a phone, a desktop]); `m` its move, if it has one: { on: [from, to], s: the size it comes to, e: where the eye comes to }; else it stands, and floats a little aside.
       `o.pe`: a phone's own eye(s). HELD: a picture that stands, its lens written as a lens */
    const faceF = (t0, t1, name, who, e, s, m, o = {}) => { const { pe, ...q } = o, A = headAt(who, 0), e1 = m && m.e ? m.e : e, s1 = m && m.s ? m.s : s, P = pe ? { p: [pe[0], null, pe[1] || pe[0], null] } : {}; return shotF(t0, t1, name, e, A, [0, 0], e1, A, [0, 0], Object.assign({ s: [s[0], s[1], s1[0], s1[1]] }, m ? { on: m.on } : { still: true }, P, q)); };
    const heldF = (t0, t1, name, e, a, f, o = {}) => shotF(t0, t1, name, e, a, f, e, a, f, Object.assign({ go: 0, tight: [1, 1], still: true, push: 0 }, o));
    /* WHOM EACH LOOKS AT, on their feet: `seq` [[from, place], ...] over `places` (a name -> a point of the scene; another's head among them: where he stands, never his
       living head, v25.5). The head goes a neck's turn toward it, its lean brought upright; the eyes are there first and all the way */
    const HEADH = { cheryl: 1.49, zavier: 1.62, clerk: 1.60 };
    /* WHERE A STANDING PERSON'S FACE IS, for a shot's aim and for another's eyes: over where they stand, by how far their own takes hold it from there (a stance leans: her talking take's
       head is a hand's length ahead of her feet and lower: a phone's single aimed over her feet had her face at its edge, the opening's first phone pictures). The mean of their
       standing take, which every close shot is played on, read once (headRead, before anything is posed): never the living head, so a shot never sways with a take (v25.5) */
    const HEADM = {}, _hmV = new THREE.Vector3(), _hmM = new THREE.Matrix4();
    function headRead(who) {
      const P = cast[who]; if (HEADM[who] || !P || !P.ready || !P.head) return; const o = [0, 0, 0]; let n = 0;
      for (const tk of [P.rest && P.rest.take]) { const A = tk && P.acts && P.acts[tk]; if (!A) continue; const D = A.getClip().duration;
        for (let i = 0; i < 10; i++) { pose(P, tk, D * (i + 0.5) / 10, true); P.group.updateWorldMatrix(true, true); _hmM.copy(P.group.matrixWorld).invert(); P.head.getWorldPosition(_hmV).applyMatrix4(_hmM); o[0] += _hmV.x; o[1] += _hmV.y; o[2] += _hmV.z; n++; } }
      if (n) HEADM[who] = [o[0] / n, o[1] / n + 0.085, o[2] / n + 0.04];                    // (the head's bone is at the skull's foot: the face 8 cm over it and 4 ahead)
    }
    const headAt = (who, up) => Object.assign(() => { const lead = up == null ? 0 : camera.aspect < 1 ? 0.095 : 0.055, hi = up || 0, P = cast[who], g = P && P.group ? P.group.position : { x: 0, y: 0, z: 0 }, M = HEADM[who]; if (!M || !P.group) return [g.x, g.y + HEADH[who] + hi, g.z];
      const r = P.group.rotation.y, c = Math.cos(r), n = Math.sin(r); return [g.x + M[0] * c + (M[2] + lead) * n, g.y + M[1] + hi, g.z - M[0] * n + (M[2] + lead) * c]; }, { who });      // (24 Dec 2026: `up` was written over in here, so a head named without a height was the head itself only the first time it was asked for: from then on every eye that looked at it looked 9.5 cm in front of the face, and a phone's picture of her at the mirror jumped four degrees on its second frame)
    /* (named with a height, headAt(who, up), it is a SHOT'S aim, and the picture leaves room on the side the face looks to, more of it on a phone's narrow frame: a
       face against the edge it looks at reads as a mistake. Named alone it is the head itself, for another's eyes) */
    /* (25 Dec 2026) WHEN THE STRANGE WORDS HAVE HIM: from half a second before one begins until a while after it ends, eased, 0 to 1. His face and his eyes in the glass keep this one time (c_zface.js GRIP55, gripsOf) */
    function gripOf(T, t) { let w = 0; for (const [, a, b] of gripsOf(T)) if (t > a - GRIP55.pre && t < b + GRIP55.stay + GRIP55.out) w = Math.max(w, smo(c01((t - a + GRIP55.pre) / GRIP55.in)) * (1 - smo(c01((t - b - GRIP55.stay) / GRIP55.out)))); return w; }
    function eyesF(who, seq, places, t, o = {}) {
      const P = cast[who]; if (!P || !P.ready || P.hidden || !P.group.visible) return; const g = P.group.position, ry = P.group.rotation.y, H = () => { const q = headAt(who)(); return { x: q[0], y: q[1], z: q[2] }; };
      lookNow(P, glanceAt(P, headTo(P, seq, places, t, o.s || 1.1, o.lim || 0.95, ry, H), t), 1, o.reach || 1.0, 0); headUp(P, o.up != null ? o.up : 0.75, null);
      P.faceGaze = 0.92; (F1.eyesOn = F1.eyesOn || {})[who] = P.gl55 && P.gl55.p && t > P.gl55.t && t < P.gl55.t + 0.84 ? P.gl55.eye : () => headTo(P, seq, places, t + 0.16, 0.001, null, 0, H); (F1.looks = F1.looks || {})[who] = { seq, places };
    }
    /* HER RIGHT ARM DRAWN BACK, as an arm that pulls a case: one moment of her own walk (Meshy's take, where its right hand is furthest behind her), held over the walk, and
       taken off before anything poses her again; and the case's grip in that hand. Read once, from the take itself */
    const PULL = { B: null, Q: null, S: null, on: false, v: new THREE.Vector3(), w: new THREE.Vector3(), g: new THREE.Vector3() };
    function pullRead(P) {
      const W = P.acts && P.acts.Casual_Walk ? 'Casual_Walk' : TAKES.cheryl.walk, A = P.acts && P.acts[W]; if (!A) return false; PULL.B = ['RightShoulder', 'RightArm', 'RightForeArm', 'RightHand'].map(n => slBone(P, n)); if (PULL.B.some(b => !b)) { PULL.B = null; return false; }
      const D = A.getClip().duration, inv = new THREE.Matrix4(); let best = 1e9;
      for (let i = 0; i < 48; i++) { pose(P, W, D * i / 48, true); P.group.updateWorldMatrix(true, true); inv.copy(P.group.matrixWorld).invert(); PULL.B[3].getWorldPosition(PULL.v).applyMatrix4(inv); PULL.B[1].getWorldPosition(PULL.w).applyMatrix4(inv);
        const z = PULL.v.z - PULL.w.z; if (z < best) { best = z; PULL.Q = PULL.B.map(b => b.quaternion.clone()); } }
      /* (R113) and that arm made one that pulls a case: her walk swings her hand no further back than her hip, its palm to her thigh. The forearm rolled in until the palm looks back at
         the case (90 degrees, shared by the upper arm and the forearm: measured, the palm then within 11 degrees of straight back), then the whole arm out from her side and behind her */
      const S0 = PULL.B.map(b => b.quaternion.clone()), qa = new THREE.Quaternion(), qp = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(); PULL.B.forEach((q, i) => q.quaternion.copy(PULL.Q[i]));
      PULL.B[1].quaternion.multiply(qa.setFromAxisAngle(Y, -0.72)); PULL.B[2].quaternion.multiply(qa.setFromAxisAngle(Y, -0.86)); P.group.updateWorldMatrix(true, true);
      PULL.B[1].getWorldPosition(a); PULL.B[3].getWorldPosition(b).sub(a).normalize(); a.set(-0.09, -0.42, -0.22).applyQuaternion(P.group.getWorldQuaternion(qp)).normalize(); qa.setFromUnitVectors(b, a);
      PULL.B[1].parent.getWorldQuaternion(qp); PULL.B[1].quaternion.premultiply(qp).premultiply(qa).premultiply(qp.invert()); PULL.Q = PULL.B.map(q => q.quaternion.clone()); PULL.B.forEach((q, i) => q.quaternion.copy(S0[i]));
      return true;
    }
    function pullOff() { if (PULL.on && PULL.S) { PULL.B.forEach((b, i) => b.quaternion.copy(PULL.S[i])); PULL.on = false; } }
    /* (after her pose) `k` how surely: her arm on the case, and the case where the hand is; `y0` the floor */
    function pullCase(P, k, y0 = 0, q = null) {
      if (!P || !P.ready || !PULL.Q || !(k > 0)) { if (WORLD.caseRoll) WORLD.caseRoll(null); return; }
      PULL.S = PULL.B.map(b => b.quaternion.clone()); PULL.B.forEach((b, i) => b.quaternion.slerp(PULL.Q[i], k)); PULL.on = true;
      /* (the grip where her fingers begin, against her palm: her hand's own frame, read from its skin: the fingers' way and the back of the hand, in the hand bone's axes) */
      P.group.updateWorldMatrix(true, true); PULL.B[3].getWorldPosition(PULL.v); PULL.B[3].getWorldQuaternion(PKQ); PULL.g.set(0.186, 0.981, -0.063).multiplyScalar(0.085).add(PULL.w.set(0.711, -0.090, 0.697).multiplyScalar(-0.026)).applyQuaternion(PKQ).add(PULL.v);
      WORLD.caseRoll(PULL.g, P.group.rotation.y, y0, q, k);
    }
    /* his backpack on him, in the opening from the porch to his door: the worn one (c_cast.js WORN55), which goes with his bones by itself; where it never landed, the rack's own at his upper spine's place and turn since its bind */
    const PKQ = new THREE.Quaternion(), PKV = new THREE.Vector3(), PKO = new THREE.Vector3();
    function packOn(P, on) {
      if (WORN55.q) { for (const q of WORN55.q) q.visible = !!(on && P); if (WORLD.packAt) WORLD.packAt(null); return; }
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
      const CW = (p) => () => { const v = WORLD.cabWorld(p); return [v.x, v.y, v.z]; }, CWF = (who, p) => Object.assign(CW(p), { who }),      // (CWF: a place in the cab that is somebody's face)
            P3 = (a) => a;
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
      const CL = { phone: CW([-0.40, 0.90, 0.44]), win: CW([-2.6, 1.02, -1.3]), far: CW([-0.30, 1.10, -6.0]), glass: CW([-2.0, 1.12, -3.2]), hisWin: CW([2.8, 1.05, -1.5]), low: CW([0.44, 0.84, -1.6]), up: CW([2.6, 1.42, -2.6]), road: CW([0.34, 1.12, -6.0]), drv: CW([0.3, 1.2, -0.5]), line: CW([2.4, 1.75, -5.3]) };
      const HERL55 = [[-9, 'phone'], [T.ch55o7 - 1.3, 'win'], [T.ch55o8 - 0.9, 'far'], [T.zv55o8 + 1.9, 'win'], [T.zv55o8 + 4.0, 'line'], [T.porch + 1.4, 'glass']];      // ("right next to it": she looks out ahead for it)
      const HISL55 = [[-9, 'hisWin'], [T.zv55o7 - 0.5, 'low'], [T.zv55o7 + 1.9, 'hisWin'], [T.zv55o8 - 0.3, 'up'], [T.zv55o8 + 2.0, 'road'], [T.zv55o8 + 3.5, 'up'], [T.porch + 0.4, 'road'], [T.zv55o10 - 0.4, 'drv']];
      /* the taxi off the road and into the porch, and away again. (R112, 22 Dec 2026: "the pillar still clips through the entire taxi": it was never one of the porch's columns, the only
         things I had measured it against: the street lamp's post on the kerb, 12.5 m before the doors, stood in its way and passed through the whole cab from the windscreen to the rear
         glass; and going, it drove through the parked motorbikes.) Its way is a driver's now: along the lane, the wheel turned over a car's own turning circle (5.2 m) to 55 degrees,
         through the real gap between the lamp's post and the porch's column with 0.97 m to spare on either side, straightened, and stopped before the doors; away by the same way
         mirrored, through the other gap, clear of the bikes. Swept against every triangle on the street before every build (tools/filmcheck). `TURNIN`: s along it, x and z, its heading */
      const TA = 55 * Math.PI / 180, TLA = 7.5, TX0 = LOB.x - 15.6, TURNIN = (() => { const S = (u) => { u = c01(u); return u * u * (3 - 2 * u); }, ds = 0.05, q = []; let lat = 0; for (let i = 0; i < 400; i++) lat += Math.sin(TA * S((i + 0.5) / 400)) * TLA / 400;
        const Lm = (CAB.z - TR.z - 2 * lat) / Math.sin(TA), L = 2 * TLA + Lm; let x = TX0, z = CAB.z, d = 0; for (; d < L; d += ds) { const th = -TA * (d < TLA ? S(d / TLA) : d < TLA + Lm ? 1 : 1 - S((d - TLA - Lm) / TLA)); q.push([x, z, th]); x += Math.cos(th) * ds; z += Math.sin(th) * ds; } q.push([x, TR.z, 0]); q.L = d; q.ds = ds; q.x1 = x; return q; })();
      const turnAt = (d) => { const k = Math.max(0, Math.min(TURNIN.length - 1.0001, d / TURNIN.ds)), i = Math.floor(k), f = k - i, a = TURNIN[i], b = TURNIN[Math.min(TURNIN.length - 1, i + 1)]; return [lp(a[0], b[0], f), lp(a[1], b[1], f), lp(a[2], b[2], f)]; };
      const onWay = (x, z, th) => ({ x, z, th, y: GY_ROAD + (GY_DRIVE - GY_ROAD) * smo(c01((PL.ST.road[0] + 0.9 - z) / 1.8)) });
      const WAYIN = (TX0 - CX1) + TURNIN.L + (TR.x - TURNIN.x1), SIN = 3.8, t1In = 1.7, t3In = 2.8, holdIn = (WAYIN - t1In * (CV + SIN) / 2 - t3In * SIN / 2) / SIN;
      const ramp = (w, W, a, b) => { const u = c01(w / W); return a * w + (b - a) * W * (u * u * u - u * u * u * u / 2); };
      const taxiPos = (t) => { const w = Math.max(0, t - T.porch), d = w < t1In ? ramp(w, t1In, CV, SIN) : w < t1In + holdIn ? ramp(t1In, t1In, CV, SIN) + SIN * (w - t1In) : ramp(t1In, t1In, CV, SIN) + SIN * holdIn + ramp(Math.min(w - t1In - holdIn, t3In), t3In, SIN, 0), a = TX0 - CX1;
        if (d < a) return onWay(CX1 + d, CAB.z, 0); if (d < a + TURNIN.L) { const q = turnAt(d - a); return onWay(q[0], q[1], q[2]); } return onWay(Math.min(TR.x, TURNIN.x1 + d - a - TURNIN.L), TR.z, 0); };
      const tl0 = T.out + 0.1, taxiOff = (t) => { const w = Math.max(0, t - tl0), VX = 7.5, AX = 1.7, d = w < VX / AX ? 0.5 * AX * w * w : 0.5 * VX * VX / AX + VX * (w - VX / AX), a = 2 * LOB.x - TURNIN.x1 - TR.x;
        if (d < a) return onWay(TR.x + d, TR.z, 0); if (d < a + TURNIN.L) { const q = turnAt(TURNIN.L - (d - a)); return onWay(2 * LOB.x - q[0], q[1], -q[2]); } const x = 2 * LOB.x - TX0 + d - a - TURNIN.L; return x > LOB.x + 75 ? null : onWay(x, CAB.z, 0); };
      /* THE TWO OF THEM ON FOOT (R110 and R115, 22 Dec 2026: "cheryl should be behind or walk slightly behind him"; "Increase the distance between zavier and cheryl, dont make them
         walk so close together"): he goes ahead, she comes about two metres after him and to the side, her case behind her: out of the taxi and in; in from the doors; to the lift; along
         the ninth floor. At the desk he checks in while she waits behind; then she steps up to the counter, 1.7 m along from him, for her own room; in the lift he stands at the doors,
         she at the back. `walkA`: each on their own way, from their own moment */
      const HER = TAKES.cheryl.talk, walkZ = TAKES.zavier.walk, restZ = TAKES.zavier.rest;
      const VZ = 1.15, VH = 1.05;                                                  // (his walk a calm one, hers a tired stroll with a case behind her: she falls a little further back all the way)
      const walkA = (P, way, t0, v, t, ry0, ryE) => { if (P === cast.zavier) walkP(P, way, t0, t0 + walkSecs(way, v), t, ryE, ry0, walkZ, restZ); else walkP(P, way, t0, t0 + walkSecs(way, v), t, ryE, ry0); };
      const ZO = [[LOB.x + 0.40, PO + 3.1], [LOB.x + 0.30, PO + 1.0], [LOB.x + 0.28, PO - 1.8]], HO = [[LOB.x - 1.15, PO + 3.75], [LOB.x - 0.35, PO + 1.4], [LOB.x - 0.25, PO - 1.8]], zo0 = T.out + 0.7, ho0 = T.out + 1.9;
      const DSK = { z: [HER_DESK.x + 0.02, LOB.z - 2.62], w: [LOB.x - 2.05, LOB.z - 3.75], h: [HER_DESK.x, LOB.z - 4.32] }, CASEW = [DSK.w[0] + 0.46, DSK.w[1] - 0.34];
      const ZI = [[LOB.x + 0.28, PO + 0.9], [LOB.x + 0.20, PO - 1.6], [LOB.x - 1.9, LOB.z - 0.9], DSK.z], HI = [[LOB.x - 0.25, PO + 2.9], [LOB.x - 0.2, PO - 1.4], [LOB.x - 1.2, LOB.z - 1.4], DSK.w], zi0a = T.in - 0.6, hi0a = T.in - 0.5;
      const HSTEP = [DSK.w, [LOB.x - 3.25, LOB.z - 4.45], DSK.h], hs0 = T.ck55o1 + 0.15;
      const ZL = [[LOB.x - 2.5, LOB.z - 4.4], [LOB.x - 1.0, LOB.z - 6.4], [LOB.x - 0.25, PL.LB.z0 + 1.15]], HL = [[LOB.x - 3.6, LOB.z - 4.35], [LOB.x - 2.2, LOB.z - 5.0], [LOB.x - 0.5, LOB.z - 7.0], [LOB.x + 0.35, PL.LB.z0 + 1.2]], zl0a = T.lift - 1.1, hl0a = T.lift - 0.3;
      /* (the car is 1.6 m square: he by its doors on one side, she at its back on the other, 1.3 m between them, as far as it lets two people stand) */
      /* (tools/filmcheck's skin test, 22 Dec 2026: in the car, 1.6 m square inside, she stood 0.30 m from its side wall and 0.34 from its back, her arm in the wall for the whole ride;
         and each left through the 0.9 m doorway 6 cm from its jamb. Each 0.38 m from a wall, 1.1 m from the other; out through the doorway's middle) */
      const CARZ = [FL9.x - 0.42, FL9.z + 3.80], CARH = [FL9.x + 0.38, FL9.z + 4.46], CASEC = [FL9.x - 0.04, FL9.z + 4.64], VW = VZ, zw0 = T.hall + 1.0, hw0 = T.hall + 2.3;
      /* (each out through the middle of the doorway, 0.88 m wide: straight out from where they stood, his shoulder went 11 cm into the door's jamb and hers into the other, tools/filmcheck) */
      const Z9 = [CARZ, [FL9.x - 0.25, FL9.z + 3.58], [FL9.x - 0.09, FL9.z + 3.34], [FL9.x - 0.07, FL9.z + 3.00], [FL9.x - 0.34, FL9.z + 1.6], [FL9.x - 0.34, FL9.z - 12]], H9 = [CARH, [FL9.x + 0.01, FL9.z + 3.62], [FL9.x + 0.02, FL9.z + 3.05], [FL9.x + 0.36, FL9.z + 2.1], [FL9.x + 0.36, FL9.z - 12]];   // (to the doorway's middle INSIDE the car, then through it: from his corner the straight way out took his shoulder through the jamb; he in one long line, a third of a metre aside over half a metre on: over a hand and a half he went sideways, one leg across the other, the fresh judge of 24 Dec 2026)
      /* (before them down the corridor: the two at their cruise from before the cut to after it, the lens as far ahead of him all the way, she past his shoulder behind) */
      const tk0 = T.hall + 4.3, tz0 = FL9.z - 9, ZTK = [[FL9.x - 0.36, tz0 + VW * 1.5], [FL9.x - 0.36, tz0 - 14]], HTK = [[FL9.x + 0.42, tz0 + 2.25 + VH * 1.5], [FL9.x + 0.42, tz0 - 14]], trackZ = () => tz0 - VW * (FT55 - tk0);
      const D4 = [FL9.x + 0.12, dz + 0.12], D6 = [FL9.x + 0.22, dz6 + 0.05], HIN = [D6, [FL9.x + 0.75, dz6], [R6.X(0.5), dz6 + 0.02], ENTRY6.wait], ZIN = [D4, [FL9.x + 0.7, dz], [FL9.x + 1.5, dz]];   // (straight in down the middle of the passage and no further than it: 0.3 m on stands the wardrobe (he ended 17 cm inside it), and to the side his own door's leaf, tools/filmcheck)
      const hi0 = T.zv55o9 + 1.1, zi0 = T.shut - 0.1;
      /* the first of the season's pictures (R72): the lens a hand's length off the wet asphalt; the pink taxi goes by close enough to touch; and it rises after it */
      const X0 = cabX(1.15) + 0.9, X1 = cabX(T_IN) - 10.5, RW = (t) => { const w = c01((t - 1.25) / (T_IN - 1.25)); return w * w * (1.45 - 0.45 * w); };
      const CRE = () => { const t = F1.t != null ? F1.t : 0, u = RW(t); return [lp(X0 + 0.25 * t, X1, u), GY_ROAD + lp(0.30, 5.4, u * (0.55 + 0.45 * u)), lp(CAB.z + 1.74, CAB.z + 0.5, u)]; };
      const CRA0 = (d) => () => { const t = F1.t != null ? F1.t : 0, k = smo(c01((t - 1.1) / 2.2)); return [lp(X0 + 17, cabX(t) + 3.2, k), GY_ROAD + lp(1.75, 1.0, k), lp(CAB.z - d, CAB.z - 0.2, k)]; };
      const PANP = () => { const u = smo(c01(((F1.t != null ? F1.t : 0) - T.zv55o7 + 0.45) / 0.95)); return CW([lp(-0.37, 0.37, u), lp(1.235, 1.245, u), 0.87])(); };
      /* (the train's picture stands on the kerb just short of a street lamp's post, the nearest to where the cab comes in it: b_world.js LAMPX) */
      const LX0 = (() => { const x = cabX(T.zv55o8 + 1.62) + 9.5; let b = 1e9; for (let i = 0; i < 16; i++) { const q = LAMPX(i) - 1.7; if (q >= x && q < b) b = q; } return b < x + 22 ? b : x + 4; })();
      /* (a phone's aim as the two of them come in: between them, so neither walks out of its narrow picture) */
      const INP = () => { const a = cast.zavier.group.position, b = cast.cheryl.group.position; return [(a.x + b.x) / 2, 1.22, (a.z + b.z) / 2]; };
      /* (24 Dec 2026, the once-over on three page shapes) A PICTURE THAT HOLDS TWO PEOPLE ON A PHONE HOLDS THEM ON EVERY PHONE: the lens written for a page of 384 x 650 is opened on a narrower one until it sees as far to either side (390 x 844 cut her head off beside the lift) */
      const OUTP = () => { const a = cast.zavier.group.position, b = cast.cheryl.group.position; return [(a.x + b.x) / 2, 1.42, (a.z + b.z) / 2]; };      // (the lift's doors open on the two of them: he comes out first, she is behind him: both, on a phone too)
      /* THE CLERK, A PHONE: from between the two of them, the rack of pigeonholes behind him all the way across: he looks to the right, at her, and her own pictures stay on the side where she looks to the left, at him (tools/lens/side.js). From behind her shoulder he stood before a bare
         wall, the rack's edge at his ear. A desktop's stays over her shoulder, her whole head in it */
      const CKS = (d) => ({ pe: [[LOB.x - 3.35, 1.60, LOB.z - 3.35]], side: [-0.12, d] });
      const ACR = (deg, most = 66) => { const a = camera.aspect; return a >= 0.591 ? deg : Math.min(most, 2 * Math.atan(Math.tan(deg * Math.PI / 360) * 0.591 / a) * 180 / Math.PI); };
      const c1 = T.ch55o7 + 3.72, tr0 = T.zv55o8 + 1.62, tr1 = T.zv55o8 + 3.62, EXT = (t) => t < T_IN || (t >= tr0 && t < tr1);
      const SH = shotF, dT = T.desk;
      /* (`near`: a phone's second picture of him, close, for the nod; its first is wide enough for his garland and "You have arrived") */
      const drvF = (t0, t1, near) => SH(t0, t1, 'driver', CW([-0.32, 1.32, 0.34]), CW([0.36, 1.20, -0.49]), [near ? 60 : 79, 35.5], CW([-0.31, 1.32, 0.32]), CW([0.36, 1.20, -0.49]), [near ? 59 : 78, 35], { focus: false, p: near ? [CW([-0.30, 1.34, 0.54]), CW([0.40, 1.14, -0.185]), CW([-0.29, 1.34, 0.515]), CW([0.40, 1.14, -0.185])] : [CW([-0.33, 1.33, 0.64]), CW([0.133, 1.195, -0.131]), CW([-0.32, 1.33, 0.615]), CW([0.14, 1.195, -0.145])] });
      const keys = [].concat(
        SH(0, T_IN, 'crane', CRE, CRA0(1.6), [62, 46], CRE, CRA0(1.6), [60, 48], { atP: CRA0(3.2), focus: false, ease: null }),
        /* THE CAB. 1 · from the road beside her window, through the rain on it: her face lit by her phone, him a shape beyond her */
        SH(T_IN, c1, 'window', CW([-1.66, 1.25, 0.40]), CW([0.02, 1.235, 0.83]), [46, 28], CW([-1.30, 1.25, 0.54]), CW([0.0, 1.235, 0.86]), [43, 26], { eyes: ['cheryl'], lift: 0.6, p: [null, CW([-0.36, 1.235, 0.87]), null, CW([-0.36, 1.235, 0.88])], focus: { blur: 3.0 }, rack: [[-9, CW([0.45, 1.255, 0.80])], [T.ch55o7 - 0.05, CW([-0.45, 1.235, 0.82])]] }),
        /* 2 · between the front seats, looking back at the two of them, the car behind them in the rear glass (a phone's narrow picture turns from her to him as he answers) */
        SH(c1, T.ch55o8 - 0.35, 'two', CW([0.0, 1.25, -0.34]), CW([0.0, 1.215, 0.9]), [42, 34], CW([0.0, 1.25, -0.27]), CW([0.0, 1.215, 0.9]), [40, 33], { eyes: ['cheryl', 'zavier'], lift: 0.8, p: [null, PANP], focus: false }),
        /* 3 · hers alone, turned to her window and the wet lights in it, room in the picture where she looks */
        /* (she looks ahead for it as she asks: the lens goes in with her look and lands on the last word. THE FOUR IN THE TAXI, on a phone: a quarter smaller than the first cut of 194, whose judge had to choose between
           "the back of her head" and the street she looks at: whole heads, and the wet street in front of them) */
        SH(T.ch55o8 - 0.35, T.zv55o8 - 0.2, 'hers', CW([0.17, 1.275, 0.22]), CWF('cheryl', [-0.45, 1.235, 0.80]), [68, 37], CW([0.11, 1.275, 0.27]), CWF('cheryl', [-0.455, 1.24, 0.80]), [62, 32.5], { on: [T.ch55o8 + 0.1, T.ch55o8 + 1.9] }),
        /* 4 · his: "Not far now.", his eyes going up; and what he sees, from the road: the train over them, the taxi small in the jam under it */
        heldF(T.zv55o8 - 0.2, tr0, 'his', CW([-0.22, 1.255, 0.24]), CWF('zavier', [0.45, 1.255, 0.76]), [63, 35]),
        SH(tr0, tr1, 'train', [LX0, 0.72, CAB.z - 2.9], [LX0 - 17, 7.2, CAB.z + 5.1], [76, 65], [LX0 + 0.25, 0.78, CAB.z - 2.9], [LX0 - 17, 7.7, CAB.z + 5.1], [75, 64], { focus: false }),
        /* (25 Dec 2026, the last look at the whole film: he had one same picture three times in the taxi) "The hotel is right next to it.": down from the train to the road beside the car, and through HIS wet window: he glances out at it, and she, at her own
           window beyond him, looks for it too (the opening's first look at her, from the other side of the car). A phone's narrow picture has him alone in his window */
        SH(tr1, T.porch, 'window', CW([1.62, 1.29, 0.155]), CW([0.02, 1.215, 1.02]), [46, 26.5], CW([1.50, 1.29, 0.235]), CW([0.04, 1.215, 1.04]), [45, 25.5], { eyes: ['zavier'], lift: 0.6, p: [CW([1.40, 1.25, -0.08]), CW([0.45, 1.235, 0.83]), CW([1.30, 1.25, -0.02]), CW([0.45, 1.235, 0.83])], focus: { blur: 3.0 }, rack: [[-9, CW([0.45, 1.255, 0.80])]] }),
        /* 5 · from behind them both, on the shelf under the rear glass: their heads dark at the picture's sides, the garland swinging; the cab turns in, the lobby's lit glass swinging into the windscreen */
        SH(T.porch, T.dr55o1 - 0.2, 'behind', CW([0.0, 1.25, 1.13]), CW([-0.02, 1.13, -2.4]), [66, 50], CW([0.0, 1.27, 0.95]), CW([-0.10, 1.13, -2.4]), [62, 47], { focus: false, p: [CW([0.0, 1.25, 1.46]), null, CW([0.0, 1.27, 1.06]), null] }),      // (a desktop: from between the two of them: from behind them the half of her head stood black at the picture's edge)
        /* and past her, dark against it: the lobby's lit glass drawing up at her window: "This is your hotel." */
        SH(T.dr55o1 - 0.2, T.dr55o1 + 1.22, 'arrive', CW([0.50, 1.27, 0.62]), CW([-1.2, 1.17, 0.86]), [56, 40], CW([0.46, 1.27, 0.64]), CW([-1.2, 1.17, 0.86]), [55, 38.5], { focus: false, p: [CW([0.26, 1.33, 0.60]), CW([-1.25, 1.06, 1.26]), CW([0.23, 1.33, 0.62]), CW([-1.25, 1.06, 1.26])] }),      // (a phone: her whole head, from above his bag on the seat between them: its strap stood in the picture like a steering wheel)
        /* (25 Dec 2026) THE DRIVER, from the back seat: his garland, the hotel's lights in the rain on the windscreen, "You have arrived" on his map: as he says "This is your hotel."; and again on "Have a good night.", said to him: he nods. Between the two, "Thank you." on the face that says it */
        drvF(T.dr55o1 + 1.22, T.zv55o10 - 0.12), heldF(T.zv55o10 - 0.12, T.zv55o10 + 0.86, 'thanks', CW([-0.20, 1.26, 0.20]), CWF('zavier', [0.44, 1.255, 0.78]), [64, 37]), drvF(T.zv55o10 + 0.86, T.out, true),
        /* THE HOTEL: low on the wet road, square before the doors, no column between the lens and anyone; the taxi pulls away and there they are, small before the lit doors, he ahead, she
           some way after him with her case; the lens climbs the tower over them */
        [keyAt(T.out, 'hotel', [LOB.x - 1.2, GY_ROAD + 0.62, LOB.z + 18.6], [LOB.x + 0.05, 1.42, PO + 1], { cut: true, fp: 50, fd: 40, focus: false }),
         keyAt(T.out + 2.7, 'hotel', [LOB.x - 1.25, GY_ROAD + 0.72, LOB.z + 18.8], [LOB.x - 0.05, 1.65, PO + 0.6], { fp: 52, fd: 42, focus: false }),
         keyAt(T.in - 0.01, 'hotel', [LOB.x - 1.45, 1.0, LOB.z + 19.6], [LOB.x - 1.6, 18.0, PO - 0.5], { fp: 66, fd: 55, focus: false })],
        /* INSIDE: the doors slide apart and they come in out of the night, toward the lens */
        SH(T.in, T.desk, 'in', [LOB.x + 1.0, 1.22, LOB.z - 3.7], [LOB.x + 0.02, 1.3, PO], [54, 36], [LOB.x + 0.85, 1.24, LOB.z - 3.8], [LOB.x - 1.0, 1.3, PO - 2.4], [ACR(58), 38], { focus: false, p: [null, INP, null, INP] }),
        /* THE DESK. the whole lobby, empty but for the three of them: he at the counter, she waiting behind with her case, and the lens coming in */
        SH(dT, T.zv55o12 + 1.7, 'lobby', [LOB.x + 2.4, 0.8, LOB.z - 9.1], [LOB.x - 3.2, 1.28, LOB.z - 3.0], [62, 46], [LOB.x + 1.9, 0.9, LOB.z - 8.5], [LOB.x - 3.3, 1.3, LOB.z - 3.05], [58, 43], { focus: false }),
        /* past the clerk at him, she small behind him in the lobby */
        SH(T.zv55o12 + 1.7, T.ck55o1 - 0.12, 'atThem', [DESK.x0 - 0.52, 1.60, LOB.z - 4.22], [LOB.x - 2.80, 1.42, LOB.z - 3.10], [42, 35], [DESK.x0 - 0.44, 1.60, LOB.z - 4.18], [LOB.x - 2.80, 1.43, LOB.z - 3.08], [40, 33.5], { eyes: ['zavier'], p: [null, headAt('zavier', -0.1)] }),
        /* past his shoulder at the clerk; and his key card laid before him */
        faceF(T.ck55o1 - 0.12, T.ck55o1 + 1.45, 'atHim', 'clerk', [LOB.x - 3.24, 1.61, LOB.z - 4.50], [0.18, 0.20], null, { pe: [[LOB.x - 3.32, 1.62, LOB.z - 1.62]], side: [null, 0.20] }),      // (a phone: he looks to the right, at the two whose pictures look left. A desktop: he looks to the left, as he stands in the whole lobby just before and over her shoulder just after: a fresh judge, "turn the clerk's picture to look left; then all agree")
        /* (24 Dec 2026, the blind judge: "the close shots of things are loose", the key card with the clerk's headless body over it. From straight over the counter's edge: his card, and nothing else) */
        heldF(T.ck55o1 + 1.45, T.ch55o14 - 0.15, 'cards', [DESK.x1 + 0.135, DESK.top + 0.36, LOB.z - 3.065], [DESK.x1 - 0.032, DESK.top + 0.045, LOB.z - 3.100], [33, 25], { focus: false }),
        /* she, who has stepped up to the counter for her own; the clerk over her shoulder; and she again */
        faceF(T.ch55o14 - 0.15, T.ck55o3 - 0.1, 'her', 'cheryl', [DESK.x0 + 0.45, 1.55, LOB.z - 4.45], [0.25, 0.33], null, { pe: [[DESK.x0 + 0.49, 1.55, LOB.z - 3.70]] }),   // (her head goes 23 cm from side to side as she listens and talks: the lens goes with it now)
        faceF(T.ck55o3 - 0.1, T.ch55o12 - 0.15, 'atHim2', 'clerk', [LOB.x - 3.22, 1.60, LOB.z - 5.32], [0.185, 0.19], null, CKS(0.26)),
        faceF(T.ch55o12 - 0.15, T.ck55o2 - 0.12, 'her', 'cheryl', [DESK.x0 + 0.53, 1.545, LOB.z - 4.47], [0.28, 0.37], null, { pe: [[DESK.x0 + 0.57, 1.545, LOB.z - 3.75]] }),
        faceF(T.ck55o2 - 0.12, T.ch55o11 - 0.15, 'atHim2', 'clerk', [LOB.x - 3.26, 1.60, LOB.z - 5.28], [0.185, 0.19], null, CKS(0.30)),      // (a desktop: her whole head beside him: it was half out of the picture)
        /* the two of them along the counter, a good way apart, past the clerk */
        SH(T.ch55o11 - 0.15, T.lift, 'atBoth', [DESK.x0 - 0.62, 1.64, LOB.z - 1.86], [HER_DESK.x + 0.10, 1.40, LOB.z - 3.34], [44, 37], [DESK.x0 - 0.66, 1.64, LOB.z - 1.82], [HER_DESK.x + 0.10, 1.39, LOB.z - 3.32], [45, 38], { eyes: ['cheryl', 'zavier'], lift: 0.8, p: [null, headAt('cheryl', -0.08)] }),
        /* across the lobby after them to the brass doors */
        SH(T.lift, T.ride, 'liftL', [LOB.x + 2.7, 1.05, LOB.z + 1.6], [LOB.x - 1.5, 1.2, PL.LB.z0 + 1.6], [50, 40], [LOB.x + 2.3, 1.1, LOB.z + 0.6], [LOB.x - 0.4, 1.22, PL.LB.z0 + 0.6], [47, 38], { focus: false, p: [null, () => { const a = cast.zavier.group.position, b = cast.cheryl.group.position; return [(a.x + b.x) / 2, 1.2, (a.z + b.z) / 2]; }] }),
        /* THE LIFT, nobody speaking: between the busy lobby and the empty corridor, her alone at the back of the car: the nearest the film comes to anybody. (24 Dec 2026, a judge who did not know which was which,
           of the shot that stood still here: it "lost the slow push that landed as she lowers her eyes".) The lens goes in as her eyes go down, and is there when they are */
        faceF(T.ride, T.hall - 0.35, 'car', 'cheryl', [FL9.x + 0.02, 1.50, FL9.z + 3.50], [0.35, 0.44], { on: [T.ride + 0.05, T.ride + 2.1], s: [0.43, 0.56], e: [FL9.x + 0.045, 1.50, FL9.z + 3.565] }, { focus: false, side: 0 }),      // (in the middle: beside her there is only the dark of the car)
        /* from the corridor: the doors open on him, she behind him at the back of the car; he comes out first */
        SH(T.hall - 0.35, T.hall + 1.9, 'out9', [FL9.x + 0.30, 1.40, FL9.z + 0.85], [FL9.x - 0.22, 1.42, FL9.z + 3.9], [ACR(50), 36], [FL9.x + 0.32, 1.40, FL9.z + 0.70], [FL9.x - 0.20, 1.42, FL9.z + 3.9], [ACR(49), 35], { focus: false, eyes: ['zavier'], lift: 0.8, p: [null, OUTP, null, OUTP] }),
        /* the whole of it from the far end, the two of them tiny in it */
        SH(T.hall + 1.9, tk0, 'far', [FL9.x, 0.95, FL9.z - 32.4], [FL9.x, 1.12, FL9.z + 3.2], [20, 17], [FL9.x, 0.97, FL9.z - 32.0], [FL9.x, 1.12, FL9.z + 3.2], [19, 16], { focus: false }),
        SH(tk0, T.doors, 'before', () => [FL9.x + 0.02, 1.36, trackZ() - 2.65], () => [FL9.x - 0.12, 1.38, trackZ()], [48, 38], () => [FL9.x + 0.02, 1.37, trackZ() - 2.40], () => [FL9.x - 0.12, 1.39, trackZ()], [47, 37], { focus: false, eyes: ['zavier'], lift: 0.8 }),
        /* AT THEIR DOORS, seven metres apart: over his shoulder at her; over hers at him; her; him, and the corridor he looks down */
        SH(T.doors, isNarrow() ? T.ch55o6 + 2.32 : T.zv55o4 - 0.18, 'toHer', [FL9.x - 0.56, 1.52, dz + 1.75], [FL9.x + 0.10, 1.40, dz6], [38, 30], [FL9.x - 0.56, 1.52, dz + 1.60], [FL9.x + 0.10, 1.41, dz6], [37, 29], { focus: false, p: [[FL9.x - 0.56, 1.54, dz + 2.62], [FL9.x + 0.92, 1.36, dz6], [FL9.x - 0.56, 1.54, dz + 2.50], [FL9.x + 0.92, 1.37, dz6]] }),
        ...(isNarrow() ? [faceF(T.ch55o6 + 2.32, T.zv55o4 - 0.18, 'her', 'cheryl', [FL9.x - 0.62, 1.50, dz6 + 2.5], [0.26, 0.28], { on: [T.ch55o6 + 2.9, T.ch55o6 + 5.2], s: [0.30, 0.32] })] : []),      // (a phone: she asked for six seconds a fingernail high, his rucksack a third of the picture: the question is her face's)
        SH(T.zv55o4 - 0.18, T.ch55o10 - 0.18, 'toHim', [FL9.x + 0.74, 1.52, dz6 - 1.28], [FL9.x - 0.11, 1.40, dz], [36, 30], [FL9.x + 0.74, 1.52, dz6 - 1.20], [FL9.x - 0.11, 1.41, dz], [35.5, 29.5], { focus: false, p: [[FL9.x - 0.56, 1.50, dz6 - 1.35], [FL9.x + 0.12, 1.45, dz], [FL9.x - 0.56, 1.50, dz6 - 1.22], [FL9.x + 0.12, 1.46, dz]] }),      // (a phone: him alone in the long corridor, as it was: past her shoulder there was no room for her head, and a shoulder without one was the largest thing in the picture)
        faceF(T.ch55o10 - 0.18, T.zv55o9 - 0.18, 'her', 'cheryl', [FL9.x - 0.42, 1.50, dz6 + 2.35], [0.26, 0.32]),
        /* (as she goes in he looks away down the corridor: the picture gives him room to) */
        faceF(T.zv55o9 - 0.18, T.shut, 'him', 'zavier', [FL9.x - 0.46, 1.55, dz - 2.25], [0.28, 0.35]),
        /* THE WALL BETWEEN THEM: his door shuts after hers; nobody; and slowly nearer to it, to the black */
        [keyAt(T.shut, 'wall', [FL9.x - 0.60, 1.46, dz + 3.5], [FL9.x + 0.62, 1.22, dz6 + 0.8], { cut: true, fp: 58, fd: 44, focus: false, atP: [FL9.x + 0.72, 1.24, dz6 + 2.4] }),
         keyAt(T.shut + 2.9, 'wall', [FL9.x - 0.58, 1.46, dz + 3.0], [FL9.x + 0.66, 1.23, dz6 + 1.2], { fp: 57, fd: 43.5, focus: false, atP: [FL9.x + 0.76, 1.25, dz6 + 2.6] }),
         keyAt(T.end, 'wall', [FL9.x - 0.62, 1.42, dz - 1.0], [FL9.x + COR.x1, 1.30, FL9.z + ZSHARE0], { fp: 52, fd: 40, focus: false })]
      );
      /* WHOM EACH LOOKS AT once they are on their feet */
      const PT = { ck: headAt('clerk'), ch: headAt('cheryl'), zv: headAt('zavier'), cardZ: P3(() => [DESK.x1 - 0.1, DESK.top, LOB.z - 3.10]), cardH: P3(() => [DESK.x1 - 0.1, DESK.top, LOB.z - 4.02]), side: () => [LOB.x + 3, 1.5, LOB.z - 1.5], doorsIn: () => [LOB.x, 1.5, PO], tower: () => [LOB.x - 0.5, 9, PO], room: () => [LOB.x + 2.5, 1.6, LOB.z - 6], lift: () => [LOB.x, 1.5, PL.LB.z0],
        num: () => [FL9.x, 2.2, FL9.z + COR.zl], floorC: () => [FL9.x + 0.25, 0.45, FL9.z + 3.45], doorsC: () => [FL9.x - 0.35, 1.5, FL9.z + COR.zl - 2], floor: () => [FL9.x + 0.1, 0.2, FL9.z + 2.4], ahead: () => [FL9.x, 1.45, FL9.z + COR.ze], aheadL: () => [FL9.x - 0.5, 1.45, trackZ() - 7], floorA: () => [FL9.x + 0.3, 0.35, trackZ() - 4], doorsL: () => [FL9.x + 1.0, 1.5, trackZ() - 3.4], handle6: () => [FL9.x + 1.0, 1.05, dz6 + 0.3], handle4: () => [FL9.x + 1.0, 1.05, dz + 0.3], end: () => [FL9.x + 0.1, 1.5, FL9.z + COR.ze + 1] };
      const LKH = [[-9, 'doorsIn'], [T.in + 1.6, 'room'], [T.desk - 0.4, 'side'], [T.ck55o1 + 0.4, 'ck'], [T.ck55o3 + 0.8, 'cardH'], [T.ch55o12 - 0.25, 'ck'], [T.ch55o11 + 2.55, 'lift'], [T.ride, 'floorC'], [T.hall + 0.4, 'ahead'],
        [T.hall + 4.9, 'floorA'], [T.hall + 6.4, 'aheadL'], [T.doors, 'zv'], [T.ch55o10 + 3.0, 'handle6'], [T.ch55o10 + 4.5, 'zv']];      /* (her look back up at him is as he is about to answer, once she has come to rest from her own line: in the middle of that it stopped her whole body for a frame) */
      const LKZ = [[-9, 'doorsIn'], [T.in + 0.25, 'ck'], [T.ck55o1 + 1.5, 'cardZ'], [T.ck55o1 + 3.1, 'side'], [T.ck55o2, 'ck'], [T.ch55o11 + 2.2, 'lift'], [T.ride, 'doorsC'], [T.hall + 0.2, 'ahead'], [T.hall + 4.6, 'doorsL'], [T.hall + 6.2, 'ahead'], [T.doors, 'ch'], [T.zv55o9 + 1.9, 'end'], [T.shut - 0.35, 'handle4']];
      const LKC = [[-9, 'doorsIn'], [T.desk, 'zv'], [T.ck55o1 + 3.0, 'ch'], [T.ch55o11 + 2.9, 'zv']];
      /* (their faces full where the lens is near enough to see them: the full body asked for by the shot, never by the lens's distance alone: a long lens is near) */
      const NEARF = new Set(['atThem', 'atBoth', 'her', 'him', 'car', 'before', 'toHer', 'toHim']);
      const DOORK = (t) => smo(c01((t - (T.out + 1.9)) / 0.9)) * (1 - smo(c01((t - (T.in + 4.5)) / 1.0)));
      return stubFilm('open', keys, [[0, 'TAXI'], [T.out, 'STREET'], [T.in, 'LOBBY'], [T.ride, 'HALL']], (t) => {
        F1.t = t; FT55 = t; const C = cast.cheryl, Z = cast.zavier; if (!PULL.Q && C && C.ready) pullRead(C);
        /* (M8) the places' own sound under the arrival's music (its cue: z_tail.js), each eased in and out as its place comes and goes, a function of the film's clock */
        { const into = (a, w) => smo(c01((t - a) / w)), outof = (b, w) => 1 - smo(c01((t - b) / w)), tx = into(tr0 - 0.05, 0.15) * outof(tr1 - 0.05, 0.15);
          bedsFilm({ taxi: 0.55 * into(T_IN - 0.15, 0.3) * outof(T.out - 0.1, 0.3) * (1 - 0.7 * tx), street: 0.5 * outof(T_IN - 0.15, 0.3) + 0.45 * tx + 0.55 * into(T.out - 0.1, 0.3) * outof(T.in - 0.1, 0.4) + 0.2 * into(T.in - 0.1, 0.4) * outof(T.in + 3.4, 1.0),
                     lobby: 0.45 * into(T.in - 0.1, 0.5) * outof(T.ride - 0.1, 0.3), cor: 0.45 * into(T.ride - 0.1, 0.3),
                     room: 0.95 * into(T.ride - 0.4, 3.4) }); }                // (R96: the arrival's own music gives way in the lift to his room's, which runs on into play with no gap)
        const S0 = (k => k ? k.name : '')(keys.filter(k => k.cut && k.t <= t).pop());
        if (EXT(t)) {
          /* (R33, B1; R96) the taxi seen from outside on its way, its back seat not drawn, nobody in it seen */
          WORLD.roadMirror(true); WORLD.cabAt(null); WORLD.taxiAt(cabX(t), CAB.z, 0, GY_ROAD, jamK(t) * 0.7); WORLD.skyTrain(t < T.zv55o8 ? -400 : cabX(t) + 96 - 34 * (t - T.zv55o8));
          phoneLight(C, 0); hideF(C); hideF(cast.driver); hideF(Z); cabPeople(null); filmLightSet(null); WORLD.caseRoll(null); packOn(null, false);
        } else if (t < T.out) {
          WORLD.caseRoll(null); packOn(null, false);
          WORLD.roadMirror(false);
          CAB.lampK = (1 - 0.72 * jamK(t)) * (t >= tr1 && t < T.porch ? 0.5 : 1);                                                    // (crawling under them, a lamp's patch stands on a face for seconds: a quarter of its light)
          WORLD.taxiAt(null); WORLD.skyTrain(t < T.zv55o8 ? -400 : t < T.porch ? cabX(t) + 96 - 34 * (t - T.zv55o8) : LOB.x - 40 + 16 * (t - T.porch));     // (R69: a train over the road the other way, as he says it)
          CAB.navK.value = t < T.porch - 0.3 ? 0 : t < T.dr55o1 - 1.3 ? 1 : 2;
          CAB.brake = 0; CAB.phone = smo(c01((t - T_IN + 1.0) / 0.4)) * (1 - smo(c01((t - T.ch55o7 - 0.2) / 0.7)));
          CAB.train = smo(c01((t - T.zv55o8 - 0.35) / 0.5)) * (1 - smo(c01((t - T.zv55o8 - 2.9) / 0.8))) * (t >= tr1 ? 0.35 : 1);      // (from outside the wet glass every bead burnt white under them)
          /* (after what lights it is said, 24 Dec 2026, H-REVIEW: laid before, the first picture of every shot in the cab had the light of the last one: coming back from the train, both faces at more than twice their light for one picture) */
          if (t < T.porch) WORLD.cabAt(cabX(t), 0, t);
          else { const q = taxiPos(t); WORLD.cabAt(q.x, q.th, t, q.z, q.y, smo(c01((t - T.porch - 3.1) / 1.5))); }
          const HH = () => WORLD.cabWorld(CAB.her), HZ = () => WORLD.cabWorld(CAB.him);
          cabSeat(C, 'cheryl', seatT(t), headTo(C, HERL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HH), 0.95, TAKES.cheryl.seat, 0.92);
          cabSeat(Z, 'zavier', seatT(t + 3.1), headTo(Z, HISL55, CL, t, 1.8, 0.50, Math.PI / 2 - CAB.th, HZ), 0.95, TAKES.zavier.seat, 0.95);
          for (const [P, q] of [[C, HERL55], [Z, HISL55]]) if (P) { P.force = 0; P.faceGaze = 0.92; F1.eyesOn = F1.eyesOn || {}; F1.eyesOn[P === C ? 'cheryl' : 'zavier'] = () => headTo(P, q, CL, t + 0.16, 0.001, null, 0, P === C ? HH : HZ); (F1.looks = F1.looks || {})[P === C ? 'cheryl' : 'zavier'] = { seq: q, places: CL }; }
          phoneLight(C, 0);                                                                  // (since R69 the cabin's own lamps light her: cabPeople)
          /* (R155) the driver breathes through 0.25 s to 0.79 s of his sitting take (it was 0.25 to 1.25): from 1.0 s on the take's own hands begin to turn at the wrist, toward the
             chin they go to at 1.5 s, and the hand's skin came down to 2 mm off his thigh (read through the ride: 1.0 to 1.5 cm in this stretch) */
          /* (25 Dec 2026: he turns his head a little to the back seat as he says it, and nods to "Have a good night.": six degrees down and back) */
          { const bk = smo(c01((t - T.dr55o1 - 0.55) / 0.7)) * (1 - smo(c01((t - T.dr55o1 - 2.1) / 0.8))), nu = c01((t - T.zv55o10 - 1.45) / 0.75), nd = Math.pow(Math.sin(Math.PI * nu), 2), ah = WORLD.cabWorld([CAB.drv[0] - 1.35 * bk, 1.2 - 0.85 * nd, -6.0]); cabSeat(cast.driver, 'driver', 0.52 + 0.27 * Math.sin(t * 0.55), [ah.x, ah.y, ah.z], 0.8, TAKES.driver.rest, 0.7); }
          filmLightSet(CABDARK); cabPeople({ cheryl: 'her', zavier: 'him', driver: 'drv' });
          if (CAB.bead) CAB.bead.value = t >= tr1 && t < T.porch ? 0.55 : 1;      // (as many beads before his face as before hers)
          if (CAB.bag) CAB.bag.visible = !(t >= tr1 && t < T.porch);      // (his bag on the seat between them: from outside his window its strap alone was seen, a black hoop before her arm)
        } else {
          WORLD.cabAt(null); phoneLight(C, 0); hideF(cast.driver); cabPeople(null); filmLightSet(null); WORLD.roadMirror(t < T.in);
          for (const P of [C, Z]) if (P) P.force = NEARF.has(S0) ? 0 : null;
          if (t < T.ride) { const q = taxiOff(t); if (q) WORLD.taxiAt(q.x, q.z, q.th, q.y, t < tl0 ? 1 : 0); else WORLD.taxiAt(null); WORLD.skyTrain(LOB.x - 40 + 16 * (t - T.porch)); }
          else { WORLD.taxiAt(null); WORLD.skyTrain(null); }
          /* THE TWO OF THEM */
          if (t < T.in) { walkA(Z, ZO, zo0, VZ, t, Math.PI, null); walkA(C, HO, ho0, VH, t, Math.PI + 0.35, null); }
          else if (t < T.desk) { walkA(Z, ZI, zi0a, VZ, t, Math.PI, -Math.PI / 2); walkA(C, HI, hi0a, VH, t, Math.PI, -Math.PI / 2); }
          else if (t < T.lift) {
            /* (24 Dec 2026, HUNT-WORLD: he was asked for HER talking take as he speaks, which his body has not had since her talk became one of her own on 23 Dec: no pose was laid from 48.1 to 51.6 s, so he stood dead still through his line, and on a phone slow enough to skip the one picture before it, in the middle of his last step with a heel 13 cm up) */
            standF(Z, DSK.z[0], DSK.z[1], -Math.PI / 2 - 0.16, t);
            if (t < hs0) standF(C, DSK.w[0], DSK.w[1], -Math.PI / 2 + 0.05, t); else if (t < T.ch55o14 - 0.05) walkA(C, HSTEP, hs0, VH, t, -Math.PI / 2 + 0.05, -Math.PI / 2 + 0.2);
            else standF(C, DSK.h[0], DSK.h[1], -Math.PI / 2 + 0.2, t, t < T.ch55o11 + 3.0 ? HER : null); }
          else if (t < T.ride) { walkA(Z, ZL, zl0a, VZ, t, null, Math.PI); walkA(C, HL, hl0a, VH, t, null, Math.PI); }
          else if (t < tk0) { if (t < zw0) standF(Z, CARZ[0], CARZ[1], Math.PI, t + 2.4); else walkA(Z, Z9, zw0, VZ, t, Math.PI, null); if (t < hw0) standF(C, CARH[0], CARH[1], Math.PI, t); else walkA(C, H9, hw0, VH, t, Math.PI, null); }
          else if (t < T.doors) { walkA(Z, ZTK, tk0 - 1.5, VZ, t, Math.PI, null); walkA(C, HTK, tk0 - 1.5, VH, t, Math.PI, null); }
          else {
            const hw1 = hi0 + walkSecs(HIN, VH), zw1 = zi0 + walkSecs(ZIN, VZ);
            if (t < hi0) standF(C, D6[0], D6[1], 0.30, t, (t >= T.ch55o6 - 0.2 && t < T.ch55o6 + SECS.ch55o6 - 0.2) || (t >= T.ch55o10 - 0.2 && t < T.ch55o10 + 3.4) ? HER : null); else if (t < hw1 + 0.1) walkP(C, HIN, hi0, hw1, t, null, 0.30); else hideF(C);
            if (t < zi0) standF(Z, D4[0], D4[1], Math.PI - 0.30, t + 1.3); else if (t < zw1 + 0.1) walkP(Z, ZIN, zi0, zw1, t, null, Math.PI - 0.30, walkZ, restZ); else hideF(Z);
          }
          eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t);
          /* (the drive lies 15 cm under the lobby's floor: up the ramp before the doors, by its own height) */
          for (const P of [C, Z]) if (P && P.group.visible && t < T.desk) P.group.position.y = WORLD.porchY(P.group.position.z);
          /* HER CASE AND HIS BAG: pulled as she walks, stood by her where she stands; his bag on his back until his door has shut on him */
          const wk = t < T.in ? smo(c01((t - ho0) / 0.6)) : t < T.desk ? 1 : t < T.lift ? 0 : t < T.ride ? 1 : t < hw0 ? 0 : t < T.doors ? smo(c01((t - hw0 - 0.5) / 0.75)) : t < hi0 ? 0 : 1;
          const QO = [HO[0][0] + 0.40, HO[0][1] + 0.30, Math.PI + 0.20, GY_DRIVE];      // (at her right, the hand that pulls it)
          /* (25 Dec 2026, the second hunt: as she set off from the lift the case jumped 66 cm in one picture, from where it stood at her left to its place behind the hand that pulls it, and that place was still in the car's walls) out of the car it stands until she has gone her arm's length, then swings round behind her: no leap, and in no wall */
          const QS = t < T.in ? QO : t >= T.ride && t < T.doors ? [CASEC[0], CASEC[1], Math.PI, 0] : null;
          if (C && C.group.visible && wk > (QS ? 1e-4 : 0.02)) pullCase(C, wk, t < T.desk ? WORLD.porchY(C.group.position.z + 0.62) : C.group.position.y, QS);
          else if (C && C.group.visible) { const q = t < T.in ? QO : t < T.lift ? [CASEW[0], CASEW[1], -Math.PI / 2, 0] : t < T.doors ? [CASEC[0], CASEC[1], Math.PI, 0] : [D6[0] - 0.42, D6[1] + 0.02, 0.1, 0]; WORLD.caseStand(q[0], q[1], q[2], q[3]); }
          else WORLD.caseRoll(null);
          packOn(Z, Z && Z.group.visible);
        }
        if (t >= T.in && t < T.ride) { clerkAt(t); eyesF('clerk', LKC, PT, t, { lim: 0.7 }); } else hideF(cast.clerk);
        /* (R33, the AAA pass's A4) the street's traffic, both ways, while the street is in sight; (R65) and its people near midnight */
        if (WORLD.streetTraffic) WORLD.streetTraffic(t < T.ride ? t : null, JAM(t));
        if (WORLD.streetPeople) WORLD.streetPeople(t < T.ride ? t : null);
        /* (24 Dec 2026, H-REVIEW: each card went off the desk in the middle of a shot, nobody's hand near it) taken up on the next cut after it is time: no hand is drawn (R17) */
        const cutAfter = (a) => { for (const K of keys) if (K.cut && K.t > a) return K.t; return a; };
        if (WORLD.keyCardsOn) WORLD.keyCardsOn(t >= T.ck55o1 + 1.45 && t < cutAfter(T.ck55o3 + 1.6), t >= T.ck55o3 - 0.1 && t < cutAfter(T.ch55o11 + 1.2));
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
      }, () => { WORLD.cabEye(); }, () => { WORLD.roadMirror(false); cabPeople(null); filmLightSet(null); F1.eyesOn = null; hideF(cast.zavier); hideF(cast.cheryl); for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } WORLD.cabAt(null); WORLD.taxiAt(null); WORLD.skyTrain(null); WORLD.caseRoll(null); packOn(null, false); pullOff(); if (WORLD.streetTraffic) WORLD.streetTraffic(null); if (WORLD.streetPeople) WORLD.streetPeople(null); if (WORLD.keyCardsOn) WORLD.keyCardsOn(false); if (WORLD.lobbyDoors) WORLD.lobbyDoors(0); WORLD.liftDoors('L', 0); WORLD.liftDoors(9, 1); WORLD.doorOpen(9, 914, 0); WORLD.doorOpen(9, 916, 0); if (LAMPW.i >= 0) WORLD.lampK(9, LAMPW.i, 1); phoneLight(cast.cheryl, 0); hideF(cast.driver); hideF(cast.clerk); if (CAB.bag) CAB.bag.visible = true; if (CAB.bead) CAB.bead.value = 1; });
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
      /* (22 Dec 2026, the lens of every film stepped through and read: called with his back to the door, as at the curtains, his eyes went round 180 degrees in two thirds of a second, through a straight line of
         points that passed his own head: a whip.) HE TURNS AS A MAN TURNS: by the angle there is to turn, about a second and a half for all the way round, and sets off as he comes round */
      const F0 = Math.atan2(-(H.at[0] - H.eye[0]), -(H.at[2] - H.eye[2])), F1D = Math.atan2(-(FL9.x + RIN.x0 + 0.05 - H.eye[0]), -(dz - H.eye[2])), th = Math.abs(Math.atan2(Math.sin(F1D - F0), Math.cos(F1D - F0)));
      /* (23 Dec 2026: and eased as a neck eases: at that pace a quarter turn was still thrown, 640 degrees a second a second. By the angle again, a quarter turn in 1.8 s) */
      const turn = Math.max(0.65, 0.30 + th * 0.955), w0 = 0.25 + (turn - 0.65) * 0.9;
      return { H, IN, way, walk, w0, turn, yaw: F0, pitch: Math.atan2(H.at[1] - H.eye[1], Math.hypot(H.at[0] - H.eye[0], H.at[2] - H.eye[2])), open: w0 + Math.max(0.3, walk - 0.3) };
    }
    const knockLead = () => knockWay().open + 1.25;
    /* (R73, R85, R86 and R89, 22 Dec 2026) THE KNOCK AS A SCENE: his own eyes to the door, until it is open on her and she has asked; then the corridor itself, the two of them in it:
       her at his door from down the corridor; over his shoulder at her, over hers at him, the size closing as it stops being a joke; the long empty corridor as she says there was
       nobody in it; and on "who was knocking?" the picture is from beside HER open door, with nobody in the room behind it. Then his own eyes again, for the choice */
    const KNOCKLOW = 0.19;
    const KNK = { z: { x: FL9.x + 1.02, z: FL9.z + doorZ(B914) - 0.02 }, ry: -Math.PI / 2 };
    const FAR9 = (x, y, dz) => [FL9.x + x, y, FL9.z + doorZ(B916) + dz];
    function picKnock(T) {
      const dz = FL9.z + doorZ(B914), D = STATION.door, W = knockWay(), HX = D.cheryl.x, HZ = D.cheryl.z;
      const walks = [], w0 = W.w0, w1 = w0 + W.walk;
      const fW = W.walk > 0 ? (() => { const f = eyeWalk(W.way, w0, w1); walks.push(f.walk); return f; })() : null;
      /* the door's face from inside, at a handle's height; her real head in the corridor */
      const DOORF = [FL9.x + RIN.x0 + 0.05, 1.35, dz], herLive = () => headLive(cast.cheryl, [D.cheryl.x, 1.5, D.cheryl.z]);
      const cA = T.ch55k1 + 1.42, bk = T.hold + 0.85, k7b = T.ch55k7 + 4.62, k2b = T.ch55k2 + 5.75;
      let keys = [];
      const k = (t, name, eye, at, fp, fd) => { const last = keys.length ? keys[keys.length - 1].t : -1;
        keys.push(keyAt(Math.max(t, last + 0.15), name, eye, at, { fp, fd, flow: true })); };
      keys.push({ t: 0, name: 'home', eye: fW || W.H.eye, yaw: W.yaw, pitch: W.pitch, fp: 72, fd: 72 });
      if (fW) { k(W.turn, 'go', fW, DOORF, 68, 62); k(w1, 'go', fW, DOORF, 62, 52); }
      else k(W.turn, 'door', [W.IN[0], EYE, W.IN[1]], DOORF, 62, 52);
      /* the door opens on her: his eyes up through the opening to her face, and into the doorway */
      k(W.open + 0.9, 'open', [W.IN[0] - 0.15, EYE, W.IN[1]], herLive, 56, 46);
      k(T.her, 'her', [D.at.x + 0.1, EYE, dz], herLive, 52, 42);
      k(cA - 0.02, 'her', [D.at.x, EYE, dz], herLive, 50, 40);
      const SH = shotF, BH = [FL9.x + 2.16, 1.60, dz - 0.35], PH = [FL9.x + 0.98, 1.52, dz - 0.36], BC = [HX - 0.60, 1.52, HZ - 0.62], BZ = [HX - 0.05, 1.54, dz + 0.42], in4 = (L => Number.isFinite(L) ? L : T.zv55k1)(T.ch55k0) - 0.15;
      keys = keys.concat(
        /* THE TWO OF THEM IN THE CORRIDOR first, so it is known who stands where (a picture from the dark of his own room was tried in its place, 24 Dec 2026: a judge who did not know which was new took this one on both screens, sure 4 and 5, and read the other as "a man closing in on a woman at a bedroom door").
           Then each of them, over the other's shoulder where a picture has room for the listener's whole head and shoulder (`BH`, `BC`: a desktop), alone where it has not (`PH`, a phone) */
        SH(cA, in4, 'two', [FL9.x - 0.42, 1.36, dz - 2.7], [FL9.x + 0.40, 1.345, dz], [54, 36], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.36, dz], [52, 34.5], { p: [[FL9.x - 0.42, 1.36, dz - 3.9], [FL9.x + 0.38, 1.30, dz], [FL9.x - 0.42, 1.36, dz - 3.7], [FL9.x + 0.38, 1.31, dz]] }),
        Number.isFinite(T.ch55k0) ? faceF(T.ch55k0 - 0.15, T.zv55k1 - 0.15, 'toHer', 'cheryl', BH, [0.23, 0.30], null, { pe: [PH], side: [null, 0.32] }) : [],
        faceF(T.zv55k1 - 0.15, T.ch55k7 - 0.15, 'toHim', 'zavier', BC, [0.24, 0.27], null, { side: [null, -0.24] }),      // (a desktop: her dark head at the edge only: the same judge)
        faceF(T.ch55k7 - 0.15, k7b, 'toHer', 'cheryl', BH, [0.27, 0.33], null, { pe: [PH], side: [null, 0.33] }),
        /* "and there was nobody outside." */
        SH(k7b, T.zv55k5 - 0.15, 'empty', [FL9.x + 0.02, 1.02, FL9.z + 2.6], [FL9.x, 1.12, dz - 2], [24, 20], [FL9.x + 0.02, 1.02, FL9.z + 2.1], [FL9.x, 1.12, dz - 2], [23, 19], { focus: false }),
        faceF(T.zv55k5 - 0.15, T.ch55k2 - 0.15, 'toHim', 'zavier', BZ, [0.30, 0.37]),
        /* THE NEAREST PICTURE OF THIS FILM: her face as she works it out. It stands while she is only unpacking; from "so if it wasn't you" it goes in, and is there on "and it wasn't me" */
        /* (24 Dec 2026, a blind judge: "he looks left and she looks left, so they do not face each other") from the side of the line between them that his own picture is taken from: he looks left in his, she right in hers (tools/lens/side.js reads it for every film) */ faceF(T.ch55k2 - 0.15, k2b, 'close', 'cheryl', [FL9.x + 0.98, 1.50, dz + 0.36], [0.36, 0.48], { on: [T.ch55k2 + 2.6, T.ch55k2 + 5.6], s: [0.47, 0.63], e: [FL9.x + 0.84, 1.50, dz + 0.35] }, { side: [0.02, null] }),
        /* "who was knocking?" from beside her own open door, and it goes on a moment after her: both of them seen (lower and further off, she alone and he half behind his door's frame, was tried and lost) */
        SH(k2b, bk, 'behind6', FAR9(-0.52, 1.18, -1.22), [FL9.x + 0.40, 1.24, dz], [44, 34], FAR9(-0.34, 1.12, -1.10), [FL9.x + 0.46, 1.24, dz], [42, 32], { focus: false }),
        [Object.assign(keyAt(bk, 'her', [D.at.x, EYE, D.at.z], herLive, { cut: true, fp: 58, fd: 50 }), {}),
         /* (onto play's own look from the door station: yaw a quarter turn, the pitch a little down) */
         keyAt(T.end, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 })]);
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), lens: () => [D.at.x, EYE, D.at.z], hall: () => [FL9.x, 1.3, dz - 6], lift: () => [FL9.x - 0.2, 1.4, dz + 8], room: () => [FL9.x + 0.2, 0.9, dz - 1.5], floor: () => [FL9.x + 0.4, 0.4, dz], door6: () => [FL9.x + 0.9, 1.4, FL9.z + doorZ(B916)] };
      const LKH = [[-9, 'zv'], [T.ch55k1 + 2.05, 'door6'], [T.ch55k1 + 3.35, 'zv'], [T.ch55k7 + 2.3, 'hall'], [T.ch55k7 + 3.4, 'zv'], [T.ch55k7 + 4.9, 'lift'], [T.zv55k5 + 0.6, 'zv'], [T.ch55k2 + 1.5, 'room'], [T.ch55k2 + 3.1, 'zv'], [T.ch55k2 + 6.0, 'door6'], [T.hold + 0.2, 'zv']];
      const LKZ = [[-9, 'ch'], [T.ch55k1 + 2.5, 'door6'], [T.ch55k1 + 3.35, 'ch'], [T.ch55k7 + 5.0, 'lift'], [T.zv55k5 - 0.2, 'ch'], [T.zv55k5 + 2.5, 'floor'], [T.ch55k2 - 0.2, 'ch'], [T.ch55k2 + 6.3, 'door6']];
      FRAMED.add('knock');      // (directed as frameFace reads it: each face by its size and its eyes)
      /* (25 Dec 2026, the second hunt) THE CORRIDOR'S LIGHT COMES IN WITH THE DOOR, and is whole at her first sight, where it was. There was a cut there once; since the film is one take (21 Dec) its look was laid in one picture in the middle of it: the two rooms' main lights on, which the room's own look has
         off, and what falls out of their open doors three times as much; the wall beside her, she and her face all a fifth brighter at once */
      const RM55 = ['r914Light', 'r916Light'], OPN = 1.25; let lit = false;
      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her - OPN, 'HALL', OPN]], (t) => {
        { const on = t < T.her + 0.25; if (on || lit) for (const n of RM55) WORLD.light(n, on ? smo(c01((t - T.her + OPN) / OPN)) : null); lit = on; }
        FT55 = t; const C = cast.cheryl, Z = cast.zavier, out = t >= cA && t < bk;
        /* (M8) his room's air, the corridor coming in as his door opens, his room's music under the knock's own (z_tail.js) */
        bedsFilm({ ac: 0.3, cor: 0.45 * smo(c01((t - W.open) / 1.1)), room: 0.55, herb: 0.4 * smo(c01((t - W.open - 0.6) / 0.8)) * airRest('knock', 'cheryl', T, t) });   // (R33's E3: her breath, frightened, at his door)
        WORLD.doorOpen(9, 914, smo(c01((t - W.open) / 1.1)));
        WORLD.doorOpen(9, 916, 1);
        standF(C, D.cheryl.x, D.cheryl.z, D.cheryl.ry, t, null);                       // (her standing take while she speaks: her talking take leans 10 to 20 cm, out of a phone's close shot)
        if (C) C.force = out ? 0 : null;
        if (out) { standF(Z, KNK.z.x, KNK.z.z, KNK.ry, t + 1.7, null); if (Z) Z.force = 0;
          eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t); }
        else { hideF(Z); F1.eyesOn = null; for (const P of [C, Z]) if (P) P.faceGaze = null; }
      }, (t) => { if (t < cA) walkBob(t, walks);
        /* (25 Dec 2026, two judges who knew nothing of it, of the first one sees of her that night: "one eye turned in towards her nose, chin up, close to smiling: nobody who has just heard banging stands at a door like that") She has been listening at that door: as it opens her face is there already, on his, her chin a
           little down (the look is measured from the root of the head, a hand's width under her eyes: aimed at his own eyes from a step away it threw her chin up nine degrees), and it stays there until the picture is the corridor's */
        if (t < cA) herEyes(t, [], 1, 0.8, KNOCKLOW); else if (t >= bk) herEyes(t, [['ch55k0', T.ch55k0], ['ch55k1', T.ch55k1], ['ch55k2', T.ch55k2]]); }, () => { if (lit) for (const n of RM55) WORLD.light(n, null); lit = false; hideF(cast.zavier); F1.eyesOn = null; for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
    }
    /* (R118) her room's entry, in the room's own measures. `wait`: the corner a walker turns at, half a metre off the wardrobe's own, and where someone waits for the door to open,
       outside its swing (its hinge is on the wardrobe's side: the leaf opens against the wardrobe's end); from there the way into the room runs straight, down the middle between the
       bathroom's wall and the wardrobe's front. `nook`: beside the door on the bathroom's side, where she waits in B with him stopped a metre off in the entry */
    /* (R115, 22 Dec 2026) where he stops by her door in ending B: where his eyes' shots stand (BDOOR) and the close shot of the two at the door was framed for. (Build 156 stopped him
       a quarter of a metre short, and that shot cut his face at a phone's right edge: seen in its own picture, put back. She is at the door before he is within a metre and a half:
       her walk there is the brisker) */
    const BSTOP6 = [R6.X(1.45), R6.Z(3.05)];
    const ENTRY6 = { wait: [R6.X(1.12), R6.Z(2.90)], nook: [R6.X(0.55), R6.Z(2.55)] };
    /* (tools/filmcheck's skin test, 22 Dec 2026: on his way from the glass to the door he turned at 4.7 m in, a quarter of a metre from the bed's corner, and 30 points of his leg and
       hand read inside the bed. And its turn: one corner of 95 degrees a metre into the walk, taken in 0.4 s on top of the about-face he began it with, 240 degrees in a second and a
       half, a pirouette at 290 degrees a second) ROUND THE BED'S FOOT IN AN ARC, 0.4 m off its corner and more: from where he stands at the glass (ZARC6, from HIM6) and from
       where his eyes are for the question (ZARC6A, from WORLD_AT.ask); the same arcs walked the other way to come back */
    const ZARC6 = [[R6.X(4.86), R6.Z(2.17)], [R6.X(4.63), R6.Z(2.62)], [R6.X(4.12), R6.Z(2.78)]], ZARC6A = [[R6.X(4.98), R6.Z(2.08)], [R6.X(4.70), R6.Z(2.57)], [R6.X(4.15), R6.Z(2.78)]];
    /* THE SECOND: over her shoulder, his answer; her face as she takes it; and the blow, seen from beside her door, both their heads coming round to it. "Come and listen for yourself." is said with
       her back to him, her eyes on her own door; the two of them come down the corridor toward it, and into her room, seen from her window: the empty room they come into. Play takes it just inside her door */
    function picKnockB(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916), D = STATION.door, HS = STATION.hers, HX = D.cheryl.x, HZ = D.cheryl.z, SH = shotF;
      const ans = Number.isFinite(T.zv55k3) ? 'zv55k3' : 'zv55k2', rep = Number.isFinite(T.ch55k4) ? 'ch55k4' : 'ch55k3';
      const BZ = [HX - 0.05, 1.54, dz + 0.42], blow = T.turn - 0.37, in6 = T.follow + 2.5;
      /* (corners a walker takes: out of the doorway, down the corridor, in at her door's middle, past the bed's foot) */
      const HERK = [[HX, HZ], [FL9.x + 0.16, dz - 2.4], [FL9.x + 0.22, dz6 + 1.0], [FL9.x + 0.55, dz6 + 0.1]], HISK = [[KNK.z.x - 0.10, KNK.z.z], [FL9.x + 0.30, dz - 0.5], [FL9.x - 0.22, dz - 2.6], [FL9.x - 0.15, dz6 + 1.0], [FL9.x + 0.5, dz6 + 0.1]];
      /* (R118, 22 Dec 2026: "When cheryl exits the room, she clips into her room's cupboard") THE WAY THROUGH HER ROOM'S ENTRY. The wardrobe's front stands 3.46 m from the shared
         wall from 0.9 to 2.0 m in, the bathroom's wall 1.95 m from it, the door's middle 3.34: every way in and out went 0.3 m or less from the wardrobe's front, a body's own half
         width, her arm through its doors. Now round its corner half a metre off and down the entry's middle (ENTRY6) */
      const HERI = [[FL9.x + 0.30, dz6 + 0.25], [R6.X(0.5), dz6 + 0.02], [R6.X(1.2), R6.Z(2.98)], [R6.X(2.2), R6.Z(2.80)], [R6.X(4.7), R6.Z(2.75)], [HS.cheryl.x, HS.cheryl.z]], HISI = [[FL9.x - 0.05, dz6 + 2.2], [FL9.x + 0.55, dz6 + 0.08], [R6.X(0.6), dz6 + 0.03], [R6.X(1.05), R6.Z(2.98) + 0.05]];
      const h0 = T.follow - 0.1, hv = 1.3, vh6 = 1.35, h6 = in6 - 1.2;                    // (his walk's pace; `h6`: she is coming through her door as the picture finds the empty room, and has the length of it to cross at her own pace, R93)
      const keys = [].concat(
        /* (it goes in as he gives up the easy answer, and is there on "that wall") */
        faceF(0, T[rep] - 0.15, 'toHim', 'zavier', BZ, [0.23, 0.33], { on: [T[ans] + 1.9, T[ans] + 4.9], s: [0.32, 0.45], e: [BZ[0] + 0.14, BZ[1], BZ[2] - 0.05] }),
        /* THE NEAREST of this one: "please don't tell me things like that"; and the blow, from the corridor's far end, both of them seen */
        faceF(T[rep] - 0.15, blow, 'close', 'cheryl', [FL9.x + 0.90, 1.50, dz + 0.36], [0.37, 0.50], { on: [T[rep] + 1.4, T[rep] + 4.4], s: [0.48, 0.64], e: [FL9.x + 0.78, 1.50, dz + 0.35] }, { side: [0.02, null] }),
        /* the blow */
        SH(blow, T.ch55k6 - 0.12, 'behind6', FAR9(-0.46, 1.16, -1.05), [FL9.x + 0.42, 1.28, dz], [42, 32], FAR9(-0.40, 1.15, -0.98), [FL9.x + 0.42, 1.28, dz], [41, 31], { focus: false }),
        faceF(T.ch55k6 - 0.12, T.follow, 'strange', 'cheryl', [FL9.x - 0.40, 1.44, dz - 2.35], [0.22, 0.24], null, { side: [null, 0.16] }),
        SH(T.follow, in6, 'down', FAR9(-0.55, 0.86, -1.35), goWith('cheryl', 1.14, 0, 0, [FL9.x + 0.02, 1.14, dz - 1.4]), [54, 42], FAR9(-0.55, 0.92, -1.45), goWith('cheryl', 1.20, 0, 0, [FL9.x + 0.05, 1.20, dz6 + 2.2]), [54, 42], { focus: false }),
        SH(in6, T.end, 'in6', [R6.X(6.25), 1.62, R6.Z(2.95)], [R6.X(0.2), 1.12, R6.Z(2.75)], [60, 46], [R6.X(6.05), 1.58, R6.Z(2.90)], [R6.X(0.2), 1.12, R6.Z(2.75)], [58, 44], { focus: false }));
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), door6: () => [FL9.x + 0.9, 1.4, dz6], floor: () => [FL9.x + 0.4, 0.4, dz], wall: () => [FL9.x + 0.95, 1.5, dz - 3], glass: () => [R6.mirror.at[0], 1.4, R6.mirror.at[2]], in: () => [R6.X(2.5), 1.3, R6.Z(2.6)] };
      const LKH = [[-9, 'zv'], [T[rep] + 0.1, 'zv'], [T.turn - 0.28, 'door6'], [T.ch55k6 + 1.7, 'zv'], [T.ch55k6 + 3.1, 'door6'], [in6, 'in'], [in6 + 1.2, 'glass']];
      const LKZ = [[-9, 'ch'], [T[ans] + 2.4, 'wall'], [T[ans] + 3.9, 'ch'], [T.turn - 0.2, 'door6'], [T.ch55k6 + 0.4, 'ch'], [T.follow, 'door6'], [in6 + 0.6, 'glass']];
      keys.blows = [[T.turn - 0.35, 1]];
      FRAMED.add('knockB');      // (directed as frameFace reads it: each face by its size and its eyes)
      return stubFilm('knockB', keys, [[0, 'HALL'], [in6, 'LAMPS']], (t) => {
        FT55 = t; const C = cast.cheryl, Z = cast.zavier;
        /* (M8) the corridor, then her room's air as he follows her in; his room's music on under it all */
        { const inn = smo(c01((t - T.follow) / 2.0)); bedsFilm({ cor: 0.45 * (1 - inn), ac: 0.5 * inn, room: 0.9, herb: 0.32 * (1 - inn) * airRest('knockB', 'cheryl', T, t) }); }
        WORLD.doorOpen(9, 914, 1);
        WORLD.doorOpen(9, 916, 1);
        const tn = smo(c01((t - T.turn + 0.22) / 0.75));
        if (t < h0) turnF(C, [HX, HZ], null, D.cheryl.ry, Math.PI - 0.12, T.turn - 0.22, 1.2, t, t);
        else if (t < in6) walkP(C, HERK, h0, h0 + walkSecs(HERK, vh6), t, null, Math.PI - 0.12);
        else walkP(C, HERI, h6, h6 + walkSecs(HERI, vh6), t, HS.cheryl.ry, null);
        const z0 = T.follow + 1.6, zr = KNK.ry - 0.5 * tn;      // (R115 everywhere: he set off 0.45 s after her and walked 0.84 to 1.12 m from her; now two metres behind)
        if (t < z0) turnF(Z, [KNK.z.x, KNK.z.z], [KNK.z.x - 0.10, KNK.z.z], KNK.ry, KNK.ry - 0.5, T.turn - 0.22, 0.95, t, t + 1.7);
        else if (t < in6) walkP(Z, HISK, z0, z0 + walkSecs(HISK, hv), t, null, zr, TAKES.zavier.walk, TAKES.zavier.rest);
        else walkP(Z, HISI, in6 + 0.6, in6 + 0.6 + walkSecs(HISI, hv), t, null, null, TAKES.zavier.walk, TAKES.zavier.rest);
        for (const P of [C, Z]) if (P) P.force = t < T.follow ? 0 : null;
        eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t);
      }, (t) => { flinch(t, [T.turn - 0.35], 1); }, () => { hideF(cast.zavier); F1.eyesOn = null; for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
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
      const was = lookName; let day = false;                          // (`day`: its picture is a place by daylight: GRADES.VISIONDAY)
      const ends = [keyAt(T.back, 'home', home, homeAt, { cut: true, fp: 72, fd: 72 }), keyAt(T.end, 'home', home, homeAt, { fp: 72, fd: 72 })];
      /* (R54 and R57: "the glimpse grows out of it in the same move") HIS EYES DRAWN TO THE THING THAT SHIMMERS: from where he
         stands, a slow push toward it (a third of the way, never nearer than 0.8 m), the lens closing on it, and the white rises
         over the last half second: the vision comes out of the thing he looked at */
      /* (23 Dec 2026, R125's debug: SHE WAS GONE FROM HER ROOM AFTER A VISION) The second and the third are pressed in her room, she standing in it. Each took her away in its first frame, before the
         white, and nothing of play's puts a hidden person back but the next phase: she stayed gone until the mirror's film. A vision borrows her between its own two cuts, and gives her back where
         she stood and as she was turned */
      const HC = cast.cheryl, hcAt = HC && HC.ready && !HC.hidden && HC.group.visible ? { x: HC.group.position.x, z: HC.group.position.z, ry: HC.group.rotation.y } : null;
      const hcHome = (t) => { if (!hcAt) hideF(HC); else if (t >= T.back) standF(HC, hcAt.x, hcAt.z, hcAt.ry, t); };       // (before the vision she is left as play has her)
      const G = [null, { p: SPOT.slippers, y: 0.12 }, { p: SPOT.glass, y: 0.66 }, { p: SPOT.mbag, y: 0.86 }][n] || null;
      const pushEye = G ? (() => { const dx = G.p.x - home[0], dz = G.p.z - home[2], L = Math.hypot(dx, dz) || 1, m0 = Math.max(0, Math.min(L * 0.33, L - 0.8));
        /* (she stands in the room: his eyes go no nearer to her than 0.6 m on the way, or than they were) */
        const off = (q) => hcAt ? Math.hypot(home[0] + dx / L * q - hcAt.x, home[2] + dz / L * q - hcAt.z) : 9, lim = Math.min(0.6, off(0)); let m = 0; while (m < m0 && off(Math.min(m0, m + 0.04)) >= lim) m = Math.min(m0, m + 0.04);
        return [home[0] + dx / L * m, home[1] - 0.06, home[2] + dz / L * m]; })() : home;
      /* (23 Dec 2026, the motion check: the key takes the nearest thing whichever way he faces, and with it behind him his eyes were thrown round 150 degrees in the second and a quarter
         before the white. They go TOWARD it, as far as eyes go in that time, 49 degrees; within that they reach it, as they do whenever it was on his screen) */
      const itemAt = G ? (() => { const a = new THREE.Vector3(homeAt[0] - home[0], homeAt[1] - home[1], homeAt[2] - home[2]).normalize(), b = new THREE.Vector3(G.p.x - pushEye[0], G.y - pushEye[1], G.p.z - pushEye[2]), L = b.length() || 1; b.normalize();
        const th = a.angleTo(b), k = th > 0.85 ? 0.85 / th : 1; if (k < 1) { const ax = new THREE.Vector3().crossVectors(a, b); if (ax.lengthSq() < 1e-6) ax.set(0, 1, 0); a.applyAxisAngle(ax.normalize(), th * k); } else a.copy(b);
        return [pushEye[0] + a.x * L, pushEye[1] + a.y * L, pushEye[2] + a.z * L]; })() : homeAt;
      let keys = [keyAt(0, 'home', home, homeAt, { fp: 72, fd: 72 }), keyAt(T.vis - 0.01, 'push', pushEye, itemAt, { fp: 46, fd: 40 })], look = 'HALL', onFrame = null, post = null;
      if (n === 1) {
        /* (23 Dec 2026, "the visions filmed like the rest", R33, R85, R89: each was one plain shot of 3.4 s) THREE PICTURES, cut on the vision's own blinks (T.m1, T.m2). What this one shows is
           what the fourth ending's corridor does (T.out there): his own door opening, and her standing alone in the hall. First the carpet from a run's height, the wall lamps going out
           pair by pair from the far end, the dark coming on as fast as he goes into it; then his door, its lamp the one still lit, opening by itself with nobody at it; then her, a long
           way down the hall under that lamp, waiting, looking at him */
        const dz4 = FL9.z + doorZ(B914), HL = FLOORS[9].lamps, N1 = (NBAY + 1) * 2;
        keys.push(...shotF(T.vis, T.m1, 'run', [FL9.x + 0.22, 0.56, FL9.z - 4.0], [FL9.x + 0.10, 0.80, FL9.z - 31.0], [62, 52], [FL9.x - 0.06, 0.54, FL9.z - 10.6], [FL9.x + 0.10, 0.86, FL9.z - 31.0], [72, 60], { focus: false }),
                  ...shotF(T.m1, T.m2, 'door', [FL9.x - 1.0, 1.05, dz4 + 1.10], [FL9.x + 1.40, 1.20, dz4 + 0.12], [66, 50], [FL9.x - 0.88, 1.06, dz4 + 1.05], [FL9.x + 1.40, 1.20, dz4 + 0.12], [64, 48.5], { focus: false }),      // (from beside it, by its own lamp: as it swings, his dark room, the foot of his bed and the city in the window are seen behind it. From right across the hall there was only his wardrobe behind it, black on black)
                  ...shotF(T.m2, T.out, 'her', [FL9.x - 0.34, 0.34, dz4 - 7.0], [FL9.x + 0.08, 0.98, dz4 - 0.8], [46, 33], [FL9.x - 0.27, 0.38, dz4 - 5.5], [FL9.x + 0.08, 1.04, dz4 - 0.8], [43, 31], { focus: false }));                      // (from the carpet, the whole of her, small and still between the only two lamps left)
        /* (a run: the lens low and bobbing, a step every 0.21 s; its first picture only) */
        post = (t) => { if (t > T.vis && t < T.m1) { const ph = (t - T.vis) * 15, k = smo(c01((t - T.vis) / 0.25)) * smo(c01((T.m1 - t) / 0.2)); camera.position.set(Math.sin(ph * 0.5) * 0.02 * k, -Math.cos(2 * ph) * 0.025 * k, 0); } };   // (set, never added: the frame's start has put it at nothing; a wave, eased in and out)
        onFrame = (t) => { const vis = t >= T.vis && t < T.back;
          for (let i = 0; i < HL.length; i++) { if (!vis) { WORLD.lampK(9, i, 1); continue; }
            if (i >= N1) { WORLD.lampK(9, i, t < T.m1 ? 1 - 0.9 * smo(c01((t - T.vis - 0.2) / 1.1)) : 0.1); continue; }                       // (the lamps in the ceiling)
            const b = i >> 1, off = T.vis + 0.12 + (NBAY - b) * 0.165, d = t - off, by = b === B914;                                            // (each pair dies with a stammer; the one by his door comes back)
            const dead = d < 0 ? 1 : d < 0.16 ? (Math.floor(d / 0.04) % 2 ? 0.75 : 0.15) : 0;
            WORLD.lampK(9, i, t >= T.m1 && by ? 0.92 - 0.35 * Math.max(0, Math.sin(t * 31) * Math.sin(t * 13.3)) : dead); }
          WORLD.doorOpen(9, 914, vis && t >= T.m1 ? 0.95 * smo(c01((t - T.m1 - 0.12) / 1.5)) : 0);
          if (vis && t >= T.m2) standF(cast.cheryl, FL9.x + 0.10, dz4 - 0.85, Math.PI + 0.06, t); else hideF(cast.cheryl); };
      } else if (n === 2) {
        /* (R37, 21 Dec 2026: what it foretells is ending C's last place, now the lobby at first light, the night clerk at his
           desk, not his room) */
        const L = WORLD.LOBCHAIR;
        /* (R12: the lens stood at X 1.0, inside the bathroom's walls, its whole picture the bathroom's wall. Then from in front
           she was a woman looking down at her lap: her eyes are painted open, a generated body's are; so the lens stands behind
           her chair by the window, her head bowed, her hair over her face, her folded arms and her hands hidden by her own body:
           asleep. From behind her right shoulder her left hand showed on her stomach, its fingers apart (R20): from her back, and
           narrower on a desktop, whose picture is wider. Tried from 29 places in the room, tools/probes/e5c5seat.mjs LENSES) */
        /* (23 Dec 2026: from behind and above her it was a black shape on a white one, and nobody could tell what it was. Her eyes are shut now, R128 to R135, so she can be seen from in front:
           the whole lobby first from the desk's end, one lamp's length of empty floor and somebody small in the far armchair, the first light behind her; then her; then her face, asleep.
           Her hands stay under the picture, R20) */
        const CH = L.at;
        keys.push(...shotF(T.vis, T.m1, 'lobby', [LOB.x - 3.5, 1.42, LOB.z - 9.2], [LOB.x + 3.6, 0.98, CH[2] - 0.1], [34, 27], [LOB.x - 3.0, 1.40, LOB.z - 8.8], [LOB.x + 3.8, 0.98, CH[2] - 0.1], [31, 24.5], { focus: false }),
                  ...shotF(T.m1, T.m2, 'asleep', [CH[0] - 0.64, 1.25, CH[2] + 2.45], [CH[0] + 0.07, 1.12, CH[2] + 0.07], [22, 25], [CH[0] - 0.54, 1.22, CH[2] + 2.16], [CH[0] + 0.075, 1.11, CH[2] + 0.07], [21, 24], { focus: false }),
                  ...shotF(T.m2, T.out, 'face', [CH[0] - 0.46, 1.11, CH[2] + 1.36], [CH[0] + 0.088, 1.05, CH[2] + 0.115], [28, 25], [CH[0] - 0.38, 1.09, CH[2] + 1.18], [CH[0] + 0.09, 1.04, CH[2] + 0.115], [26, 23.5], { focus: false }));      // (straight in along the first picture's own line, closer each time; from her right front, where her shut eyes are seen)
        look = 'MORNING'; day = true;
        /* (M7: her own sleeping take in the armchair the way it faces, dozeF: the draft asked for a take she does not have and
           stood her through the chair in her rest) */
        onFrame = (t) => { if (t >= T.vis && t < T.back) { dozeF(L.at, L.ry, t); clerkAt(t); } else { hcHome(t); hideF(cast.clerk); } };
      } else {
        /* (23 Dec 2026: the hook working loose in the wall; the mirror gone off it, swinging, seen from the carpet; and what will matter: her heel coming back toward the suitcase behind her) */
        const R = ROOMS.r916, M = R.mirror.at, ryG = toward(HER_GLASS, { x: M[0], z: M[2] });
        keys.push(...shotF(T.vis, T.m1, 'hook', E6(5.12, 1.30, 2.45), E6(5.93, 1.40, 0.0), [54, 39], E6(5.26, 1.32, 2.12), E6(5.91, 1.42, 0.0), [51, 36], { focus: false }),      // (the whole mirror by its lamp, the city in it, straining on its hook: from up against the hook nobody could tell what was in the picture)
                  ...shotF(T.m1, T.m2, 'swing', E6(4.72, 0.42, 1.55), [M[0] - 0.06, 1.44, M[2]], [56, 43], E6(4.84, 0.40, 1.42), [M[0] - 0.06, 1.38, M[2]], [54, 41], { focus: false }),
                  ...shotF(T.m2, T.out, 'heel', E6(6.45, 0.17, 1.42), E6(5.88, 0.11, 1.95), [70, 36], E6(6.40, 0.17, 1.46), E6(5.87, 0.11, 1.95), [64, 33], { focus: false }));
        look = 'LAMPS';
        onFrame = (t) => { const vis = t >= T.vis && t < T.back, d = t - T.m1;
          if (!vis) hcHome(t); else if (t >= T.m2) backAt(Math.min(STEP_SECS * 0.86, (t - T.m2) * 0.62), ryG, t); else hideF(cast.cheryl);
          /* (it strains and jerks on the hook, then hangs from the other one and swings, each swing less) */
          const strain = vis && t < T.m1 ? smo(c01((t - T.vis) / 0.5)) : 0;
          if (d < 0 || !vis) WORLD.mirrorAt('r916', 0.9 * strain, t, -1, 0.035 * strain * smo(c01((t - T.vis - 0.5) / 0.9)), -1 + 0.15 * strain);
          else WORLD.mirrorAt('r916', 0, t, -1, 0.219, -Math.exp(-d * 1.5) * Math.cos(d * 5.2)); };
      }
      keys = keys.concat(ends);
      /* (R33, the AAA pass's C4: "play as visions") THE VISION'S OWN LOOK over the place's while it shows (GRADES.VISION: in colour
         since R231, its light cold and wrong), laid on its cut and given back on the cut home; its flicker, its shutter and its sound are
         the film's (z_tail.js filmGlimpse) */
      const post0 = post, visGr = { on: false, g: null }, lookOf = (t) => n === 1 && t >= T.m1 && t < T.m2 ? GRADES.VISIONDOOR : day ? GRADES.VISIONDAY : GRADES.VISION;
      post = (t) => { if (post0) post0(t);
        const v = t >= T.vis && t < T.back, g = v ? lookOf(t) : null;
        /* (HUNT-GONE, 24 Dec 2026: the FIRST vision puts out every lamp but the pair at his door, and since the corridor has its real light, build 176, a lamp that dies takes its ceiling, wall and carpet with it: the door that opens by itself was a black shape on black for a second and a half. While the vision shows, the hall keeps the even light it was directed under) */
        if (v !== visGr.on) { visGr.on = v; if (n === 1 && WORLD.rlHold) WORLD.rlHold(v); }
        if (g !== visGr.g && WORLD.gradeOver) { visGr.g = g; WORLD.gradeOver(g, 0); } };
      return stubFilm('glimpse' + n, keys, [[0, was], [T.vis, look], [T.back, was]], onFrame, post, () => { WORLD.mirrorAt('r916', 0); hideF(cast.cheryl); if (hcAt) standAt(HC, hcAt); if (n === 1) { WORLD.lampsAll(9, 1); WORLD.doorOpen(9, 914, 0); } if (n === 2) hideF(cast.clerk);
        if (visGr.on && WORLD.gradeOver) { visGr.on = false; visGr.g = null; if (n === 1 && WORLD.rlHold) WORLD.rlHold(false); WORLD.gradeOver(null, 0); } });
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
    /* (23 Dec 2026, the motion check: the lean was in the shot's own eye, and the lens is the mean of where the track has it before AND AFTER this moment: the answer coming, the half of it
       still to come leaned all at once, 10 cm and 5 degrees between two frames, as he caught her. The shot's eye stands; HIS LEAN is laid after it, from the answer on, over most of a
       second (leanTo, picMirror's last step), and the second film begins on it, leaned, and lets it go) */
    /* (24 Dec 2026, the whole night played on build 170: the ring stood half off a phone's bottom left corner, its words cut. Measured: her arm hung UNDER the picture, on a phone and on a
       desktop alike, for nearly the whole of the ring's time: his eyes were 80 cm from her. R87: "The circle to tap should be at her arm instead of her face, and the framing can be zoomed
       out just a little") FROM A STEP FURTHER BACK, as far as the bed behind him lets him stand; the lens holds her face AND the arm he reaches for (herFall) */
    const ASKF = () => { const A = ASK2(), dx = A[0] - HER_TRIP.x, dz = A[2] - HER_TRIP.z, d = Math.hypot(dx, dz) || 1; return [A[0] + dx / d * 0.28, EYE, A[2] + dz / d * 0.28]; };
    const LEAN = (a) => { const A = ASKF(); return [A[0] + (HER_TRIP.x - A[0]) * 0.3 * a, EYE - 0.05 * a, A[2] + (HER_TRIP.z - A[2]) * 0.3 * a]; };
    const lungeEye = () => LEAN(0), leanTo = (t) => { if (FALL55.res !== true || FALL55.at === null) return; const a = smo(c01((t - FALL55.at) / 0.9)), P0 = LEAN(0), P1 = LEAN(1), L = herFall(), Y = yaw.position, look = () => [Math.atan2(Y.x - L[0], Y.z - L[2]), Math.atan2(L[1] - Y.y, Math.hypot(L[0] - Y.x, L[2] - Y.z))], A0 = look();
      /* (24 Dec 2026, measured: he leaned in without turning his eyes, her face slid 80 points to one side on a phone, and the second film, which looks at her, began with a step of 33) his eyes stay on
         what they were on as he leans */
      Y.x += (P1[0] - P0[0]) * a; Y.y += (P1[1] - P0[1]) * a; Y.z += (P1[2] - P0[2]) * a; const A1 = look(); yaw.rotation.y += angDiff(A0[0], A1[0]); pitch.rotation.x += A1[1] - A0[1]; yaw.updateMatrixWorld(true); };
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
    /* (R198, 24 Dec 2026) A LOOPED BREATH RESTS ROUND A BREATH OF ITS OWN: while one of theirs is heard by itself (AIR55, c_zface.js), the same person's loop goes down before it and comes back after, so nobody breathes twice at once
       (hers from six tenths of a second before; his from a quarter: it is the breath he is holding) */
    function airRest(name, who, T, t) { let k = 1; for (const a of AIR55[name] || []) { if (a[0] !== who || !Number.isFinite(T[a[1]])) continue; const at = airAt(T, a), pre = who === 'zavier' ? 0.25 : 0.6; if (t > at - pre && t < at + a[4] + 0.15) k = 0; } return k; }
    function flinch(t, times, k = 1) { F1.starts = times;
      /* (23 Dec 2026, the motion check: it began at its full speed, 26 degrees a second out of stillness in one frame, and rang four times a second: a knock on the camera, not a man's
         start. As far as before, over a sixth of a second, and back once) */
      /* (R198, 24 Dec 2026: Until Dawn's blows read picture by picture) A BLOW IS FELT. Theirs throw the lens 2 to 9 hundredths of the picture's height in a tenth to a quarter of a second,
         TILT it one to three degrees, and it does not spring back: it settles over a second. Ours went a hundredth and a half with a fifth of a degree of tilt and was over. The kick, a
         third of it ringing out twice, the rest let go slowly; its size a share of the picture, whatever the lens. A phone's lens is wider, so the same share is more degrees: there it
         takes as much longer to come, or it is a jerk (the motion check in a phone's frame: 22.5 degrees a second changed in one frame, 15 on a desktop) */
      const th = 2 * Math.tan(camera.fov * Math.PI / 360), up = 0.13 * Math.max(1, th / 0.85); let e = 0, r = 0; for (const tb of times) { const d = t - tb; if (d >= 0 && d < 2.2) { const on = smo(c01(d / up)); e += on * (0.62 * Math.exp(-d * 2.2) + 0.55 * Math.exp(-d * 5.5) * Math.sin(d * 19)); r += on * (0.75 * Math.exp(-d * 2.0) + 0.45 * Math.exp(-d * 5.0) * Math.sin(d * 16 + 0.6)); } }
      if (!e && !r) return;
      pitch.rotation.x += 0.026 * th * k * e; yaw.rotation.y -= 0.019 * th * k * e; camera.rotation.z += 0.021 * k * r;
      camera.updateMatrixWorld(true);
    }
    /* (R52) THE FALL'S STATE: `res` the ring's answer (null while open; true held, false not), `at` the film's time of the first
       frame after it (the fall's own time there is `at` - the trip), `off` where her hips lie at the fall's end, from where
       mirrorB's floor takes go on (measured on her own posed bones, once) */
    /* (R87, 22 Dec 2026: "when she falls the slow motion needs to look more dramatic and slower with constant movement but at a very low speed") ONE PACE for the whole of it, the
       ring open or not: FSLOW of a second a second from her heel catching until she is held or lands (`ue` how far into the fall the first film left her, where the second goes on) */
    const FALL55 = { res: null, at: null, off: null, thud: false, ue: 0.8, T: null, now: 0 }, FSLOW = 0.24, LIFTS = 1.5;
    /* (R105, 22 Dec 2026: "Why not have some motion blur when she falls") A LONG EXPOSURE from the moment her heel goes until she is held or down: what moves in the picture is seen
       behind itself for a third of a second (the engine's kit.smear in a film, its hundred-and-sixth seam), so her arms, her hair and the room going by draw soft trails while her face,
       which the lens keeps with, stays the sharpest thing in it; strongest as her heel catches, and gone half a second after it is over */
    let blur55 = 0;
    function fallBlur(k, secs) { if (k === blur55) return; blur55 = k; if (kit && kit.smear) kit.smear(k, { secs, cine: true, trail: 0.36 }); }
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
      const p = heardAt(P, 'back', t, tb); if (p !== null) for (const k of [0.44, 0.84]) if (k > p && k <= tb) STEPV.due.push([P, k, 0.9]);      // (that take's two feet down, read from its bones)
    }
    /* the step's last pose given up to the fall over its first 0.3 s of the fall's own time, her group moved back toward the
       glass by the same share of the difference, so her hips stay where they are */
    const stepW = (u) => 1 - smo(c01(u / 0.3));
    /* her fall at `u` seconds of its own time; the ring's mark on her nearer forearm (R87: "The circle to tap should be at her arm instead of her face") */
    const _tmA = new THREE.Vector3(), _tmB = new THREE.Vector3();
    function fallPose(P, u, ry) {
      const B = P.acts[TAKES.cheryl.back] ? TAKES.cheryl.back : null, DX = HER_TRIP.x - HER_GLASS.x, DZ = HER_TRIP.z - HER_GLASS.z, tk = Math.min(FALL_END, FALL_U0 + u), w = B ? stepW(u) : 0;
      seatLiftOff(P); P.hidden = false; put(P, HER_TRIP.x, HER_TRIP.z, ry); if (P.ready) P.group.visible = true;
      P.group.position.x -= DX * w; P.group.position.z -= DZ * w; P.group.rotation.y = fallRy(ry, tk); pose(P, FALL_TAKE, tk, false, B, w, STEP_SECS);
    }
    function tripMark(P) { const a = slBone(P, 'RightForeArm'), b = slBone(P, 'RightHand'); if (!a || !b) return; P.group.updateWorldMatrix(true, true); a.getWorldPosition(_tmA); b.getWorldPosition(_tmB); TRIPAT.x = _tmA.x + (_tmB.x - _tmA.x) * 0.1; TRIPAT.y = _tmA.y + (_tmB.y - _tmA.y) * 0.1; TRIPAT.z = _tmA.z + (_tmB.z - _tmA.z) * 0.1; }
    function fallAt(u, ry, t) {
      const P = cast.cheryl; FALL55.now = t; if (!P) return;
      /* (22 Dec 2026, tools/filmcheck, the fall stepped as the game plays it: the ring's answer comes between two frames, and the first frame after it took the whole of that frame's
         time at the fall's full pace where every frame before and after takes a quarter of it: her head went 6 cm in that one frame for 1.5 in the others, a twitch as the ring
         closed, live since build 153) THE ANSWER IS TAKEN FROM THE LAST FRAME DRAWN BEFORE IT (`tl`): the fall goes on from there at its own slow pace */
      if (FALL55.res === null) FALL55.tl = t;
      if (FALL55.res !== null && FALL55.at === null) FALL55.at = FALL55.tl != null && FALL55.tl <= t && t - FALL55.tl < 0.25 ? FALL55.tl : t;
      if (!P.acts || !P.acts[FALL_TAKE]) { standF(P, HER_TRIP.x, HER_TRIP.z, ry, u, TAKES.cheryl.back); return; }
      const ua = FALL55.at === null ? u : Math.max(0, FALL55.at - (t - u)), d = FALL55.at === null ? 0 : t - FALL55.at;
      /* (24 Dec 2026: her voice is heard at the world's own pace while the film runs at a quarter of it, so her lips' own track had her mouth shut all through her shriek) SHE CRIES OUT with her
         mouth open as she goes, and it closes as his hand has her (c_zface.js: `faceCry`, asked for every frame) */
      P.faceCry = smo(c01((u - 0.01) / 0.09)) * (FALL55.res === true ? 1 - smo(c01(d / 0.55)) : 1);
      if (FALL55.res === true) {
        /* held: pulled up at once, at the world's own pace, and turned to him */
        /* (and SHE IS SLOWED BEFORE SHE IS LIFTED: the fall stopped dead in one frame, her head going 0.7 m a second one moment and nothing the next. It runs down over a sixth of a second as
           his hand takes her weight, then she comes up over LIFTS, a second and a half, the last of it in the second film (picMirrorB), eased at both ends and by how far her HEAD has to come, not by the fall's own clock, whose last moments
           are its fastest: his eyes are on her face, and they were thrown up with it) */
        const uq = ua + FSLOW * 0.2 * (1 - Math.exp(-d / 0.2)), x = c01(d / LIFTS), k = x * x * x * (x * (x * 6 - 15) + 10), kb = smo(c01((d - 0.8) / 0.65)), B = P.acts[TAKES.cheryl.back] ? TAKES.cheryl.back : null, DX = HER_TRIP.x - HER_GLASS.x, DZ = HER_TRIP.z - HER_GLASS.z, k3 = B ? stepW(ua) * (1 - k) : 0, ra = fallRy(ry, FALL_U0 + uq);
        seatLiftOff(P); P.hidden = false; put(P, HER_TRIP.x, HER_TRIP.z, ry); if (P.ready) P.group.visible = true;
        P.group.position.x -= DX * k3; P.group.position.z -= DZ * k3;
        P.group.rotation.y = ra + angDiff(ra, toward(HER_TRIP, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z })) * k;
        pose(P, FALL_TAKE, FALL_U0 + uq * Math.pow(1 - k, 0.65), false, TAKES.cheryl.rest, kb, d, B, k3, STEP_SECS);
      } else {
        const q = FALL55.res === false ? ua + d * FSLOW : u; if (FALL55.res === false) FALL55.ue = q;
        fallPose(P, q, ry);
      }
      tripMark(P);
    }
    /* and on from there in the second film (not held): the same slow pace to the floor, the last of it at the world's own: `t` the second film's clock; what of the fall is left */
    const FALL_LEFT = () => Math.max(0, (FALL_LAND - FALL_U0 - FALL55.ue) / FSLOW);
    /* (from her hips' landing the fall runs on at the world's own pace: up to it over a third of a second, where it was four times as fast from one frame to the next and threw her head) */
    const paceUp = (x) => { const W = 0.35, u = c01(x / W); return FSLOW * x + (1 - FSLOW) * (x < W ? W * (u * u * u - u * u * u * u / 2) : W / 2 + x - W); };
    function landAt(t, ry) {
      const P = cast.cheryl; if (!P || !P.acts || !P.acts[FALL_TAKE]) return; const L = FALL_LEFT(), u = t < L ? FALL55.ue + t * FSLOW : FALL_LAND - FALL_U0 + paceUp(t - L);
      P.faceCry = 1 - smo(c01((t - L + 0.1) / 0.45));
      fallPose(P, u, ry); if (t >= L && t < L + 0.6 && !FALL55.thud) { FALL55.thud = true; sfx55('u55thud', 0.95, 0); }
    }
    /* A BODY'S START AT A BLOW: back from the wall a hand's width and up again (the whole of them, a moment) */
    /* (undone before the next pose is laid: a bone a take does not move is not written again, and the bend stacked, a picture at a time, until she lay back in the air) */
    const JKS = []; function jerkOff() { for (const [b, q] of JKS) b.quaternion.copy(q); JKS.length = 0; }
    function jerk(P, t, times, k = 1) {
      if (!P || !P.group || !P.group.visible) return; let e = 0; for (const tb of times) { const d = t - tb; if (d >= 0 && d < 1.4) e = Math.max(e, smo(c01(d / 0.22)) * Math.exp(-Math.max(0, d - 0.22) * 3.4)); }
      /* (22 Dec 2026, tools/filmcheck: 7.5 cm in 0.09 s threw their heads 4 to 5 cm in one frame, a pop, not a start: 5 cm over a fifth of a second) */
      if (e < 1e-3) return; P.group.position.z -= 0.05 * e * k; for (const n of ['Spine', 'Spine01', 'Spine02']) { const b = slBone(P, n); if (b) { JKS.push([b, b.quaternion.clone()]); b.rotateX(-0.045 * e * k); } }
    }
    /* (R73, R81, R85, R86 and R89, 22 Dec 2026: "You can vary between wide shots, close ups, all kinds of framing, zoomed out shots, showing both characters from a distance etc. in a way
       that makes complete cinematic creative sense") THE MIRROR AS A SCENE, both of them in it:
         the room and the city beyond it, the two of them small at the glass; her face as she asks what to do;
         "Listen": FROM THE MIRROR ITSELF, the two of them looking into it, closing slowly in the quiet;
         three blows, three pictures: the frame's edge leaping off the wall; both of them starting back; the room from its high corner, the lamps dipping;
         "look at the mirror": past her at the glass, her own face in it; then from behind them both, slowly in between them at the glass as it shakes with nobody near it;
         her face; his; her heel and the case behind it; and HIS OWN EYES for the fall */
    const E6 = (e, y, n) => [R6.X(e), y, R6.Z(n)];
    /* where his eyes go as he reaches for her: never still, a little lower as she goes, and with her */
    const REACH = [0.07, -0.10, -0.04];      // (how far his eyes go with her as she goes; the second film begins where the first leaves them)
    const fallEye = (T0) => () => { const A = lungeEye(), u = Math.max(0, FT55 - T0), k = smo(c01(u / 0.75)); return [A[0] + REACH[0] * k, A[1] + REACH[1] * k, A[2] + REACH[2] * k]; };
    /* (as she steps back from the glass his eyes go with her, half as far as her head goes and no faster: they rode her living head, and were swung 40 degrees a second by the step) */
    const herBack = () => { const h = herMid(), g = headAt('cheryl', -0.1)(); return [0, 1, 2].map(i => g[i] + (h[i] - g[i]) * 0.45); };
    const herMid = () => { const h = headLive(cast.cheryl, [HER_TRIP.x, 1.4, HER_TRIP.z]), P = cast.cheryl, b = P && slBone(P, 'Hips'); if (!b) return h; b.updateWorldMatrix(true, false); b.getWorldPosition(_hlV); return [h[0] * 0.88 + _hlV.x * 0.12, h[1] * 0.88 + _hlV.y * 0.12, h[2] * 0.88 + _hlV.z * 0.12]; };
    /* her face and the arm he reaches for, both, for as long as it is to be caught; once he has it his eyes go up to her face again */
    /* (tools/filmcheck, 24 Dec 2026: as his hand has her the film goes from a quarter of the world's pace to all of it and her arm is snatched up, and his eyes were snatched with it, 44 degrees a second
       more from one frame to the next: from the answer on it is where her arm WAS that they leave, that place itself running down over a fifth of a second as the fall does (`v`: how fast it went)) */
    const ARMWAS = [0, 0, 0], ARMV = { t: null, p: [0, 0, 0], v: [0, 0, 0] };
    const herFall = () => { const h = herMid(), P = cast.cheryl, held = FALL55.res === true && FALL55.at !== null, b = P && slBone(P, 'RightForeArm'); if (!b) return h;
      if (!held) { b.updateWorldMatrix(true, false); b.getWorldPosition(_hlV); ARMWAS[0] = _hlV.x; ARMWAS[1] = _hlV.y; ARMWAS[2] = _hlV.z;
        if (ARMV.t !== FALL55.now) { const d = ARMV.t === null ? 0 : FALL55.now - ARMV.t; for (let i = 0; i < 3; i++) { ARMV.v[i] = d > 1e-4 && d < 0.1 ? (ARMWAS[i] - ARMV.p[i]) / d : 0; ARMV.p[i] = ARMWAS[i]; } ARMV.t = FALL55.now; } }
      const run = held ? FSLOW * 0.2 * (1 - Math.exp(-Math.max(0, FALL55.now - FALL55.at) / 0.2)) : 0;
      /* (on the film's own moment, `now`, never on FT55: the eased lens reads this 0.6 s to either side of the frame it draws, and read ahead of the answer his eyes had left her arm by a quarter in the
         very frame it came) */
      const k = 0.35 * (held ? 1 - smo(c01((FALL55.now - FALL55.at) / 0.6)) : 1); return [0, 1, 2].map(i => h[i] + (ARMWAS[i] + ARMV.v[i] * run - h[i]) * k); };
    /* (R37 and R76: where he stands beside her at the glass, a full metre from her) */
    const HIM6 = { x: R6.X(4.74), z: R6.Z(1.50) };
    function picMirror(T) {
      const MA = R6.mirror.at, MC = { x: MA[0], z: MA[2] }, SH = shotF, HS = STATION.hers.cheryl;
      Object.assign(FALL55, { res: null, at: null, off: null, thud: false, ue: 0.8, tl: null, T }); TRIPAT.x = HER_TRIP.x; TRIPAT.y = 1.1; TRIPAT.z = HER_TRIP.z;
      const ryG = toward(HER_GLASS, MC), ryZ = toward(HIM6, { x: MC.x - 0.2, z: MC.z }), /* (22 Dec 2026, tools/filmcheck: the film began with her at her place in play and him set down 26 cm from it, the two bodies in one another for its first half second, in the wide of the room: she is at the glass as the film opens, on its first cut) */
            HERW = [[HS.x, HS.z], [HER_GLASS.x, HER_GLASS.z]], hg0 = -9, hg1 = hg0 + walkSecs(HERW, 0.9);
      /* (somebody as the glass shows them: their face behind its plane, moved aside by dx, up by dy) */
      const inGlass = (who, dx = 0, dy = 0) => () => { const q = headAt(who, 0)(); return [q[0] + dx, q[1] + dy, 2 * MA[2] - q[2]]; };
      const c1 = T.ch55m7 + 3.0, pov = T.back - 0.42, heel = T.back + 0.30, blows = [T.b1, T.b2, T.b3];
      const hisF = headAt('zavier', 0);
      const keys = [].concat(
        /* (from behind them, at the height of a chest: the two of them at the glass, watched; it creeps in, so slowly it is felt before it is seen) */
        /* (24 Dec 2026, a blind judge: "neither of them stands in the glass": from here her face looks out of it, between the two of them) */ SH(0, c1, 'room', E6(5.00, 1.30, 3.84), E6(5.14, 1.22, 1.43), [67, 47], E6(4.97, 1.31, 3.66), E6(5.14, 1.23, 1.43), [66, 45], { focus: false, on: [0.2, c1 - 0.05], eyes: ['cheryl', 'zavier'], lift: 0.5, p: [null, E6(5.14, 1.10, 1.43), null, E6(5.14, 1.02, 1.43)] }),
        /* (24 Dec 2026: it stood behind her, and as her eyes went to the wall there was only her hair to see, for a second and a half of what she says: from the glass's side now; she asks him, and her eyes go to the wall on "my wall") */
        faceF(c1, T.zv55m5 - 0.15, 'toHer', 'cheryl', E6(4.66, 1.57, 0.84), [0.26, 0.32]),
        /* the glass's own view of them: it stands while he hushes her; and in the quiet, where nobody speaks, it begins to come nearer, and is still coming when the first blow falls */
        SH(T.zv55m5 - 0.15, T.b1 - 0.04, 'glass', E6(5.62, 1.52, 0.10), E6(5.36, 1.44, 1.5), [56, 54], E6(5.52, 1.50, 0.34), E6(5.37, 1.45, 1.5), [38, 44], { on: [T.zv55m5 + 3.2, T.b1 - 0.1], eyes: ['cheryl', 'zavier'], focus: false, p: [E6(5.50, 1.52, 0.10), hisF, E6(5.42, 1.51, 0.22), hisF] }),
        SH(T.b1 - 0.04, T.b2 - 0.04, 'edge', E6(5.36, 1.39, 1.02), E6(5.55, 1.46, 0.02), [54, 42], E6(5.40, 1.40, 0.88), E6(5.56, 1.46, 0.02), [51, 39], { focus: false }),
        heldF(T.b2 - 0.04, T.b3 - 0.04, 'start', E6(6.55, 1.38, 0.45), E6(5.41, 1.36, 1.41), [60, 41], { focus: false, eyes: ['cheryl', 'zavier'], lift: 0.8 }),      // (from beside the glass: from the window they stood on one line, her front over his arm, and read as pressed together a metre apart)
        SH(T.b3 - 0.04, T.ch55m1 - 0.12, 'high', E6(3.75, 2.42, 3.80), E6(5.32, 1.16, 1.15), [62, 46], E6(3.77, 2.41, 3.77), E6(5.32, 1.16, 1.15), [61.5, 45.6], { focus: false, p: [null, E6(5.30, 1.02, 1.15), null, E6(5.30, 1.025, 1.15)] }),
        /* SHE SAYS IT OUT OF THE GLASS (24 Dec 2026, a judge who did not know which was new: the mirror is "the same angled picture every time, held up to two seconds with nobody in it ... show the person and the glass together, up close"):
           her own face in it, near, and right beside it the side of the frame that shakes; it goes in on the two of them as she says it */
        SH(T.ch55m1 - 0.12, T.zv55m1 - 0.10, 'pastHer', E6(5.62, 1.47, 1.05), inGlass('cheryl', -0.30, -0.055), [28, 21], E6(5.60, 1.47, 0.98), inGlass('cheryl', -0.27, -0.045), [24, 17], { on: [T.ch55m1 + 0.35, T.ch55m1 + 2.3], focus: false, p: [E6(5.355, 1.47, 1.05), inGlass('cheryl', -0.07, -0.075), E6(5.365, 1.47, 0.98), inGlass('cheryl', -0.045, -0.06)] }),
        /* IN BETWEEN THE TWO OF THEM, to her face in the glass (24 Dec 2026: a lens that began near the glass and drew back until both stood in the picture was tried in its place; a judge who did not know which was new took this one on both screens, sure 5 and 4: "one clear move from the two of them in to her back and her face
           in the glass"; the other "backs off, which lets the fear out") */
        SH(T.zv55m1 - 0.10, T.ch55m5 - 0.12, 'between', E6(4.86, 1.50, 3.35), E6(5.76, 1.50, 0.02), [66, 34], E6(5.26, 1.50, 2.30), E6(5.82, 1.51, 0.02), [50, 27], { focus: false, p: [E6(5.30, 1.44, 3.85), E6(5.34, 1.42, 0.02), E6(5.29, 1.48, 2.75), E6(5.62, 1.50, 0.02)] }),
        /* THE NEAREST: in as she says nobody is touching it, there on "it's moving" */
        faceF(T.ch55m5 - 0.12, T.zv55m3 - 0.12, 'her', 'cheryl', E6(5.10, 1.45, 0.52), [0.32, 0.44], { on: [T.ch55m5 + 0.9, T.ch55m5 + 3.7], s: [0.48, 0.65], e: E6(5.17, 1.455, 0.61) }),
        faceF(T.zv55m3 - 0.12, pov, 'him', 'zavier', E6(5.45, 1.52, 0.75), [0.30, 0.42]),
        SH(pov, heel, 'back', ASK2(), herBack, [64, 54], ASK2(), herBack, [62, 52], {}),
        /* her heel, and what is behind it */
        heldF(heel, T.trip, 'heel', E6(6.45, 0.17, 1.42), E6(5.88, 0.20, 1.95), [60, 33], { focus: false }),
        /* and she goes: his eyes, reaching */
        [Object.assign(keyAt(T.trip, 'fall', fallEye(T.trip), herFall, { cut: true, fp: 62, fd: 54, flow: true }), { ease: 'lin' }),
         Object.assign(keyAt(T.trip + 0.9, 'fall', fallEye(T.trip), herFall, { fp: 56, fd: 48, flow: true }), { ease: 'lin' }),
         Object.assign(keyAt(T.end, 'fall', fallEye(T.trip), herFall, { fp: 56, fd: 48, flow: true }), { ease: 'lin' })]);
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), glass: () => [MA[0] - 0.2, 1.52, MA[2]], edge: () => [R6.X(5.4), 1.6, MA[2]], floor: () => [R6.X(5.5), 0.2, R6.Z(1.0)] };
      const LKH = [[-9, 'glass'], [T.ch55m7 + 0.4, 'zv'], [T.ch55m7 + 4.4, 'glass'], [T.ch55m7 + 5.7, 'zv'], [T.zv55m5 + 2.2, 'glass'], [T.b1, 'edge'], [T.ch55m1 + 0.2, 'zv'], [T.ch55m1 + 1.5, 'edge'], [T.ch55m5 + 1.6, 'edge'], [T.zv55m3 + 0.9, 'zv'], [T.zv55m3 + 2.1, 'glass']];
      const LKZ = [[-9, 'ch'], [T.ch55m7 + 2.4, 'floor'], [T.ch55m7 + 3.6, 'ch'], [T.zv55m5 + 1.2, 'glass'], [T.ch55m1 + 0.4, 'ch'], [T.ch55m1 + 1.6, 'glass'], [T.zv55m3 - 0.1, 'ch']];
      keys.blows = blows.map(b => [b, 1]);
      FRAMED.add('mirror');      // (directed as frameFace reads it: each face by its size and its eyes)
      return stubFilm('mirror', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t; const C = cast.cheryl, Z = cast.zavier, out = t < pov;
        /* (M8) her room's air; his room's music giving way to the room's turn (THE EXCHANGE's low, struck layer) as the blows begin: the night's motif heard first here */
        /* (23 Dec 2026, R125's audit: that struck layer became his whispered chant at R28, and this film went on asking for it: he whispered under his own four lines, before anything had taken him, and the
           room's music lay at 0.3 for half a minute, about -29 dBFS. The room's music stays now, the exchange's rising layer coming in under it with the blows) */
        { const kk = smo(c01((t - T.b1) / 1.4)); bedsFilm({ ac: 0.4, city: 0.1, room: 1 - 0.25 * kk, rise: 0.4 * kk, herb: 0.42 * kk * airRest('mirror', 'cheryl', T, t) }); }
        WORLD.doorOpen(9, 916, 0);
        const said = (n, a = 0.25, b = 0.2) => Number.isFinite(T[n]) && t >= T[n] - a && t < T[n] + (SECS[n] || 2.5) - b;
        if (t < hg1) walkP(C, HERW, hg0, hg1, t, ryG, HS.ry);
        else if (t < T.back) standF(C, HER_GLASS.x, HER_GLASS.z, ryG, t, said('ch55m7') && t < c1 ? TAKES.cheryl.talk : null);
        else if (t < T.trip) backAt(t - T.back, ryG, t);
        else fallAt(t - T.trip, ryG, t);
        if (t < T.trip) fallBlur(0, 0.2); else if (FALL55.res === true && FALL55.at !== null) fallBlur(t - FALL55.at < 0.45 ? 0.8 : 0, 0.5); else fallBlur(1, 0.12);
        if (C) C.force = 0;
        if (out) { standF(Z, HIM6.x, HIM6.z, ryZ, t + 1.7); if (Z) Z.force = 0; if (t < T.back) jerk(C, t, blows, 1); jerk(Z, t, blows, 0.55);
          if (t < T.back) eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t); }
        else { hideF(Z); F1.eyesOn = null; for (const P of [C, Z]) if (P) P.faceGaze = null; }
        let kk = 0; for (const tb of blows) if (t >= tb) kk = Math.max(kk, Math.exp(-(t - tb) * 3.2));
        const omen = c01((t - T.b1 + 1.6) / 0.25) * (1 - c01((t - T.b1 + 0.78) / 0.2));      // (24 Dec 2026: THE FIRST SIGN, a second and a half before the first blow: the frame ticks on its hooks and the lamp falters, and then nothing moves at all until it strikes)
        WORLD.mirrorAt('r916', Math.max(kk * 1.25, 0.09 * omen, t >= T.b3 ? 0.45 : 0), t, -1, 0);
        { const d = t - T.b3, d0 = t - T.b1 + 1.55, dip = d >= 0 && d < 1.6 ? 1 - 0.72 * Math.exp(-d * 2.6) * (0.6 + 0.4 * Math.sin(d * 46)) : d0 >= 0 && d0 < 0.9 ? 1 - 0.36 * Math.exp(-d0 * 3.4) * (0.55 + 0.45 * Math.sin(d0 * 41)) : 1; if (Math.abs(dip - (F1.dip6 || 1)) > 0.01) { F1.dip6 = dip; WORLD.light('r916Lamp', dip >= 0.995 ? null : dip); } }
      }, (t) => { flinch(t, blows, t < T.b2 ? 1 : t < T.b3 ? 0.85 : 1.15); if (t >= T.trip) { if (cast.cheryl) tripMark(cast.cheryl); /* (where her arm is once she has been set down on the floor: it was read before, and the ring stood up to 18 cm off her arm late in the fall) */ leanTo(t); const k = smo(c01((t - T.trip) / 0.7)); camera.rotation.z += -0.055 * k * (FALL55.res === true && FALL55.at !== null ? 1 - smo(c01((t - FALL55.at) / 0.5)) : 1); }
        if (t >= pov) herEyes(t, []); }, () => { if (kit && kit.smear && blur55) { blur55 = 0; kit.smear(0, { secs: 0.3, cine: true }); } hideF(cast.zavier); F1.eyesOn = null; F1.dip6 = 1; WORLD.light('r916Lamp', null); for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
    }
    /* THE SECOND: held, she is on her feet again and shaking, the two of them over her case; not held, the floor's own view of her coming down onto it, still slow, and the thud; his face over
       her as she would see it. The blows find a rhythm: the glass, closing in; then, AS THE FEELING COMES, his face from inside the glass, closing and closing; and hers, seeing it */
    function picMirrorB(T, missed) {
      const MA = R6.mirror.at, ASK = ASKEYE(), SH = shotF, HB = HER_BACK, ryG = toward(HER_GLASS, { x: MA[0], z: MA[2] }), ryHim = toward(HER_TRIP, HIM6), ryZG = toward(HIM6, { x: MA[0] - 0.2, z: MA[2] }), ryZH = toward(HIM6, HER_TRIP);
      const herF = headAt('cheryl', -0.04), herLive = () => headLive(cast.cheryl, [HER_TRIP.x, 0.4, HER_TRIP.z]);
      const keys = [];
      if (missed) { const E0 = ASK2(), L0 = FALL_LEFT();
        const kneel = [ASK[0] + 0.10, 0.98, ASK[2] - 0.42];
        keys.push(...SH(0, T.ch55m3 - 0.25, 'land', E6(4.02, 0.24, 3.42), E6(5.10, 0.52, 2.45), [58, 42], E6(4.06, 0.20, 3.40), E6(5.00, 0.24, 2.72), [54, 39], { focus: false }),
                  ...SH(T.ch55m3 - 0.25, T.zv55m4 - 0.15, 'down', kneel, herLive, [52, 42], [kneel[0], kneel[1] - 0.06, kneel[2] - 0.04], herLive, [48, 38], {}),
                  ...SH(T.zv55m4 - 0.15, T.rhythm - 0.05, 'up', E6(5.30, 0.30, 3.18), headAt('zavier', -0.12), [39, 29], E6(5.27, 0.33, 3.10), headAt('zavier', -0.10), [37, 28], { lift: 0.6 }));   // (from the floor beside her head: nothing of her across it)
      } else {
        const cH = T.ch55m2 + 1.15;
        keys.push(keyAt(0, 'fall', () => { const A = LEAN(1); return [A[0] + REACH[0], A[1] + REACH[1], A[2] + REACH[2]]; }, herMid, { cut: true, fp: 56, fd: 48 }), keyAt(cH - 0.01, 'fall', () => { const A = lungeEye(); return [A[0], A[1] - 0.02, A[2]]; }, herMid, { fp: 52, fd: 43 }),
                  ...SH(cH, T.zv55m6 - 0.15, 'two', E6(3.45, 1.40, 3.50), E6(5.50, 1.31, 1.31), [38, 29], E6(3.52, 1.39, 3.42), E6(5.50, 1.31, 1.31), [37.5, 28.5], { focus: false, p: [E6(1.75, 1.40, 3.15), E6(4.49, 1.50, 1.93), E6(1.82, 1.40, 3.11), E6(4.49, 1.50, 1.93)] }),      // (no picture of the two of them has the bed in it, R76, R110: the glass between them, or on a phone the window behind)
                  ...faceF(T.zv55m6 - 0.15, T.ch55m6 - 0.15, 'him', 'zavier', E6(5.74, 1.47, 1.10), [0.28, 0.35]),
                  ...SH(T.ch55m6 - 0.15, T.rhythm - 0.05, 'her', E6(4.72, 1.55, 0.92), herF, [36, 27], E6(4.80, 1.55, 0.97), herF, [32, 24], {}));
      }
      const say = T.ch55m4 + 3.9;
      keys.push(...SH(T.rhythm - 0.05, T.close - 0.05, 'glass6', E6(6.63, 1.50, 1.92), E6(5.85, 1.50, 0.02), [55, 41], E6(6.50, 1.51, 1.60), E6(5.66, 1.47, 0.02), [43, 31], { on: [T.rhythm + 0.3, T.close - 0.15], focus: false }),      // (as the blows find their beat the lens goes in, off her, to him in the glass: the next picture is his face from inside it)
                /* "I felt that familiar sensation": his face, from where the thing is. It lets him stand there and feel it; as he knows it for what it is it begins to come, six seconds without a stop, and has him
                   on the last word: the nearest picture of the night so far */
                ...faceF(T.close - 0.05, T.face - 0.05, 'feel', 'zavier', E6(5.72, 1.58, 0.10), [0.24, 0.34], { on: [T.zv55m2 + 2.6, T.zv55m2 + 8.7], s: [0.51, 0.70], e: E6(5.44, 1.59, 0.66) }),
                ...faceF(T.face - 0.05, say, 'her', 'cheryl', E6(4.18, 1.61, 1.81), [0.30, 0.40], { on: [T.ch55m4 + 0.9, T.ch55m4 + 3.7], s: [0.39, 0.52], e: E6(4.28, 1.60, 1.81) }, { pe: [E6(4.22, 1.61, 1.49), E6(4.30, 1.60, 1.53)] }),
                Object.assign(keyAt(say, 'ask', ASK, herF, { cut: true, fp: 58, fd: 48 }), {}),
                /* (22 Dec 2026, every film's lens stepped through and read: here his eyes swung 145 degrees off her face to the glass in the film's last second, and as the question
                   opened they swung back to her (c_play.js decTick). They stay on her: the question is asked to her face) */
                keyAt(T.end - 2.4, 'ask', ASK, herF, { fp: 58, fd: 48 }),
                keyAt(T.end, 'ask', ASK, herF, { fp: 72, fd: 72 }));
      const PT = { ch: missed ? () => [R6.X(4.97), 0.25, R6.Z(2.88)] : headAt('cheryl'), chS: headAt('cheryl'), zv: headAt('zavier'), glass: () => [MA[0] - 0.2, 1.52, MA[2]], case: () => [R6.X(6.0), 0.2, R6.Z(2.1)], deep: () => [R6.X(5.7), 1.60, R6.Z(-0.6)] };
      const LKH = [[-9, 'zv'], [(T.ch55m2 || 0) + 1.4, 'case'], [(T.ch55m2 || 0) + 2.8, 'zv'], [T.rhythm + 0.2, 'glass'], [T.face - 0.8, 'zv']];
      const LKZ = [[-9, 'ch'], [T.rhythm - 0.1, 'glass'], [T.close + 0.3, 'deep']];
      FRAMED.add('mirrorB');      // (directed as frameFace reads it: each face by its size and its eyes)
      return stubFilm('mirrorB', keys, [[0, 'LAMPS']], (t) => {
        FT55 = t; const C = cast.cheryl, Z = cast.zavier, inn = t >= say || (!missed && t < T.ch55m2 + 1.15) || (missed && t >= T.ch55m3 - 0.25 && t < T.zv55m4 - 0.15);
        /* (M8, and the case's "familiar sensation": the room's struck layer thinning as the high white pad comes in under his thought) */
        /* (23 Dec 2026, R125's audit: as the film before it: no whisper; the room's music and the rising layer hold until the mirror's own music comes in with the rhythm) */
        { const kk = smo(c01((t - T.close) / 3)), mm = 1 - smo(c01((t - T.rhythm + 0.4) / 1.8)); bedsFilm({ ac: 0.4 * (1 - 0.6 * kk), city: 0.1 * (1 - kk), room: 0.75 * mm, rise: 0.4 * mm, xhigh: 0.55 * kk, herb: 0.42 * airRest('mirrorB', 'cheryl', T, t) }); }
        WORLD.doorOpen(9, 916, 0);
        const said = (n) => Number.isFinite(T[n]) && t >= T[n] - 0.25 && t < T[n] + (SECS[n] || 2.5) - 0.2, there = t < T.rhythm - 0.05;                        // (on the picture's own cut: she was put to her new place a frame or two after it, and slid there)
        fallBlur(missed ? (t < FALL_LEFT() + 0.16 ? 1 : 0) : (t < 0.4 ? 0.6 : 0), missed ? 0.55 : 0.6);
        if (missed && there) landAt(t, ryG);
        /* (held: she is still coming up as this film takes over, on the very next frame of the same picture, and turns from his hand to his face as she finds her feet) */
        else if (there) { const T1 = FALL55.T, d1 = T1 && FALL55.res === true && FALL55.at !== null ? T1.end + t - FALL55.at : LIFTS, ryA = toward(HER_TRIP, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z }), tH = angDiff(ryA, ryHim), tn = tH * smo(c01((t - 0.1) / 1.2));
          if (d1 < LIFTS) { fallAt(T1.end - T1.trip + t, ryG, T1.end + t); C.group.rotation.y += tn; }
          else turnF(C, [HER_TRIP.x, HER_TRIP.z], null, ryA, ryA + tH, 0.1, 1.2, t, t < T.ch55m2 + 1.15 ? d1 : t, t >= T.ch55m2 + 1.15 && t < T.zv55m6 - 0.15 ? 'Shaken' : null); }
        else turnF(C, [HB.x, HB.z], null, toward(HB, { x: MA[0], z: MA[2] }), HER_ASK.ry, T.face - 0.7, 0.9, t, t);
        if (C) C.force = 0;
        if (inn) { hideF(Z); F1.eyesOn = null; for (const P of [C, Z]) if (P) P.faceGaze = null; }
        else { standF(Z, HIM6.x, HIM6.z, there ? ryZH : ryZG, t + 1.7); if (Z) Z.force = 0; if (!(missed && there)) eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t); }
        /* the rhythm: one side of the mirror shaking (as he faces it, its left) */
        let kk = 0.45; if (t >= T.rhythm) kk = Math.max(kk, 0.6 + 0.45 * Math.max(0, Math.sin((t - T.rhythm) * Math.PI * 1.4)));
        WORLD.mirrorAt('r916', kk, t, -1, 0);
      }, (t) => { if (missed && t < T.ch55m3 - 0.25) { const d = t - FALL_LEFT(); if (d >= 0 && d < 0.9) { const e = Math.exp(-d * 5) * smo(c01(d / 0.12)); camera.rotation.z += 0.02 * e * Math.sin(d * 18); pitch.rotation.x += 0.015 * e * Math.sin(d * 15); } }      // (the floor's jolt: it threw the look 45 degrees a second in one frame)
        if ((missed && t >= T.ch55m3 - 0.25 && t < T.zv55m4 - 0.15) || t >= say || (!missed && t < T.ch55m2 + 1.15)) herEyes(t, [['ch55m2', T.ch55m2], ['ch55m3', T.ch55m3], ['ch55m4', T.ch55m4]]); },
        () => { hideF(cast.zavier); F1.eyesOn = null; for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } });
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
    /* (R73, R81, R85, R86 and R89, 22 Dec 2026) THE ENDINGS AS FILMED SCENES, both of them in the picture. What is his to play stays in his own eyes: the glass at every round, DON'T MOVE,
       the catch, the door. Everything between is seen from outside: them talking, over a shoulder or in one face, the size closing as it matters more; him alone in the room, small; and THE
       EXCHANGE, each time the voice that is not his answers, FROM INSIDE THE GLASS, nearer each round: "My mouth would speak, then there would be a pause, then I would answer again."
       Then the corridor, the desk and the new room with the two of them walking through them, and the last picture on a wall, or a window, with nobody knocking */
    function endPic(k, T, L) {
      const MA = R6.mirror.at, R12 = WORLD.ROOMS.r1203, LX = LOB.x, LZ = LOB.z, LBZ = WORLD.place.LB.z0, P = !!(L && L.has && L.has('P')), X = !!(L && L.has && L.has('X')), isB = k === 'B', SH = shotF;
      const dz6 = FL9.z + doorZ(B916), dz4 = FL9.z + doorZ(B914), ASK = ASKEYE(), HB = HER_BACK, ryHB = HER_ASK.ry, hisF = headAt('zavier', -0.04);
      const MID = [MA[0], 1.38, R6.Z(0.14)];
      const HOLD = [[R6.X(5.37), 2.11, R6.Z(0.02)], [R6.X(6.33), 2.11, R6.Z(0.02)], [R6.X(5.37), 0.99, R6.Z(0.02)], [R6.X(6.33), 0.99, R6.Z(0.02)], [R6.X(5.27), 0.76, R6.Z(0.5)], [R6.X(6.43), 0.76, R6.Z(0.5)]];
      const BDOOR = [R6.X(1.45), EYE, R6.Z(3.05)], NEAR = [R6.X(5.05), EYE, R6.Z(1.55)], OWN = isB ? BDOOR : ASK, OWN2 = isB ? NEAR : ASK;
      const DOORPT = [R6.X(0.0), 1.35, dz6];
      /* the ways: hers and his out of the room; his across it (B) */
      /* (R118: down the entry's middle and round the wardrobe's corner, ENTRY6; the corridor's point is OUTC, the sill's OUTS) */
      const OUTS = [R6.X(0.4), dz6], OUTC = [FL9.x - 0.42, dz6 + 0.06];
      const OUT = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], ENTRY6.wait, OUTS, OUTC];
      /* (24 Dec 2026, a blind judge of the corridor: he "loses his black hair in a black door"; and of the wide ones, "the two stand square on like mannequins") HE COMES OUT AND STEPS ASIDE OF HER DOORWAY, to its lamp's side: the lit wall is behind
         him, never the black of the open room; and in A she waits across from him on the door's other side, a step toward the lift: each a quarter turned to the lens, 1.4 m from face to face */
      const ASIDE = k === 'A' || k === 'D', HCX = ASIDE ? 0.56 : 0.42, HCZ = ASIDE ? dz6 - 0.36 : dz6;
      const HOUT = [[ASK[0], ASK[2]], ...ZARC6A, [R6.X(1.1), R6.Z(2.86)], [R6.X(0.35), dz6], ...(ASIDE ? [[FL9.x + 0.86, dz6 - 0.08]] : []), [FL9.x + HCX, HCZ]], ryOut = toward({ x: ASK[0], z: ASK[2] }, { x: ZARC6A[0][0], z: ZARC6A[0][1] });
      const ryAtDoor = toward({ x: R6.X(0.4), z: dz6 }, { x: R6.X(1.5), z: R6.Z(3.05) }), ryZG = toward({ x: OWN[0], z: OWN[2] }, { x: MA[0] - 0.2, z: MA[2] }), ryZH = toward(HIM6, HB);
      const keys = [], POVS = [], isPov = (t) => { for (const [a, b] of POVS) if (t >= a && t < b) return true; return false; };
      const shot = (...a) => { const q = SH(...a); keys.push(...q); return q; };
      FRAMED.add('end' + k);      // (directed as frameFace reads it: each face by its size and its eyes)
      /* (B and C, by the form: one face by its size; a picture that stands; one that creeps, evenly, all through) */
      const sees = (...a) => { keys.push(...faceF(...a)); }, rests = (...a) => { keys.push(...heldF(...a)); }, creeps = (t0, t1, name, e0, a0, f0, e1, a1, f1, o = {}) => { keys.push(...shotF(t0, t1, name, e0, a0, f0, e1, a1, f1, Object.assign({ go: 1, tight: [1, 1], focus: false }, o))); };
      /* THE TALK BEFORE THE GLASS, from ONE side of the line between the two of them, the room's: he looks to the left of his picture and she to the right of hers, as they stand in the wide one (his was taken from across that line: both of
         them looked the same way). Whoever speaks alone: he with the glass beside him, the whole of it on a desktop; she against the city */
      /* (R37, R76, R110, 24 Dec 2026: a blind judge took the two of them, face to face with the made bed and its warm lamp between them, for more than friends) SO, IN B AND C: he stands by the glass, she where she was, 1.45 m from him, each turned
         a little to the thing they talk of; afterwards (C) she has stepped back from him, 1.4 m. NO PICTURE OF THE TWO OF THEM IN HER ROOM HAS THE BED IN IT, or it is a corner at an edge: a desktop's has the glass between them, a phone's, taken from
         beside the bed's head over the top of it, the window. Counted by rays, not by eye: scratch plan.py, the bed's share of each picture */
      const HIM1 = E6(5.30, 1.60, 2.30), HER1 = E6(4.54, 1.60, 1.62), HIMO = E6(5.45, 1.60, 2.05);
      const HT6 = isB || k === 'C' ? { x: R6.X(4.92), z: R6.Z(0.82) } : HIM6, HA6 = k === 'C' ? { x: R6.X(5.36), z: R6.Z(2.92) } : HB, GL6 = { x: MA[0], z: MA[2] };
      const ryT0 = toward(HT6, HB), ryH0 = toward(HB, HT6), ryTZ = ryT0 + angTo(ryT0, toward(HT6, GL6)) * 0.22, ryTH = ryH0 + angTo(ryH0, toward(HB, GL6)) * 0.45, ryTG = toward(HT6, { x: MA[0] - 0.2, z: MA[2] });
      const OW6 = { x: OWN[0], z: OWN[2] }, ryA0 = toward(OW6, HA6), ryA1 = toward(HA6, OW6), ryAZ = ryA0 + angTo(ryA0, toward(OW6, GL6)) * 0.18, ryAH = ryA1 + angTo(ryA1, toward(HA6, GL6)) * 0.55;      // (and so they stand after it)
      const twoT = (t0, t1) => creeps(t0, t1, 'two', E6(3.60, 1.40, 3.60), E6(5.59, 1.36, 1.35), [58, 30.5], E6(3.66, 1.40, 3.53), E6(5.59, 1.36, 1.35), [58, 30], { p: [E6(2.62, 1.95, 0.34), E6(5.41, 1.53, 1.44), E6(2.68, 1.93, 0.365), E6(5.41, 1.53, 1.44)] });
      /* R37, R76, R110 (24 Dec 2026, a blind judge of ending A at 156 s: "his profile lies over her nose and mouth, which reads as a kiss"). IN ENDINGS A AND D A FACE IS IN THE PICTURE ALONE, OR THE TWO OF THEM STAND WELL APART IN IT: the lens of
         every single stands on the way between them, nearer the one who is not seen, never behind his shoulder or hers; no face over the other's, touching it, or nearer to it than a third of a face, on a phone and on a desktop. Measured on every
         frame, never by eye: tools/lens/faces.py on tools/lens/track.mjs's own record */
      const WD = (deg) => 2 * Math.atan(Math.tan(deg * Math.PI / 360) * 0.462 / Math.min(0.591, Math.max(0.462, camera.aspect))) * 180 / Math.PI;      // (a phone's wide picture as wide on a page of 384 x 650 as on one of 390 x 844: the people in it larger there, no half lamp or half sign let in at its sides)
      const dir = k === 'A' || k === 'D';      // (A and D directed: 24 Dec 2026, five points of a judge who did not know whose the pictures were: room on the side he looks to, both his eyes in to the end of every push; him and the glass together, close; each picture of him nearer as the voice takes him, the largest where it matters most; the high one from behind him kept, its creep felt; the talk's sizes by what is said)
      /* his own eyes on the glass from t0 to t1, the whole of it held on every screen */
      const held = (t, eye, o = {}) => keyAt(t, 'held', eye, MID, Object.assign(eye === BDOOR ? { fp: 26, fd: 20, hold: HOLD, back: 0.05 } : { fp: 62, fd: 48, hold: HOLD, back: 0.6, fmax: 80 }, o));      // (24 Dec 2026: two moments of A needed 76.3 and 77.6 on a phone, past the 76 a key is allowed, and were left at 62, the frame cut at both sides)
      /* ---------------------------------------------------------------- BEFORE IT COMES: the two of them at her mirror */
      let her0 = 0, her1 = 0, door0 = -1, door1 = -1, zw = null;
      /* (R87, measured 22 Dec 2026, tools/lab/doorclip.py: in A and D she walked into the leaf as it swung, a quarter open) SHE GOES TO THE DOOR, stands 1.3 m in while it opens past her, and
         then goes through it: `tIn` she is there, `tGo` it is open. (22 Dec 2026, every shot looked at: the corridor stood empty for a second and a half before she came into it, and on a phone she
         came in at the picture's very edge.) `t0` is the CUT to her leaving, and it finds her already on her way, as a film's cut does; the corridor is cut to as she reaches the door's sill
         (`shut0`) and held until it has shut behind her (`shut1`) */
      /* (build 158, seen in build 156's phone pictures of every moment she is in her room's entry: SHE STOOD AT HER DOOR FOR OVER A SECOND, her arms held out from her sides, seen from
         behind down the length of the room, while the door opened by itself in front of her. SHE NO LONGER STOPS, AND THE DOOR IS OPENED ON THE OTHER SIDE OF A CUT: her way out is ONE
         walk (OUTW), the door swings in the 0.9 s before she reaches the place 1.3 m in (`tIn`, by the walk's own profile: its cruise begins 0.275 s into the way's length over its
         pace), so its leaf has gone past before she is in its way (tools/filmcheck's door and skin tests hold that); and the picture goes out to the corridor a fifth of a second
         before the door moves (`shut0`), where a door opening inward is simply someone coming out) */
      /* (and where she waits in the corridor, SC: across it from her own door in A, where the film finds her afterwards; in D further along, where she comes to later. In A HER WAY OUT
         ENDS THERE, turned to her door (it ended a hand's width short of it, facing along the corridor), and SHE STOPS FRIGHTENED, in her own Shaken take, as she stands there for
         the rest of the ending: build 158's phone pictures of the corridor found her standing square to the lens for a second with her arms held out from her sides, her rest pose) */
      const SC = k === 'D' ? { x: FL9.x - 0.35, z: dz6 + 1.45 } : { x: FL9.x - 0.62, z: dz6 + 0.70 };
      const INW = [OUT[1], ENTRY6.wait], OUTW = [OUT[1], ENTRY6.wait, OUTS, ...(k === 'A' ? [[FL9.x + 0.66, dz6 + 0.10], [SC.x, SC.z]] : [OUTC])]; let tIn = 0, tGo = 0, cutGo = 0, shut0 = 0, shut1 = 0;
      const VOUT = k === 'A' ? 1.3 : VHER;      // (R207: in A she is sent out of the room by a man who is frightened, and goes; in D she is only told good night)
      const herOut = (t0) => { cutGo = t0; her0 = t0 - 0.5; tIn = her0 + lenPts(INW) / VOUT + 0.275; tGo = tIn; her1 = her0 + walkSecs(OUTW, VOUT); door0 = tIn - (k === 'D' ? 0.5 : 0.62); door1 = her1 + 0.1; shut0 = door0 - 0.2; shut1 = her1 + 1.1; };
      /* (build 158: the picture comes out here BEFORE her door opens, so a phone's narrow picture begins on the door itself, which stood at its very right edge, and goes with
         her as she comes out and crosses to the far wall) */
      /* (a phone's aim, a function of the film's clock: ON HER DOOR until she is nearly through it, then WITH HER, a little ahead of her while she walks, to where she stops. Two
         fixed aims eased from one to the other left the door before she was out of it, and she came into the picture at its edge and stopped at its other edge: build 158's first
         phone pictures) */
      const SHUTP = () => { const t = FT55, w = walkProf(t, her0, her1), h = alongPts(OUTW, w.u), kk = smo(c01((t - tIn - 0.35) / 0.8)); return [lp(FL9.x + 0.80, h[0] - 0.12 * w.v, kk), lp(1.22, 1.24, kk), lp(dz6 + 0.05, h[1], kk)]; };
      const shuts = (t0, t1) => shot(t0, t1, 'shut', [FL9.x - 0.66, 1.42, dz6 + 2.7], [FL9.x + 0.12, 1.40, dz6 + 0.05], [52, 40], [FL9.x - 0.64, 1.42, dz6 + 2.45], [FL9.x + 0.10, 1.41, dz6 + 0.05], [50, 38], { focus: false, p: [null, SHUTP, null, SHUTP] });
      const two6 = (t0, t1, o) => shot(t0, t1, 'two', E6(2.62, 1.92, 1.80), E6(5.20, 1.36, 1.60), [o ? o.f[0] : 56, 43], E6(2.70, 1.90, 1.80), E6(5.20, 1.36, 1.60), [o ? o.f[1] : 55, 42], { focus: false, p: o ? o.p : [E6(2.62, 1.95, 1.80), E6(5.20, 1.33, 1.78), E6(2.68, 1.93, 1.80), E6(5.20, 1.33, 1.78)] });      // (A, D: over the bed from above, the city between the two of them, a desktop's with the glass at the side: the made bed stood in it, its lamp lit)
      /* down the length of the room at whoever is leaving it */
      const leaves = (t0, t1) => shot(t0, t1, 'goes', E6(6.42, 1.34, 2.72), E6(3.0, 1.12, 2.86), [62, 36], E6(6.36, 1.36, 2.70), E6(2.2, 1.12, 2.98), [58, 34], { focus: false });      // (she alone in it, on every screen: with him in it the bed stood between the two of them in the middle of the picture, R37)
      /* (A, D: each of them alone, the two looking opposite ways. A phone from the room's side of them, as the picture of the two that begins it: behind him the lamp, whole in the first of them and out of the nearer ones; behind her the city. A desktop's wide one from the glass's side of them: from the room's side
         the mirror stood in his picture's edge, and half of her in it) */
      const his6 = (t0, t1, s, m) => sees(t0, t1, 'toHim', 'zavier', E6(6.05, 1.56, 1.45), s, m, k === 'D' ? { pe: [s[0] > 0.27 ? E6(5.92, 1.56, 1.76) : E6(6.35, 1.56, 1.80)], side: [-0.02, null], high: [0.39, null] } : { pe: [s[0] > 0.27 ? E6(5.39, 1.58, 2.34) : E6(5.22, 1.55, 2.92)], side: [s[0] > 0.27 ? 0.05 : 0.11, null] }),
        hers6 = (t0, t1, s, m) => sees(t0, t1, 'toHer', 'cheryl', E6(5.26, 1.56, 0.86), s, m, k === 'D' ? { pe: [E6(5.31, 1.56, 1.22)], side: [-0.02, null], high: [0.345, null] } : { pe: [E6(4.16, 1.58, 1.98)], side: [-0.06, null] });
      /* SOMETHING COMES UP BEHIND HIM: from the room's far corner (0), where the bed's corner is off his feet, to his shoulder, the whole glass beyond it (1), nearer every time the film comes back to it; and only when it has gone quiet does it draw
         away again. (A phone's aim: the lamp by the bed whole in its picture, or out of it; a desktop's: the top of the glass under the picture's edge) */
      /* (25 Dec 2026: from his left the glass showed the city and nobody, he before it: his own image hangs behind his own head from where one stands straight behind him. `was`: the lens as it stood, while he is only on his way to it) */
      const behindAt = (u, was) => was ? [E6(lp(3.40, 3.65, u), lp(2.44, 1.72, u), lp(3.98, 2.55, u)), E6(5.30, onBend([[0, 1.04], [0.45, 1.27], [1, 1.46]], u), 1.0), [lp(52, 50, u), lp(48, 38, u)], E6(onBend(camera.aspect > 0.53 ? [[0, 5.16], [0.45, 5.15], [0.62, 5.05], [0.7199, 5.05], [0.72, 5.55], [0.85, 5.45], [1, 5.33]] : [[0, 5.18], [0.45, 5.40], [0.62, 5.36], [0.85, 5.33], [1, 5.26]], u), lp(1.08, 1.38, u), 1.0)]
        : [E6(lp(3.45, 4.32, u), lp(2.44, 1.72, u), lp(3.98, 2.55, u)), E6(5.30, onBend([[0, 1.04], [0.45, 1.27], [1, 1.50]], u), 1.0), [lp(52, 50, u), lp(48, 38, u)], E6(onBend(camera.aspect > 0.53 ? [[0, 5.20], [0.45, 5.22], [0.62, 5.16], [0.7199, 5.16], [0.72, 5.45], [0.85, 5.38], [1, 5.30]] : [[0, 5.17], [0.45, 5.40], [0.62, 5.335], [0.72, 5.29], [1, 5.27]], u), lp(1.08, 1.38, u), 1.0)];
      const behind = (t0, t1, u0, u1, on, was) => { const a = behindAt(u0, was), b = behindAt(u1, was); shot(t0, t1, 'alone', a[0], a[1], a[2], b[0], b[1], b[2], Object.assign({ focus: false, p: [null, a[3], null, b[3]] }, on ? { on } : { go: 1 })); };
      if (k === 'A') {
        const h1 = P ? T.ch55a9 : T.ch55a1, z2 = P ? T.zv55a9 : T.zv55a1;
        two6(0, T.zv55a0 + 2.7); his6(T.zv55a0 + 2.7, h1 - 0.15, [0.24, 0.35]); hers6(h1 - 0.15, z2 - 0.15, [0.28, 0.38]); his6(z2 - 0.15, T.ch55a2 - 0.15, [0.28, 0.39], { on: [z2 + 1.6, z2 + 3.8], s: [0.33, 0.47] }); hers6(T.ch55a2 - 0.15, T.ch55a2 + (P ? 1.7 : 1.5), [0.32, 0.44]);      // (in on "I've felt this before")
        her0 = T.ch55a2 + 1.2;
        /* (R115 and tools/filmcheck, 22 Dec 2026: he followed her 0.6 s behind and stopped 0.29 m from where she stood waiting for the door, the two bodies in one another; the check
           never ran an ending with the ledger's P. He sets off 1.6 s after her and stops 1.3 m short of her) */
        if (P) { const HD = [[HIM6.x, HIM6.z], ...ZARC6, [R6.X(2.45), R6.Z(2.70)]]; zw = [HD, her0 + 2.9, T.door + 1.5]; her1 = T.door + 0.75 + walkSecs(OUTW.slice(1), VOUT); door0 = T.door - 0.05; door1 = T.door + 3.5;
          /* (he sees her to the door. Down the room at both their backs his arm lay over hers for a second (R37): so it leaves her as he sets off, and it is he who is seen coming after her, the window behind him, "you shout for me" heard on his face; then his own eyes) */
          leaves(T.ch55a2 + 1.7, her0 + 3.1); creeps(her0 + 3.1, T.door - 1.2, 'sends', E6(1.68, 1.72, 2.66), goWith('zavier', 1.50, 0, 0, E6(4.0, 1.5, 2.3)), [42, 30], E6(1.68, 1.72, 2.66), goWith('zavier', 1.50, 0, 0, E6(4.0, 1.5, 2.3)), [42, 30], { eyes: ['zavier'] }); POVS.push([T.door - 1.2, T.door + 2.4]);      // (R93: she goes out at her own pace, 1.6 m/s before; his eyes stay on the door until she is through it; and he is on his way back as the picture leaves them, so a phone's narrow one does not stand empty)
          /* (build 158: his eyes' shot stands WHERE HE STOPS, the last point of his way. It read `HD[2]`, which was that point until build 156 gave his way two more to go round the
             bed's corner by: the shot was then taken from two metres behind him, a slip seen in build 156's own phone pictures) */
          { const hz = HD[HD.length - 1];
            keys.push(keyAt(T.door - 1.2, 'door', [hz[0], EYE, hz[1]], DOORPT, { cut: true, fp: 60, fd: 50 }), keyAt(T.door + 2.39, 'door', [hz[0] - 0.12, EYE, hz[1] + 0.02], DOORPT, { fp: 54, fd: 45 })); }
          behind(T.door + 2.4, T.link - 0.05, 0, 0.45, null, true); }
        else { herOut(T.ch55a2 + 1.5);
          leaves(T.ch55a2 + 1.5, shut0); shuts(shut0, shut1); behind(shut1, T.link - 0.05, 0, 0.45, [T.zv55a2 - 0.3, T.link - 0.06], true); }      // (it stands while he looks after her; as he turns his back on it, it sets off)
      } else if (isB) {
        twoT(0, T.zv55b0 + 1.9); sees(T.zv55b0 + 1.9, T.ch55b1 - 0.3, 'toHim', 'zavier', HIMO, [0.24, 0.33], null, { pe: [HIM1], side: [0.10, 0.58] }); sees(T.ch55b1 - 0.3, T.ch55b1 + 1.0, 'toHer', 'cheryl', HER1, [0.24, 0.32]);
        /* (R207, 24 Dec 2026: "Even during the option when she say lets hurry and leave the room, she still walks slow") A HURRY: she is off as she says it, at the door in three seconds and a half, pulls it open and is on its sill; he after her, as quick, and stops a metre and a half short */
        her0 = T.ch55b1 + 0.9;
        /* (a phone, by two judges: gone after from the window she was all flung arms, he crossed the whole picture between, and at the door the two were one outline.) HIM as she goes, his face coming round after her; then the door from
           where he stood, she alone at it and out through it; and he comes in only once she is on the far side */
        if (isNarrow()) { sees(T.ch55b1 + 1.0, her0 + 2.16, 'toHim', 'zavier', E6(4.75, 1.58, 1.75), [0.29, 0.29], { s: [0.325, 0.325] }, { side: [0.10, null] }); creeps(her0 + 2.16, her0 + 4.95, 'goes', E6(4.40, 1.50, 1.22), E6(1.0, 1.36, 2.87), [40, 30], E6(4.32, 1.50, 1.26), E6(1.0, 1.40, 2.91), [37, 29]); }
        else creeps(T.ch55b1 + 1.0, T.ch55b2 - 0.35, 'goes', E6(6.42, 1.42, 1.25), E6(3.0, 1.60, 2.80), [44, 37], E6(6.34, 1.42, 1.28), E6(3.0, 1.62, 2.5), [29, 36]);
        /* at the door: he has stopped. His face, and her behind him, calling */
        /* (build 158, measured in the lab: from this lens his head, 1.41 m off, stands 8.5 degrees to one side of a phone's aim and hers, 2.37 m off at the door's sill, 5.2 to the
           other; with each head's own half-width they span 20 degrees, and a phone's picture at 43 was 20.6 wide in all, its aim off their middle: his face stood against its right
           edge and a fifth of it was out by the shot's end (seen in build 156's and 157's phone pictures; so it was before build 156 too). A phone's lens holds both heads whole
           with two degrees to spare each side: its aim on the middle of the two, its angle 51 to 50) */
        shot(isNarrow() ? her0 + 4.95 : T.ch55b2 - 0.35, T.link - 0.05, 'stops', E6(2.90, 1.55, 1.90), E6(0.98, 1.49, 3.10), [45, 29], E6(2.80, 1.56, 1.97), E6(1.02, 1.51, 3.09), [44, 26.5], { focus: { blur: 3.2 }, rack: [[-9, headAt(isNarrow() ? 'cheryl' : 'zavier')], [T.ch55b2 + 0.1, headAt('cheryl')], [T.ch55b2 + 3.7, headAt('zavier')]], p: [null, E6(0.96, 1.47, 3.12), null, E6(0.90, 1.47, 3.18)] });
        /* (R115 and tools/filmcheck: he walked 0.55 s behind her and stopped 0.26 m from where she stood by the wardrobe, 18 cm from its doors. She stops at the door,
           and once it has opened goes through and turns in the doorway (tools/filmcheck's door test caught her in the leaf's swing when she went straight to the sill); he sets off 2 s
           after her and stops where he did, a metre and a half from her) */
        const HB2 = [[HT6.x, HT6.z], ...ZARC6, BSTOP6]; zw = [HB2, her0 + 2.10, null];                   // (R93: at her own pace she is longer about it, and he the longer in setting off)
      } else if (k === 'C') {
        /* (her one picture is the longest of the scene: it stands for "Shake you? Like, how hard?" and comes nearer as she asks the thing that frightens her, how she will know) */
        twoT(0, T.zv55c0 + 2.2); sees(T.zv55c0 + 2.2, T.ch55c1 - 0.15, 'toHim', 'zavier', HIMO, [0.21, 0.33], null, { pe: [HIM1], side: [0.10, 0.58] });
        sees(T.ch55c1 - 0.15, T.zv55c1 - 0.15, 'toHer', 'cheryl', HER1, [0.23, 0.295], { on: [T.ch55c1 + 2.8, T.ch55c1 + 5.3], s: [0.30, 0.325] }); sees(T.zv55c1 - 0.15, T.zv55c1 + 2.0, 'toHim', 'zavier', E6(5.38, 1.47, 1.99), [0.26, 0.37], null, { pe: [E6(5.28, 1.56, 2.20)], side: [0.10, 0.56] }); sees(T.zv55c1 + 2.0, T.link - 0.05, 'toHer', 'cheryl', HER1, [0.26, 0.37]);
      } else {
        const a2 = P ? T.ch55d2 : T.ch55d9, last = P ? T.ch55d2 : T.ch55d8, go = last + (P ? 1.2 : 1.4);
        two6(0, T.zv55d0 + 2.0, { f: [71, 70], p: [E6(4.80, 1.55, 0.25), E6(5.17, 1.26, 2.2), E6(4.81, 1.54, 0.28), E6(5.18, 1.26, 2.2)] }); his6(T.zv55d0 + 2.0, T.ch55d1 - 0.15, [0.27, 0.35]); hers6(T.ch55d1 - 0.15, T.zv55d1 - 0.15, [0.30, 0.38]); his6(T.zv55d1 - 0.15, T.zv55d1 + 2.35, [0.30, 0.41]); shot(T.zv55d1 + 2.35, T.zv55d1 + 4.15, 'card', E6(4.722, 1.03, 0.884), E6(4.991, 0.563, 0.387), [28.5, 15.5], E6(4.733, 1.01, 0.858), E6(4.991, 0.563, 0.387), [27.5, 15.1], { focus: false, p: [null, E6(4.945, 0.563, 0.367), null, E6(4.945, 0.563, 0.367)] }); his6(T.zv55d1 + 4.15, a2 - 0.15, [0.30, 0.41]);      // (his card is spoken of: it is seen, where he laid it, and nobody's hand is; from where he stands, on the table's side away from the bed, the lamp's foot out of it)
        /* (she has caught him out: "A while ago you said there was something in the wall." And it is on his face, saying nothing, that "All right. Maybe I'm just tired." is heard) */
        if (!P && last - a2 > 2.6) { hers6(a2 - 0.15, last - 0.35, [0.32, 0.44]); his6(last - 0.35, go + 0.3, [0.33, 0.48]); } else hers6(a2 - 0.15, go + 0.3, [0.32, 0.44]);
        herOut(go + 0.3);
        leaves(go + 0.3, shut0); shuts(shut0, shut1); behind(shut1, T.link - 0.05, 0, 0.45, [shut1 + 0.6, T.link - 0.06], true);
      }
      /* ---------------------------------------------------------------- THE EXCHANGE */
      const p0 = T.link + 4.3, p1 = p0 + 4.4, p2 = p1 + 3.0, HK = Number.isFinite(T.hook), tA = T.change + 0.3, tC = dir ? T.out + 0.62 : tA + 0.5; let DM2 = []; const REFL = [];      // (tC: the picture goes out to the corridor)
      /* (24 Dec 2026, R198, the second piece: ENDINGS B AND C, directed by the form. Two blind judges, of what stood here: "the side to be afraid of is squeezed out ... the mirror is the same angled picture every time, with nobody in the
         glass ... show the man and the glass together up close ... come closer each time") */
      if (isB || k === 'C') {
        if (isB) {
          /* B, AT THE DOOR. The thing is across the room, five metres off, and they never got out. First what it sees, from the glass itself: the two of them, small, in the one lit doorway. Then each time his mouth answers, the picture from
             the glass has come nearer to him down a long lens, and the last time it is before his face. Between: what he looks at, over his own shoulder, the glass at the far end of the lamplit room, nearer the second time; the two of
             them, he near and shut away, she behind him in the doorway, calling */
          const FR = (n) => E6(1.45 + 0.965 * n, 1.55, 3.05 - 0.264 * n);      // (n metres before him, on the line the two of them stand on: she is behind his face)
          const GL = (t0, t1, n, z) => sees(t0, t1, 'glass' + n, 'zavier', E6(5.60, 1.76, 0.14), z);      // (from high in the glass: the lamp out in the corridor clear of the picture's top)
          /* his own eyes: the whole of the glass, and nothing else cut by the picture's edge (the lamp by the bed stood half in at its side and at its foot); from the second answer on a phone's is nearer */
          const F4 = [[R6.X(5.37), 2.11, R6.Z(0.02)], [R6.X(6.33), 2.11, R6.Z(0.02)], [R6.X(5.37), 0.99, R6.Z(0.02)], [R6.X(6.33), 0.99, R6.Z(0.02)]], AT5 = E6(5.95, 1.60, 0.14);
          const FAR5 = { at: AT5, atP: E6(6.21, 1.40, 0.14), hold: F4, fp: 30.9, fd: 19.5, back: 0.05 }, NEAR5 = { at: AT5, atP: E6(6.00, 1.42, 0.14), hold: F4, fp: 24, fd: 19.5, back: 0.05 };
          const round = (t0, t1, q = NEAR5, o = {}) => { POVS.push([t0, t1]); keys.push(held(t0, OWN, Object.assign({ cut: true }, q, o)), held(t1 - 0.01, OWN, q)); };
          round(T.link - 0.05, p0, FAR5); rests(p0, p1, 'them', E6(5.00, 1.52, 0.54), E6(1.02, 1.30, 2.93), [35, 23], { focus: false, p: [null, E6(1.02, 1.36, 3.05)] });
          creeps(p1, p2, 'past', E6(0.42, 1.68, 3.36), E6(3.45, 1.42, 1.98), [50, 41], E6(0.50, 1.67, 3.34), E6(3.45, 1.43, 1.95), [47, 38.5], { p: [E6(0.28, 2.10, 3.70), E6(3.0, 1.30, 1.8), E6(0.42, 2.03, 3.64), E6(3.05, 1.31, 1.78)] });      // (a phone: from higher, over his head)
          sees(p2, T.a1 - 0.9, 'front', 'zavier', FR(1.12), [0.20, 0.29], { on: [p2 + 0.5, T.a1 - 1.3], s: [0.26, 0.38] });
          round(T.a1 - 0.9, T.a1 + 0.45, FAR5); sees(T.a1 + 0.45, T.zv55l2 - 0.1, 'glass0', 'zavier', E6(5.00, 1.52, 0.54), [0.12, 0.22], null, { side: [0.39, null], still: false });      // (a phone: he to the right of it, so that she is whole beside him)
          shot(T.zv55l2 - 0.1, T.zv55l2 + 5.1, 'own', E6(2.62, 1.50, 1.82), E6(0.98, 1.46, 3.24), [52, 27], E6(2.56, 1.51, 1.86), E6(0.98, 1.46, 3.25), [50.5, 26], { go: 1, tight: [1, 1], p: [E6(2.72, 1.50, 1.90), E6(0.98, 1.46, 3.18), E6(2.66, 1.51, 1.93), E6(0.98, 1.46, 3.18)], focus: { blur: 3.2 }, rack: [[-9, headAt('zavier')], [T.zv55l2 + 2.1, headAt('cheryl')], [T.zv55l2 + 4.2, headAt('zavier')]] });
          sees(T.zv55l2 + 5.1, T.ch55b3 - 0.15, 'prof', 'zavier', E6(0.86, 1.53, 2.19), [0.22, 0.32], null, { side: [-0.08, null] }); sees(T.ch55b3 - 0.15, T.a2 - 0.9, 'toHer', 'cheryl', E6(1.95, 1.56, 2.08), [0.30, 0.42]);
          round(T.a2 - 0.9, T.a2 + 0.45); GL(T.a2 + 0.45, T.a3 - 0.9, 1, [0.20, 0.27]);
          round(T.a3 - 0.9, T.a3 + 0.45); sees(T.a3 + 0.45, T.a4 - 0.9, 'front', 'zavier', FR(1.08), [0.32, 0.45]);
          round(T.a4 - 0.9, T.a4 + 0.45); GL(T.a4 + 0.45, T.zv55l3 - 0.3, 2, [0.26, 0.35]);
          /* DON'T MOVE, his own eyes, ONE hold to the end of the sixth answer's round (the judge: "the same push seems to begin twice"); the voice's picture in it only where he has not moved */
          round(T.zv55l3 - 0.3, T.a6 + 0.45, FAR5, { pushT: T.a6 + 0.4 });
          { const n0 = keys.length; GL(T.dm2 + 0.3, T.dm2 + 4.4, 3, [0.32, 0.43]); DM2 = keys.splice(n0); DM2.push(held(T.dm2 + 4.4, OWN, Object.assign({ cut: true, pushT: T.a6 + 0.4 }, FAR5))); }
          creeps(T.a6 + 0.45, T.a7 - 0.9, 'past', E6(0.50, 1.56, 3.32), E6(3.4, 1.51, 1.80), [61, 36], E6(0.62, 1.57, 3.34), E6(3.4, 1.51, 1.74), [59, 33.5], { p: [null, E6(3.44, 1.46, 1.96), null, E6(3.46, 1.46, 1.88)] });
          round(T.a7 - 0.9, T.a7 + 0.45); sees(T.a7 + 0.45, T.quiet - 0.1, 'front', 'zavier', FR(1.04), [0.44, 0.60], { on: [T.a7 + 1.1, T.a7 + 3.9], s: [0.57, 0.78] });
          /* THE QUIET: the thing's own place again, and the whole length of the room between it and them: the two of them small and whole in the doorway, the lamps warm; it creeps toward them. Then his face, his own again; and he goes to it */
          creeps(T.quiet - 0.1, T.zv55q1 + 3.9, 'quiet', E6(5.00, 1.50, 0.54), E6(1.3, 1.40, 2.75), [50, 32], E6(4.90, 1.48, 0.60), E6(1.3, 1.40, 2.75), [47, 29.5], { p: [null, E6(1.2, 1.80, 3.00), null, E6(1.2, 1.78, 3.00)] });      // (over the bed, not across it: it lay along the whole foot of the picture)
          sees(T.zv55q1 + 3.9, T.walkin, 'front', 'zavier', FR(1.12), [0.25, 0.36]);
          shot(T.walkin, T.hook - 1.1, 'nears', E6(5.66, 1.50, 0.12), hisF, [34, 25], E6(5.66, 1.50, 0.12), hisF, [52, 39], { focus: false });
        } else if (k === 'C') {
          /* C, AT THE GLASS, she a step behind him: she is there to stop it, and she is in it. FROM THE GLASS ITSELF, the two of them; the two of them IN the glass; his face near and shut, hers behind it, watching
             his mouth; her face alone as she hears it. She shakes him, and calls, and there is nothing in his. Each picture of him from the glass is nearer than the last; the seventh is the nearest of the night */
          const GL = (t0, t1, n, e, z, m, o) => sees(t0, t1, 'glass' + n, 'zavier', e, z, m, o), HERS = E6(4.62, 1.56, 1.62);
          /* his own eyes: the whole of the glass, and nothing else cut by the picture's edge (a desktop's had the top of the lamp by the bed along its foot); from the second answer on a phone's is nearer */
          const F4 = [[R6.X(5.37), 2.11, R6.Z(0.02)], [R6.X(6.33), 2.11, R6.Z(0.02)], [R6.X(5.37), 0.99, R6.Z(0.02)], [R6.X(6.33), 0.99, R6.Z(0.02)]], AT1 = E6(6.0, 1.52, 0.14);
          const FAR1 = { at: AT1, atP: E6(5.83, 1.40, 0.14), hold: F4, fp: 62, fd: 46, back: 0.6 }, NEAR1 = { at: AT1, atP: E6(5.78, 1.42, 0.14), hold: F4, fp: 54, fd: 46, back: 0.6 };
          const round = (t0, t1, q = NEAR1, fd = 50, o = {}) => { POVS.push([t0, t1]); const Q = Object.assign({}, q, { fd }); keys.push(held(t0, OWN, Object.assign({ cut: true }, Q, o)), held(t1 - 0.01, OWN, Q)); };      // (`fd`: a desktop's lens opens as it draws him in, or the frame's top went out of the picture)
          round(T.link - 0.05, p0, FAR1, 46);
          rests(p0, p1, 'them', E6(6.14, 1.53, 0.12), E6(5.22, 1.50, 1.78), [70, 27], { focus: false, p: [E6(5.28, 1.50, 0.20), E6(5.22, 1.25, 1.80)] });
          creeps(p1, p2, 'high', E6(4.30, 2.45, 3.80), E6(6.49, 1.15, 1.75), [74, 49], E6(4.40, 2.39, 3.68), E6(6.49, 1.16, 1.72), [73.5, 47.5], { p: [null, E6(5.85, 1.05, 1.23), null, E6(5.87, 1.07, 1.20)] });      // (from this end of that wall the bed is behind the picture's edge, and the glass stands between the two of them)
          sees(p2, T.a1 - 0.9, 'prof', 'zavier', E6(3.78, 1.53, 1.04), [0.20, 0.30], { on: [p2 + 0.5, T.a1 - 1.3], s: [0.26, 0.31] }, { side: [null, 0.16] });      // (a desktop: she is whole behind him, watching)
          round(T.a1 - 0.9, T.a1 + 0.45, FAR1, 47.5); GL(T.a1 + 0.45, T.zv55l2 - 0.1, 0, E6(6.02, 1.545, 0.26), [0.20, 0.29]);
          creeps(T.zv55l2 - 0.1, T.zv55l2 + 5.1, 'inglass', E6(6.36, 1.55, 1.74), E6(5.24, 1.47, -1.80), [44, 31], E6(6.29, 1.55, 1.57), E6(5.24, 1.48, -1.80), [43, 29.5], {});
          rests(T.zv55l2 + 5.1, T.a2 - 0.9, 'both', E6(4.95, 1.50, 0.45), E6(5.30, 1.50, 1.80), [57, 41], { eyes: ['zavier'], focus: { blur: 3.0 }, rack: [[-9, headAt('zavier')], [T.zv55l2 + 6.6, headAt('cheryl')], [T.zv55l2 + 8.5, headAt('zavier')]], p: [null, E6(5.19, 1.47, 1.83)] });      // (a hand's breadth of wall between the two heads, always)
          round(T.a2 - 0.9, T.a2 + 0.45); GL(T.a2 + 0.45, T.a3 - 0.9, 1, E6(5.94, 1.55, 0.36), [0.27, 0.38]);
          round(T.a3 - 0.9, T.a3 + 0.45); sees(T.a3 + 0.45, T.a4 - 0.9, 'hears', 'cheryl', HERS, [0.26, 0.37]);
          round(T.a4 - 0.9, T.a4 + 0.45, NEAR1, 52); GL(T.a4 + 0.45, T.zv55l3 - 0.3, 2, E6(5.84, 1.56, 0.46), [0.33, 0.47], null, { side: [0.06, null] });
          /* DON'T MOVE, and she shakes him out of it: his own eyes until the mirror's hook has been answered. THEN THE TWO OF THEM: "Wake up! Wake up!" on her face, and his: nobody there. And his own eyes again for the
             second, ONE hold to the end of the sixth answer's round */
          round(T.zv55l3 - 0.3, T.dm + 4.1, FAR1, 53, { pushT: T.dm + 4.0 });
          sees(T.dm + 4.1, T.dm + 5.95, 'hears', 'cheryl', HERS, [0.41, 0.56], null, { side: [0.14, null] }); GL(T.dm + 5.95, T.dm2 - 0.9, 3, E6(5.70, 1.56, 0.44), [0.41, 0.56], null, { side: [-0.10, null] });
          round(T.dm2 - 0.9, T.a6 + 0.45, FAR1, 54, { pushT: T.a6 + 0.4 });
          creeps(T.a6 + 0.45, T.a7 - 0.9, 'high', E6(4.55, 2.35, 3.55), E6(6.44, 1.20, 1.22), [56, 44], E6(4.66, 2.28, 3.40), E6(6.46, 1.22, 1.16), [55, 42.5], { p: [E6(4.30, 2.20, 3.35), E6(5.42, 1.20, 0.57), E6(4.36, 2.14, 3.22), E6(5.43, 1.22, 0.54)] });      // (nearer, and a phone's holds him and the whole glass alone)
          round(T.a7 - 0.9, T.a7 + 0.45, NEAR1, 56); GL(T.a7 + 0.45, T.quiet - 0.1, 4, E6(5.52, 1.56, 0.42), [0.44, 0.60], { on: [T.a7 + 1.1, T.a7 + 3.9], s: [0.58, 0.80] });
          /* THE QUIET: the two of them whole, and between them the glass with only the city in it; then his face, his own again */
          rests(T.quiet - 0.1, T.zv55q1 + 3.9, 'quiet', E6(4.75, 1.35, 3.72), E6(6.51, 1.02, 1.29), [80, 48], { focus: false, p: [null, E6(5.70, 1.02, 0.88)] });
          sees(T.zv55q1 + 3.9, T.zv55q2 - 0.15, 'himself', 'zavier', E6(5.99, 1.53, 0.82), [0.25, 0.36]);
        }
      } else {
        /* A AND D, ALONE WITH IT. Two lenses take turns, each nearer every time. One is what stands behind him. The other stands by the glass, on the window's side, thirty degrees off his nose: IT BEGINS FAR BACK, him small and alone in the room, and comes plainly nearer answer by answer, until what is said through
           him the last time is his face at its largest of the night, black closing in on both sides (the pictures it had before build 214, four pairs of four for a judge who did not know which was which, over ones that began near). Between them his profile against the city, and HIS OWN REFLECTION, the true one (R55): from the window's side, where the glass gives him back facing out of it.
           (In the exchange his eyes are at E6(5.02, 1.62, 1.33)) */
        /* (25 Dec 2026, from the words of a judge who did not know: "the mirror never looks like a mirror", "nothing shows that he speaks") THE FIRST WORDS COME OUT OF HIS IMAGE IN THE GLASS, near, and as light as he is (`REFL`: the seconds the glass is the picture); then he is small and alone in the room, under "My mouth would speak" */
        const GL = [[6.14, 1.53, 0.12], [6.02, 1.545, 0.26], [5.90, 1.56, 0.40], [5.64, 1.60, 0.60], [5.55, 1.585, 0.71]], GF = [[60, 44], [50, 37], [42, 31]];
        const inGl = (t0, t1, n) => { const e = E6(...GL[n]), low = camera.aspect > 0.53; if (n < 3) { shot(t0, t1, 'glass' + n, e, headAt('zavier', -0.04), GF[n], e, headAt('zavier', -0.01), GF[n].map(v => v * 0.88), { lift: 0 }); return; }      // (`lift: 0`: framed by this aim alone, him low in the room)
          /* (the last two: a hand's breadth of the lens's place, and the wardrobe's edge is off his cheek, on a desktop the white kettle out of the picture; a phone's with more room before his face than behind it, and air beside his ear) */
          if (n === 3) sees(t0, t1, 'glass3', 'zavier', e, [0.365, 0.49], { s: [0.41, 0.545] }, { side: [-0.15, 0.03], high: [null, 0.32] }); else sees(t0, t1, 'glass4', 'zavier', e, [0.46, 0.685], { s: [0.50, 0.755] }, { side: [low ? -0.16 : -0.29, -0.08], high: [null, 0.29] }); }, prof6 = (t0, t1, s) => sees(t0, t1, 'prof', 'zavier', E6(3.78, 1.53, 1.04), s, null, { side: [0, null] });
        /* his reflection from `e`, its face `s0` large, coming to `s1` over `on`: on a phone the frame of the mirror stands at the picture's right, on a desktop the dark room behind him fills its left */
        const refl = (t0, t1, e, s0, s1, on) => { REFL.push([t0, t1]); const I = E6(5.02, 1.62, -1.29), dx = I[0] - e[0], dz = I[2] - e[2], q = Math.hypot(dx, I[1] - e[1], dz), l = Math.hypot(dx, dz);
          const L = (z, as, x) => { const h = FACE55 / (SEEN55 * z), a = -x * h * as / 2; return [[I[0] - dz / l * a, I[1] - (0.5 - onBend(EYEAT, z)) * FACE55 / z, I[2] + dx / l * a], 2 * Math.atan(h / 2 / q) * 180 / Math.PI]; }, p0 = L(s0[0], 0.462, -0.20), d0 = L(s0[1], 1.778, 0.22), p1 = L(s1[0], 0.462, -0.18), d1 = L(s1[1], 1.778, 0.18);
          shot(t0, t1, 'own', e, d0[0], [p0[1], d0[1]], e, d1[0], [p1[1], d1[1]], Object.assign({ focus: false, p: [null, p0[0], null, p1[0]] }, on ? { on } : { go: 1 })); };
        /* his own eyes on the glass, where what he plays is: the whole of it, and nothing else cut by the picture's edge; the table before it and what lies there in the first two, and from the second answer, on a phone, nothing but the glass; a desktop's lens (`fd`) opens as it draws him in, or the frame's top went out */
        const F4 = HOLD.slice(0, 4), AT1 = E6(6.0, 1.52, 0.14), round = (t0, t1, fd, near, o = {}) => { const q = { at: AT1, atP: near ? E6(5.73, 1.605, 0.14) : E6(5.715, 1.355, 0.14), hold: F4, fp: near ? 58 : 65, fd }; POVS.push([t0, t1]); keys.push(held(t0, OWN, Object.assign({ cut: true }, q, o)), held(t1 - 0.01, OWN, q)); };
        round(T.link - 0.05, p0, 46); inGl(p0, p1, 0); behind(p1, p2, 0.45, 0.62); prof6(p2, T.a1 - 0.9, [0.24, 0.34]);
        round(T.a1 - 0.9, T.a1 + 0.45, 48.5); refl(T.a1 + 0.45, T.zv55l2 - 0.1, E6(6.40, 1.55, 2.20), [0.24, 0.31], [0.28, 0.37]); inGl(T.zv55l2 - 0.1, T.zv55l2 + 5.1, 0); prof6(T.zv55l2 + 5.1, T.a2 - 0.9, [0.26, 0.38]);
        round(T.a2 - 0.9, T.a2 + 0.45, 53, true); inGl(T.a2 + 0.45, T.a3 - 0.9, 1);
        round(T.a3 - 0.9, T.a3 + 0.45, 54.5, true); refl(T.a3 + 0.45, T.a4 - 0.9, E6(6.50, 1.55, 2.42), [0.30, 0.40], [0.35, 0.47]);
        round(T.a4 - 0.9, T.a4 + 0.45, 58, true); inGl(T.a4 + 0.45, T.zv55l3 - 0.3, 2);
        /* DON'T MOVE and his sixth answer are ONE picture of the glass: cut to itself at the answer it gave its push back and began it a second time. He is held still in it, and so is the lens; the voice's picture in it only where he has not moved */
        round(T.zv55l3 - 0.3, T.a6 + 0.45, 55, true, { pushT: T.a6 + 0.4 });
        { const n0 = keys.length; inGl(T.dm2 + 0.3, T.dm2 + 4.4, 3); DM2 = keys.splice(n0); DM2.push(held(T.dm2 + 4.4, OWN, { cut: true, at: AT1, atP: E6(5.73, 1.605, 0.14), hold: F4, fp: 58, fd: 55, pushT: T.a6 + 0.4 })); }
        behind(T.a6 + 0.45, T.a7 - 0.9, 0.72, 1);
        round(T.a7 - 0.9, T.a7 + 0.45, 56, true); { const qz = T.quiet - 0.1, e = Math.min(qz, T.a7 + 6.4); inGl(T.a7 + 0.45, e, 4); if (qz > e + 0.01) refl(e, qz, E6(6.50, 1.55, 2.42), [0.36, 0.48], [0.37, 0.50]); }
        /* THE QUIET: what stood behind him draws away to where it set out from, and is there as he has "normal control again"; then his face, his own again */
        behind(T.quiet - 0.1, T.zv55q1 + 3.9, 0.45, 0, [T.quiet + 0.2, T.zv55q1 + 3.4]); sees(T.zv55q1 + 3.9, HK ? T.hook - 1.1 : T.zv55q2 - 0.15, 'himself', 'zavier', E6(5.99, 1.53, 0.82), [0.30, 0.40], null, { side: [0.05, null] });
      }
      /* THE MIRROR OFF ITS HOOK (R88 and R89: "as the mirror drops, you could have slow zoomed in"): held; and from the creak, slowly in on it, all through the drop and the catch */
      if (HK) { const E = OWN2, D = [MA[0] - E[0], MA[2] - E[2]], l = Math.hypot(D[0], D[1]), IN = (q) => [E[0] + D[0] / l * q, E[1] - 0.10 * q, E[2] + D[1] / l * q], MD = [MA[0] - 0.05, 1.40, MA[2]]; POVS.push([T.hook - 1.1, T.hook]);
        keys.push(held(T.hook - 1.1, E, { cut: true, back: isB ? 0.62 : 0.5 }), held(T.hook - 0.01, E, { back: isB ? 0.57 : 0.45 }),
                  Object.assign(keyAt(T.catch, 'drop', IN(0.22), MD, { fp: 66, fd: 49 }), {}), keyAt(T.catch + 0.42, 'drop', IN(0.34), [MD[0], 1.30, MD[2]], { fp: 58, fd: 43 }), keyAt(T.zv55q2 - 0.16, 'drop', IN(0.40), [MD[0], 1.20, MD[2]], { fp: 56, fd: 41 })); }
      if (isB || k === 'C') {
        /* THE INSTINCT: his face against the city. It stands while the night is over; it goes in on "one extremely strong instinct", is there on "change the room", and stays while he does not argue with it */
        { const X0 = OWN2[0], Z0 = OWN2[2]; sees(T.zv55q2 - 0.15, T.change + 0.3, 'instinct', 'zavier', k === 'C' ? [X0 - 0.80, 1.55, Z0 + 0.96] : [X0 - 0.95, 1.55, Z0 + 0.82], [0.25, 0.35], { on: [T.zv55q2 + 1.5, T.zv55q2 + 5.6], s: [0.42, 0.57], e: k === 'C' ? [X0 - 0.62, 1.56, Z0 + 0.76] : [X0 - 0.72, 1.56, Z0 + 0.68] }, { side: [k === 'C' ? -0.05 : null, null] }); }      // (C: from where he stands between the lens and her: half of her face looked out from behind his collar)
      } else {
        /* THE INSTINCT: his face against the city. It stands while the night is over; in on "one extremely strong instinct", there on "change the room", and it stays while he does not argue with it. Then, cut as he turns: the room, and he walks out of it,
           the glass behind him */
        { const X0 = OWN2[0], Z0 = OWN2[2]; sees(T.zv55q2 - 0.15, T.change - 0.12, 'instinct', 'zavier', [X0 - 0.95, 1.55, Z0 + 0.82], [0.26, 0.38], { on: [T.zv55q2 + 1.5, T.zv55q2 + 5.7], s: [0.43, 0.58], e: [X0 - 0.72, 1.56, Z0 + 0.68] }, { side: [-0.05, null] }); }
        { const a = behindAt(0), up = E6(5.33, 1.24, 1.08), up2 = E6(5.42, 1.24, 1.12); shot(T.change - 0.12, tC, 'alone', a[0], up, [36, 31], a[0], up2, [35, 30], { focus: false, on: [T.out - 0.1, tC - 0.02], p: [null, E6(5.24, 1.24, 1.05), null, E6(5.44, 1.24, 1.15)] }); }      // (25 Dec 2026: nearer: he was small in it, his toes cut off by its foot)
      }
      /* ---------------------------------------------------------------- AFTER IT */
      const HC = { x: FL9.x + HCX, z: HCZ };
      if (k === 'A') {
        /* ACROSS THE CORRIDOR. EACH OF THEM ALONE, NEARLY FACE ON, FROM BESIDE THE OTHER: behind her the papered wall, behind him the wall lamp's light; and THE TWO OF THEM from the way they came: she at the left, a step nearer, turned to him; he by
           the lamp, turned to us */
        const hersA = (t0, t1, z, m) => sees(t0, t1, 'cHer', 'cheryl', [FL9.x + 0.55, 1.55, dz6 + 0.07], z, m, { side: [-0.05, null] }), hisA = (t0, t1, z, m) => sees(t0, t1, 'cHim', 'zavier', [FL9.x - 0.28, 1.77, dz6 + 0.80], z, m, { side: [0.05, null] });
        /* THE TWO OF THEM: from head to foot as he comes out; and when they have talked, nearer: a desktop's from a little over his eyes, cut at the thigh, the wall's two lamps whole in it and the way-out sign over them out of it (from lower down the sign stands so near over the lamps that one of them is always cut); a phone's holds them whole. `p`: [lens, from, to]; `d`: [height, from, how high it looks, to, how high it looks, lens] */
        const bothA = (t0, t1, p, d) => { const X = FL9.x - 0.10, A = FL9.x - 0.02, ph = [A, 1.09, dz6 + 0.1]; creeps(t0, t1, 'cFar', [X, d[0], dz6 + d[1]], [A, d[2], dz6 + 0.1], [p[0], d[5]], [X, d[0], dz6 + d[3]], [A, d[4], dz6 + 0.1], [p[0], d[5]], { p: [[X, 1.45, dz6 + p[1]], ph, [X, 1.45, dz6 + p[2]], ph] }); };
        /* (she waits alone; in as the door opens, and he comes out beside the lens; "I could hear you through the door." The two of them, once he stands there, on "You were talking to somebody the whole time": seen coming out from the way they came he was a shoe in the
           doorway, then a hand and a knee, before he was a man. And near for "Who was inside?") */
        const say0 = T.ch55a3 + 1.75, say1 = T.ch55a3 + 4.3; hersA(tC, say0, [0.24, 0.33], { on: [T.out + 2.9, T.ch55a3 + 0.3], s: [0.30, 0.42] }); bothA(say0, say1, [48, 5.3, 5.1], [1.45, 5.3, 0.98, 5.2, 0.98, 35.5]);
        hersA(say1, T.zv55a3 - 0.15, [0.38, 0.50]);
        hisA(T.zv55a3 - 0.15, T.zv55a3 + 4.7, [0.32, 0.41]); hersA(T.zv55a3 + 4.7, T.ch55a4 + 2.4, [0.30, 0.42]);      // (his last words, "but I don't know what I was saying", are heard on her face, and she asks about them)
        hisA(T.ch55a4 + 2.4, T.ch55a10 + 1.7, [0.33, 0.44]); hersA(T.ch55a10 + 1.7, T.zv55a7 - 0.15, [0.33, 0.48]);
        /* (his confession, the nearest of the scene: it stands for "I know. I could hear it too.", begins to come in the silence after it, and is there on "stop it") */
        hisA(T.zv55a7 - 0.15, T.zv55a4 - 0.45, [0.33, 0.45], { on: [T.zv55a7 + 3.2, T.zv55a7 + 6.8], s: [0.46, 0.63] }); hersA(T.zv55a4 - 0.45, T.zv55a4 + 1.7, [0.35, 0.48]); bothA(T.zv55a4 + 1.7, T.ch55a11 - 0.15, [52, 4.5, 4.25], [1.75, 4.6, 1.389, 4.2, 1.44, 21]);      // (R198: his confession over two faces: when it is said, hers, who takes it in; "I'll try to explain later" is heard on it)
        hersA(T.ch55a11 - 0.15, T.zv55a8 - 0.15, [0.33, 0.45]); hisA(T.zv55a8 - 0.15, T.lobby, [0.32, 0.41]);
      } else if (isB) {
        const Z = E6;
        if (isNarrow()) sees(tA, T.change + 1.62, 'toHer', 'cheryl', Z(1.24, 1.53, 2.31), [0.25, 0.25], { s: [0.275, 0.275] });      // (a phone: she is still there, waiting; then he goes to her: he had crossed the picture an arm's length from it. From the corridor lamp's side, 25 degrees off her nose: from down the room she stood square to the lens, an identity photograph)
        shot(isNarrow() ? T.change + 1.62 : tA, T.ch55b4 - 0.15, 'back', Z(6.42, 1.44, 1.52), Z(1.6, 1.60, 2.80), [45, 34], Z(6.34, 1.44, 1.56), Z(1.6, 1.60, 2.80), [42, 32], { focus: false, p: [null, Z(1.92, 1.74, 3.32), null, Z(1.92, 1.74, 3.06)] });      // (from beside the glass: down the middle of the room his head stood over hers as he came to her)
        const HERB = Z(2.04, 1.52, 2.64), HIMB = Z(1.36, 1.72, 2.30); sees(T.ch55b4 - 0.15, T.ch55b4 + 3.9, 'toHer', 'cheryl', HERB, [0.21, 0.31]);      // (each of them from between the two, whoever speaks alone: from past the other, half a head stood at a desktop's edge)
        shot(T.ch55b4 + 3.9, T.zv55b1 - 0.15, 'twoB', Z(4.2, 1.42, 1.9), Z(1.86, 1.30, 3.03), [54.5, 36], Z(4.34, 1.42, 1.84), Z(1.86, 1.30, 3.03), [54.5, 36], { focus: false, p: [Z(4.25, 1.42, 2.10), Z(1.86, 1.30, 3.06), Z(4.39, 1.42, 2.04), Z(1.86, 1.30, 3.06)] });
        sees(T.zv55b1 - 0.15, T.zv55b1 + 3.7, 'toHim', 'zavier', HIMB, [0.22, 0.32]); sees(T.zv55b1 + 3.7, T.zv55b1 + 5.7, 'toHer', 'cheryl', HERB, [0.22, 0.33]); sees(T.zv55b1 + 5.7, T.ch55b5 - 0.15, 'toHim', 'zavier', HIMB, [0.26, 0.37]);
        sees(T.ch55b5 - 0.15, T.zv55b2 - 0.15, 'toHer', 'cheryl', HERB, [0.25, 0.36]);
        sees(T.zv55b2 - 0.15, T.ch55b7 - 0.15, 'toHim', 'zavier', HIMB, [0.28, 0.40]);
        sees(T.ch55b7 - 0.15, T.ch55b7 + 3.37, 'clo', 'cheryl', HERB, [0.32, 0.45]);
        /* "... and you didn't even blink." and his answer to it, one picture of him, THE NEAREST OF THE SCENE (it was said with his back to us): it stands as he takes it in and for "I could hear you"; in from there, on "I just couldn't" */
        sees(T.ch55b7 + 3.37, T.lobby, 'toHim', 'zavier', HIMB, [0.32, 0.45], { on: [T.zv55b4 + 1.3, T.zv55b4 + 4.7], s: [0.46, 0.63] }, { side: [-0.06, null] });
      } else if (k === 'C') {
        sees(tA, T.ch55c3 + 5.2, 'toHer', 'cheryl', E6(4.22, 1.60, 2.15), [0.23, 0.31], null, { side: [-0.13, -0.24] });
        sees(T.ch55c3 + 5.2, T.ch55c3 + 7.6, 'toHim', 'zavier', E6(4.85, 1.60, 2.50), [0.27, 0.33], null, { side: [0.10, 0.42] });      // (a desktop: he and the glass, whole behind him, as she tells him)
        /* THE NEAREST OF THE SCENE: "I'm sorry. Did I do it wrong?" */
        sees(T.ch55c3 + 7.6, T.zv55c2 - 0.15, 'clo', 'cheryl', E6(4.63, 1.50, 2.35), [0.40, 0.54], { on: [T.ch55c3 + 8.3, T.ch55c3 + 10.8], s: [0.49, 0.67], e: E6(4.67, 1.50, 2.38) }, { side: [0.19, null] });
        /* his answer to her, the two of them across a metre and a half of floor, each half turned to the glass that has gone quiet; a phone, which saw them whole before it began, has his face as he says it */
        rests(T.zv55c2 - 0.15, T.lobby, 'two', E6(2.80, 1.46, 3.30), E6(5.56, 1.36, 2.13), [42, 35], { focus: false, p: [E6(4.85, 1.60, 2.50), headAt('zavier', -0.13)] });
      } else {
        /* ALONG THE CORRIDOR: she from his side, straight down it, the whole empty length of it behind her ("and it was standing right behind me"), its lamps either side of her, each whole in the picture or out of it; he against the lit wall beside her door */
        const hersD = (t0, t1, z, m) => sees(t0, t1, 'cHer', 'cheryl', [FL9.x - 0.28, 1.26, dz6 - 0.30], z, m, { pe: [[FL9.x - (camera.aspect > 0.53 ? 0.36 : 0.26), 1.26, dz6 - 0.36]], side: [0.06, 0.20] }), hisD = (t0, t1, z, m) => sees(t0, t1, 'cHim', 'zavier', [FL9.x - 0.30, 1.78, dz6 + 0.72], z, m, { side: [-0.05, null] });
        /* she comes. A desktop's picture waits at his door for the two of them: she down the corridor, he out of the dark doorway at the left of it, whole, from the corridor's end wall and close to his side of it: his doorway shows its own passage and neither the bed nor the lamp, and the bare wall between the two of them is short; a phone's goes with her */
        const with1 = goWith('cheryl', 1.22, -0.05, 0, [FL9.x - 0.03, 1.18, dz4 - 1.0]), meet = [FL9.x + 0.32, 1.44, dz6 + 0.68];
        shot(tC, T.ch55d3 - 0.15, 'comes', [FL9.x - 0.08, 1.42, dz6 - 1.62], meet, [WD(44), 41], [FL9.x - 0.08, 1.42, dz6 - 1.62], meet, [WD(44), 40], { focus: false, go: 1, p: [[FL9.x - 0.62, 1.22, dz6 - 1.25], with1, [FL9.x - 0.58, 1.24, dz6 - 1.20], with1] });
        hersD(T.ch55d3 - 0.15, T.ch55d3 + 2.05, [0.29, 0.37]); hisD(T.ch55d3 + 2.05, T.ch55d3 + 3.45, [0.31, 0.41]); hersD(T.ch55d3 + 3.45, T.zv55d2 - 0.15, [0.30, 0.40], { on: [T.ch55d3 + 3.6, T.ch55d4 + 0.9], s: [0.43, 0.47] });
        hisD(T.zv55d2 - 0.15, T.ch55d10 - 0.15, [0.33, 0.45], { on: [T.zv55d2 + 1.2, T.zv55d2 + 3.3], s: [0.46, 0.62] }); hersD(T.ch55d10 - 0.15, T.ch55d10 + 3.95, [0.30, 0.41]);      // (in after "I knew", there on "I'm sorry")
        /* (R122: her answer is a friend's now, and long: her face for its first half; "But next time, just tell me, okay?" on him, who hears it: a desktop's past her, he in the light beyond her; a phone's the two of them whole, there being no room beside her) */
        if (isNarrow()) creeps(T.ch55d10 + 3.95, T.lobby, 'cFar', [FL9.x - 0.55, 1.36, dz6 + 5.4], [FL9.x + 0.04, 1.09, dz6 + 0.4], [WD(31.5), 30], [FL9.x - 0.55, 1.36, dz6 + 5.25], [FL9.x + 0.04, 1.09, dz6 + 0.4], [WD(31.5), 30]);
        else creeps(T.ch55d10 + 3.95, T.lobby, 'cFar', [FL9.x - 0.16, 1.75, dz6 + 3.46], [FL9.x + 0.06, 1.43, dz6], [43, 25], [FL9.x - 0.16, 1.75, dz6 + 3.32], [FL9.x + 0.06, 1.451, dz6], [44, 25], { focus: { blur: 3.0 }, rack: [[-9, headAt('zavier')]] });
      }
      /* ---------------------------------------------------------------- THE LOBBY: the desk again, the same pictures as when they came, later and emptier */
      const DH = [HER_DESK.x, HER_DESK.z - 0.18], DZ = [HER_DESK.x + 0.04, HER_DESK.z + 1.12], CK = T['ck55' + k.toLowerCase() + '1'], CKE = Number.isFinite(CK) ? CK + (SECS['ck55' + k.toLowerCase() + '1'] || 4) : 0;
      const lobW = (t0, t1) => shot(t0, t1, 'lobby', [LX + 2.4, 0.8, LZ - 9.1], [LX - 3.4, 1.28, LZ - 2.8], [62, 46], [LX + 2.0, 0.88, LZ - 8.6], [LX - 3.5, 1.30, LZ - 2.8], [59, 44], { focus: false, p: [null, [LX - 4.3, 1.24, LZ - 4.0], null, [LX - 4.4, 1.26, LZ - 4.0]] });       // (a phone's aim is on the desk's front, between her and the clerk: with a desktop's they stood at its right edge)
      const atBoth = (t0, t1, who) => shot(t0, t1, 'atThem', [DESK.x0 - 0.62, 1.66, LZ - 4.42], [HER_DESK.x, 1.43, HER_DESK.z + 0.5], [44, 36], [DESK.x0 - 0.57, 1.66, LZ - 4.40], [HER_DESK.x, 1.44, HER_DESK.z + 0.5], [42, 34.5], { p: [null, headAt(who, -0.08)] });
      /* (A, D: a phone's wide picture nearer, the desk and the three of them and not half of it floor) */
      const desk = (t0, t1) => { const w = k === 'A', a0 = [LX - 4.42, 1.22, LZ - (w ? 3.17 : 3.43)], a1 = [LX - 4.42, 1.23, LZ - (w ? 3.17 : 3.45)]; shot(t0, t1, 'lobby', [LX + 2.4, 0.8, LZ - 9.1], [LX - 3.4, 1.28, LZ - 2.8], [WD(w ? 53 : 46), 46], [LX + 2.0, 0.88, LZ - 8.6], [LX - 3.5, 1.30, LZ - 2.8], [WD(w ? 53 : 45), 44], { focus: false, p: [[LX - 0.10, 1.24, LZ - 7.7], a0, [LX - 0.20, 1.25, LZ - 7.58], a1] }); };
      let WL = null;
      if (k === 'A' || isB) {
        /* (the clerk from between the two of them, over the desk: from behind her a slice of her hair stood at the picture's edge) */
        const tk = CK + (isB ? 1.7 : 1.2); if (isB) lobW(T.lobby, tk); else desk(T.lobby, tk); const CKL = [HER_DESK.x + 0.32, 1.60, HER_DESK.z + 0.57], y5 = isB ? 0 : T.ch55a5 + (isNarrow() ? 4.7 : 4.2), inOn = { on: [T.ch55a5 + 0.2, T.ch55a5 + 2.4], s: [0.32, 0.44] }; sees(tk, isB || X ? CKE + 0.25 : y5, 'atHim', 'clerk', CKL, [0.21, 0.30], isB || X ? null : inOn, { side: [0, 0.12] });
        const wt = X ? T['ck55' + k.toLowerCase() + '2'] : null, e2 = X ? wt + (SECS['ck55' + k.toLowerCase() + '2'] || 3.4) + 0.2 : CKE + 0.25;
        if (X) atBoth(CKE + 0.25, e2, 'cheryl');
        /* (A: "That's strange. We ask to change rooms at one in the morning" is heard on HIM, who looks after them and says nothing; then the two of them, on "and he doesn't even ask us why", he small at his desk behind them to the end of it (a phone's from beside the palm by the lift, once Zavier has gone by: she comes toward us, and he is still there, looking). From beside the lift her head had stood
           over the clerk's for three seconds, and Zavier's had gone over hers) */
        if (!isB && X) sees(e2, y5, 'atHim', 'clerk', CKL, [0.23, 0.32], inOn, { side: [0, 0.12] });
        /* and away to the lift, the clerk looking after them */
        /* (R115 everywhere, tools/filmcheck 22 Dec 2026: from behind her at the desk his way to the lift went past her at 0.86 m, and she set off 1.5 s later a metre from him, the
           two of them walking 1.08 m apart for three seconds; and their ways ended 0.84 m apart at the lift. He goes round her a metre and a quarter off and leads; she sets off 2.4 s
           after him, a metre and a half behind and more; their ways end 1.4 m apart) */
        const w0 = e2 - 0.9, HL = [DH, [LX - 1.6, LZ - 5.9], [LX + 0.75, LBZ + 1.9]], ZL = [DZ, [HER_DESK.x + 1.40, HER_DESK.z + 0.55], [HER_DESK.x + 1.65, HER_DESK.z - 0.75], [LX - 0.50, LBZ + 1.25]]; WL = [HL, ZL, w0];
        const HERL = () => { const g = cast.cheryl.group.position; return [g.x, 1.28, g.z]; };
        const mid = (h) => () => { const a = cast.cheryl.group.position, b = cast.zavier.group.position; return [(a.x + b.x) / 2, h, (a.z + b.z) / 2]; };
        /* (B: from the other side of the lift, the street behind them: from beside it he crossed before her as he came, his head over hers) */
        if (isB) shot(e2, T.after, 'lift', [LX - 2.25, 1.40, LBZ + 0.75], mid(1.24), [46, 35], [LX - 2.15, 1.40, LBZ + 0.80], mid(1.26), [48, 36.5], { focus: false, p: [null, () => { const q = HERL(); return [q[0] - 0.55, q[1], q[2]]; }, null, HERL] });
        else creeps(y5, T.after, 'lift', [LX + 3.80, 1.40, LBZ + 2.40], [LX - 1.18, 1.205, LBZ + 3.242], [WD(46), 24], [LX + 3.70, 1.40, LBZ + 2.40], [LX - 1.18, 1.205, LBZ + 3.242], [WD(46), 24], { p: [[LX + 1.185, 1.58, LBZ + 1.335], [LX - 1.07, 1.004, LBZ + 3.31], [LX + 1.185, 1.58, LBZ + 1.335], [LX - 0.99, 1.004, LBZ + 3.40]] });      // (a desktop's too lets Zavier go by, out of its right side before he stands at the lift with the palm behind him: it is she who says it, the clerk whole behind her; a phone's a hand lower: the two pens on the desk stood up out of her hair)
      } else if (k === 'C') {
        /* by the armchairs, the desk a long way off with its one lamp */
        /* (the two of them whole, past the end of the sofas: from beside them she stood behind the back of one) */
        creeps(T.lobby, T.ch55c4 + 3.1, 'lobC', [LX - 1.5, 1.34, LZ - 8.0], [LX + 3.62, 1.06, LZ - 1.62], [50, 38], [LX - 1.3, 1.34, LZ - 7.6], [LX + 3.62, 1.07, LZ - 1.62], [49, 37]);
        const HERL1 = [LX + 3.68, 1.55, LZ - 2.42], HIML1 = [LX + 4.45, 1.52, LZ - 2.10]; /* (from one side of the line between them, the lobby's: hers was from across it, and both of them looked to the left) */ sees(T.ch55c4 + 3.1, T.zv55c5 - 0.15, 'her', 'cheryl', HERL1, [0.21, 0.31], null, { side: [-0.16, -0.12] });
        sees(T.zv55c5 - 0.15, T.ch55c5 - 0.15, 'him', 'zavier', HIML1, [0.21, 0.31], null, { side: [null, 0.23] });
        sees(T.ch55c5 - 0.15, T.ch55c5 + 2.9, 'her', 'cheryl', HERL1, [0.25, 0.36], null, { side: [-0.14, null] }); sees(T.ch55c5 + 2.9, T.ch55c5 + 4.9, 'him', 'zavier', HIML1, [0.23, 0.34], null, { side: [null, 0.10] }); sees(T.ch55c5 + 4.9, T.zv55c4 - 0.15, 'her', 'cheryl', HERL1, [0.31, 0.44], null, { side: [0.06, null] });
        creeps(T.zv55c4 - 0.15, T.after, 'lobC', [LX - 1.4, 1.34, LZ - 7.8], [LX + 3.62, 1.07, LZ - 1.62], [49, 37], [LX - 1.7, 1.35, LZ - 8.15], [LX + 3.62, 1.08, LZ - 1.62], [49, 37]);      // (the goodbye: the same place, leaving them; she stood behind the back of a sofa to her waist)
      } else {
        /* she asks alone; he is at the other end of the lobby */
        desk(T.lobby, T.ch55d5 + 1.5); sees(T.ch55d5 + 1.5, CK - 0.12, 'her', 'cheryl', [DESK.x0 + 0.34, 1.555, LZ - 4.285], [0.28, 0.38], null, { pe: [[DESK.x0 - 0.14, 1.555, LZ - 4.285]] });      // (a desktop's from before the clerk's monitor: from behind it, it stood in the picture)
        sees(CK - 0.12, CK + 2.45, 'atHim', 'clerk', [LX - 3.62, 1.58, LZ - 4.62], [0.21, 0.28], null, { side: [-0.20, null] }); const w0 = CKE - 0.3, HL = [DH, [LX - 1.2, LZ - 5.9], [LX + 0.0, LBZ + 1.0]]; WL = [HL, null, w0];
        /* (his two numbers are heard over HIM, at the far end of the lobby: past his shoulder, her at the desk and the clerk clear of them both; and as she goes to the lift the picture goes with her and leaves him) */
        const nL = isNarrow(), offL = goWith('cheryl', nL ? 1.28 : 1.50, 0, 0, [HER_DESK.x, 1.28, HER_DESK.z]), goL = () => { const h = offL(), q = smo(c01((FT55 - w0 - 0.3) / 2.2)); return [lp(LX - 1.74, h[0], q), lp(nL ? 1.40 : 1.52, h[1], q), lp(LZ - (nL ? 2.35 : 2.20), h[2], q)]; };
        shot(CK + 2.45, T.zv55d3 + 3.0, 'goesL', [LX + 2.13, 1.52, LZ - 1.165], goL, [WD(66), 34], [LX + 2.13, 1.52, LZ - 1.165], goL, [WD(52), 32], { focus: false, go: 1 });
        sees(T.zv55d3 + 3.0, T.after, 'himD', 'zavier', [LX + 1.0, 1.52, LZ - 2.4], [0.28, 0.38], { on: [T.zv55d3 + 3.7, T.zv55d3 + 6.9], s: [0.33, 0.52], e: [LX + 1.12, 1.53, LZ - 2.2] }, { side: [-0.08, null] });      // (in on "She was alone on the other side of the wall, with it.")
      }
      /* ---------------------------------------------------------------- AND AFTER */
      if (k === 'D') { const [tx, tz] = BKT, E0 = [tx, 1.16, tz - 0.6], PH = [tx - 0.07, 0.76, tz + 0.06], OUTV = [tx, 1.02, tz + 3.0];
        const tMsg = Number.isFinite(T.ch55d6) ? T.ch55d6 : T.after + 1.4, tUp = Math.min(T.end - 2.0, tMsg + 1.9);
        keys.push(keyAt(T.after, 'after', E0, PH, { cut: true, fp: 29, fd: 26 }), keyAt(tUp, 'after', E0, PH, { fp: 28, fd: 25 }),      // (near enough on a phone to read what she wrote)
                   keyAt(tUp + 1.6, 'after', [tx, 1.17, tz - 0.64], OUTV, { fp: 62, fd: 52 }), keyAt(T.end, 'after', [tx, 1.17, tz - 0.58], OUTV, { fp: 58, fd: 48 })); }
      else if (k === 'C') {
        const LC = WORLD.LOBCHAIR, CC = LC.at, fC = [Math.sin(LC.ry), Math.cos(LC.ry)], xC = [Math.cos(LC.ry), -Math.sin(LC.ry)];
        const eyeC = (b, sd, y) => [CC[0] + fC[0] * b + xC[0] * sd, y, CC[2] + fC[1] * b + xC[1] * sd];
        const tu0 = Number.isFinite(T.zv55c3) ? Math.min(T.black - 4.0, T.zv55c3 + 3.4) : T.after + 4.2, tu1 = tu0 + 3.0;
        /* (FRAMES, 23 Dec 2026: from above and behind her the picture was a mass of black hair on a white shirt: nobody could tell it is a woman asleep. Her lids shut now (R128): from low in front,
           near, her bowed face, slowly nearer (never from the side, nor her lap: the take holds her forearms up off it); and its own cut to over her shoulder at the glass doors and the morning in them) */
        const ASL = [CC[0], 1.05, CC[2] + 0.10], TOD = [LOB.x + 0.55, 1.42, WORLD.place.ST.porch + 0.5];
        /* (asleep: her face, by its size, and slowly nearer. Then the day through the doors from behind her chair, her head and shoulders whole in it: it was half a head along the picture's foot) */
        if (isNarrow()) creeps(T.after, tu0, 'after', eyeC(1.44, 0.58, 0.80), [ASL[0], 0.98, ASL[2]], [34, 28], eyeC(1.34, 0.53, 0.79), [ASL[0] - 0.035, 0.98, ASL[2] + 0.015], [33, 27]);      // (a phone: her hands in her lap out of it)
        else sees(T.after, tu0, 'after', 'cheryl', eyeC(1.44, 0.58, 0.80), [0.28, 0.36], { on: [T.after + 0.3, tu0 - 0.3], s: [0.33, 0.43], e: eyeC(1.32, 0.52, 0.79) });
        creeps(tu0, Math.max(T.end, tu1 + 0.1), 'dawn', [LX + 5.42, 1.42, LZ - 4.20], [TOD[0] - 0.08, 0.45, LZ + 3.86], [58, 49], [LX + 5.37, 1.41, LZ - 4.10], [TOD[0] - 0.08, 0.47, LZ + 3.86], [55.5, 47.5], { p: [null, [TOD[0] + 0.3, 0.90, TOD[2]], null, [TOD[0] + 0.3, 0.94, TOD[2]]] }); }      // (25 Dec 2026, a judge: "she sits on nothing": her low chair's back stood just under the picture's foot. The lens four tenths of a metre further back and looking lower, so she sinks into it; on a desktop turned a little to the wall side, the end of the other sofa nearly out of it)
      const zD = R12.P.z + doorZ(R12.bi, 12), E12 = (e, y, n) => [R12.X(e), y, R12.Z(n)], /* (22 Dec 2026, tools/filmcheck: his way in turned aside as soon as he was through the door, across the outer hand's width of its open leaf, which lies along the passage wall 0.93 m into the room: his side went through it for half a second, in A and in B. Straight on down the middle of the doorway until he is past it, then aside) */
      IN12 = [[R12.X(-0.62), zD], [R12.X(0.55), zD + 0.002], [R12.X(1.25), zD - 0.298], [R12.X(2.2), R12.Z(2.86)], [R12.X(2.55), R12.Z(2.82)], [R12.X(4.1), R12.Z(2.70)], [R12.X(5.55), R12.Z(2.05)]], /* (between the open leaf on one side and the wardrobe's end on the other: 0.54 m of passage, down its middle) */ w12 = T.after + 1.25, e12 = w12 + walkSecs(IN12, 1.2), ryWin = toward({ x: R12.X(5.55), z: R12.Z(2.05) }, { x: R12.X(7.4), z: R12.Z(1.95) });
      if (k === 'A' || isB) {
        const M1 = isB ? T.zv55b3 : T.ch55a6, WALL12 = E12(5.85, 1.49, 0.0), WALL12D = E12(6.42, 1.55, 0.0);      // (a phone's aim: the glass; a desktop's: the glass and the night beside it, the bed's lamp out of it)
        /* the door of the new room, from inside it, dark: the corridor's light, and him in it */
        shot(T.after, w12 + 3.0, 'in12', E12(5.9, 1.22, 2.95), E12(0.3, 1.18, 3.2), [46, 34], E12(5.75, 1.24, 2.95), E12(0.6, 1.18, 3.15), [48, 36], { focus: false });
        if (isB) shot(w12 + 3.0, Math.max(M1 - 0.15, e12 + 0.4), 'win12', E12(1.40, 1.46, 2.74), E12(6.4, 1.30, 2.06), [48, 33], E12(1.62, 1.46, 2.72), E12(6.4, 1.30, 2.06), [46, 32], { focus: false });      // (in behind him, a metre and a half back: he crossed a hand's breadth before the lens, his shoulder the whole of a phone's first picture)
        else shot(w12 + 3.0, Math.max(M1 - 0.15, e12 + 0.4), 'win12', E12(1.80, 1.42, 3.16), E12(6.4, 1.28, 2.02), [48, 36], E12(2.10, 1.43, 3.08), E12(6.4, 1.29, 2.02), [46, 34.5], { focus: false });
        const m0 = Math.max(M1 - 0.15, e12 + 0.4);
        if (k === 'A') {
          sees(m0, T.ch55a7 - 0.15, 'him12', 'zavier', E12(6.43, 1.56, 1.43), [0.26, 0.36], { on: [T.zv55a5 - 0.4, T.zv55a5 + 2.4], s: [0.31, 0.42], e: E12(6.38, 1.56, 1.46) }, { side: [-0.08, null] });
          /* the wall between the two new rooms, and the glass that hangs on it, whole in its frame: still, and only he in it, listening to her. (25 Dec 2026, the last look at the whole of it: it was the wall over the bed, and an empty double bed filled the picture while her voice asked about breakfast; and from the other side the glass showed only the city, and read as a window) */
          shot(T.ch55a7 - 0.15, T.zv55a6 - 0.15, 'wall12', E12(6.52, 1.53, 2.56), WALL12D, [52, 37], E12(6.49, 1.53, 2.42), WALL12D, [51, 36], { focus: false, p: [null, WALL12, null, WALL12] });
          shot(T.zv55a6 - 0.15, T.end, 'last12', E12(1.75, 1.36, 3.15), E12(6.2, 1.26, 2.1), [44, 33], E12(1.45, 1.36, 3.18), E12(6.2, 1.26, 2.1), [46, 34.5], { focus: false });
        } else {
          sees(m0, T.ch55b6 - 0.15, 'him12', 'zavier', E12(6.45, 1.56, 1.42), [0.25, 0.36], { on: [T.zv55b3 + 2.9, T.zv55b3 + 6.4], s: [0.33, 0.52], e: E12(6.36, 1.56, 1.46) });      // ("It came through me at the door anyway, with her right behind me.")
          /* her voice through the wall, on the phone home */
          shot(T.ch55b6 - 0.15, T.ch55b6 + 5.4, 'wall12', E12(6.52, 1.53, 2.56), WALL12D, [52, 37], E12(6.48, 1.53, 2.38), WALL12D, [51, 36], { focus: false, p: [null, WALL12, null, WALL12] });
          shot(T.ch55b6 + 5.4, T.end, 'last12', E12(1.75, 1.36, 3.15), E12(6.2, 1.26, 2.1), [44, 33], E12(1.45, 1.36, 3.18), E12(6.2, 1.26, 2.1), [46, 34.5], { focus: false });
        }
      }
      keys.sort((a, b) => a.t - b.t || (a.cut ? 1 : 0) - (b.cut ? 1 : 0));
      F1.leaveAt = { k, P, cutGo, tIn, tGo, her1, shut0, shut1, link: T.link, z: T.zv55a2, last: T.ch55d8 };       // (for the lab)
      const looks = [[0, 'LAMPS']].concat((k === 'A' || k === 'D') && door0 >= 0 && !(k === 'A' && P) ? [[shut0, 'HALL'], [shut1, 'LAMPS']] : [], (k === 'A' || k === 'D') ? [[tC, 'HALL']] : [], [[T.lobby, 'LOBBY'], [T.after, k === 'D' || k === 'C' ? 'MORNING' : 'HALL12']]);
      const ANS = [1, 2, 3, 4, 6, 7].map(i => T['a' + i]).filter(Number.isFinite);
      const linkHeld = Number.isFinite(T.link) ? T.link + 0.25 : null;
      const AFL55 = { rim: [0.30, 0.30, 0.31], key: [0.20, 0.20, 0.21], face: [0.36, 0.36, 0.37], side: 1 };      // (the day through the glass doors she faces: from in front her bowed face was the darkest thing in the picture)
      const EXFL55 = { rim: [0.34, 0.44, 0.68], key: [0.14, 0.13, 0.14], face: [0.58, 0.52, 0.50], side: 1, prof: 0.4 };
      function exGrade(t) {
        if (!WORLD.gradeOver) return;
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link - 0.05 || t > T.quiet + 2.2) { if (EXGR.on) { EXGR.on = false; WORLD.gradeOver(null, 0); filmLightSet(null); } return; }
        const B0 = GRADES.LAMPS, C = EXGR.cold, c = smo(c01((t - T.link + 0.2) / 1.6)) * (1 - smo(c01((t - T.quiet) / 2.2)));
        const wl = linkHeld != null ? Math.exp(-Math.pow((t - linkHeld + 0.4) / 0.8, 2)) : 0, g = {};
        for (const q of ['black', 'contrast', 'sat', 'glow', 'knee', 'grain', 'vignette', 'split']) g[q] = B0[q] + ((C[q] != null ? C[q] : B0[q]) - B0[q]) * c;
        for (const q of ['shadow', 'high']) g[q] = [0, 1, 2].map(i => B0[q][i] + ((C[q] || B0[q])[i] - B0[q][i]) * c);
        g.glow += 1.1 * wl; g.knee = Math.max(0.3, g.knee - 0.3 * wl); g.black = Math.max(0, g.black - 0.02 * wl);
        /* (24 Dec 2026, read in pictures ten a second, all four endings) THE WHITE OF THE CONNECTION WAS ORANGE: a lamp's light passes the glow's knee in red long before it does in blue, so her face, his back and the whole wall burned like a fire; and it began,
           at its full strength, a sixth of a second BEFORE the picture changes. It begins with the picture of the glass now, and its colour goes as it comes: the room whitens, and warms again as it leaves */
        { const wh = smo(c01(wl * 1.15)); g.sat *= 1 - 0.85 * wh; for (const i of [0, 1, 2]) { g.high[i] += ([1.03, 1.04, 1.08][i] - g.high[i]) * wh; g.shadow[i] += ([1, 1, 1.05][i] - g.shadow[i]) * wh; } }
        /* (22 Dec 2026, every shot of it looked at: as the room goes cold and dark his face went with it, and what he feels is the picture. His own light up by as much as the grade takes away, colder at its edge) */
        EXGR.on = true; WORLD.gradeOver(g, 0); filmLightSet(EXFL55);
      }
      const _xe = new THREE.Vector3(), _xd = new THREE.Vector3();
      function exCam(t) {
        if (!Number.isFinite(T.link) || !Number.isFinite(T.quiet) || t < T.link || t >= T.quiet + 2.0 || EX.black) return;
        if (!isPov(t) || (dm2in && t >= T.dm2 + 0.3 && t < T.dm2 + 4.4)) return;                                                       // (his own eyes on the glass only: a picture of him from outside is left as it is framed)
        const nar = isNarrow(), w = performance.now() / 1000;
        const out = 1 - smo(c01((t - T.quiet) / 2.0));
        let rk = 0; for (const a of ANS) rk += smo(c01((t - a + 0.6) / 1.2)); rk = ANS.length ? rk / ANS.length : 0;
        const kb = Math.exp(-Math.max(0, w - (EX.bangAt || -9)) * 6), kt = Math.exp(-Math.max(0, w - (EX.tapAt || -9)) * 9) * (EX.tapK || 0.5);
        camera.getWorldPosition(_xe); _xd.set(MID[0] - _xe.x, MID[1] - _xe.y, MID[2] - _xe.z); const D = _xd.length(); if (D < 0.3) return; _xd.multiplyScalar(1 / D);
        /* the dolly-zoom as the connection takes him */
        /* (22 Dec 2026, tools/filmcheck, every ending: it began at its full strength in one frame, the lens 45 % wider and half a metre nearer between two pictures: a jolt (v25.5: a lens
           changing in one frame while the eye and its subject stay put). It comes on over a second and lets go over the three after (over 0.4 s the check still read its start
           as a step of the lens) */
        if (linkHeld != null && t >= linkHeld && t < linkHeld + 4.0) {
          const on = isB ? 1.8 : 1.0, u = smo(c01((t - linkHeld - on) / (4.0 - on))), z = 1 + 0.45 * smo(c01((t - linkHeld) / on)) * (1 - u), F = camera.fov * Math.PI / 180;      // (B's lens stands five metres off and has a metre and a half to go: longer over it)
          f1Lens(2 * Math.atan(Math.tan(F / 2) * z) * 180 / Math.PI);
          const pull = D - D / z; yaw.position.addScaledVector(_xd, pull);
        }
        const near = (nar ? 0.2 : 0.32) * rk + (nar ? 0.1 : 0.18) * Math.min(1, EX.press || 0) + 0.035 * kb + 0.085 * kt;
        yaw.position.addScaledVector(_xd, Math.min(D - 0.6, near) * out);
        camera.rotation.z += (0.01 * smo(c01((t - T.link) / 0.9)) + 0.07 * rk) * out;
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
        w.xheld = qk * (1 - into(T.change + 1.0 + 0.8 * (T.musLate || 0), 3.0));
        /* (23 Dec 2026, R125's debug, and R56: "There must always be some music at any point": the film's clock stands at the black while THE NIGHT is up, and a bed asked for by that clock stood at a sixth
           of itself, the ending's own piece already going down on the wall's: the card was read in all but silence. Whole from the black on; the bed's own ease brings it in) */
        w.card = t >= T.black - 0.02 ? 1 : into(T.black - 0.4, 1.6);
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
        if ((k === 'B' || k === 'C') && Number.isFinite(T.link) && Number.isFinite(T.quiet)) w.herb = 0.42 * into(T.link + 0.5, 1.5) * (1 - into(T.quiet + 1.0, 2.0)) * airRest(k, 'cheryl', T, t);
        w.zb = (EX.zbT || 0) * airRest(k, 'zavier', T, t);
        return w;
      };
      /* (M8) the doors heard as the picture opens and shuts them: hers as she goes out (A, D) and as they leave (B), hers again as
         he goes out after her (A, D), his own room's as she comes down from it (D). Each once, inside its moment (a seek far past
         it stays silent) */
      const heardDoor = {};
      const doorAt = (key, t, at, name, vol, pan) => { if (!heardDoor[key] && Number.isFinite(at) && t >= at && t < at + 1.2) { heardDoor[key] = true; sfx55(name, vol, pan); } };
      /* ---------------------------------------------------------------- WHERE THEY ARE AND WHERE THEY LOOK */
      const PT = { ch: headAt('cheryl'), zv: headAt('zavier'), glass: () => [MA[0] - 0.2, 1.54, MA[2]], in: () => [R6.X(5.7), 1.56, R6.Z(-0.7)], door: () => [R6.X(0), 1.4, dz6], thru: () => [FL9.x - 0.95, 1.42, dz6], /* (going out by it she looks through it, to the corridor's far wall: her eyes held to the doorway itself were thrown aside as she walked past it) */ floor: () => [HC.x + 0.5 * Math.sin(HCr), 0.3, HC.z + 0.5 * Math.cos(HCr)], far: () => [FL9.x, 1.4, dz6 + 8], clerk: () => { const c = STATION.lobby.clerk; return [c.x, 1.62, c.z]; },
        seat5: () => [WORLD.LOBCHAIR.at[0], 0.5, WORLD.LOBCHAIR.at[2]], lift: () => [LX, 1.5, LBZ], win: () => [R12.X(7.6), 1.1, R12.Z(1.7)], wall: () => [R12.X(4.2), 1.5, R12.Z(-0.2)], down: () => { const g = cast.zavier.group.position, r = cast.zavier.group.rotation.y; return [g.x + Math.sin(r) * 1.2, 0.4, g.z + Math.cos(r) * 1.2]; }, herD: () => { const g = cast.cheryl.group.position, r = cast.cheryl.group.rotation.y; return [g.x + Math.sin(r) * 1.2, 0.5, g.z + Math.cos(r) * 1.2]; } };
      const LKH = { A: [[-9, 'zv'], [her0 + 0.2, 'thru'], [her1 + 0.2, 'door'], [T.out + 3.0, 'zv'], [T.zv55a3 + 5.2, 'herD'], [T.ch55a4 - 0.4, 'zv'], [T.zv55a7 + 3.0, 'herD'], [T.zv55a7 + 5.5, 'zv'], [T.lobby, 'clerk'], [T.ch55a5 + 1.2, 'zv'], [T.ch55a5 + 2.6, 'lift']],
        B: [[-9, 'zv'], [her0 + 0.2, 'door'], [T.ch55b2 - 0.6, 'zv'], [T.link, 'zv'], [T.zv55b1 + 4.0, 'herD'], [T.ch55b5 - 0.4, 'zv'], [T.lobby, 'clerk'], [CKE + 0.2, 'lift']],
        C: [[-9, 'zv'], [T.link, 'glass'], [T.a1, 'zv'], [T.zv55l2 + 2, 'glass'], [T.a2, 'zv'], [T.lobby, 'seat5'], [T.ch55c4 + 1.6, 'zv'], [T.ch55c5 + 3.2, 'herD'], [T.ch55c5 + 5.2, 'zv']],
        D: [[-9, 'zv'], [her0 + 0.2, 'thru'], [T.out, 'zv'], [T.ch55d4 + 1.6, 'herD'], [T.ch55d10 - 0.3, 'zv'], [T.lobby, 'clerk'], [CKE - 0.2, 'lift']] }[k];
      const LKZ = { A: [[-9, 'ch'], [her0 + 3.0, 'door'], [T.zv55a2 + 0.9, 'glass'], [T.link - 0.2, 'in'], [T.quiet + 1.2, 'down'], [T.zv55q1 + 4.4, 'glass'], [T.change + 0.4, 'door'], [T.out + 3.6, 'ch'], [T.zv55a3 + 2.4, 'floor'], [T.zv55a3 + 4.4, 'ch'], [T.zv55a7 + 1.4, 'floor'], [T.zv55a7 + 5.0, 'ch'], [T.lobby, 'clerk'], [CKE + 0.3, 'lift'], [T.after, 'win'], [T.ch55a7, 'wall'], [T.zv55a6, 'win']],
        B: [[-9, 'ch'], [her0 + 3.6, 'door'], [T.ch55b2 - 0.6, 'in'], [T.quiet + 1.2, 'down'], [T.zv55q1 + 4.4, 'glass'], [T.change + 0.6, 'ch'], [T.zv55b1 + 2.6, 'down'], [T.zv55b1 + 5.0, 'ch'], [T.zv55b2 + 1.6, 'down'], [T.ch55b7 - 0.2, 'ch'], [T.lobby, 'clerk'], [CKE + 0.3, 'lift'], [T.after, 'win'], [T.ch55b6 + 0.6, 'wall']],
        C: [[-9, 'ch'], [T.link - 0.2, 'in'], [T.quiet + 1.2, 'down'], [T.zv55q1 + 4.4, 'glass'], [T.change + 0.5, 'ch'], [T.lobby, 'ch'], [T.ch55c5 + 1.0, 'seat5'], [T.zv55c4 - 0.3, 'ch']],
        D: [[-9, 'ch'], [T.zv55d1 + 0.8, 'glass'], [T.zv55d1 + 2.2, 'ch'], [her0 + 3.0, 'door'], [shut1 + 0.55, 'in'], [T.quiet + 1.2, 'down'], [T.zv55q1 + 4.4, 'glass'], [T.change + 0.4, 'door'], [T.out + 3.2, 'ch'], [T.zv55d2 - 0.2, 'floor'], [T.zv55d2 + 1.9, 'ch'], [T.lobby, 'ch']] }[k];
      const LKC = k === 'A' ? [[-9, 'ch'], [T.ch55a5 - 0.3, 'zv']] : null;      // (the clerk, his line said, looks after them as they go)
      const DOOR12K = { k: -1 }, OWNZ = { x: OWN[0], z: OWN[2] }, RYAFTER = ryZH + 1.25, RYDOOR = ryZH + angTo(ryZH, toward(HIM6, { x: FL9.x, z: dz6 })); let dm2in = false;
      const ryDesk = -Math.PI / 2, SCr = toward(SC, HC), HCr = toward(HC, SC), ZB = { x: R6.X(2.42), z: R6.Z(3.08) }, SB = { x: R6.X(1.0), z: R6.Z(2.90) };   // (R118: she stood at the wardrobe's corner, 26 cm from its doors)
      const LCH = { h: { x: LX + 4.30, z: LZ - 1.35 }, z: { x: LX + 2.98, z: LZ - 1.89 } };      // (R113: a metre and four tenths between them: at a metre, seen from past the sofas, their hands seemed to meet)
      return stubFilm('end' + k, keys, looks, (t) => { if ((k === 'C' || k === 'D') && t >= T.after && WORLD.morn) WORLD.morn();
        FT55 = t; const C = cast.cheryl, Z = cast.zavier, pov = isPov(t) || (HK && t >= T.hook - 1.1 && t < T.zv55q2 - 0.15);
        /* (the voice's own picture in the second DON'T MOVE's place, only while he has not moved) */
        if (k === 'D' && WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(t >= T.zv55d1 + 2.30 && t < T.zv55d1 + 4.20);
        if (R12.mirror && R12.mirror.u) R12.mirror.u.dim.value = (k === 'A' && t >= T.ch55a7 - 0.16 && t < T.zv55a6 - 0.15) || (isB && t >= T.ch55b6 - 0.16 && t < T.ch55b6 + 5.4) ? 1.15 : REFL.some(w => t >= w[0] - 0.02 && t < w[1]) ? 1.35 : 0.86;      // (the still mirror: his face in it was under half as bright as close up, and his eyes read as shut)
        if (DM2.length && t >= T.dm2 && t < T.a6 - 0.9) { const want = !EX.flinch; if (want !== dm2in) { dm2in = want; if (want) { keys.push(...DM2); keys.sort((a, b) => a.t - b.t || (a.cut ? 1 : 0) - (b.cut ? 1 : 0)); } else for (const q of DM2) { const i = keys.indexOf(q); if (i >= 0) keys.splice(i, 1); } } }
        const inDm2 = dm2in && t >= T.dm2 + 0.3 && t < T.dm2 + 4.4;
        bedsFilm(endBeds(t));
        if (door0 >= 0) { doorAt('o', t, door0, 'u55door', 0.6, 0.2); doorAt('s', t, door1 + 0.5, 'u55doorshut', 0.6, 0.2); }
        if (isB) doorAt('b', t, T.ch55b2 - 2.5, 'u55door', 0.6, 0);
        if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) { doorAt('x', t, T.out + (k === 'D' ? 2.6 : 3.0), 'u55door', 0.55, 0); if (k === 'D') doorAt('d', t, T.out - 0.7, 'u55door', 0.45, 0.4); }
        if (k === 'D') WORLD.bkScreen(t >= T.after && Number.isFinite(T.ch55d6) ? smo(c01((t - T.ch55d6 + 0.25) / 0.2)) : 0);
        const said = (n) => Number.isFinite(T[n]) && t >= T[n] - 0.25 && t < T[n] + (SECS[n] || 2.5) - 0.2;
        if (C) C.force = 0; if (Z) Z.force = 0;
        if (t < T.lobby) {
          let open = door0 >= 0 ? smo(c01((t - door0) / 0.9)) * (1 - smo(c01((t - door1) / 1.1))) : 0;
          if (isB) open = smo(c01((t - T.ch55b2 + 2.40) / 0.75));       // (and she is on its sill, and in a phone's narrow picture, as she begins to call him)
          if ((k === 'A' || k === 'D') && Number.isFinite(T.out)) open = Math.max(open, smo(c01((t - T.out - (k === 'D' ? 2.6 : 3.0)) / 0.9)));
          WORLD.doorOpen(9, 916, open); WORLD.doorOpen(9, 914, k === 'D' && Number.isFinite(T.out) ? smo(c01((t - T.out + 0.75) / 0.9)) : 0);
          /* her. (R87: "When cheryl leaves her room, the door clips through her body": nobody stands in the leaf's way as it swings: she waits 1.3 m in until it has opened past her) */
          if (k === 'A' && P && t < T.door + 0.75) { const IN = [OUT[0], OUT[1], ENTRY6.wait]; walkP(C, IN, her0, her0 + walkSecs(IN, VOUT), t, -Math.PI / 2, ryHB, undefined, undefined, 0.8); }
          else if (k === 'A' && P && t < T.out) walkP(C, OUTW.slice(1), T.door + 0.75, her1, t, SCr, -Math.PI / 2);
          else if ((k === 'A' || k === 'D') && t < T.link) { if (k === 'D') C.gl55 = { t: cutGo + 0.5, at: PT.glass }; if (t < cutGo) standF(C, HB.x, HB.z, ryHB, t); else walkP(C, OUTW, her0, her1, t, k === 'A' ? SCr : Math.PI / 2, null, undefined, k === 'A' ? 'Shaken' : undefined); if (k === 'D' && t > shut1) hideF(C); }
          else if (k === 'A') standF(C, SC.x, SC.z, SCr, t);      // (seen whole across the corridor she stands and waits for him: from this far her Shaken take, bent forward from the hips, reads as a stoop)
          else if (k === 'D') { if (t < T.out - 0.3) hideF(C); else { const C4 = [[FL9.x + 0.55, dz4], [FL9.x - 0.12, dz4 - 0.7], [FL9.x - 0.24, dz6 + 2.6], [SC.x, SC.z]], c0 = T.out - 0.1; walkP(C, C4, c0, c0 + walkSecs(C4, 1.65), t, SCr, -Math.PI / 2); } }      // (R93: his door is opening as the picture comes to the corridor, and she comes out of it)
          /* (she stops at the door itself, clear of the leaf as it opens (5 cm more since her trunk goes with her head, build 197: the motion check found the leaf 7 mm in her for one picture); then through it, and calls him from the doorway) */
          else if (isB) { const ATD = [R6.X(0.80), R6.Z(2.75)], SILL = [R6.X(-0.30), R6.Z(3.48)], HBW = [[HB.x, HB.z], [R6.X(4.75), R6.Z(2.75)], [R6.X(1.6), R6.Z(2.70)], ATD], HBX = [ATD, SILL];
            /* (24 Dec 2026, a blind judge: "the door opens with her hands at her sides"; "he closes right up behind her in the doorway". She comes to a stop AT the door, her back to the picture and the handle before her, and it opens; she goes through it and turns in the doorway itself,
               a metre and a half from where he stops (R115): it was one, on the room's side of the sill. A hand's breadth to the hinges' side, so the corridor's lamp stands clear of her head in every picture of the two) */
            C.gl55 = { t: her0 + 1.3, at: PT.glass }; const tD = her0 + walkSecs(HBW, VHURRY), tG = T.ch55b2 - 1.95; C.hold55 = (q) => q > tD - 0.6 && q < tG + 0.6 ? ['Walk_Flee', 0.12 + 0.55 * smo(c01((q - tG + 0.58) / 0.55)), smo(c01((q - tD + 0.55) / 0.45)) * (1 - smo(c01((q - tG - 0.12) / 0.45)))] : null;
            if (t < T.ch55b2 - 1.95) walkP(C, HBW, her0, her0 + walkSecs(HBW, VHURRY), t, toward({ x: ATD[0], z: ATD[1] }, { x: R6.X(0.03), z: R6.Z(2.95) }), ryTH, undefined, undefined, 0.6);
            else if (t < T.change + 0.3) walkP(C, HBX, T.ch55b2 - 1.95, T.ch55b2 - 1.95 + walkSecs(HBX, 1.5), t, toward({ x: SILL[0], z: SILL[1] }, OWNZ), toward({ x: ATD[0], z: ATD[1] }, { x: R6.X(0.03), z: R6.Z(2.95) }));
            else walkP(C, [SILL, [SB.x, SB.z]], T.change + 1.6, T.change + 1.6 + walkSecs([SILL, [SB.x, SB.z]], VHER), t, toward(SB, ZB), toward({ x: SILL[0], z: SILL[1] }, OWNZ)); }
          else { const bk = t >= T.change + 0.3; standF(C, bk ? HA6.x : HB.x, bk ? HA6.z : HB.z, bk ? ryAH : t < T.link - 0.06 ? ryTH : ryHB, t, t >= T.quiet && t < T.ch55c3 - 0.2 ? 'Shaken' : null); }      // (C: once it is over she has stepped back from him: on the cut from his face, where she is not drawn)
          /* him: where he stands as it takes him; to the glass (B); to her */
          if (pov && !inDm2) hideF(Z);
          else if (t < T.link - 0.06 && zw) { const [pts, z0, z1] = zw, e = z0 + walkSecs(pts, isB ? 1.5 : 1.15);
            if (z1 != null && t >= z1) walkP(Z, pts.slice().reverse(), z1, z1 + walkSecs(pts, 1.25), t, ryZG, null, TAKES.zavier.walk, TAKES.zavier.rest);
            /* (B, 24 Dec 2026, the same judge: "he never watches her go". He comes round after her as she goes, his head first, and sets off from there; and his walk ends in its own turn back to the glass, as she speaks from the door) */
            else if (isB && t < z0) { if (t < her0 + 0.5) standF(Z, HT6.x, HT6.z, ryTZ, t + 1.7); else turnF(Z, [HT6.x, HT6.z], null, ryTZ, RYAFTER, her0 + 0.5, 1.35, t, t + 1.7); }
            else walkP(Z, pts, z0, e, t, isB ? ryZG : -Math.PI / 2, isB ? RYAFTER : ryZH, TAKES.zavier.walk, TAKES.zavier.rest, isB ? 0 : 0.6); }
          else if (t < T.link - 0.06) { const tz = k === 'D' ? shut1 + 0.7 : T.zv55a2 + 0.6;      // (24 Dec 2026, the same judge: "he never watches her go". He comes round after her, stays with his face to the door she went by, and only then turns to the glass: in A as his own voice says he stayed alone)
            if (shut1 > 0) { if (t < shut1) turnF(Z, [HIM6.x, HIM6.z], null, ryZH, RYDOOR, her0 + 0.75, 2.0, t, t + 1.7); else turnF(Z, [HIM6.x, HIM6.z], null, RYDOOR, ryZG, tz, 2.1, t, t + 1.7); }
            else turnF(Z, [HT6.x, HT6.z], null, ryTZ, ryTG, T.link - 1.9, 1.5, t, t + 1.7); }
          else if (isB && t >= T.walkin) { const IN = [BSTOP6, ...ZARC6A.slice().reverse(), [NEAR[0], NEAR[2]]], BACK = [[NEAR[0], NEAR[2]], ...ZARC6A, [ZB.x, ZB.z]];
            if (t < T.change + 0.3) walkP(Z, IN, T.walkin, T.walkin + walkSecs(IN, 1.2), t, ryZG, ryZG, TAKES.zavier.walk, TAKES.zavier.rest);
            else walkP(Z, BACK, T.change + 0.6, T.change + 0.6 + walkSecs(BACK, 1.25), t, toward(ZB, SB), ryZG, TAKES.zavier.walk, TAKES.zavier.rest); }
          else if ((k === 'A' || k === 'D') && t >= T.out - 0.3) walkP(Z, HOUT, T.out - 0.3, T.out - 0.3 + walkSecs(HOUT, k === 'D' ? 1.5 : 1.35), t, HCr, ryOut, TAKES.zavier.walk, TAKES.zavier.rest);
          /* (he turns to the way out where he stands, before his first step: the about-face and the walk's first corner together were a spin) */
          else if ((k === 'A' || k === 'D') && Number.isFinite(T.out) && t >= T.out - 2.6) turnF(Z, [OWNZ.x, OWNZ.z], null, ryZG, ryOut, T.out - 2.6, 2.3, t, t + 1.7);      // (R273: the time a man takes over it, 2.3 s, where it had 1.5)
          else standF(Z, OWNZ.x, OWNZ.z, t < T.change + 0.3 || k !== 'C' ? ryZG : ryAZ, t + 1.7);
          /* (23 Dec 2026, every phone picture read: in B's pictures of him from the glass she stands a step behind him, and so long a lens, five metres off, laid her against his shoulder like a couple's portrait
             or left a sliver of her sleeve beside his. It is his face alone: she is not drawn in them) */
          if ((isB && (isNarrow() ? /^(front|glass[1-3])/ : /^front/).test((keys.filter(q => q.cut && q.t <= t).pop() || {}).name || '')) || (k === 'C' && (t > T.change ? /^(instinct|toHim)/ : /^instinct/).test((keys.filter(q => q.cut && q.t <= t).pop() || {}).name || ''))) hideF(C);
          eyesF('cheryl', LKH, PT, t); if (Z && Z.group.visible) {
            /* (25 Dec 2026) HE MOVES AS HE SPEAKS: while an answer comes out of him his head goes with it, two or three degrees, his eyes staying where they are */
            const gw = gripOf(T, t); let nd = 0; if (k === 'A' || k === 'D') for (const q in T) { if (!/^zv55v/.test(q) || !(t > T[q] && t < T[q] + (SECS[q] || 3))) continue; const n = SECS[q] || 3, i = q.charCodeAt(5) + q.length, u = t - T[q], e = smo(c01(u / 0.35)) * (1 - smo(c01((u - n + 0.5) / 0.5))); nd = 0.18 * e * (0.5 - 0.5 * Math.cos(u * 2 * Math.PI * 1.15 + 0.35 * Math.sin(u * 2.3 + i))) * (0.62 + 0.38 * Math.sin(u * 1.7 + i * 2.1)); }
            /* (25 Dec 2026: under `in`, the name his look has through every one of these words, the nod had moved nothing; and at 0.075 it was half a degree, his neck taking a third of it: 0.18 is the two degrees meant. And while they have him his eyes are level, on his own in the glass; a look a hand's width down into it had taken his lids down with it) */
            if (nd || gw > 0) { const at = (f) => Object.assign({}, PT, { glass: () => f(PT.glass()), in: () => f(PT.in()) }), hz = headAt('zavier'), E = at((g) => [g[0], g[1] + (hz()[1] - g[1]) * gw, g[2]]);
              eyesF('zavier', LKZ, at((g) => [g[0], g[1] - nd, g[2]]), t); F1.eyesOn.zavier = () => headTo(Z, LKZ, E, t + 0.16, 0.001, null, 0, () => { const q = hz(); return { x: q[0], y: q[1], z: q[2] }; }); }
            else eyesF('zavier', LKZ, PT, t);
          } else F1.eyesOn && delete F1.eyesOn.zavier;
          /* (M6) the exchange drives the mirror from its live state; before it and after it, the film's own clock */
          if (EX.on) { const now = performance.now() / 1000;
            WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', EX.shake, now, -1, EX.tilt, EX.swing || 0);
            WORLD.mirrorFx('r916', { ripple: EX.ripple, t: now, side: -1, press: EX.press, pc: EX.pc, crack: EX.crack, crackS: EX.crackS });
            if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', exMarks(now));
            exRoom(now, t, true, false); }
          else { WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', t < T.link - 0.05 ? 0.35 : 0, t, -1, 0);      // (it stops with the cut, 0.05 s before the link: the still shot of the glass began with two pictures of the last shaking, and the city in it sprang 25 points as it stopped)
            if (WORLD.mirrorMarks) WORLD.mirrorMarks('r916', null);
            exRoom(performance.now() / 1000, t, false, Number.isFinite(T.quiet) && t >= T.quiet); }
        } else if (t < T.after) {
          clerkAt(t);
          if (k === 'C') { standF(C, LCH.h.x, LCH.h.z, toward(LCH.h, LCH.z), t); standF(Z, LCH.z.x, LCH.z.z, toward(LCH.z, LCH.h), t + 1.7); }
          else if (WL) { const [HL, ZL, w0] = WL, hw = w0 + (ZL ? 2.9 : 1.5); /* (R110, R115: he goes first, she after him and well behind) */ walkP(C, HL, hw, hw + walkSecs(HL, 1.1), t, Math.PI, ryDesk, undefined, undefined, 1); if (ZL) walkP(Z, ZL, w0, w0 + walkSecs(ZL, 1.15), t, Math.PI, ryDesk, TAKES.zavier.walk, TAKES.zavier.rest, 1); else standF(Z, LX + 0.55, LZ - 1.3, toward({ x: LX + 0.55, z: LZ - 1.3 }, { x: LX - 1.5, z: LBZ }), t + 1.7); }
          eyesF('cheryl', LKH, PT, t); eyesF('zavier', LKZ, PT, t); if (LKC) eyesF('clerk', LKC, PT, t, { lim: 0.7 });
        } else if (k === 'C') { hideF(Z); F1.eyesOn = null; dozeF(WORLD.LOBCHAIR.at, WORLD.LOBCHAIR.ry, t); clerkAt(t); filmLightSet(AFL55); }
        else if (k === 'D') { hideF(C); hideF(Z); F1.eyesOn = null; }
        else { hideF(C); if (Z) Z.hold55 = () => ['Arms_In', 0, smo(c01((0.95 - Math.abs(R12.X(0.94) - Z.group.position.x)) / 0.5))];      /* (R246: his arms swing as wide as he stands now, and between the open leaf and the wardrobe's end there is half a metre: he draws them in as he passes, as anybody does) */
          walkP(Z, IN12, w12, e12, t, ryWin, Math.PI / 2 * -1, TAKES.zavier.walk, TAKES.zavier.rest); eyesF('zavier', LKZ, PT, t); if (F1.eyesOn) delete F1.eyesOn.cheryl; }
        if (t < T.lobby || (t >= T.after && k !== 'C')) hideF(cast.clerk);
        { const st = t >= T.lobby && (t < T.after || k === 'C' || k === 'D') ? t : null; if (WORLD.streetTraffic) WORLD.streetTraffic(st, null, 150); if (WORLD.streetPeople) WORLD.streetPeople(t >= T.after ? st : null); }
        if (k === 'A' || isB) { const on12 = t >= T.after + 0.15, d12 = t >= T.after ? smo(c01((t - T.after - 0.55) / 1.0)) * (1 - smo(c01((t - w12 - 2.6) / 1.2))) : 0;
          if (WORLD.doorLed) WORLD.doorLed(12, 1203, on12);
          if (Math.abs(d12 - DOOR12K.k) > 1e-4) { DOOR12K.k = d12; WORLD.doorOpen(12, 1203, d12); } }
      }, (t) => {
        /* his breath while his look is taken (a few millimetres, on the wall clock: the film's own stands while a round is open); a pull on his arm (B's second answer) or her shaking (C's
           fifth): the lens knocked aside and easing back on the wall clock */
        if (EX.on && !EX.black && isPov(t)) { const w = performance.now() / 1000; yaw.position.y += Math.sin(w * 1.35) * 0.004; pitch.rotation.x += Math.sin(w * 1.35 + 0.6) * 0.0012; }
        exCam(t); exGrade(t);
        camera.rotation.y = 0;
        if (!(EX.jolt > 0)) return;
        const u = performance.now() / 1000 - EX.joltAt, k0 = EX.jolt * Math.exp(-u * 3.2);
        if (k0 < 0.002) { EX.jolt = 0; return; }
        camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y = Math.sin(u * 17 + 0.7) * 0.05 * k0;
      }, () => { F1.eyesOn = null; if (WORLD.streetTraffic) WORLD.streetTraffic(null); if (WORLD.streetPeople) WORLD.streetPeople(null); hideF(cast.zavier); for (const P of [cast.cheryl, cast.zavier]) if (P) { P.faceGaze = null; P.force = null; } if (WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); if (R12.mirror && R12.mirror.u) R12.mirror.u.dim.value = 0.86; });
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
      FALL55, FALLSLOW: { k: FSLOW, w: 0.62 }, fallLeft: FALL_LEFT,
      /* (R66) every body's paint made ready under the curtain (d_play.js ready), in the order the opening lays it on: the
         street's lamps on hers (phoneLight, the lamp at nothing), then the films' own key and rim on everyone's (c_cast.js
         filmLightHook, which the films' tick otherwise lays the first frame a body is drawn: in the opening, on screen) */
      feetWarm,
      lampWarm: () => { if (cast.cheryl && cast.cheryl.ready) phoneLight(cast.cheryl, 0);
        for (const P of people) if (P.ready && P.group) { filmLightHook(P); if (P.plU) plFloor(P, P.plU, false, 0, true); } },
      end: endPic, ex: EX, exReset, rec: REC, recReset, quickOpen, quickShut, QUICKSLOW, markAt,
      /* (R33's C4) a glimpse coming true: the vision's own look laid over the place's for a moment (y_endings.js glimFlash) */
      visionLook: (on, secs = 0, day = false) => { if (WORLD.gradeOver) WORLD.gradeOver(on ? (day ? GRADES.VISIONDAY : GRADES.VISION) : null, secs); },
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit, seg: F1.film ? F1.seg : null }),
      people: () => people, shot: () => F1.shot
    };
