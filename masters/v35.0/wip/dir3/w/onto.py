# onto.py <new base tree or commit> [name]: my last whole joined version (w/g/fin.index over w/open.base) laid on a newer base, three ways file by file; what both changed is joined, never one laid over the other; what cannot be is told and nothing is written
import subprocess,sys,os
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; N=sys.argv[1]; NAME=sys.argv[2] if len(sys.argv)>2 else 'on'
env=dict(os.environ,GIT_DIR=D+'w/g/.git')
def g(*a,inp=None,idx=None,ok=False):
    e=dict(env); 
    if idx: e['GIT_INDEX_FILE']=idx
    r=subprocess.run(['git',*a],capture_output=True,input=inp,env=e)
    if r.returncode and not ok: sys.exit('git '+' '.join(a)[:120]+': '+r.stderr.decode()[-300:])
    return r.stdout
H=open(D+'w/open.base').read().strip(); FT=g('write-tree',idx=D+'w/g/fin.index').decode().strip(); I=D+'w/g/'+NAME+'.index'
if os.path.exists(I): os.remove(I)
g('read-tree',N,idx=I); same=both=bad=0; J=[]; C=[]
sha=lambda t,f: (g('rev-parse','-q','--verify',f'{t}:{f}',ok=True).decode().strip() or None)
for l in g('diff-tree','-r','--no-renames',H,FT).decode().split('\n'):
    if not l: continue
    meta,f=l.split('\t'); m0,m1,o,b,st=meta[1:].split()
    if f.startswith('src/chapters/'): continue
    a=sha(N,f); o=None if set(o)=={'0'} else o; b=None if set(b)=={'0'} else b
    if b is None:
        if a==o: g('update-index','--force-remove',f,idx=I)
        else: C.append(f+' (I took it away, the tip changed it)')
        continue
    if a==o or a is None: g('update-index','--add','--cacheinfo',f'{m1},{b},{f}',idx=I); same+=1; continue
    if a==b: continue
    P=[]
    for n,x in (('a',a),('o',o),('b',b)):
        p=D+'w/onto.'+n; open(p,'wb').write(g('cat-file','blob',x) if x else b''); P.append(p)
    r=subprocess.run(['git','merge-file','-p','--diff3',*P],capture_output=True)
    if r.returncode<0 or r.returncode>127: C.append(f+' (not words)'); continue
    if r.returncode:
        C.append(f'{f}: {r.returncode} places'); os.makedirs(D+'w/onto',exist_ok=True); open(D+'w/onto/'+f.replace('/','__'),'wb').write(r.stdout); continue
    h=g('hash-object','-w','--stdin',inp=r.stdout).decode().strip(); g('update-index','--add','--cacheinfo',f'{m1},{h},{f}',idx=I); both+=1; J.append(f)
print(same,'mine alone;',both,'joined:',' '.join(J)); print(len(C),'TWO WAYS'); [print('  ',c) for c in C]
