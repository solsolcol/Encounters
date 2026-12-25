cd /root/pla; . env.sh; ./bg.sh tp0 "./tryp.sh was - e4c2 e2c3 e4c1 e3c3"; cat > tpread.py <<'E'
# tpread.py <tag a> <tag b> [chapter ...]: a chapter's faults by kind, a against b, and who is thrown more in b than in a
import json,sys,os,collections
A,B=sys.argv[1:3]; KEYS=sys.argv[3:] or ['e4c5','e4c4','e4c3','e4c2','e4c1','e3c5','e3c4','e3c3','e3c2','e3c1','e2c5','e2c4','e2c3','e2c2','e2c1','ch5','ch4','ch3','ch2','ch1']; tot=[0,0,0,0]
def load(t,c):
    p='/root/pla/out/tp-%s-%s.json'%(t,c)
    if not os.path.exists(p): return None
    J=json.load(open(p)); F=J.get('faults') or [dict(q,film=f) for f,d in (J.get('films') or {}).items() for q in (d.get('faults') or [])]; return F
for c in KEYS:
    a,b=load(A,c),load(B,c)
    if a is None or b is None: print(c,'not yet', a is None, b is None); continue
    K=lambda F:collections.Counter(q['kind'] for q in F); ka,kb=K(a),K(b); W=lambda F:collections.Counter((q['film'],q['who']) for q in F if q['kind']=='snap'); wa,wb=W(a),W(b)
    tot=[tot[0]+len(a),tot[1]+len(b),tot[2]+ka['snap'],tot[3]+kb['snap']]
    print('%s %4d > %4d | '%(c,len(a),len(b))+' '.join('%s %d>%d'%(k,ka[k],kb[k]) for k in sorted(set(ka)|set(kb)) if ka[k]!=kb[k]),'| thrown more:',', '.join('%s %s %d>%d'%(k[0],k[1],wa[k],wb[k]) for k in sorted(wb,key=lambda k:wa[k]-wb[k]) if wb[k]>wa[k])[:330])
print('all %d > %d, thrown %d > %d'%tuple(tot))
E
for i in $(seq 1 26); do grep -q TRYP-DONE out/tp0.log 2>/dev/null && break; sleep 2; done; tail -n 1 out/tp-n5-e4c2.log | cut -c1-100; python3 tpread.py was n5 e4c2 e2c3 e4c1 e3c3 2>&1 | cut -c1-700