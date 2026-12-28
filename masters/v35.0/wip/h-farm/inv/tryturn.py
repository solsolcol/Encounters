import importlib.util as iu, pathlib, json, subprocess, os, tempfile
T=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-farm/inv'); s=iu.spec_from_file_location('farm', T/'lay/tools/farm/farm.py'); F=iu.module_from_spec(s); s.loader.exec_module(F); F.R=pathlib.Path('/home/user/Encounters')
J=[('motion check','echo "it\'s \\"quoted\\" $FARM_OUT"; echo " 3 NEW things NOT PASSED: 3 new"; exit 1',None),('faces on the lines','sleep 1; echo all; echo same',None),('every chapter','echo 25 chapters',None),('text','false || echo "1/1 passed"',None)]
o={'mins':40,'by':'H-T'}; M=F.together(J,o); print('one job:',M[0][0],'| limit',M[0][2]); out=tempfile.mkdtemp(dir=T)
r=subprocess.run(['bash','-c',M[0][1]],env=dict(os.environ,FARM_OUT=out),capture_output=True,text=True); print('exit',r.returncode); print(r.stdout)
F.HOME=pathlib.Path(out); d=F.HOME/'x'; d.mkdir(); a={'id':'x','jobs':[{'name':M[0][0],'mins':40}],'parts':[n for n,_,_ in J]}; import re
(d/(re.sub(r'[^\w.-]','_',M[0][0])+'.txt')).write_text(r.stdout)
for n,V in F.parts_of('x',a,{'name':M[0][0]},{'all':99,'verdict':'RED: exit 1','last':''}): print('  part:',n,V['verdict'],V['secs'],'|',(V['last'].split('\n')[-1] if V['verdict']=='ok' else F.why('x',dict(name=n),V))[:90])
print('not merged:',[F.together(x,o) for x in ([J[0]],[('finale phone A','x',None)]*2,[(f'walk ch{i}','x',None) for i in range(3)])], F.together(J,dict(o,suite=1)))
print('an older chapter\'s check:', F.together([('motion check e5c4','x',None),('inventory e5c4','x',None),('every chapter','x',None),('text','x',None)],o)[0][0])
import shutil; shutil.rmtree(out)
