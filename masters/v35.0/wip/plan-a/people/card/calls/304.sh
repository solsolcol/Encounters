cd /root/pla/run; . ../env.sh; python3 - <<'E'
import json,math
J=json.load(open('../out/na2.json')); n='encik'; D=57.3
R=[q for q in J['films']['endA']['R'] if n in (q['raw'] or {}) and n in (q['laid'] or {})]
z=lambda i,st,h:1000*math.sqrt(sum((R[i][st][n]['hands'][h][j]-2*R[i-1][st][n]['hands'][h][j]+R[i-2][st][n]['hands'][h][j])**2 for j in range(3)))
for i in range(2,len(R)):
    if R[i]['lib'].get('seg')!=R[i-2]['lib'].get('seg'): continue
    for h in (0,1):
        a,b=z(i,'raw',h),z(i,'laid',h)
        if b>40 or a>46:
            r=R[i]['lib']['who'][n]['arms'][h]; print('%.2f %s raw %3.0f laid %3.0f %-10s k %.2f bend %3.0f out %3.0f>%3.0f palm %4.0f t1 %4.0f t2 %4.0f ea %s'%(R[i]['t'],'LR'[h],a,b,R[i]['lib']['who'][n]['cur'][-10:],r[5],r[2]*D,r[0]*D,r[9]*D,r[4]*D,r[11]*D,r[12]*D,R[i]['lib']['who'][n].get('ease')))
E
cd ..; python3 tpread.py was n12 e4c4 ch1 e4c3 e4c5 e4c2 e2c5 e3c4 e4c1 ch5 e3c3 | cut -c1-260