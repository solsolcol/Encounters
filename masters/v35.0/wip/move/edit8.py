"""edit8.py: ending D: their own hurries, spread starts, Uncle Benny sits down on the road, Jason comes back for him"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("      WLK.ft = 0; beamsMake(); laidDown(cast.benny, 'Fall_Down', 1.0, 1.5);","      WLK.ft = 0; beamsMake(); satDown(cast.benny);",'satDown call')
# the lying fall is gone: he sits
Y.cut("    /* HE LIES ON IT (v35.0). Set down by his lowest point,","    /* HE LIES IN HIS OWN SHADOW (v35.0).",
"""    /* HE SITS ON THE ROAD (28 Dec 2026: seen from outside, he ran, stopped upright, stood for a tenth of a second, sat down backwards into the air, and lay for ten seconds on his side with one hand under his head and both feet off the ground, like a man at the beach). His slipper goes from under him: Meshy's falling_down, out of his run, as far as the moment his seat
       and his hands are down; and there he stays, as a recorded man sat who had been down and was getting his breath (CMU 140_04, Sit_Road: tools/groundsit.mjs): both feet and both hands on the road, his head hanging. Here, once, as the film is made: where the fall carries his hips (they are kept where they come down, whichever take has him), and the shadow he sits in */
    const SITS = { from: 0.28, to: 1.02, a: 0.5, b: 1.06 };      // (the seconds of the fall that are played; and from when to when, after his foot goes, it gives way to the sitting)
    function satDown(P) {
      if (!P || !P.ready || !P.acts || !P.acts.Fall_Down || !P.acts.Sit_Road || !P.hips || P.sat54) return; const v = new THREE.Vector3(), c = new THREE.Vector3(), q = new THREE.Quaternion(), was = Object.keys(P.acts).map(n => [n, P.acts[n].getEffectiveWeight(), P.acts[n].time]), stood = P.model.position.clone();
      const only = (n) => { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === n ? 1 : 0); }, hips = (n, t) => { only(n); P.acts[n].time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true); P.group.getWorldPosition(c); P.group.getWorldQuaternion(q).invert(); P.hips.getWorldPosition(v).sub(c).applyQuaternion(q); return [v.x, v.z]; };
      const s0 = hips('Sit_Road', 0.1), L = []; for (let i = 0; i <= 12; i++) { const h = hips('Fall_Down', SITS.from + (SITS.to - SITS.from) * i / 12); L.push([h[0] - s0[0], h[1] - s0[1]]); } P.sat54 = L;
      let o = null; P.model.traverse(x => { if (x.isSkinnedMesh && (!o || x.geometry.attributes.position.count > o.geometry.attributes.position.count)) o = x; }); if (o) shadeOwn(P, o, P.acts.Sit_Road, 0.101, () => only('Sit_Road')); fallCurve(P, 'Fall_Down');
      for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0); P.model.position.copy(stood);
    }
    /* how far his hips are from where a standing man's are, `u` seconds after his foot goes: [to his left, forward] */
    const satAt = (P, u) => { const L = P && P.sat54 || [[0, 0], [-0.41, -0.6]], x = c01(u / (SITS.to - SITS.from)) * (L.length - 1), i = Math.min(L.length - 2, Math.floor(x)), f = x - i; return [lp(L[i][0], L[i + 1][0], f), lp(L[i][1], L[i + 1][1], f)]; };
