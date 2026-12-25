cd /root/pla/run; . ../env.sh; python3 - <<'E'
import json
J=json.load(open('/root/pla/run/e2c5.p.json')); a,b=J[0]; json.dump([[a,b.replace("not: ['play'] }","not: ['play'], arms: true }")]],open('/root/pla/run/e2c5.a.json','w'))
E
DECL=e2c5.a.json ONLY=endA ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 18); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/la2.log | cut -c1-300; cat > armsread.py <<'E'
import json,sys,math
J=json.load(open(sys.argv[1])); n=sys.argv[2]; F=sys.argv[3]; a,b,s=float(sys.argv[4]),float(sys.argv[5]),int(sys.argv[6])
D=57.2958
print('side: out fwd bend psi palm k | outT turn fore out1 handlat(m)')
for q in J['films'][F]['R']:
    if not a<=q['t']<=b or round(q['t']*30)%s: continue
    w=q['lib']['who'].get(n); A=w and w.get('arms')
    if not A or not A[0]: print('%.2f no arms'%q['t'], w and w.get('cur')); continue
    print('%.2f %-14s'%(q['t'],w['cur'][:14]),'  |  '.join('%4.0f %4.0f %4.0f %5.0f %5.0f %.2f > %4.0f %4.0f %4.0f %4.0f %.3f'%(r[0]*D,r[1]*D,r[2]*D,r[3]*D,r[4]*D,r[5],r[6]*D,r[7]*D,r[8]*D,r[9]*D,r[10]) for r in A))
E
python3 armsread.py ../out/na2.json encik endA 40 50 9; python3 -c "
import json; J=json.load(open('/root/pla/out/na2.json')); print(J['errs'][:3])"