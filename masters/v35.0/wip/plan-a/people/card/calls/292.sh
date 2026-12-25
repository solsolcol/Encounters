cd /root/pla; . env.sh; python3 - <<'E'
p='/root/pla/tree/src/people/index.mjs'; s=open(p).read(); a="arms: X.hang0 ? X.hang0.told || null : null,"; assert s.count(a)==1; s=s.replace(a,"arms: X.hang0 && X.hang0.told ? X.hang0.told.map((a) => a.slice()) : null,"); open(p,'w').write(s)
E
./mk.sh | tail -n 1; cp tree/src/people/index.mjs /workspace/pla-people/; cd run; DECL=e2c5.a.json ONLY=endA ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 18); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; python3 armsread.py ../out/na2.json encik endA 30 50 15; cat > hang.py <<'E'
import json,sys
J=json.load(open(sys.argv[1])); n=sys.argv[2]; D=57.2958; T={}
for F in J['films']:
    for q in J['films'][F]['R']:
        w=q['lib']['who'].get(n); A=w and w.get('arms')
        if not A or not A[0]: continue
        for i in (0,1): T.setdefault((w['cur'],'LR'[i]),[]).append([v*D if k not in (5,10) else v for k,v in enumerate(A[i])])
for k,v in sorted(T.items()): m=[sum(r[i] for r in v)/len(v) for i in range(11)]; print('%-28s %s %5d'%(k[0],k[1],len(v)),'out %4.0f fwd %4.0f bend %4.0f psi %4.0f palm %4.0f k %.2f | outT %3.0f turn %4.0f fore %4.0f out1 %3.0f hand %.3f'%tuple(m))
E
python3 hang.py ../out/na2.json encik