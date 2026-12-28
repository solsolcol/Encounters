# against.py <name> <x inside> <y0> <y1> <dir: -1 outwards to the left, 1 to the right, 'u' upwards (then x inside is a y, y0 y1 are x)> <level> <none.png> <old.png> <now.png>
# where an outline stands, row by row, in the picture with no soft focus (the truth: the game's own smoothing) and in the same moment under it: how far it is off (points of the picture), how it steps from row to row, how many rows are off by more than half a point
import sys,cv2,numpy as np
name,x0,y0,y1,d,lev=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5],float(sys.argv[6])
def edge(f):
    g=cv2.imread(f).astype(float)@np.array([0.0722,0.7152,0.2126]); 
    if d=='u': g=g.T; s=-1
    else: s=int(d)
    E=[]
    for y in range(y0,y1):
        r=g[y]; j=x0; up=r[j]<lev
        while 0<j+s<len(r) and (r[j+s]<lev)==up: j+=s
        k=j+s; E.append(j+s*(lev-r[j])/(r[k]-r[j]) if 0<k<len(r)-1 else np.nan)
    return np.array(E)
T=edge(sys.argv[7]); d2=lambda E: np.abs(E[2:]-2*E[1:-1]+E[:-2])
print('%s, %d rows'%(name,len(T)))
y=np.arange(len(T))
for f in sys.argv[8:]:
    # the body has breathed on by a hair between the pictures: that much is smooth along the outline and is taken off; what is left is the steps
    E=edge(f); e=E-T; ok=np.abs(e-np.nanmedian(e))<1.6
    for _ in range(4):
        p=np.polyfit(y[ok],e[ok],2); q=e-np.polyval(p,y); ok=np.abs(q)<1.6
    q=q[ok]; print('   %-24s steps: %.2f of a point (worst %.2f), over a third of a point in %2.0f rows of 100   [%d rows read]'%(f.split('/')[-1][:-4],np.sqrt((q**2).mean()),np.abs(q).max(),100*(np.abs(q)>0.33).mean(),ok.sum()))
