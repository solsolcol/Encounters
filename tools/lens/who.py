#!/usr/bin/env python3
"""who.py <his.json> <new.json> [--all] · IS EVERYBODY WHERE HE PUT THEM? (31 Dec 2026, Chad's R386.) Both from `WHO=1 BONES=0 ENC_DIST=<build> node tools/lens/walk.mjs <chapter> <out.json>`: six times a second, where everyone's hips, head, hands and feet are. Said, film by film, as spans of time:
   APART   someone the picture shows stands elsewhere in it (the head's place, a twelfth of the picture's width or more aside), and by how many metres
   POSE    the hips are a hand's breadth or more higher or lower: sitting where he has them stand, kneeling where they sit
   TURNED  the body faces 40 degrees or more another way
   GONE / NEW   somebody seen in his and in nobody's place in the new one, or the other way about
   IN THE LENS  the lens stands inside a body (within 22 cm of the line from hips to head, or 14 cm of a thigh), in the new one, and whether in his as well"""
import sys, json, math, numpy as np
A,B=(json.load(open(p)) for p in sys.argv[1:3]); ASP=390/844; ALL='--all' in sys.argv; bad=0
def lens(rows,i): r=rows[min(i*5,len(rows)-1)]; m=np.array(r[2],float).reshape(4,4).T; return m[:3,3],m[:3,:3],math.tan(math.radians(r[1])/2)
def see(L,p):
    o,R,t=L; q=R.T@(np.array(p,float)-o); d=-q[2]
    return (q[0]/(max(d,1e-3)*t*ASP),q[1]/(max(d,1e-3)*t),d)
def shown(L,w):
    out=False
    for j in (2,1):
        if w[j]:
            x,y,d=see(L,w[j])
            if d>.12 and abs(x)<1 and abs(y)<.79: out=True
    return out
def seg(o,a,b): a,b=np.array(a,float),np.array(b,float); u=b-a; k=max(0,min(1,float((o-a)@u/max(1e-6,u@u)))); return float(np.linalg.norm(o-a-u*k))
def inside(L,w):
    o=L[0]; d=seg(o,w[1],w[2]); 
    if d<.22: return d
    for f in (5,6):
        if w[f]:
            knee=[(w[1][k]+w[f][k])/2 for k in range(3)]; e=seg(o,w[1],knee)
            if e<.14: return e
    return None
def face(w):
    if not (w[3] and w[4]): return None
    h=np.array(w[1]); 
    return None
def spans(L,gap=.75):
    out=[]
    for t,v,x in L:
        if out and t-out[-1][1]<=gap: q=out[-1]; q[1]=t; q[2]=max(q[2],v) if v is not None else q[2]; q[3]=x if v is not None and v>=q[2] else q[3]
        else: out.append([t,t,v if v is not None else 0,x])
    return out
for f in A['films']:
    a,b=A['films'][f],B['films'].get(f)
    if not b or not a.get('who') or not b.get('who'): print(f,'not in both'); continue
    n=min(len(a['who']),len(b['who'])); K={'APART':{},'POSE':{},'GONE':{},'NEW':{},'IN THE LENS':{}}
    for i in range(n):
        t,P=a['who'][i]; t2,Q=b['who'][i]
        if abs(t-t2)>.2:
            j=min(range(len(b['who'])),key=lambda k:abs(b['who'][k][0]-t)); t2,Q=b['who'][j]
        L=lens(a['rows'],i); used=set(); pairs=[]
        C=sorted((np.linalg.norm(np.array(p[2],float)-np.array(q[2],float))+.6*np.linalg.norm(np.array(p[1],float)-np.array(q[1],float)),x,y) for x,p in enumerate(P) for y,q in enumerate(Q)); ux=set()
        for d,x,y in C:
            if x in ux or y in used or d>2.4: continue
            ux.add(x); used.add(y); pairs.append((x,y))
        for x,y in pairs:
            p,q=P[x],Q[y]; sp,sq=shown(L,p),shown(L,q)
            if not (sp or sq): continue
            hp,hq=see(L,p[2]),see(L,q[2]); nm=q[0]; ds=math.hypot((hp[0]-hq[0])/2,(hp[1]-hq[1])/2/ASP*1.0) if min(hp[2],hq[2])>.1 else 1; dm=float(np.linalg.norm(np.array(p[2])-np.array(q[2]))); hd=abs(p[1][1]-q[1][1]); key='%s near %.1f %.1f'%(nm,round(p[1][0]*2)/2,round(p[1][2]*2)/2)
            if ds>.085 and dm>.07: K['APART'].setdefault(nm,[]).append((t,ds,'%.2f m, %.0f %% of the picture'%(dm,ds*100)))
            if hd>.10: K['POSE'].setdefault(nm,[]).append((t,hd,'hips %.2f, his %.2f'%(q[1][1],p[1][1])))
        for x,p in enumerate(P):
            if x not in ux and shown(L,p): K['GONE'].setdefault(p[0],[]).append((t,1,'at %s'%p[1]))
        for y,q in enumerate(Q):
            if y not in used and shown(L,q): K['NEW'].setdefault(q[0],[]).append((t,1,'at %s'%q[1]))
        for q in Q:
            e=inside(L,q)
            if e is not None: h=min([inside(L,p) or 9 for p in P] or [9]); K['IN THE LENS'].setdefault(q[0],[]).append((t,1-e,'%.2f m from it%s'%(e,' (in his too)' if h<9 else ', not in his')))
    say=[]
    for k in K:
        for nm,L9 in K[k].items():
            for s in spans(L9):
                if s[1]-s[0]<.3 and k in ('APART','POSE') and not ALL: continue
                say.append((k,nm,s))
    if say:
        bad+=len(say); print(f+':'); 
        for k,nm,s in sorted(say,key=lambda q:q[2][0]): print('   %-12s %-22s %6.1f to %6.1f s   %s'%(k,str(nm)[:22],s[0],s[1],s[3]))
print('WHO',A.get('ch'),bad,'things')
