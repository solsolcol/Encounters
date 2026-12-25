# stairs.py <x0> <x1> <y0> <y1> <file> ... : along an outline (dark against light) in this piece of the picture, how far the edge steps from row to row beside a smooth line (points of the picture), and how dark the breath beside it is
import sys,cv2,numpy as np
x0,x1,y0,y1=map(int,sys.argv[1:5])
for f in sys.argv[5:]:
    g=cv2.imread(f).astype(float)@np.array([0.0722,0.7152,0.2126]); E=[]
    for y in range(y0,y1):
        r=g[y,x0:x1]; a,b=np.median(r[:8]),np.median(r[-8:]); m=(a+b)/2; s=np.sign(b-a); i=[j for j in range(len(r)-1) if s*(r[j]-m)<=0<s*(r[j+1]-m)]
        E.append(np.nan if not i else x0+i[-1]+(m-r[i[-1]])/(r[i[-1]+1]-r[i[-1]]))
    E=np.array(E); y=np.arange(len(E)); ok=~np.isnan(E); p=np.polyfit(y[ok],E[ok],4); e=E-np.polyval(p,y); d2=np.abs(E[2:]-2*E[1:-1]+E[:-2]); wide=[]
    for k,yy in enumerate(range(y0,y1)):
        if np.isnan(E[k]): continue
        r=g[yy,int(E[k])+2:int(E[k])+9]; b=np.median(g[yy,x1-8:x1]); wide.append((b-r).mean())
    print('%-34s off its own smooth line %.2f points; from row to row %.2f (worst %.2f); the breath beside it %.1f levels darker'%(f.split('/')[-1][:-4],np.nanstd(e),np.nanmean(d2),np.nanmax(d2),np.mean(wide)))
