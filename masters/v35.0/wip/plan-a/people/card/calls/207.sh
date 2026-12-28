cd /root/pla/run; . ../env.sh; tail -n 1 ../out/l45.log | cut -c1-100; for f in ../shoot/st/*.log; do echo "$f $(tail -n 1 $f | cut -c1-120)"; done; ls ../shoot/st/*/*/page | head -60 | tr '\n' ' '; python3 - <<'E'
import re
s=open('/root/pla/run/lab.mjs').read()
if 'hh:' not in s:
    a="hands: X.arm ? X.arm.map(A => at(A.hand)) : null,"; assert s.count(a)==1
    b=a+" hh: X.arm ? X.arm.map(A => { const H = X.hips.matrixWorld, h = A.hand.matrixWorld.elements, e = H.elements, d = [h[12] - e[12], h[13] - e[13], h[14] - e[14]], n = (i) => { const x = e[i], y = e[i + 1], z = e[i + 2], l = Math.hypot(x, y, z); return Math.round((d[0] * x + d[1] * y + d[2] * z) / l * 1e4) / 1e4; }; return [n(0), n(4), n(8)]; }) : null,"
    open('/root/pla/run/lab.mjs.new','w').write(s.replace(a,b)); import os; os.replace('/root/pla/run/lab.mjs.new','/root/pla/run/lab.mjs')
E
node --check lab.mjs && echo ok; cat > slip.py <<'E'
# slip.py <lab.json> <who>: how far each hand is drawn from where the take has it against the hips (cm), by take
import json,sys,math
J=json.load(open(sys.argv[1])); n=sys.argv[2]; D={}
for f in J['films']:
    for q in J['films'][f]['R']:
        a,b=q['raw'].get(n),(q['laid'] or {}).get(n); w=q['lib']['who'].get(n)
        if not a or not b or not w or not w.get('inView') or w['how']['stand']<0.98: continue
        for i in (0,1): D.setdefault((a['cur'],i),[]).append((100*math.dist(a['hh'][i],b['hh'][i]),a['hh'][i],b['hh'][i]))
for (c,i),L in sorted(D.items()):
    s=sorted(x[0] for x in L); r=lambda k,j:100*(max(x[k][j] for x in L)-min(x[k][j] for x in L)); print('%-34s hand%d %5d frames | drawn off by %.1f mean, %.1f at the most | goes, in the hips own frame, as it is %.1f %.1f %.1f, laid %.1f %.1f %.1f'%(c,i,len(L),sum(s)/len(s),s[-1],r(1,0),r(1,1),r(1,2),r(2,0),r(2,1),r(2,2)))
E
DECL=e2c5.rock.json ../bg.sh le2 "timeout 300 node lab.mjs e2c5 ../out/ne2.json"; for i in $(seq 1 14); do grep -q DONE-BG ../out/le2.log 2>/dev/null && break; sleep 2; done; timeout 15 python3 slip.py ../out/ne2.json encik | cut -c1-220