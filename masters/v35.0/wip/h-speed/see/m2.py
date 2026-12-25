# m2.py <tree>/ : the finale says what a lens in one of its places can see (H-SPEED, 25 Dec 2026)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:130],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("    function worldTick(cam, r) {\n",
"""    /* ================================================================ WHAT A LENS CAN SEE FROM WHERE IT STANDS (25 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops"; the engine's `onlySeen`, seam 118). Asked of the card thing by thing (tools/gpu/unseen.mjs), nine drawings in ten in the two rooms showed not one
       point: the street, the houses behind it and the far city, hung under every room and drawn behind its walls whatever way he looked; the other room and the corridor behind a shut door; the street outside while the lens looked at the lobby's desk. A floor is four places, its two rooms, the corridor and the lift's car; the ground
       floor three, the lobby, the coffee shop and its lift; and round them all is outside. Walls let nothing through; openings do: a door while it stands open, a lift's doors, a room's window, the lobby's glass front, the coffee shop's window. So for the lens each drawing is made for (a mirror's own eye too, which looks into the
       place its glass hangs in) every thing of another place is seen through the openings that lead there, as cones from the lens, and what no opening in this lens's picture leads to is not sent at all. A lens in a doorway or in none of the places: everything, as ever.
       A thing belongs to a place when its whole box stands inside that place's walls (their middle), or before the lobby's glass; a wall two rooms share, a door's leaf, a light let through a door belong to none and are always drawn. `CELL55.off`: everything again */
    const CELL55 = { off: !ctx.seeThrough, K: {}, E: new THREE.Vector3(), b: new THREE.Box3(), was: null, n: 0 };
    function cellsMake(at) {
      const v = (x, y, z) => new THREE.Vector3(x, y, z), pad = 0.02, cells = [], doors = [], OUT = { id: 'out', out: true }, wZ = (z, x0, x1, y0, y1) => [v(x0 - pad, y0 - pad, z), v(x1 + pad, y0 - pad, z), v(x1 + pad, y1 + pad, z), v(x0 - pad, y1 + pad, z)], wX = (x, z0, z1, y0, y1) => [v(x, y0 - pad, z0 - pad), v(x, y0 - pad, z1 + pad), v(x, y1 + pad, z1 + pad), v(x, y1 + pad, z0 - pad)];
      const cell = (id, x0, x1, z0, z1, h) => { const c = { id, x0, x1, z0, z1, h }; cells.push(c); return c; }, open = () => true;
      if (at === 'L') {
        const lob = cell('lobby', LB.x0, LB.x1, LB.z0, LB.z1, LB.h), caf = cell('cafe', BR.x0, BR.x1, BR.z0, BR.z1, LB.h), car = cell('lift', LOB.x + CAR.x0, LOB.x + CAR.x1, LB.z0 - 0.12 - 1.6, LB.z0 - 0.12, CAR.h);
        doors.push({ a: lob, b: OUT, open, q: wZ(LB.z1, LB.x0, LB.x1, 0, LB.h) }, { a: caf, b: OUT, open, q: wZ(LB.z1 - 0.06, CAFEWIN.x0, CAFEWIN.x1, CAFEWIN.y0, CAFEWIN.y1) }, { a: lob, b: car, open, q: wZ(LB.z0 - 0.06, LOB.x - 0.46, LOB.x + 0.46, 0, DOOR_H) });
        return CELL55.K.L = { cells, doors, OUT, front: LB.z1 + 0.06, lens: LB.z1 + 0.25, out: [gLs], kids: [gL, gLin], pass: new Set([gLs, gLin]) };
      }
      const F = +at, P = F === 9 ? FL9 : FL12, G = F === 9 ? g9 : g12, cor = cell('corridor', P.x + COR.x0, P.x + COR.x1, P.z + COR.ze, P.z + COR.zl, COR.h), car = cell('lift', P.x + CAR.x0, P.x + CAR.x1, P.z + CAR.z0, P.z + CAR.z1, CAR.h);
      doors.push({ a: cor, b: car, open, q: wZ(P.z + COR.zl + COR.wall / 2, P.x - 0.46, P.x + 0.46, 0, DOOR_H) });      // (a lift's doors shut leave a hair between them: the car shows there)
      for (const no of F === 9 ? ['914', '916'] : ['1203', '1205']) { const Q = ROOMS['r' + no], D = FLOORS[F].doors[no], xs = [Q.X(0), Q.X(Q.D)], zs = [Q.Z(0), Q.Z(Q.W)], c = cell(no, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), RIN.h), wz = [Q.Z(0.45), Q.Z(Q.W - 0.45)];
        doors.push({ a: c, b: OUT, open, q: wX(Q.X(Q.D + 0.05), Math.min(...wz), Math.max(...wz), 0.55, 2.42) }, { a: cor, b: c, open: () => D.k > 0, q: wX(D.mid, D.zc - DOOR_W / 2, D.zc + DOOR_W / 2, 0, DOOR_H) }); }
      const out = [gUp, CITYFAR.g[F === 9 ? 'w55city9' : 'w55city12'], F === 9 && ABOVE55.mid ? ABOVE55.mid.g : null].filter(Boolean);
      return CELL55.K[at] = { cells, doors, OUT, front: Infinity, lens: Infinity, out, kids: [G], pass: new Set(out) };
    }
    /* the place a point stands in (`m`: so far inside its walls), or null */
    const cellAt = (K, x, y, z, m = 0) => { for (const c of K.cells) if (x > c.x0 + m && x < c.x1 - m && z > c.z0 + m && z < c.z1 - m && y > -0.3 && y < c.h + 0.3) return c; return null; };
    /* the place a thing belongs to: its whole box inside that place's walls, or wholly before the lobby's glass; or null. Worked out again when it is moved, by how far it reaches from its own middle */
    function cellOfThing(K, o) {
      let q = o.__c55; const e = o.matrixWorld.elements; if (q !== undefined && q.K === K && q.x === e[12] && q.z === e[14] && q.a === e[0] && q.b === e[2] && q.n === o.children.length) return q.c;
      const w = COR.wall / 2 - 0.005; let x0, x1, z0, z1, no = false;
      if (q === undefined || q.K !== K || q.n !== o.children.length) { const B = CELL55.b.setFromObject(o); no = B.isEmpty() || !Number.isFinite(B.min.x + B.max.x + B.min.z + B.max.z); o.traverse(s => { if (s.isSprite || s.isPoints) no = true; });      // (a card of light turns to whoever looks: it may stand out through a wall)
        x0 = B.min.x; x1 = B.max.x; z0 = B.min.z; z1 = B.max.z; q = o.__c55 = { K, n: o.children.length, no, r: no ? 0 : Math.hypot(Math.max(Math.abs(x0 - e[12]), Math.abs(x1 - e[12])), Math.max(Math.abs(z0 - e[14]), Math.abs(z1 - e[14]))) + 0.05, x: 0, z: 0, a: 0, b: 0, c: null }; }
      else { x0 = e[12] - q.r; x1 = e[12] + q.r; z0 = e[14] - q.r; z1 = e[14] + q.r; }
      q.x = e[12]; q.z = e[14]; q.a = e[0]; q.b = e[2]; q.c = null; if (q.no) return null;
      if (z0 > K.front) return q.c = K.OUT; for (const c of K.cells) if (x0 > c.x0 - w && x1 < c.x1 + w && z0 > c.z0 - w && z1 < c.z1 + w) return q.c = c; return null;
    }
    /* laid for this drawing's lens before three goes through the scene; `at`: the floor, or 'L' */
    /* (a floor left: whatever was laid on its things is taken off, or the street would keep on the ninth floor what a lens in the lobby saw of it) */
    function cellOff() { const W = CELL55.was; CELL55.was = null; if (W) { for (const o of W.out) o.encPart = null; for (const G of W.kids) for (const o of G.children) o.encPart = null; for (const P of people) if (P.group) P.group.encPart = null; } }
    function cellTick(cam, at) {
      if (CELL55.off || waiting.size) { if (CELL55.was) cellOff(); return; } const K = CELL55.K[at] || cellsMake(at); if (CELL55.was !== K) { cellOff(); CELL55.was = K; }
      const E = CELL55.E.setFromMatrixPosition(cam.matrixWorld), g = MIR.busy ? MIR.px : E;
      const me = !g ? null : cellAt(K, g.x, g.y, g.z) || (g.z > K.lens ? K.OUT : null), part = new Map(), all = me === null;      // (the wet road's own eye stands under the road: everything)
      if (!all) { part.set(me, null); const next = [[me, undefined]]; while (next.length) { const [c, by] = next.pop(); if (c === K.OUT && c !== me) continue;
        for (const d of K.doors) { const to = d.a === c ? d.b : d.b === c ? d.a : null; if (to === null || to === me || !d.open()) continue; const t = by === undefined || to === K.OUT ? ctx.seeThrough(cam, d.q) : by; if (t === 0) continue;
          const had = part.get(to); if (had === null || (had !== undefined && had.includes(t))) continue; if (t === null) part.set(to, null); else if (had === undefined) part.set(to, [t]); else had.push(t); next.push([to, t]); } } }
      const of = (c) => { if (all || c === null) return null; const p = part.get(c); return p === undefined ? 0 : p; };
      { const p = of(K.OUT); for (const o of K.out) o.encPart = p; }
      for (const G of K.kids) for (const o of G.children) if (!K.pass.has(o)) o.encPart = all ? null : of(cellOfThing(K, o));
      for (const P of people) if (P.group) { const p = P.group.position; P.group.encPart = all || P.group.parent !== world ? null : of(cellAt(K, p.x, p.y, p.z, 0.55) || (p.z > K.front + 0.6 ? K.OUT : null)); }
    }
    function worldTick(cam, r) {
"""),
("      if (at === 'L') { const sn = CUT55.off || lobbySeen(_camW);","      cellTick(cam, at);                                                   // (seam 118: what this lens can see from where it stands)\n      if (at === 'L') { const sn = CUT55.off || lobbySeen(_camW);"),
("fg.updateMatrixWorld(true); } cutTick(r, cam, _camW); }\n","fg.updateMatrixWorld(true); } cellTick(cam, _camW.z > 40 ? 'L' : _camW.z < -40 ? '12' : '9'); cutTick(r, cam, _camW); }\n"),
("        MIR.busy = true; MIR.z = at.z; glass.visible = false;                          // (z: the place the GLASS stands in, which is the place it shows: worldTick)\n",
 "        MIR.busy = true; MIR.z = at.z; MIR.px = (MIR.p0 || (MIR.p0 = new THREE.Vector3())).copy(nrm).multiplyScalar(0.3).add(at); glass.visible = false;                          // (z: the place the GLASS stands in, which is the place it shows: worldTick; px: a hand before it, in the room it hangs in: cellTick)\n"),
