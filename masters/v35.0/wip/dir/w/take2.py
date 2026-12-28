# take.py : my copy brought up to everybody's newest (28 Dec, 12:00). Index = everybody's; working = everybody's + mine. Nothing is written into a linked file in place: always a new file
import subprocess,os,sys,shutil,tempfile
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; T=S+'dir/tree/'; TIP='6810bff9'; B4='dbb627e5575566e75cb386ceb5961abf3a30b209'
W=tempfile.mkdtemp(dir=S+'dir/w'); os.chdir(T)
def sh(*a,inp=None): return subprocess.run(a,input=inp,capture_output=True)
def show(ref,f):
    r=sh('git','show','%s:%s'%(ref,f)); return r.stdout if r.returncode==0 else None
def rd(p): return open(p,'rb').read() if os.path.exists(p) else None
def wr(p,b):
    os.makedirs(os.path.dirname(p),exist_ok=True); m=os.stat(p).st_mode if os.path.exists(p) else None
    if os.path.exists(p): os.remove(p)
    open(p,'wb').write(b)
    if m: os.chmod(p,m)
def merge(ours,base,theirs,name):
    if ours==base or ours is None: return theirs,0
    if theirs==base or theirs==ours: return ours,0
    a,b,c=[os.path.join(W,x) for x in ('o','b','t')]; open(a,'wb').write(ours); open(b,'wb').write(base or b''); open(c,'wb').write(theirs)
    r=sh('git','merge-file','-p','--diff3','-L','OURS','-L','BASE','-L','THEIRS',a,b,c); return r.stdout,(r.returncode if r.returncode<128 else -1)
def patched(diff,files):      # the tip with a diff on it, file by file
    d=os.path.join(W,'p'); shutil.rmtree(d,ignore_errors=True); os.makedirs(d); subprocess.run(['git','init','-q',d])
    for f in files:
        b=show(TIP,f)
        if b is not None: wr(os.path.join(d,f),b)
    r=subprocess.run(['git','apply','--whitespace=nowarn',diff],cwd=d,capture_output=True)
    if r.returncode: print('APPLY',diff,r.stderr.decode()[:400]); 
    return {f:rd(os.path.join(d,f)) for f in files}
def names(diff): return [l.split(' b/')[-1] for l in open(diff,errors='ignore').read().split('\n') if l.startswith('diff --git')]
MINE={'masters/v32.0/parts/z_shots.js','masters/v32.0/parts/z_tail.js','docs/V35.0-E5C4.md'}
SKIP=lambda f: f.startswith('src/chapters/') or f.endswith('a_twins.js') or f in MINE
bad=[]; index={}
def put(f,theirs,base,why):
    ours=rd(T+f); new,n=merge(ours,base,theirs,f)
    if n: bad.append((f,why,n)); open(S+'dir/w/conflict-'+f.replace('/','=')+'.'+why,'wb').write(new)
    wr(T+f,new); index[f]=theirs; return n
step=sys.argv[1]
if step=='him':
    t5=S+'him/t5/'; L=[f for f in sh('git','-C',t5,'diff','--name-only').stdout.decode().split('\n') if f and not SKIP(f)]+[f for f in sh('git','-C',t5,'ls-files','-o','--exclude-standard').stdout.decode().split('\n') if f and f!='node_modules' and not SKIP(f)]
    k=0
    for f in L:
        th=rd(t5+f); b=show('',f) if False else sh('git','show',':'+f).stdout if sh('git','cat-file','-e',':'+f).returncode==0 else None
        if th is None or th==b: continue
        ours=rd(T+f); k+=1
        if ours==b or ours is None:
            if os.path.exists(T+f): os.remove(T+f)
            os.makedirs(os.path.dirname(T+f),exist_ok=True)
            if len(th)>300000: os.link(t5+f,T+f)
            else: wr(T+f,th)
            index[f]=th; print('  took',f,len(th))
        else: n=put(f,th,b,'him'); print('  merged',f,'conflicts',n)
    print('him',k)
if step=='move':
    t2=S+'move/t2/'
    for f in ['masters/v32.0/parts/%s.js'%n for n in ('c_cast','c_yfilm','c_ymorning','c_yhome','c_ygait')]+['tools/manwalk.mjs']:
        th=rd(t2+f); b=show(B4,f); 
        if th==b: print('  same',f); continue
        n=put(f,th,b,'move'); index[f]=None; print('  move',f,'conflicts',n)
if step=='road':
    D=S+'road/OUT/light.diff'; F=names(D); new=patched(D,F)
    for f in F:
        if SKIP(f) or new[f] is None: continue
        b=show(B4,f) or show(TIP,f); tip=show(TIP,f)
        both,n0=merge(b,tip,new[f],f) if b is not None and tip is not None and b!=tip else (new[f],0)
        if n0:      # what ROAD said again: his newest word
            a,bb,c=[os.path.join(W,x) for x in ('o','b','t')]; open(a,'wb').write(b); open(bb,'wb').write(tip); open(c,'wb').write(new[f]); both=sh('git','merge-file','-p','--theirs',a,bb,c).stdout
        n=put(f,both,b,'road'); index[f]=None; print('  road',f,'said again in',n0,'places; conflicts',n)
if step=='lens':
    D=S+'lens/OUT/all.diff'; F=names(D); new=patched(D,F)
    for f in F:
        if SKIP(f) or new[f] is None: continue
        whole=f.startswith('masters/v32.0/parts/b_') or f in ('src/films/over.mjs','src/films/shots.mjs','docs/V35.0-SHOTS.md')
        if whole: wr(T+f,new[f]); index[f]=new[f]; print('  took',f); continue
        n=put(f,new[f],show(TIP,f),'lens'); index[f]=None; print('  lens',f,'conflicts',n)
print('CONFLICTS',bad)
