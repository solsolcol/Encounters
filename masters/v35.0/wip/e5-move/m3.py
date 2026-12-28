# m3.py: e5c3's mends, each an exact string found once (v14.1), laid on the parts as they stand at HEAD
import sys, subprocess
T = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/'
def lay(path, pairs, back=True):
    if back: subprocess.run(['git', 'checkout', '-q', '--', path], cwd=T, check=True)
    s = open(T + path, encoding='utf-8').read()
    for a, b in pairs:
        n = s.count(a)
        if n != 1: sys.exit('%s: found %d times: %r' % (path, n, a[:110]))
        s = s.replace(a, b)
    open(T + path, 'w', encoding='utf-8').write(s)

F = 'masters/v31.0/parts/c_yfilm.js'
A = 'masters/v31.0/assemble.py'

lay(A, [(
"""     "for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');"),
]""",
"""     "for (const nm of (P.o.hdBones || ['Spine2', 'Neck', 'Head'])) { const re = new RegExp('^(mixamorig:?)?' + nm + '$');"),
    # (v35.0, docs/V35.0-MOTION-FIRST.md) two more ways from one key of a film's lens to the next, asked for by name (c_yfilm.js):
    # `turn`, a head going round (from rest to rest, the way a neck moves), and `drop`, a body sliding down (it gathers way and
    # the floor stops it, over the last fifth). A key that asks for neither goes exactly as it went
    ("u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : smo(x0);",
     "u = B.ease === 'in' ? x0 * x0 : B.ease === 'lin' ? x0 : B.ease === 'turn' ? x0 * x0 * x0 * (10 - 15 * x0 + 6 * x0 * x0) : B.ease === 'drop' ? (x0 < 0.82 ? x0 * x0 / 0.82 : 1 - (1 - x0) * (1 - x0) / 0.18) : smo(x0);"),
]""")])

