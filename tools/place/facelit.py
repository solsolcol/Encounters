#!/usr/bin/env python3
"""facelit.py <folder his> <folder new> <chapter ..> · THE LIGHT ON EVERY FACE, HELD AGAINST HIS, ten pictures a second (31 Dec 2026, Chad's R355 and R386: a man's face stood dark as a stranger's in one film and glowed white in another; the level of a whole picture says neither). From the small drawings of tools/gpu/lv.sh, which note where the heads are: the middle of each head large enough to be read, his and the new one.
   Said: film, who, from when to when, how many times as bright as in his (the middle of the face), when it is under .6 or over 1.7 for half a second or more, or burnt (over .62 of white where his is under .45)."""
import sys, os, json, glob, numpy as np
H,N,CH=sys.argv[1],sys.argv[2],sys.argv[3:]; W=np.array([.2126,.7152,.0722]); L=np.arange(256)/255.; L=np.where(L<=.04045,L/12.92,((L+.055)/1.055)**2.4)
for c in CH:
    out=[]
    for jf in sorted(glob.glob(f'{N}/{c}/*.json')):
        n=os.path.basename(jf)[:-5]; J=json.load(open(jf)); fa,fb=f'{H}/{c}/{n}.rgb',f'{N}/{c}/{n}.rgb'; ha=f'{H}/{c}/{n}.json'
        if not J.get('at') or 'lit' not in J or not os.path.exists(fa) or not os.path.getsize(fa) or n.startswith(('phase_','play_')): continue
        JH=json.load(open(ha)) if os.path.exists(ha) else {}; w,h=J['small']; S=w*h*3; A,B=np.memmap(fa,np.uint8,'r'),np.memmap(fb,np.uint8,'r'); M=min(len(A),len(B))//S; run=[]
        def heads(j):
            if not j or not j.get('who'): return []
            o=np.array(j['cam'],float); f=np.array(j['look'],float); f/=np.linalg.norm(f)+1e-9; r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r)+1e-9; u=np.cross(r,f); t=np.tan(np.radians(j['fov'])/2); R=[]
            for q in j['who']:
                d=np.array(q,float)-o; z=d@f
                if z<.2: continue
                x,y,s=w/2+(d@r)/(z*t)*h/2,h/2-(d@u)/(z*t)*h/2,.115/(z*t)*h/2
                if s>9 and s*.5<x<w-s*.5 and h*.13<y<h*.86: R.append((x,y,s))
            return R
        for i in range(0,min(M,len(J['at']))):
            a=np.array(A[i*S:(i+1)*S]).reshape(h,w,3); b=np.array(B[i*S:(i+1)*S]).reshape(h,w,3)
            for x,y,s in heads(J['lit'][i]):
                x0,x1,y0,y1=int(max(0,x-.55*s)),int(min(w,x+.55*s)),int(max(0,y-.45*s)),int(min(h,y+.75*s))
                if x1-x0<5 or y1-y0<5: continue
                p,q=L[a[y0:y1,x0:x1]]@W,L[b[y0:y1,x0:x1]]@W; u,v=float(np.percentile(p,65)),float(np.percentile(q,65))
                if u<.004 and v<.004: continue
                run.append((J['at'][i],round(x/w,1),(v+.004)/(u+.004),u,v))
        for t,x,k,u,v in run:
            if .6<=k<=1.7 and not (v>.62 and u<.45): continue
            q=next((o for o in out if o[0]==n and abs(o[3]-x)<.25 and t-o[2]<.35 and (o[4]>1)==(k>1)),None)
            if q: q[2]=t; q[3]=x; q[5].append(k); q[6].append(u); q[7].append(v)
            else: out.append([n,t,t,x,k,[k],[u],[v]])
    out=[o for o in out if o[2]-o[1]>=.45]; print('FACELIT',c,len(out),'stretches')
    for o in sorted(out,key=lambda o:-abs(np.log(np.median(o[5])))*(o[2]-o[1])**.5)[:26]: print('  %-22s %6.1f to %6.1f s  at %.1f  %.2f of his  (his %.3f, now %.3f)'%(o[0].replace('-phone',''),o[1],o[2],o[3],np.median(o[5]),np.median(o[6]),np.median(o[7])))
