import numpy as np,sys
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
def load(k): return np.fromfile(O+k+'.p',np.float32).reshape(-1,3),np.fromfile(O+k+'.i',np.uint32).reshape(-1,3)
def hits(P,I,o,d,ax):
    # axis-aligned ray: the crossings along axis `ax` over the 2D point o (other two axes in order)
    a,b=[i for i in range(3) if i!=ax]; A,B,C=P[I[:,0]],P[I[:,1]],P[I[:,2]]; den=(B[:,b]-C[:,b])*(A[:,a]-C[:,a])+(C[:,a]-B[:,a])*(A[:,b]-C[:,b]); ok=np.abs(den)>1e-12; la=np.where(ok,((B[:,b]-C[:,b])*(o[0]-C[:,a])+(C[:,a]-B[:,a])*(o[1]-C[:,b]))/np.where(ok,den,1),-1); lb=np.where(ok,((C[:,b]-A[:,b])*(o[0]-C[:,a])+(A[:,a]-C[:,a])*(o[1]-C[:,b]))/np.where(ok,den,1),-1); lc=1-la-lb; m=(la>=0)&(lb>=0)&(lc>=0); return np.sort((la*A[:,ax]+lb*B[:,ax]+lc*C[:,ax])[m]).round(3)
P,I=load('w55tuk'); print('tuk: surfaces crossed going up, by x (nose -) and z')
for z in (0,.15,-.15):
    for x in (-.5,-.4,-.3,-.2,-.1,0,.05): print(' z',z,'x',x,hits(P,I,(x,z),1,1))
P,I=load('w55bus'); print('bus: the front board, x by (y,z)')
for y in (2.56,2.68,2.8):
    for z in (-.6,0,.6): print(y,z,hits(P,I,(y,z),0,0)[:2])
print('bus plate',[hits(P,I,(y,z),0,0)[:1] for y in (.56,.64) for z in (-.15,.15)])
print('--- plates')
for k,ys in (('e4sedanfar',((.40,.44,.48),(.74,.79,.84))),('e4suvfar',((.55,.60,.65),(1.06,1.11,1.16)))):
    P,I=load(k)
    for y in ys[0]: print(k,'front',y,[hits(P,I,(x,y),2,2)[:1].tolist() for x in (-.12,0,.12)])
    for y in ys[1]: print(k,'rear',y,[hits(P,I,(x,y),2,2)[-1:].tolist() for x in (-.12,0,.12)])
