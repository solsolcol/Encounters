# mend64.py <folder>/ : the side the light stands on eases by the picture's own lens, also while a glass or the wet road is in the picture
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v33.0/parts/c_cast.js',[
("FLU.rc.value.copy(flRim); cam.getWorldPosition(_flP); { const cut = dt >= 1 || _flP.distanceTo(flWas) > 0.35, w = L.side || 1; flWas.copy(_flP); flSide = cut ? w : flSide + (w - flSide) * e; }      // (which side they stand on: at once on a cut, and within a shot over the same half second as their colours)\n",
 "FLU.rc.value.copy(flRim); if (!MIR.busy) { cam.getWorldPosition(_flP); const cut = dt >= 1 || _flP.distanceTo(flWas) > 0.35, w = L.side || 1; flWas.copy(_flP); flSide = cut ? w : flSide + (w - flSide) * e; }      // (which side they stand on: at once on a cut, and within a shot over the same half second as their colours. By the picture's own lens alone, 25 Dec 2026: a glass's eye, metres off, read as a cut in every frame that held a glass, and there the side stepped)\n"),
])
