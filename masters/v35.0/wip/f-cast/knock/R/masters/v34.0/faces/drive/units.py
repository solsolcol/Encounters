# units.py: what one unit of each of the fifty-two means, in millimetres, on each of NVIDIA's three heads and on the open (ICT) face; written to out/units.csv and out/toict.json (how many ICT units make the actor's one)
import numpy as np, json, csv
H='src/hf/v3/'; C=np.load('../f-rig/ict/ict.npz'); E=C['exp']*10; EN=[str(q) for q in C['expN']]; V=C['neutral']*10
def st(D): m=np.linalg.norm(D,axis=1); i=np.argsort(-m)[:200]; return m.max(),D[i].mean(0)/ (np.linalg.norm(D[i].mean(0))+1e-9)
def ict(k):
    a=[q for q in EN if q==k or q==k.replace('Left','_L').replace('Right','_R')] or [q for q in EN if q in (k+'_L',k+'_R')]
    return E[[EN.index(q) for q in a]].sum(0) if a else None
rows=[]; J={}
names=[q.decode() for q in np.load(H+'bs_skin_Claire.npz')['poseNames']][1:]
B={i:np.load(H+f'bs_skin_{i}.npz') for i in ('Claire','James','Mark')}
for k in names:
    D=ict(k); s=st(D) if D is not None else (0,np.zeros(3)); r=[k]
    for i in B: m,v=st(B[i][k]*10); r+= [round(float(m),1),round(float(v@s[1]),2)]; J.setdefault(i,{})[k]=float(np.clip(m/s[0],0.3,3.5)) if s[0]>0.5 else 1.0
    r.append(round(float(s[0]),1)); rows.append(r)
w=csv.writer(open('out/units.csv','w')); w.writerow('shape,Claire mm,Claire direction against ICT,James mm,James direction,Mark mm,Mark direction,ICT mm'.split(',')); w.writerows(rows)
for i in B: J[i]['_closeJaw']=float(st(B[i]['mouthClose']*10)[0]/st(B[i]['jawOpen']*10)[0])
json.dump(J,open('out/toict.json','w'),indent=0)
for r in rows: print(f'{r[0]:20s} '+' '.join(f'{x:>6}' for x in r[1:]))
print({i:round(J[i]['_closeJaw'],2) for i in B})
