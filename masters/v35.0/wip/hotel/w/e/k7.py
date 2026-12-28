import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
put("""    e4mango: "a mango tree on the far pavement between the minimart and the next row: episode 4 chapter 1's mango",""","""    w54ang: "the angsana (the pradu of every small Thai town) on the far pavement between the minimart and the next row, and in the lane under the window: episode 5 chapter 4's road (v35.0: in place of episode 4 chapter 1's mango, whose leaves, seen from under it at first light, were \\"broken green plates\\")",
    w54suvfar: "the white car that waits at the street's end in the mornings, its lamps on: episode 5 chapter 4's far car park (WORLD.van)",""")
put("'e4mango', xr + 11.5, fy, Z - 35, 0.4,","'w54ang', xr + 11.5, fy, Z - 35, 0.4,")
put("place('mango', 'e4mango', X - 8.6, 0, ST.far + 1.6, 0.7, { parent: gL, h: 6.2, done: nightTree });","place('mango', 'w54ang', X - 8.6, 0, ST.far + 1.6, 0.7, { parent: gL, h: 6.6, done: nightTree }); van53(X);      // (its name is as it was: a tree is a tree to a film; WORLD.van: b_worlds_street.js)")
put("    function flood53(X, Z) {","""    /* THE CAR THAT WAITS FOR THEM at the street's end in the mornings of B and D: WORLD.van(on). Its lamps on, a light inside it, two pools before it on the road */
    function van53(X) { const g = van53.g = new THREE.Group(); g.name = 'the car that waits'; g.visible = false; gL.add(g); const x = X - 17.5, z = LOB.z + 7.35;
      place('van', 'w54suvfar', 0, 0, 0, 0, { parent: g, done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color) { q.material = q.material.clone(); mats.push(q.material); q.material.color.setRGB(2.6, 2.6, 2.55); } }) }); g.position.set(x, GY_ROAD + 0.01, z); }
    function van(on) { if (van53.g) van53.g.visible = !!on; }
    function flood53(X, Z) {""")
put("doorGlass, keyNear, cups, plantAside,","doorGlass, keyNear, cups, van, plantAside,")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
