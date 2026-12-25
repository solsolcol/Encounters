# parcel.py: the outline kept, for the finale alone, over the branch as it stands: edge/parcel/<files> and edge/parcel/outline.diff
import subprocess,difflib,os,sys
L='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'; sys.path.insert(0,L); from edgeparts import EDGE,TEST,FIN,SEAMS; T='origin/claude/vigilant-maxwell-frsy11'; O=L+'edge/parcel/'; D=[]
for p,E in (('src/main.js',EDGE),('masters/v33.0/parts/c_yfilm.js',FIN),('fixturetest.mjs',TEST),('docs/SEAMS.md',SEAMS)):
    a=subprocess.run(['git','show',T+':'+p],capture_output=True,text=True,cwd='/home/user/Encounters',check=True).stdout; b=a
    for x,y in E: assert b.count(x)==1,(p,b.count(x),x[:90]); b=b.replace(x,y)
    os.makedirs(os.path.dirname(O+p),exist_ok=True); open(O+p,'w',encoding='utf-8').write(b); D.append('diff --git a/%s b/%s\n'%(p,p)+''.join(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p)))
open(O+'outline.diff','w',encoding='utf-8').write(''.join(D)); print([len(d) for d in D])
