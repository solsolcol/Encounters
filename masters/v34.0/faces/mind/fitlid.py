# fitlid.py: a blink as four numbers, fitted to the mean of the real ones (30 a second, averaged over the camera's own exposure)
import numpy as np
from scipy.optimize import minimize
real=np.array([1,.99,.91,.37,.22,.23,.29,.44,.63,.77,.83,.88,.91,.94,.95,.95,.96,.97,.97,.98]); fl=.21; y=np.clip((real-fl)/(1-fl),0,1); t=np.arange(len(y))/30.0
ez=lambda x: (lambda q: q**3*(q*(6*q-15)+10))(np.clip(x,0,1))
def shut(d,p):
    down,hold,up,mix,tau=p; a=np.where(d<down,ez(d/down),1.0); u=d-down-hold; b=np.where(u>0,mix*(1-ez(u/up))+(1-mix)*np.exp(-np.maximum(u,0)/tau),1.0); return np.where(d<0,0,np.minimum(a,b))
def curve(p,t0): s=np.linspace(-0.5/30,0.5/30,9); return np.mean([1-shut(t+q-t0,p) for q in s],0)
best=None
for d0 in (.05,.07,.09):
    for h0 in (.02,.06,.1):
        r=minimize(lambda v: ((curve(np.abs(v[:5]),v[5])-y)**2).sum()+(0 if .3<abs(v[3])<.98 else 1),[d0,h0,.16,.75,.12,.03],method='Nelder-Mead',options=dict(maxiter=6000,xatol=1e-5,fatol=1e-8))
        if best is None or r.fun<best.fun: best=r
p=np.abs(best.x[:5]); print('down %.3f s, shut %.3f, up %.3f, share that comes up at once %.2f, tail %.3f s; error %.4f'%(*p,np.sqrt(best.fun/len(y)))); print('real ',np.round(y,2)); print('fit  ',np.round(curve(p,best.x[5]),2))
d=np.linspace(0,1.2,1201); s=shut(d,p); print('under half open for',round((s>.5).sum()/1000,3),'s; to nine tenths open',round(d[np.where(s>.1)[0][-1]],3),'s'); g=lambda q: 1-np.array([shut(np.array([x]),q)[0] for x in np.arange(0,.6,1/30)])
