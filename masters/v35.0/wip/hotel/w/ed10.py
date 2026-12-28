import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worldh_hall.js',[
 ("    /* the sheet's two paints: printed things","    /* what has a group of its own (a door's leaf, a fan's blades, a key) is drawn up apart, and whatever was being drawn up goes on after it: the hall's things stay ONE drawing a paint (each group had closed what was open before it, and the hall was drawn in a hundred and eighty pieces) */\n    function apart(g, fn) { const was = [...batches]; batches.clear(); fn(); flush(g); for (const [k, v] of was) batches.set(k, v); }\n    /* the sheet's two paints: printed things"),
 ("      flush(gL); const g = new THREE.Group(); g.position.set(x, hy, z); g.rotation.y = ry; g.name = \"the desk fan's blades\"; gL.add(g); const b = new THREE.Group(); b.position.z = 0.006; g.add(b);\n","      const g = new THREE.Group(); g.position.set(x, hy, z); g.rotation.y = ry; g.name = \"the desk fan's blades\"; gL.add(g); const b = new THREE.Group(); b.position.z = 0.006; g.add(b); apart(b, () => {\n"),
 ("      flush(b); things.deskFan = b; }","      }); things.deskFan = b; }"),
 ("      flush(gL); for (const [no, ky, kz, c, i] of own) { const g = new THREE.Group(); g.name = 'the key of ' + no + ' on its hook'; gL.add(g); hang(no, ky, kz, c, i); flush(g); KEYS53.look[no] = g; }","      for (const [no, ky, kz, c, i] of own) { const g = new THREE.Group(); g.name = 'the key of ' + no + ' on its hook'; gL.add(g); apart(g, () => hang(no, ky, kz, c, i)); KEYS53.look[no] = g; }"),
 ("      flush(gL);\n      /* THE LEAVES */\n      const GD","      /* THE LEAVES */\n      const GD"),
 ("gL.add(g); GD[n] = { g, s }; const w = 0.955,","gL.add(g); GD[n] = { g, s }; apart(g, () => { const w = 0.955,"),
 ("[uu(a), v0, uu(b), v1]); }\n        flush(g); }\n","[uu(a), v0, uu(b), v1]); } }); }\n"),
])
ed(D+'b_worlds_street.js',[
 ("      flush(gL); glowField(G, 'spirit', gL); smoke53(T, gL); }","      glowField(G, 'spirit', gL); smoke53(T, gL); }"),
 ("z = Z + 2.54, x0 = X + 26.95, x1 = X + 30.25, h = 2.05; quadUV(m,","z = Z + 2.54, x0 = X + 26.95, x1 = X + 30.25, h = 2.05; apart(day, () => { quadUV(m,"),
])
s=open(D+'b_worlds_street.js',encoding='utf-8').read(); a="x1 - x0, 0.07, 0.07, 0.01); flush(day); }"; assert s.count(a)==1; s=s.replace(a,"x1 - x0, 0.07, 0.07, 0.01); }); }"); open(D+'b_worlds_street.js','w',encoding='utf-8').write(s)
ed(D+'b_world.js',[
 ("            flush(G); leafAt(side, no, 0, 0, led); leafInside(side, no); flush(piv);","            apart(piv, () => { leafAt(side, no, 0, 0, led); leafInside(side, no); });"),
 ("      flush(G);\n      const doorsG = new THREE.Group(); G.add(doorsG);","      const doorsG = new THREE.Group(); G.add(doorsG);"),
 ("for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }","for (const [g, s] of [[lL, -1], [lR, 1]]) { apart(g, () => rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004)); g.userData.s = s; }"),
 ("      flush(gL);\n      { const ck = new THREE.Group();","      { const ck = new THREE.Group();"),
 ("lathe(mWhite, [[0.0, 0], [0.17, 0], [0.17, 0.035], [0.0, 0.035]], 0, 0, 0, 28); flush(ck);","apart(ck, () => lathe(mWhite, [[0.0, 0], [0.17, 0], [0.17, 0.035], [0.0, 0.035]], 0, 0, 0, 28));"),
 ("      flush(gL);\n      { const fan = new THREE.Group();","      { const fan = new THREE.Group();      /* (v35.0: `apart` keeps the two from ever mixing again, whatever is queued) */"),
 ("lathe(mWhite, [[0.0, 0.0], [0.11, 0.0], [0.12, 0.08], [0.02, 0.12], [0.02, 0.45], [0.0, 0.45]], 0, 0, 0, 16); flush(fan);","apart(fan, () => lathe(mWhite, [[0.0, 0.0], [0.11, 0.0], [0.12, 0.08], [0.02, 0.12], [0.02, 0.45], [0.0, 0.45]], 0, 0, 0, 16));"),
 ("blades.add(bl); rbox(mWhite, 0.42, 0.0, 0, 0.62, 0.012, 0.12, 0.004); flush(bl); }","blades.add(bl); apart(bl, () => rbox(mWhite, 0.42, 0.0, 0, 0.62, 0.012, 0.12, 0.004)); }"),
 ("      glassFront(LB, X);                                               // (v35.0: the same panes and frames, its two doors on their hinges: b_worldh_hall.js)\n      flush(gL);\n","      glassFront(LB, X);                                               // (v35.0: the same panes and frames, its two doors on their hinges: b_worldh_hall.js)\n"),
 ("      flush(gL);\n      /* the two dracaenas in their glazed pots","      /* the two dracaenas in their glazed pots"),
 ("      flush(gL);\n      /* the motorbikes parked along the forecourt","      /* the motorbikes parked along the forecourt"),
 ("      flush(G); const bedsG = new THREE.Group(); bedsG.name = 'the beds drawn in code (stand-ins)'; G.add(bedsG); R.bedsG = bedsG;\n","      const bedsG = new THREE.Group(); bedsG.name = 'the beds drawn in code (stand-ins)'; G.add(bedsG); R.bedsG = bedsG; apart(bedsG, () => {\n"),
 ("      flush(bedsG);\n","      });\n"),
 ("(x0 + x1) / 2, H, (zb + zt) / 2, 20);\n      flush(G);\n      /* THE CURTAINS","(x0 + x1) / 2, H, (zb + zt) / 2, 20);\n      /* THE CURTAINS"),
])
ed(D+'b_worldr_rooms.js',[("      flush(F === 3 ? g3 : g5);\n    }","    }")])
