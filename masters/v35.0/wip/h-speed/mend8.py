import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/faces/surface.mjs',[
("  const key = new Map(), id = new Int32Array(n), ix = g.index; for (let i = 0; i < n; i++) {",
 "  /* (24 Dec 2026, H-SPEED: of the triangles only the MODEL'S OWN: lighter lists of it may lie behind them in the same index (b_world.js CUT55), and counted too, each of their edges had another like it and half the border was lost: the skin over the neck changed by a few levels the day the lists fitted the face again) */\n  const key = new Map(), id = new Int32Array(n), ix = g.index, IN = Math.min(ix.count, (g.userData && g.userData.own) || ix.count); for (let i = 0; i < n; i++) {"),
("  const E = new Float64Array(ix.count); for (let t = 0; t < ix.count; t += 3) {","  const E = new Float64Array(IN); for (let t = 0; t < IN; t += 3) {"),
])
edit(sys.argv[2] if len(sys.argv)>2 else 'masters/v33.0/parts/b_world.js',[
("g.boundingBox = s.boundingBox; g.setDrawRange(0, G.at[0].n);","g.boundingBox = s.boundingBox; g.userData = { ...s.userData, own: G.at[0].n }; g.setDrawRange(0, G.at[0].n);"),
])
