KEY = 'e4c5'
Y = 'c_yfilm.js'
E = [
# the film in: the first picture was the inside of Jun's neck; his face placed, the look to the case carried all the way
(Y, "    FILMS5.collector = {\n",
"""    /* THE TWO FACES AT THE TABLE, WHERE A FACE BELONGS (v35.0, R240: eyesKey5): a third down the picture and off its middle, on the side that leaves room before his eyes. His teacher's eyes stood below the middle of a phone, his head under the empty shelf and a bare wall over both */
    const SEATEYES = { col: [-1.02, 1.03, 239.97], pho: [0.0, 0.94, 240.71] };
    const seatFace5 = (t, name, me, who, fp, fd, o) => eyesKey5(t, name, me, SEATEYES[who], fp, fd, who === 'col' ? 0.02 : -0.10, who === 'col' ? 0.14 : -0.18, o);      // (the collector sways a hand's breadth to either side as he talks, a third of a phone's picture: on a phone he is held near its middle, so his head is whole at both ends of it)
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
          /* (and before it Jun, who stands in that corner by the window and whom this film showed as a neck: the afternoon's light first, and him in it) */
          { t: 0, name: 'jun', eye: [-0.52, 1.50, R.z0 + 0.36], at: () => (isNarrow() ? [1.62, 1.46, R.z0 + 1.02] : [1.55, 1.42, R.z0 + 1.30]), fp: 56, fd: 46 },
          { t: 1.5, name: 'jun', eye: [-0.47, 1.50, R.z0 + 0.38], at: () => (isNarrow() ? [1.62, 1.46, R.z0 + 1.00] : [1.55, 1.42, R.z0 + 1.28]), fp: 55, fd: 45 },
          { t: 1.55, name: 'room', eye: [-1.32, 1.52, R.z0 + 0.22], at: () => [-0.42, isNarrow() ? 0.58 : 0.76, R.cz + 0.45], fp: 66, fd: 50, cut: true },
          { t: T.case, name: 'room', eye: [-1.27, 1.48, R.z0 + 0.42], at: () => [-0.46, isNarrow() ? 0.56 : 0.74, R.cz + 0.42], fp: 64, fd: 48 },
          /* (v35.0: his face where a face belongs, and then the look goes down to the case, all the way: it stopped half way, his eyes cut off by the picture's edge while he talked) */
          seatFace5(T.case + 0.05, 'case', [me[0] - 0.25, me[1], me[2] + 0.05], 'col', 46, 38, { cut: true }),
          seatFace5(T.laid - 1.15, 'case', [me[0] - 0.25, me[1], me[2] + 0.05], 'col', 45, 37),
          { t: T.laid - 0.05, name: 'case', eye: [me[0] - 0.25, me[1], me[2] + 0.05], at: () => isNarrow() ? [R.cx - 0.60, 0.43, R.cz - 0.08] : [R.cx - 0.42, 0.44, R.cz - 0.06], fp: 56, fd: 42 },      // (on a phone the case and his open hand beside it: its black back alone filled the picture)
          { t: T.laid, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx, 0.35, R.cz - 0.12], fp: 40, fd: 34, cut: true },
          { t: T.co5t1 + SECS.co5t1, name: 'cloth', eye: [me[0], me[1] - 0.05, me[2] + 0.05], at: [R.cx - 0.1, 0.36, R.cz - 0.15], fp: 44, fd: 38 },
          seatFace5(T.co5t2 + 0.6, 'col', me, 'col', 48, 40),
          seatFace5(T.co5t2 + SECS.co5t2 - 0.35, 'col', [me[0] - 0.05, me[1], me[2] + 0.03], 'col', 45, 38),"""),
# the four endings: wherever the seat's eye rests on one of the two faces
(Y, "        keys.sort((a, b) => a.t - b.t);\n        fmTrack(t, keys);\n        /* the case: on the cloth until it is pushed across",
"""        keys.sort((a, b) => a.t - b.t);
        /* (v35.0: wherever the seat's own eye rests on one of the two faces, the face stands where it belongs: seatFace5) */
        /* (and as his teacher comes to the end of what he says the lens draws back to where it stood until now, the empty shelf over him) */
        for (let i = 0, a = 0; i < keys.length; i++) { const q = keys[i], n = keys[i + 1]; if (q.at !== PHO || q.eye !== me) { a = i + 1; continue; } if (n && n.at === PHO && n.eye === me) continue;
          const run = q.t - keys[a].t; if (run > 3.4) { const b = Math.min(4.4, run * 0.5), W = { name: q.name, eye: me, at: () => PHO(), fp: 50, fd: 44 }; keys.splice(i, 1, Object.assign({}, q, { t: q.t - b }), Object.assign({ t: q.t - 0.2 * b }, W), Object.assign({ t: q.t }, W)); i += 2; } a = i + 1; }
        for (const q of keys) if (q.eye === me && (q.at === COL || q.at === PHO)) { const F = seatFace5(q.t, q.name, me, q.at === COL ? 'col' : 'pho', q.fp, q.fd); q.yaw = F.yaw; q.pitch = F.pitch; }
        fmTrack(t, keys);
        /* the case: on the cloth until it is pushed across"""),
# ending B begins on his first row: on a phone the lens lay on the case's black back
(Y, "{ t: 0, name: 'row1', eye: [me[0] - 0.05, me[1] - 0.03, me[2]], at: [-0.42, 0.36, 239.7], fp: 40, fd: 34 },", "{ t: 0, name: 'row1', eye: [me[0] - 0.05, me[1] - 0.03, me[2]], at: () => [isNarrow() ? -0.20 : -0.34, 0.36, 239.74], fp: 42, fd: 34 },"),
]
