# view.py <file regex> <from line> <to line> [comment letters]: today's code round my changes, once, comments cut short, the changes' numbers in the margin, and under each region what those changes took out
import json,re,sys
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; R='/home/user/Encounters/'
D=json.load(open(S+'hunt2/hunt-flow.json')); fx,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); cl=int(sys.argv[4]) if len(sys.argv)>4 else 150; ctx=int(sys.argv[5]) if len(sys.argv)>5 else 3
fs=sorted({r['file'] for r in D if re.search(fx,r['file'])})
def cut(l):
    l=re.sub(r'/\*(.*?)\*/',lambda m: '/*'+m[1][:cl]+('…' if len(m[1])>cl else '')+'*/',l)
    l=re.sub(r'(?<!:)//(.*)$',lambda m: '//'+m[1][:cl]+('…' if len(m[1])>cl else ''),l)
    return l
for f in fs:
    L=open(R+f,encoding='utf-8').read().split('\n'); C=[r for r in D if r['file']==f and a<=r['at']<=b]; mark={}
    # where each added line stands today (by its own text, nearest to its place)
    for r in C:
        plus=[l[1:] for l in r['text'].split('\n') if l.startswith('+')]
        for p in plus:
            hits=[i for i in range(max(0,r['at']-40),min(len(L),r['at']+r['into']+60)) if L[i]==p]
            if p.strip() and hits: mark.setdefault(min(hits,key=lambda i:abs(i+1-r['at'])),set()).add(r['n'])
        if not plus: mark.setdefault(r['at']-1,set()).add(r['n'])
        r['gone']=[p for p in plus if p.strip() and not any(L[i]==p for i in range(max(0,r['at']-40),min(len(L),r['at']+r['into']+60)))]
    show=set()
    for i in mark: show|=set(range(max(0,i-ctx),min(len(L),i+ctx+1)))
    incom=False; last=None; said=set(); out=[]
    # block comments that run over lines: cut too
    state=[]; inc=False
    for i,l in enumerate(L):
        state.append(inc)
        t=re.sub(r"'(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"",'',l)
        o=t.rfind('/*'); c=t.rfind('*/')
        if o>c: inc=True
        elif c>=0: inc=False
    def flush():
        ns=sorted(said)
        for n in ns:
            r=next(q for q in C if q['n']==n); minus=[l for l in r['text'].split('\n') if l.startswith('-')]
            if minus or r['gone']: print(f'   #{n} TOOK OUT:' if minus else f'   #{n}:')
            for m in minus: print('     '+cut(m)[:900])
            for g in r['gone']: print('     (its line no longer stands as written: +'+cut(g)[:260]+')')
        said.clear()
    for i in sorted(show):
        if last is not None and i!=last+1: flush(); print('   ···')
        m=','.join('#%d'%n for n in sorted(mark.get(i,()))); 
        for n in mark.get(i,()): said.add(n)
        l=L[i]; 
        if state[i] and '*/' not in l: l=l[:cl+40]+('…' if len(l)>cl+40 else '')
        print(f'{i+1:5d} {m:>5} {cut(l)}'); last=i
    flush()
