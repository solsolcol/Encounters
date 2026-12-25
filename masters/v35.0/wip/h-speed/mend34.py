# mend34.py <folder>/ : a step of no length is posed as it always was
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v26.0/parts/c_cast.js',[
("        if (P.lazy && drawn) { P.owed += wdt; continue; }                      // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever)\n",
 "        if (P.lazy && drawn && wdt > 0) { P.owed += wdt; continue; }           // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever; and so is a step of no length, which only a test makes: a head's calming, headDampLay, is laid once more in each)\n"),
])
