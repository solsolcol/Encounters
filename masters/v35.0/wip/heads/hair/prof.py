import sys,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from shape import *; from draw import raster
S=Skin(); V=S.P[S.w]; T=S.T
for e,(x0,x1) in (('R',(-54,-16)),('L',(12,52))):
    k=(V[T][:,:,2].max(1)>45)&(V[T][:,:,1].max(1)>712)&(V[T][:,:,1].min(1)<740); K=10; Z,I,B=raster(V,T[k],K,x0,x1,714,738)
    for x in (range(-50,-18,4) if e=='R' else range(18,50,4)):
        c=int((x-x0)*K); z=Z[:,c]; ys=[738-(r+.5)/K for r in range(len(z))]; print(e,x,'lo %.1f up %.1f:'%(ip(LO[e],x),ip(UP[e],x)),' '.join('%d:%.1f'%(round(y),z[r]) for r,y in enumerate(ys) if abs(y-round(y))<0.06 and y>715))
