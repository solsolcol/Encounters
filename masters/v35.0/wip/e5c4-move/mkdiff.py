# mkdiff.py <from parts> <to parts> <out.diff> : a patch of masters/v32.0/parts between two copies, as git apply takes it
import subprocess,sys,os,re
a,b,out=sys.argv[1:4]; R=[]
for f in sorted(set(os.listdir(a))|set(os.listdir(b))):
    p=subprocess.run(['diff','-u',os.path.join(a,f),os.path.join(b,f)],capture_output=True,text=True).stdout
    if p: L=p.split('\n'); L[0]='--- a/masters/v32.0/parts/'+f; L[1]='+++ b/masters/v32.0/parts/'+f; R.append('diff --git a/masters/v32.0/parts/%s b/masters/v32.0/parts/%s\n'%(f,f)+'\n'.join(L))
open(out,'w').write(''.join(R)); t=''.join(R).split('\n')
print(out.split('/')[-1], '+%d -%d'%(sum(x.startswith('+') and not x.startswith('+++') for x in t), sum(x.startswith('-') and not x.startswith('---') for x in t)))
for x in t:
    if x.startswith('-') and not x.startswith('---'): print('  removed:', x[:200])
