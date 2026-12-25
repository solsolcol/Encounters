# hstime.py <before.json,before2.json,...> <after.json,...> [words] : two builds' runs of hsprof.mjs side by side. At each frame the quickest of a build's runs is taken (what other programs or the collector took of one run is left out); then the mean, the middle, the 90th and 99th in a hundred, the longest,
# the thread's own processor time a frame, and the memory held at the end. Below each film: the frames that are long in EVERY run of a build (over 2.5 times its middle): those are the game's own; the rest wander
import json,sys
A,B=[[json.load(open(f))['runs'] for f in x.split(',')] for x in sys.argv[1:3]]; W=' '.join(sys.argv[3:])
q=lambda v,x: sorted(v)[int(len(v)*x)]
def one(R,k):
    F=[r[k] for r in R if k<len(r)]; n=min(len(f['own']) for f in F); v=[min(f['own'][i] for f in F) for i in range(n)]; m=q(v,.5); L=[i for i in range(n) if v[i]>2.5*m]; g=[]
    for i in L:
        if g and i-g[-1][1]<=2: g[-1][1]=i; g[-1][2]=max(g[-1][2],v[i])
        else: g.append([i,i,v[i]])
    return dict(f=F[0],mean=sum(v)/n,mid=m,p90=q(v,.9),p99=q(v,.99),max=max(v),cpu=min(f['task'] for f in F),heap=F[0]['heap'],long=len(L),at=g)
for k in range(min(len(A[0]),len(B[0]))):
    a,b=one(A,k),one(B,k); f=a['f']; p=lambda i: f"{100*(b[i]/a[i]-1):+.0f}%" if a[i] else '-'
    print(f"{W} {f['film']} {f['from']}-{f['to']} s, {f['n']} frames at speed {A and json.load(open(sys.argv[1].split(',')[0]))['slow']}\n"+'\n'.join(f"   {n:7s} mean {x['mean']:.2f} middle {x['mid']:.2f} 90th {x['p90']:.2f} 99th {x['p99']:.1f} longest {x['max']:.0f} ms | processor {x['cpu']:.2f} ms | heap {x['heap']:.0f} MB | long in every run: {x['long']} frames {' '.join(f'{f0:.1f}s:{m:.0f}' for f0,m in [(f['from']+g[0]/60,g[2]) for g in x['at'][:16]])}" for n,x in (('before',a),('after',b)))+f"\n   {'':7s} mean {p('mean')} middle {p('mid')} 90th {p('p90')} 99th {p('p99')} processor {p('cpu')}")
