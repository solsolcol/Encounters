# titleread.py <dir> [least ms of processor time] [how many] : the page's own tasks between the title's coming up and its work's end, by the thread's own clock, with what each was made of; and, where START was pressed, what every thread of the browser worked from the press to the film
import json,sys,collections,bisect
D=sys.argv[1]; least=float(sys.argv[2]) if len(sys.argv)>2 else 50; many=int(sys.argv[3]) if len(sys.argv)>3 else 40
T=json.load(open(D+'/trace.json')); E=T['traceEvents'] if isinstance(T,dict) else T
marks={}; pn={}; tn={}
for e in E:
    if 'user_timing' in e.get('cat','') and e['name'].startswith('hl-'): marks.setdefault(e['name'],(e['ts'],e['pid'],e['tid']))
    if e.get('ph')=='M' and e['name']=='process_name': pn[e['pid']]=e['args']['name']
    if e.get('ph')=='M' and e['name']=='thread_name': tn[(e['pid'],e['tid'])]=e['args']['name']
up,pid,tid=marks['hl-up']; end=marks.get('hl-done',(9e18,))[0]; work=marks.get('hl-work',(end,))[0]
def tops(p,t,lo,hi):
    R=[e for e in E if e.get('ph')=='X' and e.get('pid')==p and e.get('tid')==t and lo<=e['ts']<hi and 'toplevel' in e.get('cat','')]; R.sort(key=lambda e:(e['ts'],-e.get('dur',0))); o=[]; last=-1
    for e in R:
        if e['ts']>=last: o.append(e); last=e['ts']+e.get('dur',0)
    return o
top=tops(pid,tid,up,end)
N={}; S=[]; base={}
for e in sorted([e for e in E if e['name'] in('Profile','ProfileChunk') and e.get('pid')==pid],key=lambda e:e['ts']):
    d=e['args']['data']; k=e.get('id')
    if e['name']=='Profile':
        if e.get('tid')==tid: base[k]=d.get('startTime',e['ts'])
        continue
    if k not in base: continue
    cp=d.get('cpuProfile',{})
    for n in cp.get('nodes',[]): N[(k,n['id'])]=(n['callFrame'].get('functionName') or '(%s:%d)'%(n['callFrame'].get('url','').split('/')[-1][:10],n['callFrame'].get('lineNumber',-1)+1),n.get('parent'))
    for s,dt in zip(cp.get('samples',[]),d.get('timeDeltas',[])): base[k]=base.get(k,e['ts'])+dt; S.append((base[k],k,s))
S.sort(); TS=[q[0] for q in S]; SKIP=('(root)','(program)','(idle)')
def names(a,b):
    C=collections.Counter(); O=collections.Counter(); i=bisect.bisect_left(TS,a); j=bisect.bisect_left(TS,b)
    for x in range(i,j):
        _,k,s=S[x]; seen=set(); c=(k,s); first=True
        while c in N:
            f,p=N[c]
            if first: O[f]+=1; first=False
            if f not in seen: seen.add(f); C[f]+=1
            c=(k,p) if p is not None else None
    n=sum(v for f,v in O.items() if f!='(idle)') or 1
    return n,C,O
NAT=sorted([e for e in E if e.get('ph')=='X' and e.get('pid')==pid and e.get('tid')==tid and e.get('dur',0)>3000 and 'toplevel' not in e.get('cat','') and e['ts']>=up],key=lambda e:e['ts']); NT=[e['ts'] for e in NAT]
def native(a,b):
    C=collections.Counter()
    for x in range(bisect.bisect_left(NT,a),bisect.bisect_left(NT,b)): C[NAT[x]['name']]+=NAT[x].get('tdur',NAT[x]['dur'])/1000
    return ' '.join('%s %.0f'%(n,v) for n,v in C.most_common(4) if n not in('RunTask','RunMicrotasks'))
cpu=lambda e:e.get('tdur',e.get('dur',0))/1000
print('the thread clock is there:',any('tdur' in e for e in top),'tasks',len(top))
for nm,lo,hi in (('the files landing',up,work),('the title at its work',work,end)):
    L=[e for e in top if lo<=e['ts']<hi]; c=sorted([cpu(e) for e in L],reverse=True); print('%s: %.1f s, %d tasks, %.1f s of the page\'s own time; over 50 ms: %d, over 30: %d; the longest %s'%(nm,(hi-lo)/1e6,len(L),sum(c)/1000,sum(1 for x in c if x>50),sum(1 for x in c if x>30),' '.join('%.0f'%x for x in c[:14])))
    for e in sorted(L,key=lambda e:-cpu(e))[:many]:
        if cpu(e)<least: break
        n,C,O=names(e['ts'],e['ts']+e.get('dur',0)); print('  %7.2f s cpu %4.0f wall %4.0f n %3d |'%((e['ts']-up)/1e6,cpu(e),e.get('dur',0)/1000,n),' '.join('%s %d'%(f,100*w/n) for f,w in C.most_common(16) if f not in SKIP and w>n*0.12)[:260],'| own',' '.join('%s %d'%(f,100*w/n) for f,w in O.most_common(5) if f!='(idle)')[:120],'|',native(e['ts'],e['ts']+e.get('dur',0))[:110])
    n,C,O=names(lo,min(hi,TS[-1] if TS else hi)); print('   all of it:',' '.join('%s %.1f%%'%(f,100*w/n) for f,w in C.most_common(60) if f not in SKIP)[:1100]); print('   by itself:',' '.join('%s %.1f%%'%(f,100*w/n) for f,w in O.most_common(22) if f!='(idle)')[:500])
if 'hl-film' in marks:
    a,b=marks['hl-start'][0],marks['hl-film'][0]; print('START to the film: %.2f s on the clock; what each thread worked of it:'%((b-a)/1e6)); W=[]
    for (p,t),n in tn.items():
        L=tops(p,t,a,b); s=sum(cpu(e) for e in L)/1000
        if s>0.05: W.append((s,pn.get(p,'?'),n,max(cpu(e) for e in L)))
    for s,p,n,m in sorted(W,reverse=True)[:12]: print('   %6.2f s  %s · %s  (its longest %.0f ms)'%(s,p,n,m))
    C=collections.Counter(); O=collections.Counter(); n,C,O=names(a,b); print('   the page\'s functions:',' '.join('%s %d%%'%(f,100*w/n) for f,w in C.most_common(40) if f not in SKIP)[:900])
