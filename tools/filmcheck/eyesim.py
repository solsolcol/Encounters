# tools/filmcheck/eyesim.py <eyes.json> ... (R169, 23 Dec 2026): c_zface.js eyesGo run again on what every person was asked to look at (filmcheck.mjs EYES=<file>), with other numbers, and what the check would say of each: a setting tried on every scene in seconds, no build
import json,sys,math
S=''      # (each file as given)
smo=lambda u:(lambda c:c*c*(3-2*c))(max(0,min(1,u)))
def goal(yw): 
    if yw is None: return 0.0
    a=abs(yw)/57.3; x=max(-1,min(1,yw/57.3/0.32))*(1-0.4*smo((a-0.9)/0.6)); return x*0.92*(1-smo((a-1.75)/0.55))
def run(R,W=8,V=2.5,STIR=.28,REST=1.3,CREEP=.6,CM=.42,DWELL=0.0):
    x=v=h=0; on=False; tm=-9; dx=0; lt=-1e9; seg=None; fs=-1; out=[]; 
    for r in R:
        t,g,s=r[1],goal(r[4]),r[5]; d=t-lt
        if d<-1e-4 or d>.35 or s!=seg: x=h=g; v=0; dx=0; on=False; tm=-9; fs=-1
        elif d>1e-5:
            far=abs(g-h)>STIR; fs=(t if fs<0 else fs) if far else -1
            if not on and far and t-tm>REST and t-fs>=DWELL-1e-6: on=True; tm=t; dx=(g>x)-(g<x)
            if on and (g-x)*dx<-.02: on=False
            if on:
                h=g
                if abs(g-x)<.05: on=False
            else: c=1-math.exp(-d/CREEP); m=CM*d; h+=max(-m,min(m,(g-h)*c))
            n=math.ceil(d/.017); q=d/n
            for _ in range(n):
                v+=(W*W*(h-x)-2*W*v)*q; v=max(-V,min(V,v)); x+=v*q
        lt=t; seg=s; out.append((t,x,s))
    return out
def check(O):
    F=[]; m=None; p=None; top=0
    for t,x,s in O:
        if p is None or s!=p[2] or t-p[0]>.2: m=None
        elif t>p[0]:
            q=t-p[0]; v=(x-p[1])/q; top=max(top,abs(v)*18); d=1 if v>.25 else -1 if v<-.25 else 0
            if m is None: m=dict(d=0,t0=t,x0=p[1],last=None)
            if d and d!=m['d']:
                a=abs(p[1]-m['x0']); go=a>.11 and a/max(.03,p[0]-m['t0'])>.55
                if m['d'] and go and m['last'] and m['last'][0] and t-m['last'][1]<.9: F.append('%.2f %.1f'%(t,a*18))
                if m['d']: m['last']=(go,t)
                m['d']=d; m['x0']=p[1]; m['t0']=p[0]
        p=(t,x,s)
    return F,top
if __name__=='__main__':
    import itertools
    D={}
    for f in sys.argv[1:]: D.update(json.load(open(S+f)))
    for kw in (dict(),dict(DWELL=.2),dict(DWELL=.3),dict(DWELL=.3,REST=1.5),dict(DWELL=.4)):
        tot=[]; moves=0
        for k,rows in D.items():
            for w in ('cheryl','zavier','clerk'):
                O=run([r for r in rows if r[0]==w],**kw); F,top=check(O); tot+=['%s %s %s'%(k,w,q) for q in F]
        print(kw,len(tot),tot[:8])
