import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/cutlists.mjs',[
('"gloss": <how many times stricter the picture is> }]\n','"gloss": <how many times stricter the picture is>, "of": { "face": [0.25, 0.1] } (a mesh by name with shares of its own) }]\n'),
("for (const sh of S.shares) {","for (const sh of (S.of && S.of[node.getName()]) || S.shares) {"),
])
edit('masters/v33.0/props/cuts.json',[
('"file": "assets/p55zavh.glb", "shares": [0.25, 0.1, 0.04], "shape": true,','"file": "assets/p55zavh.glb", "shares": [0.25, 0.1, 0.04], "of": {"face": [0.25, 0.1]}, "shape": true,'),
('"file": "assets/p55cherylh.glb", "shares": [0.25, 0.1, 0.04], "shape": true,','"file": "assets/p55cherylh.glb", "shares": [0.25, 0.1, 0.04], "of": {"face": [0.25, 0.1]}, "shape": true,'),
])
