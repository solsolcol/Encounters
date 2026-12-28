# join275.py: the seven files that build 275 and my opening both changed, each joined by what was read (28 Dec, 17:05 UTC); then the whole made over 36663a8a
import subprocess,sys,os,json,difflib
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; N=subprocess.run(['git','-C','/home/user/Encounters','rev-parse','36663a8a'],capture_output=True,text=True).stdout.strip(); I=D+'w/g/on275.index'; env=dict(os.environ,GIT_DIR=D+'w/g/.git',GIT_INDEX_FILE=I)
def g(*a,inp=None,idx=None):
    e=dict(env); 
    if idx: e['GIT_INDEX_FILE']=idx
    r=subprocess.run(['git',*a],capture_output=True,input=inp,env=e)
    if r.returncode: sys.exit('git '+' '.join(a)[:100]+': '+r.stderr.decode()[-300:])
    return r.stdout
FT=g('write-tree',idx=D+'w/g/fin.index').decode().strip(); tip=lambda f: g('cat-file','blob',f'{N}:{f}').decode(); mine=lambda f: g('cat-file','blob',f'{FT}:{f}').decode()
def put(f,s): h=g('hash-object','-w','--stdin',inp=s.encode()).decode().strip(); g('update-index','--add','--cacheinfo',f'100644,{h},{f}'); print(f,'laid')
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:120]); return s.replace(a,b)
# 1 shots.mjs: mine is DIR's own of this morning; the tip's is DIR's newer. What has mine that the tip's has not?
f='src/films/shots.mjs'; a,b=mine(f).split('\n'),tip(f).split('\n'); lost=[l for l in a if l not in set(b)]; print(f,'lines of mine that are not the tip\'s:',len(lost)); [print('    ',l[:330]) for l in lost]; print('  the tip\'s for them:'); [print('    ',l[:330]) for l in b if l not in set(a)]
put(f,tip(f))
# 2 the face engine: the one the three joined (ag/heads2/t270), with DIR's two lines of 275 in it
T=D+'../heads2/t270/src/faces/'; c=open(T+'cast.mjs',encoding='utf-8').read(); t=tip('src/faces/cast.mjs'); i=t.index("      /* (made for eyes a few points wide, that were read as black holes without it;"); j=t.index('\n',t.index('if (K.glintWide) G.k.value *=',i))+1; two=t[i:j]; assert two.count('\n')==2
k="      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]);\n"; assert t.count(k)==1; c=one(c,k,k+two); put('src/faces/cast.mjs',c); put('src/faces/mix.mjs',open(T+'mix.mjs',encoding='utf-8').read())
# 3 Master Zavier: HIM's newest, which holds all of the tip's
for f in ('src/people/him.mjs','src/people/himself.mjs'): put(f,mine(f))
# 4 the list of faces that have passed: both sides' rows
f='tools/face/pass.json'; A,B=json.loads(tip(f)),json.loads(mine(f)); raw=tip(f)
def union(x,y,p=''):
    if isinstance(x,dict) and isinstance(y,dict):
        r=dict(x)
        for k,v in y.items(): r[k]=union(x[k],v,p+'/'+k) if k in x else v
        return r
    if x!=y: print('   pass.json',p,'the tip\'s kept:',str(x)[:80],'| mine:',str(y)[:80])
    return x
U=union(A,B); ind=1 if raw.startswith('{\n ') and not raw.startswith('{\n  ') else 2; put(f,json.dumps(U,indent=ind,ensure_ascii=False)+('\n' if raw.endswith('\n') else ''))
# 5 build.py: the tip's, with my rows
f='build.py'; s=tip(f); m=mine(f); o=g('cat-file','blob',open(D+'w/open.base').read().strip()+':build.py').decode(); new=[l for l in m.split('\n') if l not in set(o.split('\n'))]; print('build.py, my lines:',[l[:110] for l in new]); print('  gone from the base in mine:',[l[:110] for l in o.split('\n') if l not in set(m.split('\n'))])
open(D+'w/jb.a','w').write(s); open(D+'w/jb.o','w').write(o); open(D+'w/jb.b','w').write(m); r=subprocess.run(['git','merge-file','-p','--union',D+'w/jb.a',D+'w/jb.o',D+'w/jb.b'],capture_output=True,text=True).stdout
row="    'p55zavn':      ('assets/p55zavn.glb', True, False),"; L=r.split('\n'); seen=False; out=[]
for l in L:
    if l.startswith(row):
        if seen: continue
        seen=True
    out.append(l)
r='\n'.join(out); print('  p55zavn rows',r.count(row),'p53faces',r.count("'p53faces':"),'BUILD',[l for l in out if l.startswith('BUILD')]); compile(r,'build.py','exec'); put(f,r)
print('tree',g('write-tree').decode().strip()[:12],'over',N[:12])
