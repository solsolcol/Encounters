# mend33.py <folder>/ : a driver set down again when its take changes is gone through again too
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v26.0/parts/c_cast.js',[
("      if (!P.model) return; let ox = 0, oz = 0, oy = 0, rk = 0;\n","      if (!P.model) return; P.posed = true; let ox = 0, oz = 0, oy = 0, rk = 0;       // (posed: it is moved here, so it is gone through again: restsUnseen)\n"),
])
