cd /root/pla/tip; head -c 2600 tools/filmcheck/walks.mjs; echo; echo ==; head -c 1800 tools/filmcheck/walks.py; cat > /root/pla/seep.sh <<'E'
#!/bin/bash
# seep.sh <chapter> <film> <from> <to> <who> <bone regex> [more regex]: a joint's place as it is and as laid (metres), and how much its way changes in a picture (mm)
. /root/pla/env.sh; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda ENC_DIST=/root/pla/distd
EX="(() => { const L = W['$5'], o = []; L.group.updateMatrixWorld(true); for (const re of [/$6/i, /${7:-$6}/i]) { let b = null; L.group.traverse(q => { if (!b && q.isBone && re.test(q.name)) b = q; }); const e = b.matrixWorld.elements; o.push(e[12].toFixed(3), e[13].toFixed(3), e[14].toFixed(3)); } return o.join(' '); })()"
(TRY=people timeout 50 node tools/filmcheck/see.mjs $1 $2 $3 $4 "$EX" 1 > /root/pla/out/sp1.txt 2>&1 &); timeout 50 node tools/filmcheck/see.mjs $1 $2 $3 $4 "$EX" 1 > /root/pla/out/sp0.txt 2>&1; for i in 1 2 3 4 5 6; do [ $(wc -l < /root/pla/out/sp1.txt) -ge $(wc -l < /root/pla/out/sp0.txt) ] && break; sleep 1; done
python3 - <<'P'
import math
def rd(p):
    o=[]
    for l in open(p):
        q=l.split()
        if len(q)>=8 and q[1]=='s':
            try: o.append((float(q[0]),[float(v) for v in q[2:8]]))
            except ValueError: print(l[:200])
        elif not q or q[0][:3] in('end','int'): pass
        elif 's' not in q[1:2]: print(l[:200].rstrip())
    return o
A,B=rd('/root/pla/out/sp0.txt'),rd('/root/pla/out/sp1.txt'); z=lambda R,i,k: 0 if i<2 else 1000*math.sqrt(sum((R[i][1][k+j]-2*R[i-1][1][k+j]+R[i-2][1][k+j])**2 for j in range(3)))
for i in range(min(len(A),len(B))): print('%.3f  %s %3.0f | %s %3.0f   |||  %s %3.0f | %s %3.0f'%(A[i][0],' '.join('%6.3f'%v for v in A[i][1][:3]),z(A,i,0),' '.join('%6.3f'%v for v in B[i][1][:3]),z(B,i,0),' '.join('%6.3f'%v for v in A[i][1][3:]),z(A,i,3),' '.join('%6.3f'%v for v in B[i][1][3:]),z(B,i,3)))
P
E
chmod +x /root/pla/seep.sh; /root/pla/seep.sh e4c5 endB 18.5 19.1 phoS righthand$ rightarm$ | cut -c1-190