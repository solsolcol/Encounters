"""extra.py : what is newer than build 243 of mine, as one difference over the tip: the teacher's head all the way round to his guest in the first picture of the collector's film (e4c5)"""
import runpy,sys,subprocess,os,shutil,hashlib
M='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend'; sys.argv=['final.py','--none']
src=open(M+'/final.py',encoding='utf-8').read(); g={'__file__':M+'/final.py','__name__':'x'}; exec(compile(src[:src.rindex('for k in sys.argv[1:]')],'final.py','exec'),g)
k='e4c5'; A,B=M+'/fin/a',M+'/fin/b'; g['take'](k,A); g['take'](k,B)
p=B+'/masters/v28.0/parts/c_yfilm.js'; s=open(p,encoding='utf-8').read()
a="[T.co5t1, him]], 0.7, 0.7, 0.03, 0.6); });"; b="[T.co5t1, him]], 0.7 + 0.3 * g, 0.7 + 0.15 * g, 0.03, 0.6); });"; c="const him = () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z]); fmGaze("; d="const him = () => fmHead(cast.col, [STATION.table.collector.x, 0.95, STATION.table.collector.z]); const g = 1 - smo(c01((t - T.case - 0.15) / 0.6)); fmGaze("
assert s.count(a)==1 and s.count(c)==1,(s.count(a),s.count(c)); open(p,'w',encoding='utf-8').write(s.replace(a,b).replace(c,d))
r=subprocess.run(['python3','-I','tools/assemble.py','--chapter',k],cwd=B,capture_output=True,text=True)
if r.returncode: sys.exit((r.stdout+r.stderr)[-900:])
f=B+'/src/chapters/e4/e4c5.js'; r=subprocess.run(['node','--check',f],capture_output=True,text=True); assert not r.returncode,r.stderr[:300]
[os.unlink(f'{q}/{z}') for q in (A,B) for z in g['LINKS']]; dd=subprocess.run(['git','diff','--no-index','--no-prefix','a','b'],cwd=M+'/fin',capture_output=True,text=True).stdout; o=M+'/../final/extra-e4c5-gaze.diff'; open(o,'w',encoding='utf-8').write(dd)
h=lambda q: hashlib.sha1(open(q,'rb').read()).hexdigest()[:12]; print(h(A+'/src/chapters/e4/e4c5.js'),'->',h(f),len(dd),'letters', [l[6:] for l in dd.splitlines() if l.startswith('+++ b/')]); r=subprocess.run(['git','-C','/home/user/Encounters','apply','--check',o],capture_output=True,text=True); print('lies' if not r.returncode else r.stderr[:300])
