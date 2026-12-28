"""opt.py : THE SAME PICTURE FOR LESS (after the amber): laid on lab/lib/index.mjs, lab/lib/lift.mjs and lab/c_castlight.js by the words that stand there. Run once; kept-*/ hold what was there"""
import re
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'
def rd(p): return open(R+p,encoding='utf-8').read()
def wr(p,s): open(R+p,'w',encoding='utf-8').write(s)
def put(s,a,b,n=1):
    k=s.count(a); assert k==n,(k,a[:180]); return s.replace(a,b)
p='lab/lib/index.mjs'; s=rd(p)
# (1) what a paint says of itself, copied by name and not by a list of names (thirty-six looks a paint, forty paints a picture)
i=s.index("const SAME = ["); j=s.index("\n",i); names=re.findall(r"'([a-zA-Z]+)'",s[i:j]); assert len(names)==36,len(names)
s=s[:i]+"const same_ = (m, t) => { "+" ".join("if (m.%s !== undefined && t.%s !== m.%s) t.%s = m.%s;"%(n,n,n,n,n) for n in names)+" };"+s[j:]
s=put(s,"function same(m, t) { for (const k of SAME) { const v = m[k]; if (v !== undefined && t[k] !== v) t[k] = v; } t.color.copy(m.color);","function same(m, t) { same_(m, t); t.color.copy(m.color);")
# (2) a body whose points were asked for once is not asked for again at every picture
s=put(s,"const paintOf = (X, o) => { const m = o.material; if (!o.geometry.attributes.aSky) shadeOn(","const paintOf = (X, o) => { const m = o.material; if (!o.geometry.attributes.aSky && !(X.bare && ASKED.has(o.geometry))) shadeOn(")
# (3) the head's way up is the neck's and the hips' too: walked once
s=put(s,"X.head.updateWorldMatrix(true, false); X.hips.updateWorldMatrix(true, false); _hd.setFromMatrixPosition(X.head.matrixWorld);","X.head.updateWorldMatrix(true, false); if (!X.under) X.hips.updateWorldMatrix(true, false); _hd.setFromMatrixPosition(X.head.matrixWorld);")
s=put(s,"if (n) { n.updateWorldMatrix(true, false); _v.setFromMatrixPosition(n.matrixWorld); }","if (n) { if (!X.under) n.updateWorldMatrix(true, false); _v.setFromMatrixPosition(n.matrixWorld); }")
s=put(s,"read(X); numbers(X); return true; }","read(X); numbers(X); { const over = (a, b) => { for (let q = a; q; q = q.parent) if (q === b) return true; return false; }; X.under = over(X.head, X.hips) && (!X.bone.neck || over(X.head, X.bone.neck)); } return true; }")
# (4) the shade under the shoes is laid where the ground under them is in the picture, and nowhere else: in most pictures of a face nobody's feet are
s=put(s,"X.floor = d2 < 324;","BALL.center.y = X.group.matrixWorld.elements[13] + 0.05; BALL.radius = 1.95; X.floor = d2 < 324 && VIEW.intersectsSphere(BALL);")
s=put(s,"if (X.H) HEADS.eyes(X.H, X.look); face(X, U); if (X.floor) L.plFloor(X, U, false, 1); return; }","if (X.H) HEADS.eyes(X.H, X.look); face(X, U); if (X.floor) L.plFloor(X, U, false, 1); else if (X.plF && X.plF.q) X.plF.q.visible = false; return; }")
# (5) nobody is asked again who stands still under lamps that stand still, seen from where they were seen: `turn` counts the lamps' own changes (a fiftieth of a lamp's light, a centimetre), `was` is where the head, its way, the hips and the lens were when they were last asked (three millimetres, a third of a degree, a two-hundredth of the way to the lens); at the most a quarter of a second
s=put(s,"const LS = lampsOf(id);","const LS = lampsOf(id), TURN = turned(LS, B, id);") if "const LS = lampsOf(id);" in s else put(s,"const id = F.id, LS = lampsOf(id);","const id = F.id, LS = lampsOf(id), TURN = turned(LS, B);")
s=put(s,"due = anew || !X.at || frames - X.at > 2 || d2 < 16;","due = (anew || !X.at || frames - X.at > 2 || d2 < 16) && !(!anew && X.at && rests(X, TURN));")
s=put(s,"    const inView = (X) => {","""    const LW = []; let turns = 0; function turned(LS, B) { let i = 0, d = false; const see = (v, e) => { const o = LW[i]; if (o === undefined || Math.abs(v - o) > e) d = true; i++; }; for (const Q of [LS, B.near]) for (const l of Q) { see(l.k, 0.02 * Math.abs(l.k) + 1e-4); if (l.at) { see(l.at[0], 0.01); see(l.at[1], 0.01); see(l.at[2], 0.01); } if (l.dir) { see(l.dir[0], 0.004); see(l.dir[1], 0.004); see(l.dir[2], 0.004); } } for (let q = 0; q < 3; q++) { see(B.sky[q], 0.004); see(B.ground[q], 0.004); see(B.even[q], 0.004); } see(B.level, 0.004); see(S.play, 0.01); if (i !== LW.length) d = true; if (d) { let j = 0; const put = (v) => { LW[j++] = v; }; for (const Q of [LS, B.near]) for (const l of Q) { put(l.k); if (l.at) { put(l.at[0]); put(l.at[1]); put(l.at[2]); } if (l.dir) { put(l.dir[0]); put(l.dir[1]); put(l.dir[2]); } } for (let q = 0; q < 3; q++) { put(B.sky[q]); put(B.ground[q]); put(B.even[q]); } put(B.level); put(S.play); LW.length = j; turns++; } return turns; }
    function rests(X, turn) { X.head.updateWorldMatrix(true, false); const e = X.head.matrixWorld.elements, h = X.hips.matrixWorld.elements, c = L._flC, dx = c.x - e[12], dy = c.y - e[13], dz = c.z - e[14], n = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, W = X.was || (X.was = new Float64Array(14)), v = VW; v[0] = e[12]; v[1] = e[13]; v[2] = e[14]; v[3] = h[12]; v[4] = h[13]; v[5] = h[14]; const m = 1 / (Math.hypot(e[8], e[9], e[10]) || 1); v[6] = e[8] * m; v[7] = e[9] * m; v[8] = e[10] * m; v[9] = dx / n; v[10] = dz / n; v[11] = Math.log(n); let same = X.turn === turn && frames - X.full < 15 && !X.who.shots; if (same) for (let i = 0; i < 12; i++) if (Math.abs(v[i] - W[i]) > (i < 6 ? 0.003 : i < 9 ? 0.006 : 0.005)) { same = false; break; } if (!same) { W.set(v); X.turn = turn; X.full = frames; } return same; }
    const VW = new Float64Array(14);
    const inView = (X) => {""")
