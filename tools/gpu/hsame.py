# hsame.py <folder A> <folder B> [all] : THE SAME PICTURES? pixel by pixel, and bone by bone where hsame.mjs left the bones (H-SPEED, 24 Dec 2026). Any two folders of the same names (hsame.mjs's, sweep.mjs's, one inside another). Exit 1 when one differs.
# A pixel counts from LEVEL levels of 255 on (0: every bit, as both tools' pictures hold), a picture from CELLS such pixels on. `all` tells the ones that do not differ as well.
import sys,os,json,cv2,numpy as np,concurrent.futures as cf
A,B=sys.argv[1:3]; EVERY=len(sys.argv)>3; LEVEL=int(os.environ.get('LEVEL','0')); CELLS=int(os.environ.get('CELLS','1')); BONE=float(os.environ.get('BONE','1e-6'))
names=lambda d: {os.path.relpath(os.path.join(r,f[:-4]),d) for r,_,F in os.walk(d) for f in F if f.endswith('.png')}
load=lambda d: json.load(open(os.path.join(d,'meta.json'))) if os.path.exists(os.path.join(d,'meta.json')) else {}
ma,mb=load(A),load(B); N=sorted(names(A)&names(B)); only=[(d,sorted(x-y)) for d,x,y in (('A',names(A),names(B)),('B',names(B),names(A))) if x-y]
def one(n):
    a,b=[cv2.imread(os.path.join(d,n+'.png')) for d in (A,B)]
    if a is None or b is None or a.shape!=b.shape: return n,True,'another size, or not a picture'
    d=np.abs(a.astype(np.int16)-b.astype(np.int16)).max(2); u=[m[n].get('bars') for m in (ma,mb) if n in m]
    if len(u)==2 and all(u): h=d.shape[0]; d[:int(h*min(x[0] for x in u))]=0; d[int(np.ceil(h*max(x[1] for x in u))):]=0      # (what lies under the film's two black bars is never seen, and the game does not always draw it)
    q=d>LEVEL; k=int(q.sum()); w=''; bones=False
    if k: ys,xs=np.nonzero(q); w='%7d pixels differ of %d, by up to %d levels, across %d-%d%%, down %d-%d%%'%(k,d.size,int(d.max()),100*xs.min()//d.shape[1],100*xs.max()//d.shape[1],100*ys.min()//d.shape[0],100*ys.max()//d.shape[0])
    f=[os.path.join(e,n+'.bones') for e in (A,B)]
    if all(map(os.path.exists,f)):
        x,y=[np.fromfile(g,'<f4') for g in f]; m=-1 if x.size!=y.size else float(np.abs(x-y).max()) if x.size else 0.0; bones=m<0 or m>BONE      # (a millionth of a metre: under it is how a sum was rounded)
        if bones: w+=(' · ' if w else '')+('other bones: %d, they were %d'%(y.size//16,x.size//16) if m<0 else 'a bone %.2g off'%m)
    if n in ma and n in mb:
        c=float(np.abs(np.array(ma[n]['cam'])-np.array(mb[n]['cam'])).max()); bones=bones or c>BONE
        if c>BONE: w+=' · the lens %.2g off'%c
        if ma[n]['calls']!=mb[n]['calls']: w+=' · drawn in %d calls, it was %d'%(mb[n]['calls'],ma[n]['calls'])
    return n,k>=CELLS or bones,w
with cf.ThreadPoolExecutor(8) as ex: R=list(ex.map(one,N))
for n,bad,w in R:
    if bad or EVERY: print(('DIFFERS ' if bad else 'same    ')+n.ljust(34),w)
for d,L in only: print('only in '+(A if d=='A' else B)+':',' '.join(L[:30]))
bad=sum(1 for r in R if r[1]); print('THE SAME: %d pictures'%len(N) if not bad and not only and N else '%d OF %d PICTURES DIFFER%s'%(bad,len(N),'' if not only else ', and the two folders do not hold the same ones')); sys.exit(1 if bad or only or not N else 0)
