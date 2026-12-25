import json,gzip,numpy as np,sys
K=sys.argv[1]; D=K+'/R/masters/v34.0/faces/data/'; A=json.load(gzip.open(D+'e5c5-acts.json.gz')); R=json.load(gzip.open(D+'e5c5-rows-held.json.gz')); a=json.load(open(K+'/act/out/acts.json')); r=json.load(open(K+'/act/out/rows3.json')); S=json.load(gzip.open(D+'e5c5-since.json.gz')); print('since holds', {k:list(v) for k,v in S.items()})
PL='browInnerUp browDownLeft browDownRight browOuterUpLeft browOuterUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight mouthSmileLeft mouthSmileRight mouthFrownLeft mouthFrownRight mouthDimpleLeft mouthDimpleRight mouthPressLeft mouthPressRight mouthStretchLeft mouthStretchRight'.split()
for k in a:
    x,y=A[k]['a'],a[k]['a']; print(k,'the kept and this the same:',x==y,'| lips',R[k]==r[k],'| pre',y['pre'],'frames',len(y['v']),'blinks',y['blink'],'looks',y.get('look'))
    V=np.array(y['v']); H=np.array(y['head']); t=np.arange(len(V))/30-y['pre']; n=[i for i,q in enumerate(PL) if q.endswith('Left') or q=='browInnerUp']; print('   t    ',' '.join(PL[i][:-4][:9].rjust(9) if PL[i].endswith('Left') else PL[i][:9].rjust(9) for i in n),'   turn  nod tilt')
    for u in (-1,-.5,0,.4,.8,1.2,1.6,2,2.6,3.2,3.8,4.4,5,6,7): 
        i=int(round((u+y['pre'])*30)); 
        if i<len(V): print('  %5.2f '%u,' '.join('%9.2f'%V[i][j] for j in n),'  %5.1f %5.1f %5.1f'%tuple(H[i]))
