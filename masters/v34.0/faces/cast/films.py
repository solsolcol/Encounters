# films.py: the scans read: every line said in a film, with who is in the picture while it is said. A line lasts its registry length from the step it was first heard.
import json,glob,collections
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; V=json.load(open(F+'voices.json')); ROW={r['id']:r for r in V['rows']}
def lines():
    for p in sorted([x for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x]):
        d=json.load(open(p)); ch=d['ch']
        for fl,f in d['films'].items():
            S=f['samples']; first={}
            for i,s in enumerate(S):
                for v in s[2]: first.setdefault(v,i)
            for v,i0 in first.items():
                r=ROW.get(v) or (ROW.get(v[:-3]) if v.endswith('tel') else None)
                if not r: continue
                n=max(1,round(float(r['secs'] or 1)*10)); yield ch,fl,v,r,S[i0:i0+n],v.endswith('tel')
if __name__=='__main__':
    C=collections.defaultdict(lambda: collections.defaultdict(list)); N=collections.Counter(); K=collections.defaultdict(set)
    for ch,fl,v,r,S,tel in lines():
        w=r['who']; N[w]+=len(S); K[w].add(v)
        for s in S:
            for h in s[3]:
                if abs(h[3])<=1 and abs(h[4])<=0.8: C[w][h[0]].append((h[2],h[5]))
    tot=collections.Counter(); 
    for r in V['rows']: tot[r['who']]+=float(r['secs'] or 0)
    for w,n in N.most_common():
        r=sorted(C[w].items(), key=lambda kv:-sum(x[0] for x in kv[1]))[:5]
        print(f"{w:12} in films {n/10:6.1f}s ({len(K[w])} lines) of {tot[w]:6.0f}s | "+' ; '.join(f"{k[:-4]} {len(v)/n*100:.0f}% px{sorted(x[0] for x in v)[len(v)//2]} ang{sorted(x[1] for x in v)[len(v)//2]}" for k,v in r))