("finally { MIR.z = null; cam.encSeen = null; rt.scissorTest = false; }","finally { MIR.z = null; MIR.px = null; cam.encSeen = null; rt.scissorTest = false; }"),
])
edit('masters/v33.0/parts/b_world.js',[
# THE SET'S OWN CRACKS, closed (each found by the proof: the street's lights came through them)
("            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 16); }\n","            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 4 | 8 | 16); }      // (25 Dec 2026, H-SPEED: its two edges too, 4 mm high: seen along the floor, the city below shone in under it)\n"),
("      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 16);\n","      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 1 | 2 | 16);      // (and its edges: down the whole corridor the city showed in a line under the doors)\n"),
("      boxW(mSteel, X, 0.002, zl - 0.06, 0.92, 0.004, 0.14, 16);","      boxW(mSteel, X, 0.002, zl - 0.06, 0.92, 0.004, 0.14, 1 | 2 | 16);"),
("      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);\n","      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);\n      vquadZ(mSteelDark, ze - 0.075, X - 0.55, X + 0.55, -0.05, DOOR_H + 0.06, 1);      // (25 Dec 2026, H-SPEED: the stairs behind it are dark; the five millimetres round it showed the city's lights in a bright hair)\n"),
("        box(wPaint0, ec, (win.y1 + g + H - g) / 2, mid, we, H - win.y1 - 2 * g, win.d1 - win.d0); }   // over it, to the ceiling\n",
 "        box(wPaint0, ec, (win.y1 + g + H - g) / 2, mid, we, H - win.y1 - 2 * g, win.d1 - win.d0);     // over it, to the ceiling\n        /* (25 Dec 2026, H-SPEED: the 3 mm between these boxes and the floor, the ceiling and the side walls let the street's lights in: a broken bright hair along the wall's foot and up both its corners, most of all as the train went by. The same paint once more, 4 cm behind them, wider than every one of those joints) */\n        const hid = (e, d0, d1, y0, y1) => box(wPaint0, e + 0.005, (y0 + y1) / 2, (d0 + d1) / 2, 0.01, y1 - y0, d1 - d0, 8), o = 0.2;\n        hid(D + 0.04, -o, win.d0 - g, -o, H + o); hid(D + 0.04, win.d1 + g, W + o, -o, H + o); hid(D + 0.046, win.d0 - o, win.d1 + o, -o, win.y0 - g); hid(D + 0.046, win.d0 - o, win.d1 + o, win.y1 + g, H + o); }\n"),
])
edit('masters/v33.0/parts/a_head.js',[("restHidden: true, grade: GRADES.ROOM,","restHidden: true, onlySeen: true, grade: GRADES.ROOM,")])