wr(p,s); print('index', len(s))
# (6) seven joints and two toes, each walked to from the root twice over: three walks hold them all
p='lab/lib/lift.mjs'; s=rd(p)
s=put(s,"  ['plFloor', 'if (!P.blob || !P.bone) return;', 'if (!P.bone) return;'],","  ['plFloor', 'if (!P.blob || !P.bone) return;', 'if (!P.bone) return;'],\n  /* (seven joints and two toes, each walked to from the root twice over: three walks hold them all) */\n  ['plFloor', 'for (let i = 0; i < 7; i++) { F.J[i].updateWorldMatrix(true, false); F.J[i].getWorldPosition(_plj);', 'for (const b of F.up || (F.up = [F.toe[0] || F.J[0], F.toe[1] || F.J[2], F.J[6]])) b.updateWorldMatrix(true, false); for (let i = 0; i < 7; i++) { _plj.setFromMatrixPosition(F.J[i].matrixWorld);'],\n  ['plFloor', 'F.toe[i].updateWorldMatrix(true, false); F.toe[i].getWorldPosition(_plj);', '_plj.setFromMatrixPosition(F.toe[i].matrixWorld);'],")
wr(p,s)
# (7) the phones' patches and points: none laid where none is in the picture
p='lab/c_castlight.js'; s=rd(p)
s=put(s,"      if (!D.list.some(H => H.k > 0.004)) {","      camera.updateWorldMatrix(true, false); _phF.setFromProjectionMatrix(_phM.copy(camera.matrixWorld).invert().premultiply(camera.projectionMatrix)); const seen = (H) => { _phB.center.set((H.at[0] + H.g[0]) / 2, (H.at[1] + H.g[1]) / 2, (H.at[2] + H.g[2]) / 2); _phB.radius = 1.7; return _phF.intersectsSphere(_phB); };\n      if (!D.list.some(H => H.k > 0.004 && seen(H))) {")
s=put(s,"_phC = new THREE.Color();\n","_phC = new THREE.Color(), _phF = new THREE.Frustum(), _phB = new THREE.Sphere();\n")
wr(p,s); print('laid')
