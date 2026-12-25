# cut.py <name> <out.diff> [with]: my piece as one patch over the tip as it is COMMITTED: the parts and the assembler from tree/, what stands in new/ (lists, rows), and with `with` the assembled chapter out/e4c4.<name>.js too (for a check on another machine)
import subprocess,sys,os,tempfile
W=os.path.dirname(os.path.abspath(__file__))+'/'; R='/home/user/Encounters/'; name,out=sys.argv[1:3]; full='with' in sys.argv; P=[]
for d,_,F in os.walk(W+'tree/masters/v27.0'):
    for f in sorted(F):
        if f.endswith(('.orig','.rej')): continue
        p=os.path.join(d,f); P.append((os.path.relpath(p,W+'tree'),p))
for d,_,F in os.walk(W+'new'):
    for f in sorted(F): p=os.path.join(d,f); P.append((os.path.relpath(p,W+'new'),p))
if full: P.append(('src/chapters/e4/e4c4.js',W+'out/e4c4.%s.js'%name))
O=[]; tmp=tempfile.mkdtemp(dir=W)
for rel,new in sorted(P):
    r=subprocess.run(['git','show','HEAD:'+rel],cwd=R,capture_output=True); ex=r.returncode==0; old=os.path.join(tmp,'old'); open(old,'wb').write(r.stdout if ex else b'')
    p=subprocess.run(['diff','-u',old if ex else '/dev/null',new],capture_output=True,text=True).stdout
    if not p: continue
    L=p.split('\n'); L[0]='--- '+('a/'+rel if ex else '/dev/null'); L[1]='+++ b/'+rel; O.append('diff --git a/%s b/%s\n'%(rel,rel)+('' if ex else 'new file mode 100644\n')+'\n'.join(L))
os.remove(old); os.rmdir(tmp); open(out,'w',encoding='utf-8').write(''.join(O)); t=''.join(O).split('\n')
print(os.path.basename(out),'+%d -%d'%(sum(x.startswith('+') and not x.startswith('+++') for x in t),sum(x.startswith('-') and not x.startswith('---') for x in t)),len(O),'files:',' '.join(x.split(' b/')[-1].split('\n')[0] for x in O))
r=subprocess.run(['git','apply','--check',out],cwd=R,capture_output=True,text=True); print('git apply --check:',r.returncode,r.stderr[:300])
