# mend23.py <folder>/ : what is owed is paid before a take, a span or a film changes what the time would be added to
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v26.0/parts/c_cast.js',[
("      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }\n      if (restart || P.cur !== name) {",
 "      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }\n      if (P.owed > 0) poseOwed(P);                                              // (time still owed to a crowd's driver belongs to the takes as they were: poseOwed)\n      if (restart || P.cur !== name) {"),
("      if (!P || !P.ready) return;\n      if (!P.acts[name]) { noTake(P, name); return; }\n      if (name2 && !P.acts[name2]) noTake(P, name2);",
 "      if (!P || !P.ready) return;\n      if (!P.acts[name]) { noTake(P, name); return; }\n      if (P.owed > 0) poseOwed(P);\n      if (name2 && !P.acts[name2]) noTake(P, name2);"),
])
