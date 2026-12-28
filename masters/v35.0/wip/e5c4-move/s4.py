import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move'); from lib import rep
F='c_yfilm.js'
rep(F, "    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);\n",
"""    /* (v35.0, the motion check's 40 faults of the lens. Between two keys the track carries the POINT looked at in a straight line (f1Track): where the two lie on either side of his eye that point goes
       past his face, and the picture was thrown round in a frame or two: 293 degrees a second in one frame as his eyes go from Ryan to the road, 2,940 in the turn's first pictures. A key marked `turn`
       is reached by its ANGLES instead (the track's own way with a key that names its yaw), so the turn before it and the one after it are even from end to end. And a turn has the time a head
       needs: at least a second for 45 degrees, two for half a circle) */
    const keyAt = (t, name, eye, at, o = {}) => { const K = Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
      if (K.turn) { const yp = () => { const p = f1v(K.eye), q = f1v(K.at), dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]; return [Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz))]; };
        Object.defineProperties(K, { yaw: { get: () => yp()[0], enumerable: true }, pitch: { get: () => yp()[1], enumerable: true } }); }
      return K; };
""")
# the opening
rep(F, "      keys.push(keyAt(T.turn, 'ring', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));\n      keys.push(keyAt(T.road, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58 }));\n",
"""      /* (at T.turn his eyes went to Ryan for a third of a second and back to Auntie Lily, whose line it is: a twitch. They go to her, and with Ryan's own line to him; then round to the road) */
      if (!keys.some(K => K.t > T.turn && K.t < T.turn + 0.6)) keys.push(keyAt(T.turn, 'ring', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));
      keys.push(keyAt(T.road, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58, turn: true }));
""")
# the fence
rep(F, "        keyAt(T.top, 'stair', eye, top, { fp: 56, fd: 46 }),\n", "        keyAt(T.top, 'stair', eye, top, { fp: 56, fd: 46, turn: true }),\n")
rep(F, "        keyAt(T.group, 'group', eye, grp, { fp: 64, fd: 54 })\n      ];\n", "        keyAt(T.group, 'group', eye, grp, { fp: 64, fd: 54, turn: true })\n      ];\n")
rep(F, "        keys.push(keyAt(T.back + 2.4, 'the buildings', eye, PA.mid, { fp: 60, fd: 52 }));\n", "        keys.push(keyAt(T.back + 2.4, 'the buildings', eye, PA.mid, { fp: 60, fd: 52, turn: true }));\n")
rep(F, "      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72 }));\n", "      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72, turn: true }));\n")
# the turn
rep(F, "        keyAt(T.look, 'ryan', eye, rface, { fp: 56, fd: 46 }),\n", """        /* (half round, back down the path: on him a third of a second before he speaks. It was done in 0.3 s from the film's first frame) */
        keyAt(T.ry54t1 - 0.3, 'ryan', eye, rface, { fp: 56, fd: 46, turn: true }),
""")
# the bob under his own feet
rep(F, "    function wkBob(dist, k) { const ph = dist / 0.65 * Math.PI; return [Math.sin(ph * 0.5) * 0.012 * k, Math.abs(Math.sin(ph)) * 0.026 * k - 0.013 * k]; }\n",
"""    /* (v35.0: up and down once a step, evenly. It was |sin|, which turns round in one frame at every footfall like a ball on a floor: 0.36 m a second changed in a thirtieth of a second, a jolt a step) */
    function wkBob(dist, k) { const ph = dist / 0.65 * Math.PI; return [Math.sin(ph * 0.5) * 0.012 * k, -Math.cos(ph * 2) * 0.013 * k]; }
""")
# ending A
rep(F, "    const goAt = () => { const R = TURNAT.ryan; return [R.x, 1.45, R.z]; };\n", "    const goAt = () => { const R = TURNAT.ryan; return [R.x, 1.55 - 0.1 * smo(goP().u), R.z]; };       // (from the height his eyes were on already: v35.0)\n")
rep(F, "        keyAt(T.ds54A1 + 0.35, 'desmond', endEye, spot(dI), { fp: 60, fd: 50 }),\n", "        keyAt(T.ds54A1 + 0.75, 'desmond', endEye, spot(dI), { fp: 60, fd: 50, turn: true }),\n")
# ending A's held walk: he and the eye follow the held share a quarter of a second behind it, so letting go and taking hold again never starts or stops anybody in one frame
rep(F, "    const WLKP = { s0: RS.ryan - 1.0, d0: -0.15, s1: RS.lampA - 0.6, d1: 0.25, turn: 0.08, fill: 10, led: 28, ledV: 0.45, pay: 2.2, payMax: 16, go: 4.3 };\n",
"""    /* (v35.0: `turn` was 0.08 of the ten seconds: half a circle from Ryan to the road in 0.8 s, and the walk begun at its full pace on the frame after. Two seconds and a fifth now, the walk picked up over
       more than half a second and then at a metre a second. `at` is where the bodies are in the share held (`pos`): a quarter of a second behind it, so a hold let go or taken up again stops and starts nobody in one frame) */
    const WLKP = { s0: RS.ryan - 1.0, d0: -0.15, s1: RS.lampA - 0.6, d1: 0.25, turn: 0.22, start: 0.06, lag: 0.22, fill: 10, led: 28, ledV: 0.45, pay: 2.2, payMax: 16, go: 4.3 };
""")
rep(F, "    function wkReset() { Object.assign(WLK, { pos: 0, up: 0,", "    function wkReset() { Object.assign(WLK, { pos: 0, at: 0, eMove: 0, over: null, up: 0,")
rep(F, "    const wkU = () => c01((WLK.pos - WLKP.turn) / (1 - WLKP.turn));\n", "    const wkU = () => { const x = Math.max(0, WLK.at - WLKP.turn), a = WLKP.start; return c01((x < a ? x * x / (2 * a) : x - a / 2) / (1 - WLKP.turn - a / 2)); };\n")
rep(F, "[bx, by] = wkBob(WLK.dist, WLK.rMove);\n", "[bx, by] = wkBob(WLK.dist, WLK.eMove);\n")
rep(F, "      const tk = smo(c01(WLK.pos / WLKP.turn));\n", "      const tk = smo(c01(WLK.at / WLKP.turn));\n")
rep(F, """      const moved = WLK.pos - was;
      WLK.dist += moved * L; WLK.rDist += moved * L * 1.12;
      WLK.rMove += ((moved > 1e-5 ? 1 : 0) - WLK.rMove) * Math.min(1, dt / 0.25);
""", """      /* (each one's own steps by the ground each really covers) */
      const s1 = wkS(), r1 = wkRyanAt(); WLK.at += (WLK.pos - WLK.at) * (1 - Math.exp(-dt / WLKP.lag)); const s2 = wkS(), r2 = wkRyanAt(), go = Math.abs(s2 - s1), rGo = Math.hypot(r2[0] - r1[0], r2[1] - r1[1]);
      WLK.dist += go; WLK.rDist += rGo;
      WLK.eMove += ((go > 0.15 * dt ? 1 : 0) - WLK.eMove) * Math.min(1, dt / 0.25); WLK.rMove += ((rGo > 0.15 * dt ? 1 : 0) - WLK.rMove) * Math.min(1, dt / 0.25);
""")
rep(F, "    /* RYAN THROUGH THE ENDING'S FIRST SCENE: facing the tree, turning to him on \"Look at me\", then at his side on the walk */\n",
"""    /* where Ryan is on the walk: from under the tree to his side, then along with him (road metres) */
    function wkRyanAt() { const e = smo(c01((WLK.at - 0.02) / 0.16)); return [lp(RS.ryan, wkS() + 0.3, e), lp(STATION.turn.ryan.d, -0.95, e)]; }
    /* after the hold: the last of its way run out as the film goes on, `u` seconds after it */
    function wkAfter(u) { const O = WLK.over; if (!O) return; const e = Math.exp(-u / WLKP.lag); WLK.at = 1 - (1 - O.at) * e; WLK.rMove = O.r * e; WLK.eMove = O.e * e; }
    /* RYAN THROUGH THE ENDING'S FIRST SCENE: facing the tree, turning to him on "Look at me", then at his side on the walk */
""")
rep(F, "      const e = smo(c01((WLK.pos - 0.02) / 0.16)), sZ = wkS(), s = lp(RS.ryan, sZ + 0.3, e), d = lp(STATION.turn.ryan.d, -0.95, e), [x, z] = roadPos(s, d);\n", "      const [s, d] = wkRyanAt(), [x, z] = roadPos(s, d);\n")
rep(F, "    function walkADone() { WLK.pos = 1; WLK.up = 0;", "    function walkADone() { WLK.pos = 1; if (WLK.at < 0.9) WLK.at = 1; WLK.over = { at: WLK.at, r: WLK.rMove, e: WLK.eMove }; WLK.up = 0;")
rep(F, "        WLK.ft = t;\n        if (t < T.walk) { if (t >= tGo)", "        WLK.ft = t; if (t > T.hold + 0.01) wkAfter(t - T.hold);\n        if (t < T.walk) { if (t >= tGo)")
# ending B
rep(F, "    const _fvB = new THREE.Vector3(), _fvC = new THREE.Vector3();\n", """    const _fvB = new THREE.Vector3(), _fvC = new THREE.Vector3();
    /* (his eyes go from the place they were on to Ryan's own face over a second, not in the fiftieth of one between two keys: v35.0) */
    const ontoFace = (from, t0, secs = 1.2) => () => lp3(from, ryanFace(), smo(c01((FT54 - t0) / secs)));
""")
rep(F, "        keyAt(T.zv54B1 + 0.62, 'round him', () => bGoEye(T), ryanFace, { fp: 56, fd: 46 }),\n", "        keyAt(T.zv54B1 + 0.62, 'round him', () => bGoEye(T), ontoFace(rface, T.zv54B1 + 0.6), { fp: 56, fd: 46 }),\n")
rep(F, """        keyAt(T.ring - 0.01, 'his face', stand, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ring + 0.7, 'past him', stand, head('rose'), { fp: 60, fd: 50 }),
""", """        /* (past him to who stands there: a third of a circle, a second and two thirds: it was done in 0.7) */
        keyAt(T.ring - 0.7, 'his face', stand, ryanFace, { fp: 50, fd: 42 }),
        keyAt(T.ring + 0.95, 'past him', stand, head('rose'), { fp: 60, fd: 50, turn: true }),
""")
rep(F, "BST.C[1] + (BST.p0[1] - BST.C[1]) * 0.18], { fp: 68, fd: 58 }),\n", "BST.C[1] + (BST.p0[1] - BST.C[1]) * 0.18], { fp: 68, fd: 58, turn: true }),\n")
# ending C
rep(F, "        keyAt(0.02, 'up to him', goEyeC, ryanFace, { fp: 56, fd: 46 }),\n", "        keyAt(0.02, 'up to him', goEyeC, ontoFace(rface, 0.02), { fp: 56, fd: 46 }),\n")
rep(F, "        keyAt(T.ry54C1 + 0.4, 'his face', side, ryanFace, { fp: 48, fd: 40 }),\n", """        keyAt(T.ry54C1 + 0.4, 'his face', side, ryanFace, { fp: 48, fd: 40 }),
        /* (from his "There." round to the others, who stand and look up where he looks: thrown there in a third of a second it was, two seconds now as a head goes) */
        keyAt(T.ry54C1 + 2.35, 'the others', side, [(jA.x + dsm.x) / 2, 1.5, (jA.z + dsm.z) / 2], { fp: 58, fd: 48, turn: true }),
""")
rep(F, "      const jA = spot('jason'), jB = ", "      const jA = spot('jason'), dsm = spot('desmond'), jB = ")
rep(F, "        keyAt(T.zv54C2 + 0.2, 'his face', side, ryanFace, { fp: 50, fd: 42 }),\n", """        /* (on them while she says it, and round to Ryan on "Sitting how?") */
        keyAt(T.zv54C2 - 0.85, 'lily', side, [lily.x, 1.5, lily.z], { fp: 56, fd: 46 }),
        keyAt(T.zv54C2 + 1.0, 'his face', side, ryanFace, { fp: 50, fd: 42, turn: true }),
""")
rep(F, """        keyAt(T.up, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        /* his eyes rise: the lowest limb, a fern, the dark between two limbs (0.6 s up, a breath held, pulled down) */
        keyAt(T.up + 0.6, 'the branches', side, CST.limb, { fp: 50, fd: 42 }),
        keyAt(T.up + 0.95, 'the branches', side, CST.fern, { fp: 48, fd: 40 }),
        keyAt(T.up + 1.3, 'his face', side, ryanFace, { fp: 46, fd: 38 }),
""", """        keyAt(T.up - 0.15, 'his face', side, ryanFace, { fp: 44, fd: 37 }),
        /* his eyes rise: the lowest limb, a fern, the dark between two limbs (v35.0: 1.2 s up, as eyes go that do not want to; a breath held; then he tears them away: a cut, on the heavy fall, to Ryan's
           face. Up in 0.6 s and down in 0.35 the picture was only thrown, and nobody could have said what was up there) */
        keyAt(T.up + 1.05, 'the branches', side, CST.limb, { fp: 50, fd: 42, turn: true }),
        keyAt(T.up + 1.34, 'the branches', side, CST.fern, { fp: 48, fd: 40 }),
        keyAt(T.up + 1.35, 'his face', side, ryanFace, { cut: true, fp: 46, fd: 38 }),
""")
rep('y_endings.js', "api.sfx(T.up + 1.0, 'u54seen', 0.8);", "api.sfx(T.up + 1.35, 'u54seen', 0.8);")
rep('y_endings.js', "        api.step(T.up + 1.0, () => { const K = api.kit; if (K && K.press) K.press(0.5, { secs: 0.35, cine: true }); });\n", "        api.step(T.up + 1.35, () => { const K = api.kit; if (K && K.press) K.press(0.5, { secs: 0.35, cine: true }); });       // (v35.0: with the cut that tears his eyes away, c_yfilm.js picEndC)\n")
# ending D
rep(F, "        keyAt(T.js54D1 + 0.25, 'the crown', eye0, treeAt(10.0), { fp: 42, fd: 36 }),\n", "        keyAt(T.js54D1 + 1.2, 'the crown', eye0, treeAt(10.0), { fp: 42, fd: 36 }),                    // (closer on the crown over a second: it was done in a quarter of one)\n")
rep(F, "        const sh = 0.012 * Math.sin(WLK.ft * 23) * c01(1 - u / 6); return [x + Math.sin(h) * (bx * 1.6 + sh), EYE + by * 1.5, z + Math.cos(h) * (bx * 1.6 + sh)]; };\n",
"        const sh = 0.006 * Math.sin(WLK.ft * 17) * c01(1 - u / 6); return [x + Math.sin(h) * (bx * 1.6 + sh), EYE + by * 1.3, z + Math.cos(h) * (bx * 1.6 + sh)]; };\n")

