# mend31.py <folder>/ : the net and the motion check read every body, in the picture or not: there everybody is posed
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/net/step.mjs',[
("if (E.setMuted) E.setMuted(false); if (E.sndAsked) E.sndAsked(true);\n","if (E.setMuted) E.setMuted(false); if (E.sndAsked) E.sndAsked(true);\nif (E.opt) E.opt.poseSeen = false;      // (episode 4 chapter 3's crowd is posed only while it stands in the picture; here every body is read, in the picture or not: main.js cullBySphere)\n"),
])
edit('tools/filmcheck/filmcheck.mjs',[
("await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });\n",
 "await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); if (E.opt) E.opt.poseSeen = false; document.getElementById('startBtn').click(); });       // (poseSeen: a crowd posed only while it is in the picture is posed whole here, where every body is read)\n"),
])