""",'laidDown -> satDown')
Y.rep("    /* HE LIES IN HIS OWN SHADOW (v35.0). A judge of the pictures,","    /* HE IS DOWN IN HIS OWN SHADOW (v35.0). A judge of the pictures,",'shadow words')
# numbers
Y.cut("      /* (v35.0: each `A` a quarter of a second longer: a body gets up to a run over most of a second;","      const RUN0 = {",
"""      /* (28 Dec 2026, seen from outside: eight people of eighteen to sixty-five on ONE boy's sprint, heels thrown up behind, at 3 to 3.9 metres a second, and gone within half a second of one another. Each has a recorded person's own hurry now (c_ygait.js), and goes as fast as they would: the two aunties and Uncle Benny two metres a second, small quick steps, their
         arms close; Mala, with her husband beside her, who does not leave her; Mei Ling, Desmond and Jason run. `j`, the seconds after the scream begins: Desmond first, who has been waiting for it; Auntie Rose, who screamed, a step back first; Jason last: he is still looking. Jason passes Uncle Benny, hears him go down behind him, and is the one who turns back) */
      const RUN54 = { desmond: { v: 2.9, j: 0.46, A: 0.7, r: 0.95, D: 1.0, d: -1.5 }, rose: { v: 2.1, j: 0.66, A: 0.7, r: 0.9, D: 0.95, d: -0.72 }, meiling: { v: 2.65, j: 0.6, A: 0.7, r: 0.6, D: 1.0, d: 1.32 }, lily: { v: 1.98, j: 0.8, A: 0.7, r: 0.8, D: 0.9, d: 0.45 },
                      mala: { v: 1.98, j: 0.92, A: 0.7, r: 0.5, D: 0.9, d: -0.05 }, ravi: { v: 2.15, j: 1.0, A: 0.7, r: 0.4, D: 0.9, d: -0.82 }, benny: { v: 1.9, j: 0.98, A: 0.75, d: 0.55 }, jason: { v: 2.85, j: 1.32, A: 0.7, r: 0.3, D: 0.85, d: 1.4 } };
""",'RUN54')
Y.rep("tRun = T.rs54D1 + 0.18, tFall = T.js54D2 - 0.9;","tRun = T.rs54D1 + 0.18, tFall = T.js54D2 - 1.0;",'tFall')
Y.rep("      const RUN0 = { v: 3.5, j: 0.6, A: 0.6, r: 0.6, D: 0.9 }, runOf","      const RUN0 = { v: 2.4, j: 0.6, A: 0.6, r: 0.6, D: 0.9, d: 0 }, runOf",'RUN0')
Y.cut("      const laneOf = (q) => q.d < -0.01","      const iB = others.indexOf('benny'), qB = spot('benny');",
"""      const RJ = {}, SLIDE = 0.85;
      const runWay = (n, i, q, acts) => journey(n, { at: [q.x, q.z], ry: q.ry, from: 0, to: T.village + 0.1, off: i * 0.41, beat: 0, side: (i % 2 ? 1 : -1) * (n === 'desmond' || n === 'meiling' ? -1 : 1), quick: 222, acts: (LOOK54[n] || []).concat(acts) });       // (not everybody round by the middle of the footway: two by the outside)
      /* (twenty seconds with ten lights up at a tree, and not a foot moved: Jason goes a step nearer, "See lah"; Mei Ling a step aside, to see past the branch; and Auntie Rose, as she screams, a step back from it, before she turns) */
      const back54 = (m, side = 0) => { const f = faceIn(STATION.turn.line.s); return [-Math.sin(f) * m + Math.cos(f) * side, -Math.cos(f) * m - Math.sin(f) * side]; };
      const LOOK54 = { jason: [{ t: T.beams + 1.05, step: back54(-0.42, 0.1), secs: 1.0 }], meiling: [{ t: T.bn54D1 + 0.2, step: back54(-0.05, -0.34), secs: 0.95 }], rose: [{ t: T.rs54D1 + 0.04, step: back54(0.34), secs: 0.55 }] };
