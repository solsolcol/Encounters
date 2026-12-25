R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:100],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/b_world.js',[
("    for (const L of Object.values(RLPLACE)) for (const p of L) rlLoad(p);      // (the hotel's real light, every place: with the chapter's other files, under the curtain)\n",
 """    for (const L of Object.values(RLPLACE)) for (const p of L) rlLoad(p);      // (the hotel's real light, every place: with the chapter's other files, under the curtain)
    /* (v34.0, 24 Dec 2026, H-SPEED) WHAT IS HIDDEN IS NOT GONE THROUGH. Before every drawing the engine goes over the whole world, 2,300 things and as many bones, to see which has moved: the floor and the street nobody is in, and whoever is not in the scene, half of them. In a
       film and in play a hidden place or person is passed over, and gone through as it is shown (its own numbers say what has changed since, so nothing is ever left where it stood); under the curtain, where everything is drawn once, nothing is passed over. Whoever asks where a hidden
       thing stands asks up its own line (getWorldPosition, updateWorldMatrix), as everybody here does */
    const restful = new WeakSet(), rests = (g) => { if (!g || restful.has(g)) return; restful.add(g); const go = g.updateMatrixWorld; g.updateMatrixWorld = function (f) { if (!f && !this.visible) { const s = getState(); if (s === 'cine' || s === 'play') return; } go.call(this, f); }; };
    for (const g of [g9, g12, gL, gLin]) rests(g);
"""),
("      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; }\n      /* (R125) the street itself",
 "      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; own.updateMatrixWorld(); }      // (v34.0: the engine went over the world before this: what it passed over is gone through as it is shown)\n      for (const P of people) if (P.group) rests(P.group);\n      /* (R125) the street itself"),
("if (gLin.visible !== sn) gLin.visible = sn; if (!MIR.busy) wetTick(_camW);","if (gLin.visible !== sn) { gLin.visible = sn; if (sn) gLin.updateMatrixWorld(); } if (!MIR.busy) wetTick(_camW);"),
])
