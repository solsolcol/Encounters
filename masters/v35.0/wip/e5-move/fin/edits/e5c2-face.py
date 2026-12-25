KEY = 'e5c2'
Y = 'c_yfilm.js'
E = [
(Y, "    const DHEAD = [DARREN_SIT.x - 0.06, 1.18, DARREN_SIT.z - 0.04];",
"""    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0, R240; docs/research/V34.0-LENS.md, 306 pictures of Until Dawn's: the eyes a third of the way down, off the middle, room on the other side). The aim that puts `eyes` (a place in the room) `u` of the half-width across and `v` of the half-height up, for the
       lens the shot has on a phone and on a desktop ([phone, desktop] each), whatever the page's shape. The good ending's shots across this table were aimed at his phone and the table's edge: a desktop's top bar cut Darren's head off for up to fourteen seconds, a phone's took his eyes. Nothing else of
       them is changed: the same place in his chair, the same lens, the same phone held up at the frame's foot */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    const DEYES = [DARREN_SIT.x + 0.02, 1.265, DARREN_SIT.z + 0.065];               // Darren's eyes as he sits and listens (read from his head, second by second, through both endings: it moves 1 cm)
    const DHEAD = [DARREN_SIT.x - 0.06, 1.18, DARREN_SIT.z - 0.04];"""),
(Y, "{ t: T.msg, name: 'msg', eye: TABLE_EYE, at: [TABLE.x + 0.4, 0.9, TABLE.z], fp: 50, fd: 42, cut: true },",
    "{ t: T.msg, name: 'msg', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },"),
(Y, "{ t: T.ph52ea1 + 1.2, name: 'msg2', eye: TABLE_EYE, at: [TABLE.x + 0.42, 0.92, TABLE.z], fp: 49, fd: 41 },",
    "{ t: T.ph52ea1 + 1.2, name: 'msg2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [49, 41], [-0.10, -0.15], [0.26, 0.26]), fp: 49, fd: 41 },"),
(Y, "{ t: T.ph52ea1 + 2.2, name: 'listen', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], at: [DARREN_SIT.x - 0.1, 0.98, DARREN_SIT.z], fp: 46, fd: 38 },",
    "{ t: T.ph52ea1 + 2.2, name: 'listen', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], DEYES, [46, 38], [-0.08, -0.13], [0.25, 0.26]), fp: 46, fd: 38 },"),
(Y, "{ t: T.dr52ea1, name: 'listen2', eye: [TABLE_EYE[0] + 0.08, 1.17, TABLE_EYE[2] - 0.15], at: [DARREN_SIT.x - 0.1, 1.0, DARREN_SIT.z], fp: 43, fd: 36 },",
    "{ t: T.dr52ea1, name: 'listen2', eye: [TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], DEYES, [43, 34], [-0.06, -0.12], [0.24, 0.25]), fp: 43, fd: 34 },"),
(Y, "{ t: T.zv52ea1, name: 'table2', eye: TABLE_EYE, at: [TABLE.x + 0.45, 0.92, TABLE.z], fp: 50, fd: 42, cut: true },",
    "{ t: T.zv52ea1, name: 'table2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [0.08, 0.14], [0.25, 0.26]), fp: 50, fd: 42, cut: true },"),
(Y, "{ t: T.pho, name: 'pho', eye: TABLE_EYE, at: [TABLE.x + 0.4, 0.92, TABLE.z], fp: 50, fd: 42, cut: true },",
    "{ t: T.pho, name: 'pho', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },"),
(Y, "{ t: T.back, name: 'pho2', eye: TABLE_EYE, at: [TABLE.x + 0.45, 0.95, TABLE.z], fp: 48, fd: 40 },",
    "{ t: T.back, name: 'pho2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [48, 39], [-0.09, -0.14], [0.26, 0.26]), fp: 48, fd: 39 },"),
]
