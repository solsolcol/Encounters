"""extra.py : what is newer than build 243 of mine, as one difference over the tip: the teacher's head all the way round to his guest in the first picture of the collector's film (e4c5)"""
import runpy,sys,subprocess,os,shutil,hashlib
M='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend'; sys.argv=['final.py','--none']
src=open(M+'/final.py',encoding='utf-8').read(); g={'__file__':M+'/final.py','__name__':'x'}; exec(compile(src[:src.rindex('for k in sys.argv[1:]')],'final.py','exec'),g)
k='e4c5'; A,B=M+'/fin/a',M+'/fin/b'; g['take'](k,A); g['take'](k,B)
p=B+'/masters/v28.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read()
a="[T.co5t1, him]], 0.7, 0.7, 0.03, 0.6); });"; b="[T.co5t1, him]], 0.7 + 0.3 * g, 0.7 + 0.15 * g, 0.03, 0.6); });"; c="const him = () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z]); fmGaze("; d="const him = () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z]); const g = 1 - smo(c01((t - T.case - 0.15) / 0.6)); fmGaze("
assert s.count(a)==1 and s.count(c)==1,(s.count(a),s.count(c)); open(p,'w',encoding='utf-8').write(s.replace(a,b).replace(c,d))
N='tools/net/allow/e4c5-1.json'; n0=subprocess.run(['git','-C','/home/user/Encounters','show','HEAD:'+N],capture_output=True,text=True,check=True).stdout; L=n0.split('\n'); i=next(j for j,l in enumerate(L) if '"film collector"' in l and '"lens"' in l and '|' not in l.split('"kind"')[0])
row='{"chapter": "e4c5", "seg": "film collector", "kind": "body", "who": "pho", "from": 0, "to": 6.5, "most": 2, "why": "his eyes are on the man who has come to him, and go down to the case once it is on the cloth: his head alone turns"}'
ind=L[i][:len(L[i])-len(L[i].lstrip())]; L.insert(i+1,ind+row+','); n1='\n'.join(L); import json; assert len(json.loads(n1))==len(json.loads(n0))+1
r=subprocess.run(['python3','-I','tools/assemble.py','--chapter',k],cwd=B,capture_output=True,text=True)
if r.returncode: sys.exit((r.stdout+r.stderr)[-900:])
f=B+'/src/chapters/e4/e4c5.js'; r=subprocess.run(['node','--check',f],capture_output=True,text=True); assert not r.returncode,r.stderr[:300]
[os.unlink(f'{q}/{z}') for q in (A,B) for z in g['LINKS']];
for q,t in ((A,n0),(B,n1)):      # (only now that the links to the project's own tools are gone: before, this wrote through one of them into the project)
    assert not os.path.islink(q+'/tools/net') and not os.path.exists(q+'/tools/net'); os.makedirs(q+'/tools/net/allow'); open(q+'/'+N,'w',encoding='utf-8').write(t)
dd=subprocess.run(['git','diff','--no-index','--no-prefix','a','b'],cwd=M+'/fin',capture_output=True,text=True).stdout; o=M+'/../final/extra-e4c5-gaze.diff'; open(o,'w',encoding='utf-8').write(dd)
h=lambda q: hashlib.sha1(open(q,'rb').read()).hexdigest()[:12]; print(h(A+'/src/chapters/e4/e4c5.js'),'->',h(f),len(dd),'letters', [l[6:] for l in dd.splitlines() if l.startswith('+++ b/')]); r=subprocess.run(['git','-C','/home/user/Encounters','apply','--check',o],capture_output=True,text=True); print('lies' if not r.returncode else r.stderr[:300])