""",'runWay')
Y.cut("      RJ.benny = runWay('benny', iB, qB, [","      const FALL_END = 2.29,",
"""      RJ.benny = runWay('benny', iB, qB, [{ t: startOf('benny'), go: roadWay(qB.s, qB.s - 30, qB.d, RUN54.benny.d), v: runOf('benny').v, up: runOf('benny').A, flee: true }, { t: tFall, stop: SLIDE }]);
      /* (where he sits: where his run has slid out, and his hips on from there as the fall carries them) */
      const downAt = (t) => { const [x, z, ry] = journeyAt(RJ.benny, t), h = satAt(cast.benny, t - tFall), k = smo(c01((t - tFall - SITS.a) / (SITS.b - SITS.a))), a = h[0] * k, b = h[1] * k; return { x: x + a * Math.cos(ry) + b * Math.sin(ry), z: z - a * Math.sin(ry) + b * Math.cos(ry), ry, k }; };
      const satXZ = downAt(T.village), [sB, dB] = roadOf(satXZ.x, satXZ.z);
      /* (Jason goes down on one knee at his side, on the road's side of him, his face to his) */
      const benAt = { s: sB, d: dB }, jasAt = { s: benAt.s - 0.1, d: benAt.d + 1.02 }, chestAt = { s: benAt.s, d: benAt.d };
      /* (three walk back to him, R88: where a lens before him or behind him sees him between them; each a metre and more from him, from Jason and from each other. `w`: when each sets off after turning. Not Mei Ling: her face smiles as it was made, and the shot held on him stood her smiling over a fallen man, the first pictures of R88) */
      const AROUND54 = { ravi: { s: benAt.s - 0.75, d: benAt.d - 1.2, w: 0.85 }, desmond: { s: benAt.s + 0.5, d: benAt.d - 1.65, w: 0.35 }, mala: { s: benAt.s - 1.65, d: benAt.d - 0.85, w: 0.5 } };
      const benXZ = roadPos(chestAt.s, chestAt.d), benLook = () => [benXZ[0], 0.62, benXZ[1]];
""",'benny way')
Y.rep("      const FALL_END = 2.29, KNEEL_UP = 1.45,","      const KNEEL_UP = 1.45,",'FALL_END')
Y.rep("const q = spot(n), RU = runOf(n), t0 = startOf(n), lane = laneOf(q);","const q = spot(n), RU = runOf(n), t0 = startOf(n), lane = RU.d;",'lane')
Y.cut("        if (n === 'jason') { RJ[n] = runWay(n, i, q, [","        const tR = tFall + RU.r,",
"""        /* (Jason: past him, and back) */
        if (n === 'jason') { const tR = tFall + RU.r, run = [{ t: t0, go: roadWay(q.s, q.s - 40, q.d, lane), v: RU.v, up: RU.A, flee: true }, { t: tR, stop: RU.D }], J0 = runWay(n, i, q, run), [x, z] = journeyAt(J0, tR + RU.D), [sj, dj] = roadOf(x, z); RJ[n] = runWay(n, i, q, run.concat([{ t: tR + RU.D * 0.7, go: [roadPos(lp(sj, jasAt.s, 0.5), Math.max(jasAt.d + 0.1, lp(dj, jasAt.d, 0.5))), roadPos(jasAt.s, jasAt.d)], v: 2.3, up: 0.6, down: 0.9, then: benXZ }])); return; }
