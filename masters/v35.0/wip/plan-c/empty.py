# empty.py (PLAN-C) · shots that hold somebody on one page and nobody on the other (a head of 5 % of the frame's height or more, in the band a quarter of the shot)
import json,glob,os
P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/'
F={os.path.basename(f)[7:-5]:json.load(open(f)) for f in glob.glob(P+'farm/**/frames-*.json',recursive=True)}
K='e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1'.split()
def at(film,t):
    r=None
    for s in film['shots']:
        if s['t0']<=t+0.05: r=s
    return r
def folk(x): n=max(1,x['n']-x['dark']); return {k:(w[1]/n,w[4]) for k,w in x['who'].items() if w[4]>=0.05 and w[1]>=0.25*n}
for k in K:
    V=F[k]['views']; tot=[0,0,0,0]; L=[]
    for film,r in V['d1080'].items():
        if r.get('error'): continue
        for s in r['shots']:
            if s['n']-s['dark']<5: continue
            t=s['t0']+s['secs']/2; d=folk(s); q=V['p844'].get(film); q2=V['p650'].get(film)
            if not q or q.get('error'): continue
            a=folk(at(q,t)); b=folk(at(q2,t)) if q2 and not q2.get('error') else a
            tot[0]+=1; tot[1]+=bool(d); tot[2]+=bool(a)
            if d and not a and not b: L.append(f"{film} at {s['t0']} s for {s['secs']} s: {', '.join(d)}")
            if (a or b) and not d: L.append(f"PHONE ONLY {film} at {s['t0']} s: {', '.join(a or b)}")
    print(k,'shots',tot[0],'with somebody: desktop',tot[1],'phone',tot[2]); [print('    ',x) for x in L]
