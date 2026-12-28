# mend42.py <folder>/ : the finale declares it (render.restHidden)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/a_head.js',[
("render: { freePictures: true, frontFirst: true,","render: { freePictures: true, frontFirst: true, restHidden: true,"),
])
