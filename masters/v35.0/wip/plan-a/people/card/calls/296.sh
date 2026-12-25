cd /root/pla; . env.sh; python3 - <<'E'
p='/root/pla/tree/src/people/arms.mjs'; s=open(p).read()
a="arm[i].map(p => v.copy(p).sub(e)).map(z => [Math.abs(z.dot(fl)), Math.sqrt(Math.max(0, z.lengthSq() - z.dot(fl) ** 2))])"; assert s.count(a)==1
s=s.replace(a,"arm[i].map(p => { const z = v.copy(p).sub(e), y = z.dot(fl); return [Math.abs(y), Math.sqrt(Math.max(0, z.lengthSq() - y * y))]; })"); open(p,'w').write(s)
E
./mk.sh | tail -n 1; cp tree/src/people/*.mjs /workspace/pla-people/; cd run; DECL=e2c5.a.json ONLY=endA ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 20); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; python3 - <<'E'
import json
J=json.load(open('/root/pla/out/na2.json')); D=57.2958; X={}
A=[q['lib']['who']['encik']['arms'] for q in J['films']['endA']['R'] if q['lib']['who'].get('encik') and q['lib']['who']['encik'].get('arms')][-1]
for r in A: print('ribs %.3f thigh %.3f shoulder %.3f elbow r %.3f hand r %.3f'%tuple(r[13:18]))
for q in J['films']['endA']['R']:
    w=q['lib']['who'].get('encik')
    if not w or not w.get('arms') or not w['arms'][0]: continue
    for i in (0,1): X.setdefault((w['cur'],'LR'[i]),[]).append(w['arms'][i])
for k,v in sorted(X.items()): m=[sum(r[i] for r in v)/len(v) for i in range(13)]; print('%-27s %s %4d out %3.0f>%3.0f fwd %3.0f bend %3.0f palm %3.0f k %.2f t1 %4.0f t2 %4.0f hand %.3f'%(k[0],k[1],len(v),m[0]*D,m[9]*D,m[1]*D,m[2]*D,m[4]*D,m[5],m[11]*D,m[12]*D,m[10]))
print(J['films']['endA']['R'][0]['t'])
E
tail -n 1 ../out/tpd.log | cut -c1-30