# ours.py <limit> <json...> : the frames that are long in EVERY run of the same films (the quickest of them still over the limit times that film's middle): ours. The rest wander
import json,sys
lim=float(sys.argv[1]); R=[json.load(open(f))['runs'] for f in sys.argv[2:]]
for k in range(len(R[0])):
    F=[r[k] for r in R if k<len(r)]; n=min(len(f['own']) for f in F); v=[min(f['own'][i] for f in F) for i in range(n)]; s=sorted(v); mid=s[n//2]; one=[sum(1 for x in f['own'] if x>lim*mid) for f in F]
    both=[(i,v[i]) for i in range(n) if v[i]>lim*mid]; g=[]
    for i,x in both:
        if g and i-g[-1][1]<=2: g[-1][1]=i; g[-1][2]=max(g[-1][2],x); g[-1][3]+=1
        else: g.append([i,i,x,1])
    print(f"{F[0]['film']} {F[0]['from']}-{F[0]['to']} middle {mid:.2f} | over {lim} times it: in each run {one}, in every run {len(both)} |",' '.join(f"{F[0]['from']+a/60:.2f}s:{x:.0f}ms{'x'+str(c) if c>1 else ''}" for a,b,x,c in g[:46]))