""",'jason')
Y.rep("        const run = [{ t: t0, go: roadWay(q.s, q.s - 45, q.d, lane), v: RU.v, up: RU.A, flee: true }, { t: tR, stop: RU.D }, { t: tT, face: benXZ }]; RJ[n] = runWay(n, i, q, run);","        const run = [{ t: t0, go: roadWay(q.s, q.s - 40, q.d, lane), v: RU.v, up: RU.A, flee: true }, { t: tR, stop: RU.D }, { t: tT, face: benXZ }]; RJ[n] = runWay(n, i, q, run);",'run')
Y.rep("v: 1.45, up: 0.6, down: 0.9, then: benXZ }])); } });","v: 1.3, up: 0.7, down: 0.9, then: benXZ }])); } });",'walk back')
Y.rep("acts: [{ t: tRy, go: roadWay(sR, benAt.s - 2.6, STATION.turn.ryan.d, -1.15, 6), v: 3.9, up: 0.6 }","acts: [{ t: tRy, go: roadWay(sR, sR - 40, STATION.turn.ryan.d, -2.15, 5), v: 3.9, up: 0.6 }",'ryan way')
Y.cut("      /* (falling_down was made on a man standing:","      return stubFilm('endD', keys, rest.looks.map(","",'pitch')
Y.rep("        WLK.ft = t; if (bG) bG.rotation.x = t < T.village ? pitchF(t - tFall) : 0;\n","        WLK.ft = t;\n",'pitch use')
Y.cut("          /* (Uncle Benny goes down where his run has him: Meshy's own fall","          /* (Jason, a row behind him in his column,",
"""          /* (Uncle Benny: his foot goes from under him, out of his hurried step; he sits down hard on the road, and stays there, breathing) */
          if (n === 'benny' && t > tFall && P.sat54) { const [, , ry, ph, mv, b] = journeyAt(J, t), G = goesOf('benny', P), at = downAt(t), u = t - tFall, kg = 1 - smo(c01(u / 0.3)), rest = P.takes54.rest, L = [];
            P.hidden = false; put(P, at.x, at.z, ry, 0); if (P.ready) P.group.visible = true;
            /* (four takes at the most, each by its share: his steps, the fall, the sitting) */
            const gw = kg * mv, gb = Math.max(0, Math.min(1, b)), fall = Math.min(SITS.to, SITS.from + u), tb = G ? (((ph - Math.floor(ph / G.h.n) * G.h.n) / G.h.n) * G.h.secs + (G.h.at || 0)) % G.h.secs : 0;
            if (at.k < 0.999) pose(P, 'Fall_Down', fall, false, at.k > 0.001 ? 'Sit_Road' : null, at.k, (0.1 + Math.max(0, u - SITS.a)) % 4.8, G && gw * gb > 0.001 && at.k < 0.001 ? G.h.take : null, gw * gb, tb);
            else pose(P, 'Sit_Road', (0.1 + u - SITS.a) % 4.8, false);
            const O = DBM.print, op = 0.94 * smo(c01((u - 0.5) / 0.35)); if (O) fallShadow([at.x + O.x * Math.cos(ry) + O.z * Math.sin(ry), at.z - O.x * Math.sin(ry) + O.z * Math.cos(ry)], ry, op); else fallShadow([at.x, at.z], ry, 0.8 * op);
            /* (his head hangs; he looks up as Jason comes down beside him, and then at the one who told them it was nothing) */
            const J2 = cast.jason, up = smo(c01((u - 3.7) / 0.9)) * (1 - smo(c01((t - T.zv54D3 - 1.6) / 0.8))), him = smo(c01((t - T.zv54D3 - 1.7) / 1.0)) * (1 - smo(c01((t - T.zv54D3 - 5.4) / 1.2)));
            if (up > 0.002 && J2 && J2.ready && J2.head) { J2.head.getWorldPosition(_fvC); lookNow(P, [_fvC.x, _fvC.y, _fvC.z], up, 0.8, 0); } else if (him > 0.002) { const e = runEye(); lookNow(P, [e[0], 1.55, e[2]], him, 0.7, 0); }
            return; }
""",'benny pose')
Y.rep("t0 = n === 'ryan' ? tRy : startOf(n); if (!P) return;","t0 = n === 'ryan' ? tRy : startOf(n); if (!P) return;",'same')
Y.rep("tK = Math.max(tS + 0.35, T.js54D2 + 0.35), x0 = c01((t - tK) / 1.25)","tK = tS + 0.1, x0 = c01((t - tK) / 1.25)",'kneel at once')
Y.rep("fallShadow(null, 0, 0); if (bG) bG.rotation.x = 0; });","fallShadow(null, 0, 0); });",'end')
Y.done(); print('ok')
