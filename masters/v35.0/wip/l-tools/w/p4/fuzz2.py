# fuzz2.py <rounds> <key> ... : changes at random places of a chapter's file (and, every second round, of its parts as well), taken in this very process, and held against an answer worked out apart
import subprocess, os, sys, random, collections, io, contextlib, time
C=os.environ['PLANT_DIR']; os.chdir(C); sys.path.insert(0,'tools'); sys.dont_write_bytecode=True
import assemble as A, chapterparts as P
A2=P.A; N=int(sys.argv[1]); A2.node_check=lambda *a:None; A2.wrote=lambda out,b=None:''; allbad=0
def one(key):
    global allbad
    R=random.Random('enc2'+key); cfg=A2.config(key); out=cfg['out']; tr=[]; base=A2.assemble(cfg,tests=False,trace=tr)[0]; B=base.split('\n')[:-1]; assert base==open(out,encoding='utf-8').read(); folder=os.path.join(cfg['here'],cfg.get('parts','parts'))
    keep={os.path.join(folder,n):open(os.path.join(folder,n),'rb').read() for n in os.listdir(folder) if n.endswith('.js')}; keep[out]=base.encode('utf-8'); V=A2.versions(out); A2.versions=lambda o: V
    def put(D):
        for f,b in D.items(): open(f,'wb').write(b)
    now=lambda: {f:open(f,'rb').read() for f in keep}
    def write(C_,**k): open(out,'w',encoding='utf-8').write(A2.assemble(C_,tests=False)[0])
    A2.write=write; own=[t[0] is not None for t in tr]; tally=collections.Counter(); wrong=[]
    for rnd in range(N):
        taken=[]; free=rnd%4==3; both=rnd%2==1
        def edits(n,tag,free=False):
            E=[]
            for i in range(n):
                for _ in range(50):
                    a=R.randrange(3,len(B)-12); kind=R.choice('ird'); m=0 if kind=='i' else R.randint(1,8)
                    if any(abs(a-x)<20 for x in taken): continue
                    if free or all(own[max(0,a-4):a+m+4]): break
                else: continue
                taken.append(a); E.append((a,a+m,[] if kind=='d' else ['    /* %s%d-%d-%d */'%(tag,rnd,i,j) for j in range(R.randint(1,5))]))
            return E
        def lay(L,E):
            L=list(L)
            for a,b,new in sorted(E,reverse=True): L[a:b]=new
            return L
        eF=edits(R.randint(1,6),'f',free); eP=edits(R.randint(1,4),'p') if both else []; by=collections.defaultdict(list); okP=[]
        for a,b,new in eP:
            if a==b: by[tr[a-1][0]].append((tr[a-1][1]+1,tr[a-1][1]+1,new)); okP.append((a,b,new))
            elif len({tr[i][0] for i in range(a,b)})==1 and [tr[i][1] for i in range(a,b)]==list(range(tr[a][1],tr[a][1]+b-a)): by[tr[a][0]].append((tr[a][1],tr[a][1]+b-a,new)); okP.append((a,b,new))
        for p,E in by.items(): f=os.path.join(folder,p); L0=open(f,encoding='utf-8').read().split('\n'); open(f,'w',encoding='utf-8').write('\n'.join(lay(L0,E)))
        open(out,'w',encoding='utf-8').write('\n'.join(lay(B,eF))+'\n'); want='\n'.join(lay(B,eF+okP))+'\n'; before=now(); o=io.StringIO(); e=None
        try:
            with contextlib.redirect_stdout(o): P.take(key)
        except SystemExit as x: e=str(x.code)
        if e is None:
            t=open(out,encoding='utf-8').read(); made=A2.assemble(A2.config(key),tests=False)[0]
            if t==want and made==want: tally['both laid' if okP else 'laid']+=1
            else: wrong.append((rnd,'NOT WHAT IT SHOULD BE',t==want,made==want,o.getvalue()[-300:]))
        else:
            near=any(not own[i] for a,b,_ in eF for i in range(max(0,a-1),min(len(B),b+1)))
            if now()!=before: wrong.append((rnd,'refused, and something was written',e[:300]))
            elif ('no part owns' in e) and near: tally['refused, a line no part owns']+=1
            elif 'one place' in e and okP: tally['refused, one place in both']+=1
            else: wrong.append((rnd,'refused for no good reason',near,e[:400]))
        put(keep)
    print(key,dict(tally),'WRONG %d'%len(wrong) if wrong else 'none wrong',flush=True); allbad+=len(wrong)
    for w in wrong[:4]: print('   ',w,flush=True)
V0=A2.versions
for k in sys.argv[2:]: A2.versions=V0; one(k)
print('DONE',allbad,'wrong',flush=True)
