# hard.py <name> <x inside> <y0> <y1> <-1|1 outwards> <level> <pictures: none old now ...>
# is an outline drawn hard, point by point, or smoothed as the game's own drawing smooths it? In each row, the point the outline runs through: how much of it is one side and how much the other (0 all one: hard; a slanting outline well drawn has a mixed point in most rows), and how the outline's place goes on from row to row (steps of a whole point against the slant's own)
import sys,cv2,numpy as np
name,x0,y0,y1,s,lev=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6]); print(name)
for f in sys.argv[7:]:
    g=cv2.imread(f).astype(float)@np.array([0.0722,0.7152,0.2126]); M=[]; E=[]
    for y in range(y0,y1):
        r=g[y]; j=x0; up=r[j]<lev
        while 0<j+s*7<len(r)-1 and (r[j+s]<lev)==up: j+=s
        if not 0<j+s*7<len(r)-1: M.append(np.nan); E.append(np.nan); continue
        F=np.mean([r[j-s*k] for k in (2,3,4)]); B=np.mean([r[j+s*k] for k in (3,4,5)]); 
        if abs(B-F)<14: M.append(np.nan); E.append(np.nan); continue
        q=np.clip([(r[j+s*k]-F)/(B-F) for k in (-1,0,1,2)],0,1); M.append(np.minimum(q,1-q).max()); E.append(sum(1-q))      # how far out the side of the body reaches, in points from two within
        E[-1]+=s*(j-x0)
    M,E=np.array(M),np.array(E); ok=~np.isnan(E); y=np.arange(len(E)); d=np.abs(E[2:]-2*E[1:-1]+E[:-2]); d=d[~np.isnan(d)&(d<4)]
    print('   %-24s a mixed point in %2.0f rows of 100 (how mixed %.2f); from row to row %.2f, a jump of over 0.7 in %2.0f of 100   [%d rows]'%(f.split('/')[-1][:-4],100*np.nanmean(M[ok]>0.15),np.nanmean(M[ok]),d.mean(),100*(d>0.7).mean(),ok.sum()))
