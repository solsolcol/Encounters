"""the live build's one red in `net e4c5`: meant, so one row with its reason; and the page's line said as it is. In two folders of its own (no link to the project in them), as one difference over the tip"""
import os,subprocess,json,shutil,sys
M='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/rownet'; R='/home/user/Encounters'; shutil.rmtree('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/rownet',ignore_errors=True)
N='tools/net/allow/e4c5-1.json'; D='docs/V35.0-E4C5.md'; show=lambda f: subprocess.run(['git','-C',R,'show','HEAD:'+f],capture_output=True,text=True,check=True).stdout
n0,d0=show(N),show(D); L=n0.split('\n'); i=next(j for j,l in enumerate(L) if '"seg": "film collector", "kind": "lens"' in l)
L.insert(i+1,'  {"chapter": "e4c5", "seg": "film collector", "kind": "body", "who": "pho", "from": 0, "to": 6.5, "most": 2, "why": "his head alone is up, and turned half of the way to the man who has come to him, until the case is on the cloth; he looked down at it from the first picture (a blind judge, 25 Dec 2026). His face is as it was"},'); n1='\n'.join(L); assert len(json.loads(n1))==len(json.loads(n0))+1
a='(The teacher, who looked down and away from him, has his eyes on him now: PLAN-B.)'; assert d0.count(a)==1
d1=d0.replace(a,'(The teacher looked down and away from him; his head is up now, and half of the way round to him. The whole way cocks it 20 degrees to his shoulder in this take: looked at, and left for his movement: PLAN-B.)')
for q,n,d in (('a',n0,d0),('b',n1,d1)):
    for f,t in ((N,n),(D,d)): p=f'{M}/{q}/{f}'; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(t)
o='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/final/e4c5-net-row.diff'; t=subprocess.run(['git','diff','--no-index','--no-prefix','a','b'],cwd=M,capture_output=True,text=True).stdout; open(o,'w',encoding='utf-8').write(t)
r=subprocess.run(['git','-C',R,'apply','--check',o],capture_output=True,text=True); print('lies' if not r.returncode else r.stderr[:300],len(t),'letters')
