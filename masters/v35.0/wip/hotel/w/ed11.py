import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_world.js',[
 ("""        for (const [cz, side] of [[tz + 0.62, 1], [tz - 0.62, -1]]) {
          rbox(mSeat, tx, 0.45, cz, 0.42, 0.04, 0.42, 0.01);
          rbox(mSeat, tx, 0.72, cz + side * 0.19, 0.42, 0.5, 0.03, 0.01);
          for (const a of [-1, 1]) for (const b of [-1, 1]) bar(mSteelDark, [tx + a * 0.18, 0, cz + b * 0.18], [tx + a * 0.18, 0.44, cz + b * 0.18], 0.012, 6);
        }
""","""        chair53(mSeat, tx, tz + 0.62, 0, 'chairA'); chair53(mSeat, tx, tz - 0.62, Math.PI, 'chairC'); chair53(mSeat, X + 3.62, Z - 4.0, Math.PI / 2, 'chairB');      // (v35.0: the same two, each its own group; the second may be drawn up to the low table by the sofa: WORLD.chairB, b_worldh_hall.js)
"""),
 ("curtainsAt, key: keyOn, doorGlass, plantAside, lightTable,","curtainsAt, key: keyOn, doorGlass, plantAside, chairB, lightTable,"),
 ("doorGlass(0, 'both'); plantAside(0);","doorGlass(0, 'both'); plantAside(0); chairB(false);"),
])
ed(D+'b_worldh_hall.js',[
 ("    /* the row of floors, one picture for every car,","""    /* THE BREAKFAST CORNER'S CHAIRS, each its own (its back toward its own +z). At one in the morning (ending B) the one nearer the lift has been drawn up to the low table for him, and is not in its corner meanwhile: WORLD.chairB(on) */
    function chair53(mSeat, x, z, ry, n) { const g = things[n] = new THREE.Group(); g.name = 'a chair of the breakfast corner'; g.position.set(x, 0, z); g.rotation.y = ry; gL.add(g); apart(g, () => { rbox(mSeat, 0, 0.45, 0, 0.42, 0.04, 0.42, 0.01); rbox(mSeat, 0, 0.72, 0.19, 0.42, 0.5, 0.03, 0.01); for (const a of [-1, 1]) for (const b of [-1, 1]) bar(mSteelDark, [a * 0.18, 0, b * 0.18], [a * 0.18, 0.44, b * 0.18], 0.012, 6); }); if (n === 'chairB') g.visible = false; }
    function chairB(on) { if (things.chairB) things.chairB.visible = !!on; if (things.chairC) things.chairC.visible = !on; }
    /* the row of floors, one picture for every car,"""),
 ("if (no === 214) { own.push([no, ky, kz, TAG[r], i]); continue; }","if (no === 508) things.hook508 = [fx + 0.028, ky + 0.004, kz];      /* (where her eyes go at \"five oh eight\") */\n          if (no === 214) { own.push([no, ky, kz, TAG[r], i]); continue; }"),
])
