# is the bump formula right? a ball of 80 mm (a forehead) with ridges of 0.5 mm raised along its own normal: the true normal by moving the surface, against n' = normalize(n - (G - (G.n)n)), G the ridge's slope read straight from in front
import numpy as np
R=80.0; h=lambda x,y: 0.5*np.sin(2*np.pi*y/7.0)*np.exp(-(x/25)**2)
def P(x,y): z=np.sqrt(R*R-x*x-y*y); p=np.stack([x,y,z],-1); return p, p/R
def disp(x,y): p,n=P(x,y); return p+n*h(x,y)[...,None]
x,y=np.meshgrid(np.linspace(-45,45,91),np.linspace(-45,45,91)); x,y=x.ravel(),y.ravel(); e=1e-3; t1=(disp(x+e,y)-disp(x-e,y)); t2=(disp(x,y+e)-disp(x,y-e)); T=np.cross(t1,t2); T/=np.linalg.norm(T,axis=1,keepdims=True)
_,n=P(x,y); G=np.stack([(h(x+e,y)-h(x-e,y))/2/e,(h(x,y+e)-h(x,y-e))/2/e,0*x],-1); N=n-(G-(G*n).sum(1,keepdims=True)*n); N/=np.linalg.norm(N,axis=1,keepdims=True); d=np.degrees(np.arccos(np.clip((N*T).sum(1),-1,1))); b=np.degrees(np.arccos(np.clip((n*T).sum(1),-1,1)))
print('ridges tip the normal up to %.1f degrees; the formula is off by %.2f at the median, %.2f at the 99th percentile, %.2f at worst'%(b.max(),np.median(d),np.percentile(d,99),d.max()))
