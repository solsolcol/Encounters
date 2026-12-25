KEY = 'e4c5'
Y = 'c_yfilm.js'
E = [
# the film in: the first picture was the inside of Jun's neck; his face placed, the look to the case carried all the way
(Y, "    FILMS5.collector = {\n",
"""    /* THE TWO FACES AT THE TABLE, WHERE A FACE BELONGS (v35.0, R240: eyesKey5): a third down the picture and off its middle, on the side that leaves room before his eyes. His teacher's eyes stood below the middle of a phone, his head under the empty shelf and a bare wall over both */
    const SEATEYES = { col: [-1.02, 0.99, 239.97], pho: [0.0, 0.94, 240.71] };
    const seatFace5 = (t, name, me, who, fp, fd, o) => eyesKey5(t, name, me, SEATEYES[who], fp, fd, who === 'col' ? 0.02 : -0.10, who === 'col' ? 0.14 : 0.04, o);      // (the collector sways a hand's breadth to either side as he talks, a third of a phone's picture: on a phone he is held near its middle, so his head is whole at both ends of it)
    FILMS5.collector = {
"""),
(Y, """          { t: 0, name: 'room', eye: [R.x1 - 0.35, 1.5, R.z0 + 0.45], at: [R.cx - 0.2, 0.55, R.cz + 0.4], fp: 62, fd: 54 },
          { t: T.case, name: 'room', eye: [R.x1 - 0.4, 1.45, R.z0 + 0.5], at: [R.cx - 0.3, 0.5, R.cz + 0.2], fp: 58, fd: 50 },
          { t: T.case + 0.05, name: 'case', eye: [me[0] - 0.25, me[1], me[2] + 0.05], at: COL, fp: 50, fd: 44, cut: true },
          { t: T.laid - 0.05, name: 'case', eye: [me[0] - 0.25, me[1], me[2] + 0.05], at: () => lp3(COL(), [R.cx - 0.36, 0.4, R.cz - 0.05], 0.5), fp: 48, fd: 42 },
          { t: T.laid, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34, cut: true },
          { t: T.co5t1 + SECS.co5t1, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx - 0.1, 0.36, R.cz - 0.15], fp: 44, fd: 38 },
          { t: T.co5t2 + 0.6, name: 'col', eye: me, at: COL, fp: 54, fd: 46 },
          { t: T.co5t2 + SECS.co5t2 - 0.35, name: 'col', eye: me, at: COL, fp: 50, fd: 44 },""",
"""          /* (v35.0: from the doorway. From the corner by the window the lens stood 28 cm from Jun's own place, inside his neck, and the room's one picture was the dark of it. From the door the whole of it is there: the window's light, his teacher behind the table, the man at its end, the shelf with nothing on it) */
          /* (and with it Jun, who stands in that corner by the window and whom this film showed as a neck. A wide page holds them all in one picture: Jun and the afternoon's light at its left, his teacher behind the table, the man with his case at its right, and comes slowly in. An upright one has the room first, his teacher in it, and then Jun, listening) */
          ...(isNarrow() ? [
            { t: 0, name: 'room', eye: [-1.32, 1.52, R.z0 + 0.22], at: [-0.42, 0.58, R.cz + 0.45], fp: 66, fd: 50 },
            { t: 2.65, name: 'room', eye: [-1.29, 1.50, R.z0 + 0.31], at: [-0.44, 0.57, R.cz + 0.43], fp: 65, fd: 49 },
            { t: 2.70, name: 'jun', eye: [-0.52, 1.50, R.z0 + 0.36], at: [1.58, 1.46, R.z0 + 0.87], fp: 62, fd: 46, cut: true },
            { t: T.case, name: 'jun', eye: [-0.44, 1.50, R.z0 + 0.39], at: [1.58, 1.46, R.z0 + 0.86], fp: 60, fd: 45 }] : [
            { t: 0, name: 'room', eye: [-1.85, 1.50, R.z0 + 0.16], at: [0.21, 0.98, R.cz - 0.76], fp: 66, fd: 52 },
            { t: T.case, name: 'room', eye: [-1.76, 1.48, R.z0 + 0.24], at: [0.22, 0.96, R.cz - 0.74], fp: 64, fd: 51 }]),
          /* (v35.0: his face where a face belongs, and then the look goes down to the case, all the way: it stopped half way, his eyes cut off by the picture's edge while he talked) */
          seatFace5(T.case + 0.05, 'case', [me[0] + 0.12, me[1] + 0.02, me[2] + 0.03], 'col', 38, 31, { cut: true }),
          /* (on an upright page the way down to the case went over his lap: there his face is held, and the cloth comes on the cut it had) */
          ...(isNarrow() ? [seatFace5(T.laid - 0.05, 'case', [me[0] + 0.08, me[1] + 0.02, me[2] + 0.04], 'col', 36, 30),
            { t: T.laid, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34, cut: true }] : [
            seatFace5(T.laid - 1.1, 'case', [me[0] + 0.12, me[1] + 0.02, me[2] + 0.03], 'col', 37, 30),
            { t: T.laid, name: 'case', eye: [me[0] + 0.14, me[1] + 0.02, me[2] + 0.04], at: [R.cx - 0.24, 0.41, R.cz - 0.04], fp: 48, fd: 38 },      // (seen from the student's left the case stands open; from his right it was a black box that nobody opened. What was in it lies beside it by now: he has been laying it out while his face was all that was seen)
            { t: T.laid + 1.3, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34 }]),
          { t: T.co5t1 + SECS.co5t1 + 0.2, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx - 0.1, 0.36, R.cz - 0.15], fp: 44, fd: 39.5 },
          seatFace5(T.co5t2 + 0.6, 'col', me, 'col', 48.6, 40.4),
          seatFace5(T.co5t2 + SECS.co5t2 - (isNarrow() ? 0.35 : 0.52), 'col', [me[0] - 0.07, me[1], me[2] + 0.045], 'col', 44.4, 37.6),"""),
(Y, "        PIECES5.set(t >= T.laid);\n", "        PIECES5.set(t >= T.laid - 0.95);      // (v35.0: before the look comes down to them, his face filling the picture: they lie there when it arrives)\n"),
# the first picture: his teacher receives the man, his eyes on him, and goes down to the case when it is on the cloth
(Y, "fmGaze(P, t, [[0, [R.cx, 0.4, R.cz - 0.1]], [T.co5t1, () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z])]], 0.7, 0.7, 0.03, 0.6); });",
 "const him = () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z]); const g = 1 - smo(c01((t - T.case - 0.15) / 0.6)); fmGaze(P, t, [[0, him], [T.case + 0.15, [R.cx, 0.4, R.cz - 0.1]], [T.co5t1, him]], 0.7 + 0.3 * g, 0.7 + 0.15 * g, 0.03, 0.6); });      // (v35.0: in the film's first picture his eyes are on the man who has come to him; they go down to the case with the lens on the other's face)"),
# the four endings: wherever the seat's eye rests on one of the two faces
(Y, "        keys.sort((a, b) => a.t - b.t);\n        fmTrack(t, keys);\n        /* the case: on the cloth until it is pushed across",
"""        keys.sort((a, b) => a.t - b.t);
        /* (v35.0: wherever the seat's own eye rests on one of the two faces, the face stands where it belongs: seatFace5) */
        /* (and as his teacher comes to the end of what he says the lens draws back to where it stood until now, the empty shelf over him. A desktop's low picture holds his face or the shelf, never both: there it begins on the shelf as well, and comes in to him as he speaks) */
        for (let i = 0, a = 0; i < keys.length; i++) { const q = keys[i], n = keys[i + 1]; if (q.at !== PHO || q.eye !== me) { a = i + 1; continue; } if (n && n.at === PHO && n.eye === me) continue;
          const p = keys[a], run = q.t - p.t, dk = !isNarrow(), W = (at, o) => Object.assign({ t: at, name: q.name, eye: me, at: () => PHO(), pho: true, fp: 50, fd: 44 }, o); let L = keys.slice(a, i + 1);
          if (dk && run > 0.8) { const c = p.t + (run > 3.4 ? 0.37 : 1) * run; L = [W(p.t, { cut: p.cut }), W(p.t + (run > 3.4 ? 0.16 : 0.2) * run, { fd: 43.2 })].concat(run > 3.4 ? [Object.assign({}, p, { t: c, cut: false })].concat(L.filter(k => k.t > c + 0.1)) : [q]); }
          if (run > 3.4) { const b = dk ? 0.36 * run : Math.min(4.4, run * 0.5); L = L.filter(k => k.t < q.t - b - 0.1).concat([Object.assign({}, q, { t: q.t - b }), W(q.t - 0.2 * b), W(q.t, { fp: 48.8, fd: 42.6 })]); }
          keys.splice(a, i + 1 - a, ...L); i = a + L.length - 1; a = i + 1; }
        /* (a turn from one face to the other takes a second and a quarter: in one second the look began and ended with a jolt on a phone, 11.6 degrees a second in one picture) */
        for (let i = 1; i < keys.length; i++) { const A = keys[i - 1], B = keys[i], f = (q) => q.eye === me && (q.at === COL || q.at === PHO || q.pho), whose = (q) => (q.at === COL ? 1 : 2), w = (isNarrow() ? 1.25 : 1.5) - (B.t - A.t); if (B.cut || !f(A) || !f(B) || whose(A) === whose(B) || !(w > 0)) continue; if (!keys[i + 1] || keys[i + 1].t > B.t + 0.6 * w + 0.15) B.t += 0.6 * w; if (keys[i - 2] && keys[i - 2].t < A.t - 0.4 * w - 0.15 && !A.cut) A.t -= 0.4 * w; }
        for (const q of keys) if (q.eye === me && (q.at === COL || q.at === PHO)) { if (q.at === PHO) q.fd *= 0.92; const F = seatFace5(q.t, q.name, me, q.at === COL ? 'col' : 'pho', q.fp, q.fd); q.yaw = F.yaw; q.pitch = F.pitch; }      // (his teacher a little nearer on a desktop: the collector's hand, held out as he listens, stood alone in the picture's corner)
        fmTrack(t, keys);
        /* the case: on the cloth until it is pushed across"""),
# ending B begins on his first row: on a phone the lens lay on the case's black back
(Y, "{ t: 0, name: 'row1', eye: [me[0] - 0.05, me[1] - 0.03, me[2]], at: [-0.42, 0.36, 239.7], fp: 40, fd: 34 },", "{ t: 0, name: 'row1', eye: [me[0] - 0.05, me[1] - 0.03, me[2]], at: () => [isNarrow() ? -0.20 : -0.34, 0.36, 239.74], fp: 42, fd: 34 },"),
]
