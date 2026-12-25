import subprocess, os, re, sys
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; R='/home/user/Encounters/'
p='masters/v33.0/parts/c_yfilm.js'; s=open(R+p,encoding='utf-8').read()
L=[("          if (C && C.group.visible && wk > (t < T.in ? 1e-4 : 0.02)) pullCase(C, wk, C.group.position.y, t < T.in ? QO : null);",
"          /* (25 Dec 2026, the second hunt: as she set off from the lift the case jumped 66 cm in one picture, from where it stood at her left to its place behind the hand that pulls it, and that place was still in the car's walls) out of the car it stands until she has gone her arm's length, then swings round behind her: no leap, and in no wall */\n          const QS = t < T.in ? QO : t >= T.ride && t < T.doors ? [CASEC[0], CASEC[1], Math.PI, 0] : null;\n          if (C && C.group.visible && wk > (QS ? 1e-4 : 0.02)) pullCase(C, wk, C.group.position.y, QS);"),
("t < hw0 ? 0 : t < T.doors ? smo(c01((t - hw0) / 0.6))","t < hw0 ? 0 : t < T.doors ? smo(c01((t - hw0 - %s) / %s))" % (sys.argv[1],sys.argv[2]))]
n=s
for a,b in L: assert n.count(a)==1,a[:60]; n=n.replace(a,b)
d=S+'ag/h-farm/hunt/m328/'
for x,c in (('a/',s),('b/',n)): os.makedirs(d+x+os.path.dirname(p),exist_ok=True); open(d+x+p,'w',encoding='utf-8').write(c)
r=subprocess.run(['diff','-u','a/'+p,'b/'+p],cwd=d,capture_output=True,text=True).stdout; r=re.sub(r'^(--- a/\S+|\+\+\+ b/\S+)\t.*$',r'\1',r,flags=re.M)
open(S+'hunt2/mends/328.diff','w',encoding='utf-8').write('diff --git a/%s b/%s\n'%(p,p)+r)
c=open(R+'src/chapters/e5/e5c5.js',encoding='utf-8').read()
for a,b in L: assert c.count(a)==1; c=c.replace(a,b)
open(d+'e5c5.js','w',encoding='utf-8').write(c); print('made')
