import json,sys,glob,os,collections
def spans(S,key):  # caption spans
    out=[];cur=None
    for w,t,a,b in S['cap']:
        if cur: cur['end']=w; out.append(cur); cur=None
        if a or b: cur={'at':w,'t':t,'text':a,'sub':b,'end':S['secs']}
    if cur: out.append(cur)
    return out
def held(S,w):
    h=''
    for ww,t,x in S['held']:
        if ww<=w: h=x
        else: break
    return h
tot=collections.Counter(); 
for f in sys.argv[1:]:
    d=json.load(open(f)); W=d['words'] or {}; k=d['key']
    for l,S in d['segs'].items():
        film=l=='opening' or l.startswith('film') or l.startswith('ending')
        if not film: continue
        C=spans(S,k)
        for w,t,n,e in S['voice']:
            if 'cine' not in held(S,w).split(): continue
            q=W.get(n); e=e if e is not None else S['secs']
            if q is None: tot['voice without a row']+=1; print(k,l,f'{w:.1f}',n,'NO WORDS IN THE PACK'); continue
            if q==1: tot['its own']+=1; continue
            pieces=[(q[i],q[i+1]) for i in range(2,len(q),2)]
            got=[c for c in C if c['at']<e-0.02 and c['end']>w+0.02 and any(c['text']==p[1] for p in pieces)]
            tot['lines']+=1
            if not got: tot['LOST']+=1; print(k,l,f'{w:.1f}',n,'LOST:',[x[3] for x in S['said'] if x[2]==n and abs(x[0]-w)<0.3], q[3][:60]); continue
            miss=[p[1] for p in pieces if not any(c['text']==p[1] for c in got)]
            if miss: tot['pieces missing']+=1; print(k,l,f'{w:.1f}',n,'PIECE MISSING',miss, f'voice {w:.2f}..{e:.2f}')
            a=min(c['at'] for c in got); z=max(c['end'] for c in got)
            if a>w+0.06: tot['late']+=1; print(k,l,f'{w:.1f}',n,f'LATE by {a-w:.2f}')
            if z<e-0.12: tot['gone early']+=1; print(k,l,f'{w:.1f}',n,f'GONE {e-z:.2f} s before its end', 'next:',[c['text'][:40] for c in C if abs(c['at']-z)<0.06])
            if z>e+0.55: tot['stays long']+=1; print(k,l,f'{w:.1f}',n,f'STAYS {z-e:.2f} s after')
        # words standing with nobody speaking
        for c in C:
            if 'cine' not in held(S,c['at']).split(): continue
            if not any(v[0]<c['end']-0.02 and (v[3] if v[3] is not None else S['secs'])>c['at']-0.02 for v in S['voice']): tot['words with no voice']+=1; print(k,l,f"{c['at']:.1f}",'WORDS, NOBODY SPEAKS:',c['text'][:60])
            h=[x for w,t,x in S['held'] if c['at']<=w<c['end']]+[held(S,c['at'])]
            for x in set(h):
                q=set(x.split())-{'cine','play'}
                if q: tot['with '+' '.join(sorted(q))]+=1; print(k,l,f"{c['at']:.1f}",'WORDS WHILE',q,c['text'][:50])
print(dict(tot))
