# m2.py <tree>/ : the finale says what a lens on a floor can see (H-SPEED, 25 Dec 2026)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:130],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("    function worldTick(cam, r) {\n",
"""    /* ================================================================ WHAT A LENS ON A FLOOR CAN SEE (25 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops"; the engine's `onlySeen`, seam 118). Asked of the card thing by thing, nine drawings in ten in the two rooms showed not one point: the street, the houses
       behind it and the far city, hung under every room and drawn behind its walls whatever way he looked; the other room and the corridor behind a shut door. A floor is three places, its two rooms and the corridor, with walls between them that let nothing through but a door that stands open and each room's own window (R49: rays
       from inside every room found no other way out). So, for the lens a drawing is made for (a mirror's own eye too, which looks into the place its glass hangs in): what is outside is seen through this room's window, or another's through doors that stand open; what stands in another place, through the open door; and what no
       opening of this lens's picture leads to is not sent at all. A lens in a doorway, in the lift or outside every place: everything, as ever.
       A thing belongs to a place when its whole box stands inside that place's walls (worked out again if it is moved): a wall two rooms share, a door's leaf, a light let through a door belong to none and are always drawn. `CELL55.off`: everything again */
    const CELL55 = { off: !ctx.seeThrough, F: {}, E: new THREE.Vector3(), b: new THREE.Box3(), n: 0 };
    function cellsMake(F) {
      const P = F === 9 ? FL9 : FL12, G = F === 9 ? g9 : g12, nos = F === 9 ? ['914', '916'] : ['1203', '1205'], pad = 0.02;
      const rooms = nos.map(no => { const R = ROOMS['r' + no], D = FLOORS[F].doors[no], q = (e, y, d) => new THREE.Vector3(R.X(e), y, R.Z(d)), a = 0.45 - pad, b = R.W - 0.45 + pad, xs = [R.X(0), R.X(R.D)], zs = [R.Z(0), R.Z(R.W)], h = DOOR_W / 2 + pad;
        return { no, D, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs), h: RIN.h,
          win: [q(R.D + 0.05, 0.55 - pad, a), q(R.D + 0.05, 0.55 - pad, b), q(R.D + 0.05, 2.42 + pad, b), q(R.D + 0.05, 2.42 + pad, a)],
          door: [new THREE.Vector3(D.mid, -0.01, D.zc - h), new THREE.Vector3(D.mid, -0.01, D.zc + h), new THREE.Vector3(D.mid, DOOR_H + pad, D.zc + h), new THREE.Vector3(D.mid, DOOR_H + pad, D.zc - h)] }; });
      const cor = { no: 'c', x0: P.x + COR.x0, x1: P.x + COR.x1, z0: P.z + COR.ze, z1: P.z + COR.zl, h: COR.h };
      return CELL55.F[F] = { G, rooms, cor, all: [...rooms, cor], out: [gUp, CITYFAR.g[F === 9 ? 'w55city9' : 'w55city12'], F === 9 && ABOVE55.mid ? ABOVE55.mid.g : null].filter(Boolean), of: new WeakMap() };
    }
    /* the place a point stands in (`m`: so far inside its walls), or null */
    const cellAt = (K, x, y, z, m = 0) => { for (const c of K.all) if (x > c.x0 + m && x < c.x1 - m && z > c.z0 + m && z < c.z1 - m && y > -0.3 && y < c.h + 0.3) return c; return null; };
    /* the place a thing belongs to: its whole box inside that place's walls (their middle), or null */
    function cellOfThing(K, o) {
      let q = K.of.get(o); const e = o.matrixWorld.elements; if (q && q.x === e[12] && q.y === e[13] && q.z === e[14] && q.a === e[0] && q.b === e[2] && q.c === e[5]) return q.cell;
      const B = CELL55.b.setFromObject(o), w = COR.wall / 2 - 0.005; let cell = null, card = false; o.traverse(q => { if (q.isSprite || q.isPoints) card = true; });      // (a card of light turns to whoever looks: it may stand out through a wall)
      if (!card && !B.isEmpty() && Number.isFinite(B.min.x + B.max.x + B.min.z + B.max.z)) for (const c of K.all) if (B.min.x > c.x0 - w && B.max.x < c.x1 + w && B.min.z > c.z0 - w && B.max.z < c.z1 + w) { cell = c; break; }
      K.of.set(o, { x: e[12], y: e[13], z: e[14], a: e[0], b: e[2], c: e[5], cell }); return cell;
    }
    /* laid for this drawing's lens before three goes through the scene; `at`: the floor, or 'L' */
    function cellTick(cam, at) {
      const none = CELL55.off || at === 'L'; if (none) { for (const P of people) if (P.group && P.group.encPart !== null) P.group.encPart = null; return; }
      const F = +at, K = CELL55.F[F] || cellsMake(F), g = MIR.busy && MIR.px ? MIR.px : null, E = CELL55.E.setFromMatrixPosition(cam.matrixWorld), me = g ? cellAt(K, g.x, g.y, g.z) : cellAt(K, E.x, E.y, E.z); CELL55.n++;
      if (me === null) { for (const o of K.out) o.encPart = null; for (const o of K.G.children) if (o.encPart !== null) o.encPart = null; for (const P of people) if (P.group) P.group.encPart = null; return; }
      /* through my own door, if it stands open (from the corridor: each room's own) */
      const wide = (c) => c.D.k > 0, mine = me === K.cor ? null : wide(me) ? ctx.seeThrough(cam, me.door) : 0, list = (t) => t === null ? null : t === 0 ? 0 : [t];
      const part = new Map(); for (const c of K.all) part.set(c, c === me ? null : c === K.cor ? list(mine) : !wide(c) ? 0 : list(me === K.cor ? ctx.seeThrough(cam, c.door) : mine));
      /* and what is outside: through my window, or through a room's that I see into */
      let out = []; for (const c of K.rooms) { const p = part.get(c); if (c !== me && p === 0) continue; const t = ctx.seeThrough(cam, c.win); if (t === null) { out = null; break; } if (t !== 0) out.push(t); }
      const o1 = out === null ? null : out.length ? out : 0; for (const o of K.out) o.encPart = o1;
      for (const o of K.G.children) { if (K.out.includes(o)) continue; const c = cellOfThing(K, o); o.encPart = c === null ? null : part.get(c); }
      for (const P of people) if (P.group) { const p = P.group.position, c = cellAt(K, p.x, p.y, p.z, 0.55); P.group.encPart = c === null || P.group.parent !== world ? null : part.get(c); }
    }
    function worldTick(cam, r) {
"""),
("      if (at === 'L') { const sn = CUT55.off || lobbySeen(_camW);","      cellTick(cam, at);                                                   // (seam 118: what this lens can see)\n      if (at === 'L') { const sn = CUT55.off || lobbySeen(_camW);"),
("fg.updateMatrixWorld(true); } cutTick(r, cam, _camW); }\n","fg.updateMatrixWorld(true); } cellTick(cam, _camW.z > 40 ? 'L' : _camW.z < -40 ? '12' : '9'); cutTick(r, cam, _camW); }\n"),
("        MIR.busy = true; MIR.z = at.z; glass.visible = false;                          // (z: the place the GLASS stands in, which is the place it shows: worldTick)\n",
 "        MIR.busy = true; MIR.z = at.z; MIR.px = (MIR.p0 || (MIR.p0 = new THREE.Vector3())).copy(nrm).multiplyScalar(0.3).add(at); glass.visible = false;                          // (z: the place the GLASS stands in, which is the place it shows: worldTick; px: a hand before it, in the room it hangs in: cellTick)\n"),
("finally { MIR.z = null; cam.encSeen = null; rt.scissorTest = false; }","finally { MIR.z = null; MIR.px = null; cam.encSeen = null; rt.scissorTest = false; }"),
])
edit('masters/v33.0/parts/a_head.js',[("restHidden: true, grade: GRADES.ROOM,","restHidden: true, onlySeen: true, grade: GRADES.ROOM,")])
