cd /root/pla; . env.sh; for f in shoot/fin/*.log; do echo "$f $(stat -c %s $f) $(tail -n 1 $f | cut -c1-60)"; done; sed -i 's/leg, hips: at(X.hips), head: at(X.head),/leg, hands: X.arm ? X.arm.map(A => at(A.hand)) : null, hips: at(X.hips), head: at(X.head),/' run/lab.mjs; grep -c "hands: X.arm" run/lab.mjs; sed -i 's/SHARE = 0.3, WAY/SHARE = 0.2, WAY/' tree/src/people/rock.mjs; ./mk.sh | tail -n 1; cat > run/hands.py <<'E'
# hands.py <lab.json> <film> <who> <from> <to>: how far each hand goes across, in the world and against the hips, as it was and as drawn (cm)
import json,sys,math
J=json.load(open(sys.argv[1])); R=[q for q in J['films'][sys.argv[2]]['R'] if float(sys.argv[4])<=q['t']<=float(sys.argv[5])]; n=sys.argv[3]
for st in ('raw','laid'):
    y=R[0]['raw'][n]['g'][3]; ax=(math.cos(y),-math.sin(y)); fx=(math.sin(y),math.cos(y)); P=lambda p,a:p[0]*a[0]+p[2]*a[1]
    o=[]
    for k in (0,1):
        w=[P(q[st][n]['hands'][k],ax) for q in R]; r=[P(q[st][n]['hands'][k],ax)-P(q[st][n]['hips'],ax) for q in R]; f=[P(q[st][n]['hands'][k],fx) for q in R]; o.append('hand%d across %.1f, against the hips %.1f, forward %.1f'%(k,100*(max(w)-min(w)),100*(max(r)-min(r)),100*(max(f)-min(f))))
    print(st,' | '.join(o),'| hips %.1f head %.1f'%tuple(100*(max(v)-min(v)) for v in ([P(q[st][n]['hips'],ax) for q in R],[P(q[st][n]['head'],ax) for q in R])))
E
cd run; DECL=e5c3.rock.json ONLY=lift,endA ../bg.sh l53 "timeout 500 node lab.mjs e5c3 ../out/n53.json"; for i in $(seq 1 12); do grep -q DONE-BG ../out/l53.log 2>/dev/null && break; sleep 2; done; python3 hands.py ../out/n53.json lift desmond 1 12; python3 hands.py ../out/n53.json endA desmond 43 49