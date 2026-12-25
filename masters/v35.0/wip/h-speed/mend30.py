# mend30.py <folder>/ : where nothing is drawn (the net and the motion check step the game without a picture) a crowd's driver is posed in its own tick, as ever
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
("function cullSpheres(cam, shadowFrame, frustum) {\n","let sphereTurn = 0; const cullTurns = () => (OPT.poseSeen ? sphereTurn : -1);      // how many drawings have asked who stands in them (a chapter that waits for `seen` sees by it whether anything is being drawn at all; with ?opt=poseSeen:0 it stands still, and everybody is posed in his own tick as ever)\nfunction cullSpheres(cam, shadowFrame, frustum) {\n  sphereTurn++;\n"),
("  cullBySphere,\n  loadFail, ","  cullBySphere, cullTurns,\n  loadFail, "),
])
edit('masters/v26.0/parts/c_cast.js',[
("    function peopleTick(wdt, live) {\n      for (const P of people) {\n",
 "    let turnsSeen = -1;\n    function peopleTick(wdt, live) {\n      const turns = ctx.cullTurns ? ctx.cullTurns() : -1, drawn = turns !== turnsSeen; turnsSeen = turns;      // (has anything been drawn since the last tick)\n      for (const P of people) {\n"),
("        if (P.lazy) { P.owed += wdt; continue; }\n        poseNow(P, wdt);\n",
 "        if (P.lazy && drawn) { P.owed += wdt; continue; }                      // (where nothing is drawn, as when the net or the motion check steps the game without a picture, nobody would ask for it: it is posed here, as ever)\n        const w = P.owed > 0 ? P.owed + wdt : wdt; P.owed = 0; poseNow(P, w);\n"),
])