rep(F, "p1 = roadPos(RS.ryan - 1.0, 0.85), c = [", "p1 = roadPos(RS.ryan - 1.0, 1.1), c = [")        # his way round Ryan a little wider, and spent more slowly as he comes to stand
rep(F, "      const [bx, by] = wkBob(P.u * BLEN[BLEN.length - 1], P.v); return [x + bx * 0.6, EYE + by, z + bx * 0.8]; }\n", "      const [bx, by] = wkBob(P.u * BLEN[BLEN.length - 1], P.v), near = Math.max(0.35, c01(Math.hypot(x - TURNAT.ryan.x, z - TURNAT.ryan.z) / 2.6)); return [x + bx * 0.6 * near, EYE + by * near, z + bx * 0.8 * near]; }       // (an arm's length from a face a step's rise is a nod of the lens: less of it as he comes close)\n")
rep(F, "    function bGoP(T) { return walkProf(WLK.ft, T.zv54B1 + 0.6, T.go + 4.6); }\n", "    function bGoP(T) { return walkProf(WLK.ft, T.zv54B1 + 0.6, T.go + 4.6, 0.55, 1.4); }\n")

# ---- the morning's door in B and C: the lens stays with them until they come in
rep('c_ymorning.js', "      if (k === 'D') { talk('zv54D5', 'ryan'); }\n", """      if (k === 'D') { talk('zv54D5', 'ryan'); }
      /* (v35.0: in B and C the lens began its way to where they will stand as soon as they had spoken, seven and ten seconds before the shot's end, and had the bare wall beside the door in the
         picture, Ryan cut by its edge, for two seconds before anybody came in. It stays with them now, and goes in as Lily does, on her face: D's own way) */
      const inAt = T[{ B: 'zv54B6', C: 'zv54C6' }[k]]; if (inAt != null) keys.push(keyAt(inAt + 1.2, 'door', doorClose, headOfN('lily', 0.02), { fp: 46, fd: 38 }));
      if (inAt != null && inAt + 4.4 < T.altar - 1) keys.push(keyAt(inAt + 4.4, 'door', doorClose, [HX - 3.23, 1.36, -1.6], { fp: 55, fd: 45 }));                 // (and is there as Ryan is, where the shot is longer)
""")
