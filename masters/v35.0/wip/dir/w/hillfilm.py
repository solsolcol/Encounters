import os,sys
T=sys.argv[1]+'/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
edit('a_head.js',[
 ("  /* THE NEXT MORNING, his flat: full sun","  /* THE SAME PLACE AS A FILM SEES IT (28 Dec 2026, two strangers of the film at the stair's foot: \"80 to 90 % black\"): the same colours, the same hour, a lens that is opened wider: the house, the slope, the path and the far trees are read, and what lights the people is still their own lamps. Given back to the hill's own light on the cut before his own eyes */\n  const HILLFILM = Object.assign({}, HILL, {\n    stops: [[0.00, '#383544'], [0.44, '#3b3848'], [0.50, '#594c55'], [0.53, '#474250'], [0.60, '#2f2f45'], [0.80, '#1b2038'], [1.00, '#0f142a']],\n    bg: 0x0b0c12, fog: [0x15151b, 0.017],\n    hemi: [0x9098b0, 0x1c1b1a, 0.44], key: [0x9aa4c4, 0.30, -1.6, 3.0, -0.4], fill: [0x4a5068, 0.22] });\n  /* THE NEXT MORNING, his flat: full sun"),
 ("  const PRESETS = { VILLAGE, ROAD, TREE, HILL, MORNING };","  const PRESETS = { VILLAGE, ROAD, TREE, HILL, HILLFILM, MORNING };"),
])
edit('b_world.js',[("HILL: { lamps: 1, tubes: 1 },","HILL: { lamps: 1, tubes: 1 }, HILLFILM: { lamps: 1, tubes: 1 },")])
edit('c_yfilm.js',[("return stubFilm('fence', keys, [[0, 'HILL']],","return stubFilm('fence', keys, [[0, 'HILLFILM'], ...(T.past != null ? [[T.past, 'HILL']] : [])],")])
