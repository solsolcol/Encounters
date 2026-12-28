# fuzz.py <key> <rounds>: changes at random places of a chapter's file (and, every second round, of its parts as well), taken, and held against an answer worked out apart. PLANT_DIR: a copy of its own
import subprocess, os, sys, random, collections
C=os.environ['PLANT_DIR']; os.chdir(C); sys.path.insert(0,'tools'); sys.dont_write_bytecode=True
import assemble as A
key,N=sys.argv[1],int(sys.argv[2]); R=random.Random('enc'+key); sh=lambda c: subprocess.run(c,shell=True,capture_output=True,text=True)
def clean():
    sh('git checkout -q -- . && git clean -fdq masters src')
    if os.path.exists('.git/enc-assembled.json'): os.unlink('.git/enc-assembled.json')
clean(); cfg=A.config(key); out=cfg['out']; tr=[]; base=A.assemble(cfg,tests=False,trace=tr)[0]; H=cfg.get('ahead')
if H: base=open(out,encoding='utf-8').read(); print(key,'is held: skipped here (planted apart)'); sys.exit()
B=base.split('\n')[:-1]; assert base==open(out,encoding='utf-8').read(); assert len(tr)==len(B),(len(tr),len(B)); folder=os.path.join(cfg['here'],cfg.get('parts','parts'))
own=[t[0] is not None for t in tr]; tally=collections.Counter(); wrong=[]
def edits(n,tag,taken,free=False):
    E=[]
    for i in range(n):
        for _ in range(50):
            a=R.randrange(3,len(B)-12); kind=R.choice('ird'); m=0 if kind=='i' else R.randint(1,8)
            if any(abs(a-x)<20 for x in taken): continue
            if free or all(own[max(0,a-4):a+m+4]): break
        else: continue
        taken.append(a); new=[] if kind=='d' else ['    /* %s%d-%d-%d */'%(tag,rnd,i,j) for j in range(R.randint(1,5))]; E.append((a,a+m,new))
    return E
def lay(L,E):
    L=list(L)
    for a,b,new in sorted(E,reverse=True): L[a:b]=new
    return L
for rnd in range(N):
    taken=[]; free=rnd%4==3; both=rnd%2==1; eF=edits(R.randint(1,6),'f',taken,free); eP=edits(R.randint(1,4),'p',taken) if both else []
    F='\n'.join(lay(B,eF))+'\n'; open(out,'w',encoding='utf-8').write(F)
    by=collections.defaultdict(list)
    for a,b,new in eP:      # (in the part: its own lines, one after another)
        if a==b: by[tr[a-1][0]].append((tr[a-1][1]+1,tr[a-1][1]+1,new))
        else:
            if len({tr[i][0] for i in range(a,b)})>1 or [tr[i][1] for i in range(a,b)]!=list(range(tr[a][1],tr[a][1]+b-a)): eP=[e for e in eP if e!=(a,b,new)]; continue
            by[tr[a][0]].append((tr[a][1],tr[a][1]+b-a,new))
    for p,E in by.items():
        f=os.path.join(folder,p); L=open(f,encoding='utf-8').read().split('\n'); open(f,'w',encoding='utf-8').write('\n'.join(lay(L,E)))
    want='\n'.join(lay(B,eF+eP))+'\n'; before=sh('git diff | sha1sum').stdout
    r=subprocess.run([sys.executable,'-I','-c',"import sys; sys.path.insert(0,'tools'); sys.dont_write_bytecode=True; import chapterparts as P, assemble as A; A.write=lambda C,**k: open(C['out'],'w',encoding='utf-8').write(A.assemble(C,tests=False)[0]); P.take(sys.argv[1])",key],capture_output=True,text=True)
    if r.returncode==0:
        now=open(out,encoding='utf-8').read(); made=A.assemble(A.config(key),tests=False)[0]
        if now==want and made==want: tally['both merged' if both and eP else 'laid']+=1
        else: wrong.append((rnd,'not what it should be',now==want,made==want,r.stdout[-300:]))
    else:
        e=r.stderr; touches=any(not own[i] for a,b,_ in eF for i in range(max(0,a-1),min(len(B),b+1)))
        if sh('git diff | sha1sum').stdout!=before: wrong.append((rnd,'refused, and something was written',e[:300]))
        elif ('no part owns' in e) and touches: tally['refused: a line no part owns']+=1
        elif 'one place' in e and both: tally['refused: one place']+=1
        else: wrong.append((rnd,'refused for no good reason',touches,e[:400]))
    clean()
print(key,dict(tally),'WRONG %d'%len(wrong) if wrong else 'none wrong',flush=True)
for w in wrong[:4]: print('   ',w,flush=True)
