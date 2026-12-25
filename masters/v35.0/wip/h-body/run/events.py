# events.py <ev.json> : where in the films somebody shifts their weight, nods while another speaks, or steps after a look, and how they are then seen (the head's share of the picture, from which side)
import json,sys,numpy as np
from collections import defaultdict
D=json.load(open(sys.argv[1]))['bodies']
from scipy.ndimage import gaussian_filter1d as gf
for film,B in D.items():
    for who,R in B['who'].items():
        R=[r for r in R if r[-1] and r[-1][0]=='C']; 
        if len(R)<60: continue
        t=np.array([r[0] for r in R]); seg=[r[1] for r in R]; cur=[r[2] for r in R]; key=[r[3] for r in R]; gp=np.array([r[4] for r in R]); head=np.array([r[8] if r[8] else [0,0,0] for r in R],float); fL=np.array([r[13] for r in R]); fR=np.array([r[14] for r in R]); ch=np.array([r[15] for r in R]); se=[r[-1][1] for r in R]
        share=np.array([s[2] if s and 0.02<s[0]<0.98 and 0.02<s[1]<0.98 else 0 for s in se]); ry=np.radians(gp[:,3]); side=np.stack([np.cos(ry),-np.sin(ry)],1); mid=(fL+fR)/2; lat=((ch[:,[0,2]]-mid[:,[0,2]])*side).sum(1); still=np.hypot(np.gradient(gp[:,0]),np.gradient(gp[:,2]))<0.002; stand=np.array([c not in ('Quick_Walk','Walk_Even','Walk_Flee','Walk_Hurry') and not c.startswith('Chair') and 'Sit' not in c for c in cur])
        L=gf(lat,6); ev=[]
        i=0; n=len(t)
        while i<n-90:
            j=i+75
            if t[j]-t[i]<3.2 and still[i:j].all() and stand[i:j].all() and abs(L[j]-L[i])>2.0 and share[i:j].min()>0.05: ev.append(('weight',t[i],abs(L[j]-L[i]),share[i:j].mean())); i=j
            else: i+=5
        P=head[:,1]-gf(head[:,1],22); i=8
        while i<n-12:
            if P[i]==P[max(0,i-8):i+9].max() and P[i]-min(P[max(0,i-9)],P[min(n-1,i+9)])>2.2 and not key[i] and share[i]>0.05: ev.append(('nod',t[i],P[i]-min(P[max(0,i-9)],P[min(n-1,i+9)]),share[i])); i+=15
            else: i+=1
        for nm,f in (('foot L',fL),('foot R',fR)):
            v=np.hypot(np.gradient(f[:,0]),np.gradient(f[:,2])); i=0
            while i<n-2:
                if v[i]>0.35 and still[max(0,i-10):i+10].all() and stand[i] and share[i]>0.04:
                    k=i
                    while k<n-1 and v[k]>0.1: k+=1
                    d=np.hypot(f[k,0]-f[i,0],f[k,2]-f[i,2]); 
                    if d>2: ev.append((nm,t[i],d,share[i]))
                    i=k+30
                else: i+=1
        ev.sort(key=lambda e:e[1]); print(film,who,' '.join('%s@%.1f(%.1f,%d%%)'%(a,b,c,100*s) for a,b,c,s in ev))
