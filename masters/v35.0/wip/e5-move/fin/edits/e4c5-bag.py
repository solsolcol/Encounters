KEY = 'e4c5'
Y = 'c_yfilm.js'
E = [
(Y, "    FILMS5.bagtied = {\n",
"""    /* WHERE A LENS LOOKS SO THAT A PAIR OF EYES STANDS WHERE THE PICTURE WANTS THEM (v35.0): `u` across and `v` up, in halves of the picture (the film's bars leave 0.78 of its height, so a third down is 0.26; a hand's breadth lower on a wide page, where a near head would meet the bar), worked out for this page's own shape; as a key of fmTrack's. The eyes are a place the film has set, never a living head (v25.5) */
    function eyesKey5(t, name, eye, eyes, fp, fd, up, ud, o) {
      const nar = isNarrow(), th = Math.tan((nar ? fp : fd) * Math.PI / 360), u = nar ? up : ud, v = o && o.v != null ? o.v : nar ? 0.26 : 0.21, dx = eyes[0] - eye[0], dy = eyes[1] - eye[1], dz = eyes[2] - eye[2];
      return Object.assign({ t, name, eye, yaw: Math.atan2(-dx, -dz) + Math.atan(u * th * camera.aspect), pitch: Math.atan2(dy, Math.hypot(dx, dz)) - Math.atan(v * th), fp, fd }, o);
    }
    /* WHAT IS SAID TO MR KOH, ON THE FACES IT BELONGS TO (v35.0, R240). For twenty-five seconds this film stood behind Grandmaster Pho: the kindest thing he says in the house, "Mend what you can with the people you quarrelled with", was said by the back of a head, to a man half hidden by it. That long shot over his
       shoulder stays and carries on beneath; over it, in the seconds the lines have: Pho as he says "Both can be true", from beside Mr Koh; Mr Koh as the word reaches him, from beside Pho, his eyes going slowly to the floor, and coming up again as he is asked whether he sleeps; Pho for "see a doctor"; and the room as it was, the four of them round Mr Koh, for the electrician. Both lenses stand on the side of the two men
       that the long shot is on, so each looks the way he looked in it. And at the lift, "Your nose is open ... An open door is not a skill" is the nearest picture of the chapter, the estate's night behind him, off the middle; the shot before it stands as it did for its first half, the three of them and the floor's number whole over the doors, and then comes in to where a face belongs as he speaks */
    const BTEYES = { pho: [-9.49, 1.60, -4.45], koh: [-10.54, 1.55, -4.75], lift: [0.35, 1.60, -0.07], low: [-10.52, 1.50, -4.74] };
    function bagFaces5(t, T, A) {
      const B = BTEYES, e1 = T.ph5b1 + SECS.ph5b1;
      if (t >= T.ph5b1 - 0.1 && t < e1 + 0.32) { const a = [-10.43, 1.53, -4.27];
        return [eyesKey5(T.ph5b1 - 0.1, 'both', a, B.pho, 50, 40, 0.10, 0.18), eyesKey5(e1 + 0.32, 'both', [a[0] + 0.02, a[1], a[2] - 0.003], B.pho, 49, 39, 0.10, 0.18)]; }
      if (t >= T.ph5b2 + 1.2 && t < T.ph5b3 + 2.25) { const a = [-9.75, 1.53, -4.14];
        return [eyesKey5(T.ph5b2 + 1.2, 'mend', a, B.koh, 50, 41, -0.06, -0.18), eyesKey5(T.ph5b3 + 0.7, 'mend', [a[0] - 0.05, a[1] - 0.02, a[2] - 0.037], B.low, 49, 39, 0.0, -0.18), eyesKey5(T.ph5b3 + 2.25, 'mend', [a[0] - 0.06, a[1] - 0.02, a[2] - 0.044], B.koh, 48, 38, -0.02, -0.18)]; }
      if (t >= T.ph5b3 + 2.25 && t < T.ph5b3 + 3.95) { const a = [-10.41, 1.53, -4.26];                 // (the breath after "see a doctor")
        /* (a wide page is wide enough for the two of them, the one who says it and the one it is said to, face to face before his open window; an upright one has his teacher's face alone) */
        if (!isNarrow()) { const e = (k) => [-10.872 - 0.134 * k, 1.56, -4.761 + 0.991 * k], P = [-9.40, 1.60, -4.50];                 // (from beside Mr Koh, past Jun: his teacher's face three-quarters on, his own from the side)
          return [eyesKey5(T.ph5b3 + 2.25, 'doctor', e(1.30), P, 49, 40, 0, 0.68, { v: 0.20 }), eyesKey5(T.ph5b3 + 3.95, 'doctor', e(1.23), P, 47, 39.4, 0, 0.68, { v: 0.20 })]; }
        return [eyesKey5(T.ph5b3 + 2.25, 'doctor', a, B.pho, 49, 40, 0.10, 0.18), eyesKey5(T.ph5b3 + 3.95, 'doctor', [a[0] + 0.07, a[1], a[2] - 0.014], B.pho, 47, 39, 0.10, 0.18)]; }
      if (t >= T.lift && t < T.ph5b5 - 0.15) return [0, 6.6].map(q => ({ t: T.lift + q, name: 'lift', eye: [A.liftEye[0], A.liftEye[1], A.liftEye[2] + 0.004 * q], at: () => fmHead(cast.pho, [A.liftPho[0], 1.6, A.liftPho[1]]), fp: 50, fd: 44, cut: !q })).concat(eyesKey5(T.ph5b4 + SECS.ph5b4, 'lift', [A.liftEye[0] + 0.03, A.liftEye[1] - 0.02, A.liftEye[2] + 0.14], B.lift, 45, 40, 0.12, -0.12));
      if (t >= T.ph5b5 - 0.15 && t < T.doors) { const a = [-0.33, 1.54, -0.92];
        return [eyesKey5(T.ph5b5 - 0.15, 'door', a, B.lift, 44, 36, 0.13, 0.22), eyesKey5(T.ph5b5 + SECS.ph5b5 + 0.2, 'door', [a[0] + 0.07, a[1], a[2] + 0.085], B.lift, 42, 34, 0.13, 0.22)]; }
      return null;
    }
    FILMS5.bagtied = {
"""),
(Y, "        const B0 = boomAt({ x: pz.x, z: pz.z }, PULL5), ZH = [zz.x, 1.66, zz.z];   // (R46: begun on the end's pulled-back lens)\n        fmTrack(t, [\n",
"        const B0 = boomAt({ x: pz.x, z: pz.z }, PULL5), ZH = [zz.x, 1.66, zz.z];   // (R46: begun on the end's pulled-back lens)\n        const FACES = bagFaces5(t, T, A); if (FACES) fmTrack(t, FACES); else\n        fmTrack(t, [\n"),
(Y, "            lookNow(P, lp3(fmHead(cast.pho, [A.phoKoh[0], 1.6, A.phoKoh[1]]), [A.phoKoh[0], 0.6, A.phoKoh[1]], bow), 0.85, 0.85); }",
"            /* (v35.0: \"the people you quarrelled with\": his eyes go to the floor, slowly, and stay there until the doctor and the electrician) */\n            const low = 0.78 * smo(c01((t - T.ph5b2 - 2.4) / 1.7)) * (1 - smo(c01((t - T.ph5b3 - 1.4) / 1.3)));\n            lookNow(P, lp3(fmHead(cast.pho, [A.phoKoh[0], 1.6, A.phoKoh[1]]), [A.phoKoh[0], 0.6, A.phoKoh[1]], Math.max(bow, low)), 0.85, 0.85); }"),
]
