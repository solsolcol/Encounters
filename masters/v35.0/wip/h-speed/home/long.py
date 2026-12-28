# long.py <json...> : single long frames (over three times the middle of the second round them and over 6 ms longer), by film second, in every run
import json,sys
R={}
for n,f in enumerate(sys.argv[1:]):
    for r in json.load(open(f))['runs']:
        v=r['own']; L=[]
        for i,x in enumerate(v):
            w=sorted(v[max(0,i-30):i+31]); m=w[len(w)//2]
            if x>m+6 and x>2.2*m: L.append((round(r['from']+i/60,2),round(x,1),round(m,1)))
        R.setdefault(r['film'],[]).append((f.split('/')[-1],r['from'],r['to'],L))
for k,V in R.items():
    lo=max(v[1] for v in V); hi=min(v[2] for v in V); print('==',k,lo,hi)
    T=sorted({t for v in V for t,_,_ in v[3] if lo<=t<=hi}); done=set()
    for t in T:
        if t in done: continue
        g=[u for u in T if t<=u<=t+0.09]; done.update(g); row=[]
        for v in V:
            h=[x for x in v[3] if t<=x[0]<=t+0.09]; row.append('/'.join(f'{x[1]:.0f}' for x in h) or '-')
        n=sum(r!='-' for r in row); print(f'  {t:7.2f} s in {n} of {len(V)}: '+'  '.join(row))
