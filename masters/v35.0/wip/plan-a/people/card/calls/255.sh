cd /root/pla; . env.sh; G=$(ls distt/assets/game.*.js); cp --remove-destination out/game.js $G; cp tree/src/people/*.mjs /workspace/pla-people/; cat > tpmore.py <<'E'
# tpmore.py <tag a> <tag b> <chapter ...>: the rows of everybody thrown more in b than in a, short
import json,sys,collections
A,B=sys.argv[1:3]
for c in sys.argv[3:]:
    L=lambda t:[dict(q,film=f) for f,d in json.load(open('/root/pla/out/tp-%s-%s.json'%(t,c)))['films'].items() for q in d.get('faults') or []]
    a,b=L(A),L(B); W=lambda F:collections.Counter((q['film'],q['who'],q['kind']) for q in F if q['kind'] in ('snap','buzz','spin','stoop','apart','skin')); wa,wb=W(a),W(b)
    for k in sorted(wb):
        if wb[k]>wa[k]: print(c,*k,'%d>%d'%(wa[k],wb[k]),'|',' ; '.join('%.2f-%.2f x%s %.0f %s'%(q['t0'],q['t1'],q.get('n'),q['worst'],str(q.get('note',''))[:26]) for q in b if (q['film'],q['who'],q['kind'])==k)[:420])
E
./bg.sh tp8 "AT=8 ./tryp.sh n7 people e4c5 e4c4 e4c2 e3c5 e3c4 e2c5 ch3 ch1"; python3 tpmore.py was n6 ch3 ch1 e3c5 e3c4 e4c4 e2c5 | cut -c1-520