lay(F, [
# ---- the footfall: no edge at the bottom of a step
("""    function walkBob(t, spans) {
""",
"""    /* (v35.0, docs/V35.0-MOTION-FIRST.md) the bob had an edge at the bottom of every step: the lens fell at 0.15 m a second and rose at 0.15 in the next picture, a knock at each footfall down the whole corridor. A head on a walking body goes
       round the bottom of its step: the same height, the same pace, the edge rounded */
    const BOB0 = 0.3, bobOf = (s) => (Math.hypot(s, BOB0) - BOB0) / (Math.hypot(1, BOB0) - BOB0);
    /* A HEAD TURNED (v35.0): a key that is reached by turning, by its angle, from rest to rest. Between two aims the lens went along the line that joins them: where that line passes close to his eye (a sound behind him) the whole turn went by in two pictures,
       700 degrees a second and more. `yaw` and `pitch` are worked out from the same eye and the same aim: it ends looking exactly where it did */
    const turnTo = (t, name, eye, at, o = {}) => { const [yw, pt] = f1KeyYP({ eye, at }); return Object.assign({ t, name, eye, yaw: yw, pitch: pt, fp: 62, fd: 52, cut: false, ease: 'turn' }, o); };
    /* A BODY THROWN (v35.0). Each throw was two straight legs, begun at full speed or from rest: the lens left at five metres a second inside one picture, stopped dead half way through the doorway and set off again. A person struck has the blow on him for a tenth of
       a second, then flies as fast as it sent him until the wall stops him: one movement, along a way that bends (`via`) round whatever stands there. `P` where his eyes leave from, `via`, where they land; `at0`, `at1` what they are on as he is struck and as he lands;
       `f` [phone, desktop] the lens as he is struck, as wide as it is thrown, as he lands. A key every sixtieth of a second, up to the landing's own (written after it, with ease 'lin') */
    function flung(name, t0, t1, P0, via, P1, at0, at1, f) {
      const d = t1 - t0, push = 0.1, V = 1 / (d - push / 2), n = Math.ceil(d * 60), K = [], L = [0], N = 48;
      const on = (u) => [0, 1, 2].map(k => (1 - u) * (1 - u) * P0[k] + 2 * u * (1 - u) * via[k] + u * u * P1[k]);
      for (let i = 1, p = on(0); i <= N; i++) { const q = on(i / N); L.push(L[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])); p = q; }
      const along = (w) => { const s = w * L[N]; let i = 1; while (i < N && L[i] < s) i++; return on((i - 1 + (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1])) / N); };      // (even going along the bent way)
      const [y0, p0] = f1KeyYP({ eye: P0, at: at0 }), [y1, p1] = f1KeyYP({ eye: P1, at: at1 }), dy = angTo(y0, y1), wide = (g, s) => lp(g[0], g[2], smo(s)) + (g[1] - (g[0] + g[2]) / 2) * Math.sin(Math.PI * s) * Math.sin(Math.PI * s);
      for (let i = 1; i < n; i++) { const s = d * i / n, w = s < push ? 0.5 * V * s * s / push : V * (s - push / 2), k = smo(s / d);
        K.push({ t: t0 + s, name, eye: along(w), yaw: y0 + dy * k, pitch: lp(p0, p1, k), fp: wide(f.map(q => q[0]), s / d), fd: wide(f.map(q => q[1]), s / d), cut: false, ease: 'lin' }); }
      return K;
    }
    function walkBob(t, spans) {
"""),
("        o.y += e * 0.024 * (Math.abs(Math.sin(ph)) - 0.637);\n",
 "        o.y += e * 0.024 * (bobOf(Math.sin(ph)) - 0.571);\n"),
# ---- ending C: the look up at the failing tube; the throw; the slide
("        keyAt(T.near + 1.2, 'walk5', NM, TUBE, { fp: 60, fd: 50, flow: true, stop: true }),\n        keyAt(T.near + 2.1, 'walk5', [NM[0] + 0.02, NM[1], NM[2] - 0.06], [TUBE[0] + 0.1, 2.2, TUBE[2] - 1.0], { fp: 60, fd: 50, flow: true, stop: true }),\n",
 "        /* (v35.0: the same two looks, each aimed further along its own line: aimed at the tube itself, a metre and a half from him, his eyes went up in the last moment of the step) */\n"
 "        keyAt(T.near + 1.2, 'walk5', NM, farOn(NM, TUBE, 8), { fp: 60, fd: 50, flow: true, stop: true }),\n        keyAt(T.near + 2.1, 'walk5', NM2, farOn(NM2, [TUBE[0] + 0.1, 2.2, TUBE[2] - 1.0], 7), { fp: 60, fd: 50, flow: true, stop: true }),\n"),
("      const FROM = [FL5.x + 5.4, 1.4, D.z + 1.0], TUBE = [FL5.x + 0.3, 2.45, D.z + 2.0];\n",
 "      const FROM = [FL5.x + 5.4, 1.4, D.z + 1.0], TUBE = [FL5.x + 0.3, 2.45, D.z + 2.0], NM2 = [NM[0] + 0.02, NM[1], NM[2] - 0.06];\n"
 "      const farOn = (e, a, m) => { const k = m / Math.hypot(a[0] - e[0], a[1] - e[1], a[2] - e[2]); return [0, 1, 2].map(i => e[i] + (a[i] - e[i]) * k); };\n"),
("        keyAt(T.hit + 0.22, 'thrownC', MIDC, [D.x + 2.4, 1.35, D.z + 0.45], { fp: 76, fd: 64, ease: 'lin' }),\n        keyAt(T.wall, 'thrownC', WALLC, [D.x + 1.2, 1.1, D.z], { fp: 62, fd: 52, ease: 'out' }),\n",
 "        /* (v35.0: one movement, the blow, the flight, the wall: `flung`; MIDC is the doorway it goes through) */\n"
 "        ...flung('thrownC', T.hit - 0.02, T.wall, [IN3[0] - 0.08, IN3[1], IN3[2]], MIDC, WALLC, FROM, [D.x + 1.2, 1.1, D.z], [[58, 48], [76, 64], [62, 52]]),\n"
 "        keyAt(T.wall, 'thrownC', WALLC, [D.x + 1.2, 1.1, D.z], { fp: 62, fd: 52, ease: 'lin' }),\n"),
("        keyAt(T.sit, 'floorC', SITC, [D.x + 0.5, 0.25, D.z + 0.15], { fp: 62, fd: 52, ease: 'in' }),\n",
 "        keyAt(T.sit, 'floorC', SITC, [D.x + 0.5, 0.25, D.z + 0.15], { fp: 62, fd: 52, ease: 'drop' }),\n"),
# ---- ending D: the looks round the room, each a head's own turn; the throw; the slide
("        keyAt(T.lit + 0.6, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.45, BAG.z], { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D2 - 0.2, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true }),\n",
 "        /* (v35.0: a head's turn takes its time: to the bag and up to the window a little slower, back from the set a little slower; to the set and back to the window by the angle, no faster than a frightened man's neck goes) */\n"
 "        keyAt(T.lit + 0.75, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.45, BAG.z], { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D2 + 0.05, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true }),\n"),
("        keyAt(T.tv + 0.42, 'look508', S4, TV, { fp: 56, fd: 46, flow: true, stop: true }),\n",
 "        turnTo(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46 }),\n        keyAt(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46, flow: true, stop: true }),\n"),
("        keyAt(T.zv53D9 - 0.1, 'look508', S5, MID, { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D9 + 0.55, 'look508', [S5[0] + 0.08, S5[1] + 0.01, S5[2]], MID, { fp: 56, fd: 46, flow: true }),\n",
 "        keyAt(T.zv53D9 + 0.15, 'look508', S5, MID, { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D9 + 0.8, 'look508', [S5[0] + 0.08, S5[1] + 0.01, S5[2]], MID, { fp: 56, fd: 46, flow: true }),\n"),
("        keyAt(T.whisp + 0.15, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),\n        keyAt(T.whisp + 0.6, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48, flow: true }),\n        keyAt(T.strike - 0.34, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48, flow: true, stop: true }),\n",
 "        keyAt(T.whisp + 0.12, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),\n        turnTo(T.whisp + 0.72, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48 }),\n        turnTo(T.strike - 0.46, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48 }),\n"),
("        keyAt(T.strike - 0.02, 'look508', [S5[0] + 0.05, S5[1], S5[2]], FROM, { fp: 60, fd: 50, flow: true }),\n",
 "        turnTo(T.strike + 0.1, 'look508', [S5[0] + 0.05, S5[1], S5[2]], FROM, { fp: 60, fd: 50 }),\n"),
("        keyAt(T.thrown + 0.22, 'thrown', MIDW, [WIN[0], 1.6, WIN[2] - 0.2], { fp: 82, fd: 70, ease: 'lin' }),\n        keyAt(T.wall, 'thrown', WALL, [FL5.x + 4.5, 1.7, DZ + 0.3], { fp: 64, fd: 54 }),\n",
 "        /* (v35.0: one movement, the blow, the flight round through the doorway, the wall: `flung`) */\n"
 "        ...flung('thrown', T.thrown, T.wall, [S5[0] + 0.1, S5[1], S5[2] - 0.03], MIDW, WALL, FROM, [FL5.x + 4.5, 1.7, DZ + 0.3], [[58, 48], [82, 70], [64, 54]]),\n"
 "        keyAt(T.wall, 'thrown', WALL, [FL5.x + 4.5, 1.7, DZ + 0.3], { fp: 64, fd: 54, ease: 'lin', flow: true, stop: true }),\n"),
("        keyAt(T.wall + 0.55, 'slide', [WALL[0] + 0.02, 0.95, WALL[2] + 0.02], [FL5.x + 3.2, 0.95, DZ + 0.25], { fp: 63, fd: 53, ease: 'in' }),\n        keyAt(T.floor, 'slide', SLUMP, [FL5.x + 2.2, 0.3, DZ + 0.1], { fp: 63, fd: 53, ease: 'in' }),\n",
 "        /* (v35.0: one slide: it stopped dead half way down and began again) */\n"
 "        keyAt(T.wall + 0.55, 'slide', [WALL[0] + 0.02, 0.95, WALL[2] + 0.02], [FL5.x + 3.2, 0.95, DZ + 0.25], { fp: 63, fd: 53, flow: true }),\n        keyAt(T.floor, 'slide', SLUMP, [FL5.x + 2.2, 0.3, DZ + 0.1], { fp: 63, fd: 53, flow: true }),\n"),
])
# ---- Desmond out of the walls and the counter
lay(F, [
("        else if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.42, FL5.z + CAR.z0 + 0.65, Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }\n",
 "        /* (v35.0: 7 cm nearer the car's middle, where he stands in it on the ride up: his elbow was 6 cm through its wall as he breathed; until his face is shown, beside the lens and clear of its picture) */\n"
 "        else if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.35, FL5.z + CAR.z0 + (t < FACE ? 0.87 : 0.65), Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }\n"),
("      const DS = { x: X - 3.12, z: Z - 4.32 };\n", "      const DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];      // (v35.0: he stands 12 cm further from the counter, his elbow was 5 cm inside it, and the eyes that see him with him: the same picture; here and in D)\n"),
("DSry = faceTo(DS.x, DS.z, ZA[0], ZA[2]), D214ry", "DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), D214ry"),
("keyAt(T.ds53A1, 'desmond', ZA, headAt('desmond', DS.x", "keyAt(T.ds53A1, 'desmond', ZD, headAt('desmond', DS.x"),
("t < T.ds53A1 ? -Math.PI / 2 : faceTo(DS.x, DS.z, ZA[0], ZA[2])", "t < T.ds53A1 ? -Math.PI / 2 : faceTo(DS.x, DS.z, ZD[0], ZD[2])"),
("DS = { x: X - 3.12, z: Z - 4.32 };\n      const BAG = {", "DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];\n      const BAG = {"),
("const DSry = faceTo(DS.x, DS.z, ZA[0], ZA[2]), PIMry", "const DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), PIMry"),
("keyAt(T.lobby, 'desmond', ZA, headAt('desmond', DS.x", "keyAt(T.lobby, 'desmond', ZD, headAt('desmond', DS.x"),
("D214 = { x: R.x + 4.22, z: R.z - 4.6 }", "D214 = { x: R.x + 4.25, z: R.z - 4.55 }"),
], back=False)
lay('masters/v31.0/parts/c_cast.js', [
("        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true });\n",
 "        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true,\n"
 "        /* (v35.0) Meshy's Walking begins with the same picture twice: once a cycle the whole body stood dead still for a thirtieth of a second. The cycle is cut from its second picture to its last, which is its first again */\n"
 "        loops: { Walking: [1 / 30, 32 / 30, 0] } });\n"),
])
lay('masters/v31.0/parts/b_world.js', [
("desmond: { x: LOB.x + 0.42, z: LB.z0 - 1.05, ry: 0 }", "desmond: { x: LOB.x + 0.35, z: LB.z0 - 1.05, ry: 0 }"),
])
print('laid')

