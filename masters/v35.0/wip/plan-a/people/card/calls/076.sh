cd /root/pla/run; . ../env.sh; cat > jolt.py <<'E'
# jolt.py <lab.json>: how often a head, the hips or a foot is thrown out of its way in one frame, by the motion check's own limits (head 16, hips 14, a foot 75 mm at 30 a second), as it was and as laid; a turn faster than 400 degrees a second
import json,sys,math
J=json.load(open(sys.argv[1])); LIM={'head':16,'hips':14,'foot0':75,'foot1':75}
for f,F in J['films'].items():
    R=F['R']
    for n in J['names']:
        out=[]
        for st in ('raw','laid'):
            C={k:0 for k in LIM}; W={k:(0,0) for k in LIM}; spin=0; ws=0
            for i in range(2,len(R)):
                a,b,c=[R[i-j][st] and R[i-j][st].get(n) for j in (2,1,0)]
                if not a or not b or not c or R[i]['lib'].get('seg')!=R[i-2]['lib'].get('seg') or R[i]['t']-R[i-2]['t']>0.08: continue
                P=lambda q,k:q['leg'][int(k[4])][0] if k[:4]=='foot' else q[k]
                for k in LIM:
                    d=1000*math.sqrt(sum((P(c,k)[x]-2*P(b,k)[x]+P(a,k)[x])**2 for x in range(3)))
                    if d>LIM[k]: C[k]+=1
                    if d>W[k][0]: W[k]=(d,R[i]['t'])
                y=abs(math.atan2(math.sin(c['g'][3]-b['g'][3]),math.cos(c['g'][3]-b['g'][3])))*30*57.3
                if y>400: spin+=1
                ws=max(ws,y)
            out.append(' '.join('%s %d (worst %.0f at %.1f)'%(k,C[k],*W[k]) for k in LIM)+' turns past 400: %d (worst %.0f deg/s)'%(spin,ws))
        print(f,n); print('   as it was',out[0]); print('   as laid  ',out[1])
E
DECL=e2c5.json ../bg.sh le2 "timeout 300 node lab.mjs e2c5 ../out/ne2.json"; DECL=e3c5.json ../bg.sh le3 "timeout 500 node lab.mjs e3c5 ../out/ne3.json"; sleep 1; for i in $(seq 1 22); do grep -q DONE-BG ../out/le2.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/le2.log | cut -c1-100; timeout 20 python3 tell.py ../out/ne2.json | cut -c1-240; timeout 20 python3 jolt.py ../out/ne2.json