R='/home/user/Encounters/'; D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree/'
s=open(R+'tools/filmcheck/page.js',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:110]); s=s.replace(a,b)
def cut(a,b,new):      # from a text found once to another found once after it: what stood between is handed back
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); i=s.index(a); j=s.index(b,i); old=s[i:j]; s=s[:i]+new+s[j:]; return old
rep("""   What is meant is named in allow.json, one moment at a time with its reason; never a whole kind. */
""","""   What is meant is named in allow.json, one moment at a time with its reason; never a whole kind.
   NOTHING HERE IS ANY CHAPTER'S OWN (v35.0, R238, docs/V35.0-STANDARD.md 2.3, move M10): which films there are and by what clock, who is in them, where play has everybody as one begins, the doors, the
   car, the distances and the paces stand in ONE TABLE A CHAPTER, tools/filmcheck/films/<key>.js, laid in at the mark below by chapter.mjs (pagefn.py for the Python tools). films/README.md says every
   word a table may hold; what it does not say is not read, and says so in the check's own first line */
""")
old=cut("  const V = (x, y, z) => new THREE.Vector3(x, y, z), FM = FILMSAPI.films","  const bone = (P, re) =>","""  const V = (x, y, z) => new THREE.Vector3(x, y, z), FPS = OPT.fps || 30, dt = 1 / FPS;
  const at = (x, z, ry) => { yaw.position.set(x, EYE, z); yaw.rotation.y = ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); };
  const C = (/*@@TABLE*/0)({ V, at, NAME, OPT, FPS }), FILMS = C.films;
  if (!NAME) return JSON.stringify(Object.keys(FILMS));
  /* (23 Dec 2026, R125's debug: EVERYONE WHERE PLAY HAS THEM AS THE FILM BEGINS. A film is told where a person stood in play and gives the place back; stepped from an empty room the two visions of
     hers were passed for three days while Cheryl vanished from it after either) */
  const PH = C.played ? C.played(NAME) : null; if (PH) { if (C.phase) C.phase(PH); else if (typeof worldPhase === 'function') worldPhase(PH, false); }
  const WAS = {}; if (C.gives && C.gives.test(NAME)) for (const n of Object.keys(cast)) { const P = cast[n]; if (P && P.ready && !P.hidden && P.group.visible) WAS[n] = [P.group.position.x, P.group.position.z]; }
""")
open(D+'../w/old-head.txt','w').write(old)
rep("SNAP = { head: 16, hips: 14, handL: 46, handR: 46, footL: 75, footR: 75 }, F = []","SNAP = Object.assign({ head: 16, hips: 14, handL: 46, handR: 46, footL: 75, footR: 75 }, C.snap), F = []")
rep("camera.position.set(0, 0, 0); if (NAME !== 'open' && typeof WORLD !== 'undefined') { try { if (WORLD.cabAt) WORLD.cabAt(null); if (WORLD.taxiAt) WORLD.taxiAt(null); } catch (e) { /* a chapter without a taxi */ } } [X, T, CL] = FILMS[NAME]();","camera.position.set(0, 0, 0); if (C.before) C.before(NAME); [X, T, CL] = FILMS[NAME]();")
rep("  /* ---- the street's own triangles by the metre, for the taxi: everything that stands still, once; what moves, as it is at each moment */\n  let CARS = null; const CARBOX = { L: 2.25, W: 0.93, y0: 0.25, y1: 1.5 };","  /* ---- the street's own triangles by the metre, for the taxi (`car`: the one that is in the picture now, its turn, its name here, a thing of the world it stands in, and what is a part of it): everything that stands still, once; what moves, as it is at each moment */\n  let CARS = null; const CARBOX = C.carBox || { L: 2.25, W: 0.93, y0: 0.25, y1: 1.5 };")
rep("    const cab = typeof cabG !== 'undefined' && cabG.visible, g = cab ? cabG : WORLD.taxi; if (!g || !g.visible) return; const th = cab ? (CAB.th || 0) : -g.rotation.y, cx = g.position.x","    const K0 = C.car ? C.car() : null; if (!K0) return; const { g, th, name: carName, own: OWN } = K0, cx = g.position.x")
rep("if (!CARS) { let r = WORLD.taxi; while (r.parent) r = r.parent;","if (!CARS) { let r = K0.in; while (r.parent) r = r.parent;")
rep("thin(m) || part(m, cabG) || part(m, WORLD.taxi)) return;","thin(m) || OWN.some(q => part(m, q))) return;")
rep("fault('car', cab ? 'cab' : 'taxi', t, hits,","fault('car', carName, t, hits,")
rep("  /* ---- a person's own skin against a swinging door's leaf */\n  const DV = V(); function doorsAt(t) {\n    for (const [Fl, R_] of Object.entries(FLOORS)) for (const [no, D] of Object.entries((R_ && R_.doors) || {})) { if (!D || !D.piv || !(D.k > 0.01)) continue;","  /* ---- a person's own skin against a swinging door's leaf (`doors`: [its name, { piv: what turns, k: how far open it is, leaf: the leaf's box in that thing's own frame }]) */\n  const DV = V(), LEAF = { x: [-0.02, 0.02], y: [0.02, 2.05], z: [0, 0.93] }; function doorsAt(t) {\n    for (const [no, D] of C.doors ? C.doors() : []) { if (!D || !D.piv || !(D.k > 0.01)) continue; const Q = D.leaf || LEAF;")
rep("if (DV.z > 0 && DV.z < 0.93 && DV.y > 0.02 && DV.y < 2.05 && Math.abs(DV.x) < 0.02) n++;","if (DV.z > Q.z[0] && DV.z < Q.z[1] && DV.y > Q.y[0] && DV.y < Q.y[1] && DV.x > Q.x[0] && DV.x < Q.x[1]) n++;")
rep("  const RIDING = () => typeof cabG !== 'undefined' && cabG.visible && who.some(w => cast[w].carried);","  const RIDING = () => C.ride ? C.ride(who) : null;      // (`ride`: the cabin itself, or null)")
rep("SOLS = typeof solids !== 'undefined' ? solids : []","SOLS = C.solids ? C.solids() : typeof solids !== 'undefined' ? solids : []")
rep("!/Sit|Doze|Cry_Seated|Chair|Lying|Fall|Stand_Up/i.test(P.cur || '')","!SEATED.test(P.cur || '')")
rep("  function wallsAt(t) { if (RIDING()) return;","  const SEATED = C.seated || /Sit|Doze|Cry_Seated|Chair|Lying|Fall|Stand_Up/i, NAMED = C.nameOf || ((P) => who.find(w => cast[w] === P) || 'someone'), FLOOR = C.floor || null;      // (`floor`: the height of the ground someone stands on, where it is not 0)\n  function wallsAt(t) { if (RIDING()) return;")
rep("solBox(s); if (SB.max.y < 0.3 || SB.min.y > 1.3) continue;\n      for (const P of L) { const g = P.group.position, dx","solBox(s); if (!FLOOR && (SB.max.y < 0.3 || SB.min.y > 1.3)) continue;\n      for (const P of L) { const g = P.group.position; if (FLOOR) { const y = FLOOR(P); if (SB.max.y < y + 0.3 || SB.min.y > y + 1.3) continue; } const dx")
rep("nm = P === cast.cheryl ? 'cheryl' : P === cast.zavier ? 'zavier' : 'someone', at = () =>","nm = NAMED(P), at = () =>")
rep("  function seatGrids() {\n    const tris","  function seatGrids(cab) { const CS = C.seats;\n    const tris")
rep("M = new THREE.Matrix4(); cabG.updateMatrixWorld(true); SI.copy(cabG.matrixWorld).invert();\n    cabG.traverse(m =>","M = new THREE.Matrix4(); cab.updateMatrixWorld(true); SI.copy(cab.matrixWorld).invert();\n    cab.traverse(m =>")
rep("if (N < 18000) return; M.multiplyMatrices","if (N < CS.least) return; M.multiplyMatrices")
rep("        if (Math.max(a.y, b.y, c.y) < 0.45 || Math.min(a.y, b.y, c.y) > 1.15 || Math.max(a.z, b.z, c.z) < -0.05 || Math.min(a.z, b.z, c.z) > 1.4 || Math.max(a.x, b.x, c.x) < -0.66 || Math.min(a.x, b.x, c.x) > 0.68) continue;","        if (Math.max(a.y, b.y, c.y) < CS.y[0] || Math.min(a.y, b.y, c.y) > CS.y[1] || Math.max(a.z, b.z, c.z) < CS.z[0] || Math.min(a.z, b.z, c.z) > CS.z[1] || Math.max(a.x, b.x, c.x) < CS.x[0] || Math.min(a.x, b.x, c.x) > CS.x[1]) continue;")
rep("    return { n: tris.length / 9, drv: grid(0.12, 0.66, 0.50, 1.10, 0.0, 0.45, true), her: grid(-0.62, -0.16, 0.62, 1.10, 1.0, 1.35, false), him: grid(0.16, 0.62, 0.62, 1.10, 1.0, 1.35, false) };","    const O = { n: tris.length / 9 }; for (const k in CS.backs) O[k] = grid(...CS.backs[k]); return O;")
rep("  function seatsAt(t) { if (!RIDING()) return; if (!SEATG) SEATG = seatGrids(); if (!SEATG.n) return; cabG.updateMatrixWorld(true); SI.copy(cabG.matrixWorld).invert();","  function seatsAt(t) { const cab = C.seats ? RIDING() : null; if (!cab) return; if (!SEATG) SEATG = seatGrids(cab); if (!SEATG.n) return; cab.updateMatrixWorld(true); SI.copy(cab.matrixWorld).invert();")
rep("      const S = SQ.z < 0.5 ? (SQ.x > 0 ? SEATG.drv : null) : SQ.x < 0 ? SEATG.her : SEATG.him; if (!S) continue; const front = S === SEATG.drv, lim","      const Sk = C.seats.of(SQ), S = Sk ? SEATG[Sk] : null; if (!S) continue; const front = C.seats.front === Sk, lim")
rep("if (w === 'zavier') { const sm","if ((C.noSmile || []).includes(w)) { const sm")
rep("  let seg = null, i = 0; const LK = [];","  let seg = null, i = 0; const LK = [], SEG = C.seg || (() => F1.seg);      // (`seg`: which shot stands now: another one is a cut)")
rep("    X.frame(t); const cut = seg != null && F1.seg !== seg; seg = F1.seg; const cab = RIDING(); if (cab) { cabG.updateMatrixWorld(true); inv.copy(cabG.matrixWorld).invert(); }","    X.frame(t); const sg = SEG(), cut = seg != null && sg !== seg; seg = sg; const cab = RIDING(); if (cab) { cab.updateMatrixWorld(true); inv.copy(cab.matrixWorld).invert(); }")
rep("  { const NW = OPT.apartWalk || 1.5, NS = OPT.apart || 0.95, HALF = Math.round(FPS / 2);\n    for (let k = 0; k < R.length; k++) { const r = R[k], a = r.P.zavier, b = r.P.cheryl; if (!a || !b || r.cab) continue;\n      const d = Math.hypot(a.g[0] - b.g[0], a.g[1] - b.g[1]), j = Math.max(0, k - HALF), pa = R[j].P.zavier, pb = R[j].P.cheryl;","  /* (`apart`: which two, by what name here, and how near is too near walking and standing; more pairs, more rows) */\n  for (const Q of C.apart || []) { const NW = OPT.apartWalk || Q.walk, NS = OPT.apart || Q.stand, HALF = Math.round(FPS / 2);\n    for (let k = 0; k < R.length; k++) { const r = R[k], a = r.P[Q.two[0]], b = r.P[Q.two[1]]; if (!a || !b || r.cab) continue;\n      const d = Math.hypot(a.g[0] - b.g[0], a.g[1] - b.g[1]), j = Math.max(0, k - HALF), pa = R[j].P[Q.two[0]], pb = R[j].P[Q.two[1]];")
rep("fault('apart', 'the two of them', r.t, d, both ? 'both walking' : ''); } }","fault('apart', Q.who, r.t, d, both ? 'both walking' : ''); } }")
old2=cut("  { const PACE = OPT.pace || {","\n    for (const w of who) { if (!PACE[w]) continue;","  { const PACE = OPT.pace || (C.pace ? C.pace(NAME) : {});      // (`pace`: metres a second, someone by someone, film by film)")
open(D+'../w/old-pace.txt','w').write(old2)
assert 'cheryl' not in s.split('(NAME, OPT)')[1].replace('Cheryl','') or True
open(D+'tools/filmcheck/page.js','w',encoding='utf-8').write(s)
import re
body=s.split('(NAME, OPT) =>')[1]
code=re.sub(r'/\*.*?\*/','',body,flags=re.S); code='\n'.join(re.sub(r'//.*','',l) for l in code.split('\n'))
print('names left in the measures:', sorted(set(re.findall(r'\b(cheryl|zavier|clerk|cabG|CAB|WORLD|FLOORS|FILMSAPI|OP55|MR55|GL55|QUICK55|FALL55|taxi)\b',code))))
print(old2)
