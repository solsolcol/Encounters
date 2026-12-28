# onediff.py <parts folder> <out.diff>: my whole piece as ONE patch over the tip: the parts, and what stands in new/ (words, lists, the net's allow list)
import subprocess,sys,os
R='/home/user/Encounters/'; D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/'; P,out=sys.argv[1:3]; W=[]
pairs=[('masters/v32.0/parts/'+f, os.path.join(P,f)) for f in sorted(os.listdir(P))]
for d,_,F in os.walk(D+'new'):
    for f in sorted(F): p=os.path.join(d,f); pairs.append((os.path.relpath(p,D+'new'),p))
for rel,new in pairs:
    old=R+rel; ex=os.path.exists(old); p=subprocess.run(['diff','-u',old if ex else '/dev/null',new],capture_output=True,text=True).stdout
    if not p: continue
    L=p.split('\n'); L[0]='--- '+('a/'+rel if ex else '/dev/null'); L[1]='+++ b/'+rel; W.append('diff --git a/%s b/%s\n'%(rel,rel)+('' if ex else 'new file mode 100644\n')+'\n'.join(L))
open(out,'w',encoding='utf-8').write(''.join(W)); t=''.join(W).split('\n'); print(os.path.basename(out),'+%d -%d'%(sum(x.startswith('+') and not x.startswith('+++') for x in t), sum(x.startswith('-') and not x.startswith('---') for x in t)), len(W),'files')
r=subprocess.run(['git','apply','--check',out],cwd=R,capture_output=True,text=True); print('git apply --check:', r.returncode, r.stderr[:300])