# ---- after the judge of 25 Dec (MAIN: 14 mine, 4 today's, 16 the same): the four that lost
import subprocess as _sp
_p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v31.0/parts/c_yfilm.js'
_s=open(_p,encoding='utf-8').read()
def _r(a,b,n=1):
    global _s
    assert _s.count(a)==n,(_s.count(a),a[:120]); _s=_s.replace(a,b)
_r("      const CARe = [CAR.x, EYE, CAR.z], D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) };\n","      const CARe = [CAR.x - 0.07, EYE, CAR.z], D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) };      // (v35.0: his eyes go the 7 cm with Desmond, who is out of the car's wall: the same picture of him; here and in D)\n")
_r("      const CARe = [CAR.x, EYE, CAR.z], DZ = ","      const CARe = [CAR.x - 0.07, EYE, CAR.z], DZ = ")
_r("        keyAt(T.lit + 0.75, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.45, BAG.z], { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D2 + 0.05, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true }),\n",
   "        keyAt(T.lit + 0.72, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.62, BAG.z], { fp: 58, fd: 48, flow: true }),\n        keyAt(T.zv53D2 - 0.03, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true, stop: true }),\n")
_r("to the bag and up to the window a little slower, back from the set a little slower;","to the bag a little slower, and up to the window where it comes to rest; back from the set a little slower;")
# the whisper as it was, whole, judged twice (25 Dec 2026)
_r("        keyAt(T.whisp + 0.12, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),\n        turnTo(T.whisp + 0.72, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48 }),\n        turnTo(T.strike - 0.46, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48 }),\n",
   "        keyAt(T.whisp + 0.15, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),\n        keyAt(T.whisp + 0.6, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48, flow: true }),\n        keyAt(T.strike - 0.34, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48, flow: true, stop: true }),\n")
_r("turnTo(T.strike + 0.1, 'look508'","turnTo(T.strike + 0.16, 'look508'")
open(_p,'w',encoding='utf-8').write(_s); print('the four laid')
