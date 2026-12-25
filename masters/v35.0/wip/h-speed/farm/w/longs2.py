# longs2.py : the long frames that come in both runs, with their seconds, a chapter a line
import json,glob,os
O=os.environ['FARM_OUT']+'/'
for c in os.environ['C'].split():
    R=[json.load(open(f))['runs'] for f in sorted(glob.glob(O+c+'.*.json'))]
    if len(R)<2: print(c,'runs:',len(R)); continue
    for k in range(min(len(r) for r in R)):
        f=R[0][k]; v=[min(x) for x in zip(*[r[k]['own'] for r in R])]; m=sorted(v)[len(v)//2]; g=[]
        for i,x in enumerate(v):
            if x<=max(33,3*m): continue
            if g and i-g[-1][1]<=2: g[-1][1]=i; g[-1][2]+=x
            else: g.append([i,i,x])
        print('LONG',c,f['film'],'; '.join(f"{f['from']+q[0]/60:.1f} s: {q[2]:.0f} ms" for q in g[:12]) or 'none')
