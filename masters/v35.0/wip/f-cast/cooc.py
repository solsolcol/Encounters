# cooc.py: for every speaker, over the lines they say inside films: which body's head is in the picture while they speak, and how large
import json,glob,os,collections
F='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/'; V=json.load(open(F+'voices.json')); who={r['id']:r['who'] for r in V['rows']}; secs={r['id']:float(r['secs'] or 0) for r in V['rows']}
C=collections.defaultdict(lambda: collections.defaultdict(list)); N=collections.Counter(); L=collections.defaultdict(set); unk=collections.Counter()
for p in sorted(glob.glob(F+'run/out/*.json')):
    d=json.load(open(p))
    for fl,f in d['films'].items():
        for s in f['samples']:
            for v in s[2]:
                w=who.get(v)
                if not w and v.endswith('tel'): w=who.get(v[:-3])
                if not w: unk[v]+=1; continue
                N[w]+=1; L[w].add(v)
                for h in s[3]: 
                    if abs(h[3])<=1 and abs(h[4])<=0.8: C[w][h[0]].append((h[2],h[5]))
for w,n in N.most_common():
    r=sorted(C[w].items(), key=lambda kv:-sum(x[0] for x in kv[1]))[:5]
    print(f"{w:12} film {n/10:6.1f}s of {sum(secs[i] for i in secs if who[i]==w):6.0f}s | "+' ; '.join(f"{k[:-4]} {len(v)/n*100:.0f}% px{sorted(x[0] for x in v)[len(v)//2]} ang{sorted(x[1] for x in v)[len(v)//2]}" for k,v in r))
print('kinds in the voice log with no row:', unk.most_common(12))
