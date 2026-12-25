"""contact.py <worn.py's folder> [every n-th moment] [phone|desk] · IS IT IN HIM ANYWHERE? His whole posed body (283,628 points) against every point of the worn bag, moment by moment: the true distance to the nearest triangle of his closed skin (contact.c; a reading deeper than 20 mm is a far surface seen from its other side and counts as none), and how many
pixels of a strap the film's own lens finds behind his coat by less than 25 mm. BONES=<a recording made by poses.js, 997 moments> reads the whole walk; without it, the 96 moments of poses.json"""
import sys,os,json,subprocess; import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,HERE); import worn; from worn import *
def wr(n,P,ji,jw,T,c,q):
    np.array([len(P),len(T)],np.int32).tofile(H+n+'.h'); P.astype(np.float32).tofile(H+n+'.p'); ji.astype(np.int32).tofile(H+n+'.j'); jw.astype(np.float32).tofile(H+n+'.w'); T.astype(np.int32).tofile(H+n+'.t'); np.asarray(c).astype(np.int32).tofile(H+n+'.c'); np.asarray(q).astype(np.float32).tofile(H+n+'.q')
def pack():
    C=Coat(); b0=C.B; nm=b0.names; leg=np.array([('Leg' in n) or ('Foot' in n) or ('Toe' in n) for n in nm]); lw=(leg[b0.ji]*b0.jw).sum(1); cl=np.where(C.hw>0.5,2,np.where(C.aw>0.5,1,np.where(lw>0.5,3,0)))      # 0 coat, 1 arm, 2 head and hair, 3 legs
    b1=Body('p55zavh',1); hd=np.array([n in ('Head','head_end','headfront') for n in nm]); h1=(hd[b1.ji]*b1.jw).sum(1); wr('body',np.r_[b0.P,b1.P],np.r_[b0.ji,b1.ji],np.r_[b0.jw,b1.jw],np.r_[b0.I,b1.I+len(b0.P)],np.r_[cl,np.where(h1>0.5,2,0)],np.zeros(len(b0.P)+len(b1.P)))
    D=json.load(open(os.environ.get('BONES') or HERE+'poses.json')); at=np.array(D['at']); m=np.array(D['m']).reshape(len(at),len(D['bones']),12); W=np.zeros((len(m),len(D['bones']),4,4)); W[:,:,3,3]=1
    for a in range(4):
        for b in range(3): W[:,:,b,a]=m[:,:,a*3+b]
    S=np.zeros((len(at),len(nm),12),np.float32)
    for i in range(len(at)): S[i]=np.einsum('nij,njk->nik',pose(C,D['bones'],W[i]),b0.ibm)[:,:3,:].reshape(len(nm),12)
    np.array([len(at),len(nm)],np.int32).tofile(H+'mats.h'); S.tofile(H+'mats.m'); np.array(D['cam'],np.float32).tofile(H+'mats.cam'); np.array(D['grp'],np.float32).tofile(H+'mats.grp'); at.astype(np.float32).tofile(H+'mats.at')
    Z=dict(np.load(H+'bound.npz')); st=Z['st']; sq=np.zeros(len(st)); sq[np.r_[np.where(st==-1)[0],np.where(st==1)[0]]]=Z['sq']; u=np.zeros(len(st),bool); u[Z['I']]=True; f=np.where(u&(st!=0))[0][0]; st=st.copy(); st[~u]=st[f]; sq[~u]=sq[f]; [Z[k].__setitem__(~u,Z[k][f]) for k in ('R','ji','jw')];      # (points no triangle uses are nowhere)
    wr('bag',Z['R'],Z['ji'],Z['jw'],Z['I'],np.where(st==-1,1,np.where(st==1,2,0)),sq)
def read(f):
    F=[];S=[]
    for l in open(f).read().split('\n'):
        p=l.split()
        if not p: continue
        if p[0]=='F': F.append([float(p[1])]+[float(p[i]) for i in (3,4,6,7,12,13,15,17,19,23)])
        else: S.append([[float(x) for x in q.split('/')] for q in p[1:]])
    F=np.array(F); S=np.array(S).reshape(len(F),2,36,4); t=F[:,0]; S[...,:3]=np.where(abs(S[...,:3])>8.5,np.nan,S[...,:3]); print(len(F),'moments, %.1f to %.1f s'%(t[0],t[-1]))
    for n,c in (('the bag against his coat',1),('the bag against an arm',3),('his hair against it',5)): v=np.where((F[:,c]>8.5)|(F[:,c]<-0.02),np.nan,F[:,c]); k=np.nanargmin(v); print('%-26s deepest %+.1f mm at %.2f s, middle %+.1f mm'%(n,v[k]*1e3,t[k],np.nanmedian(v)*1e3))
    k=F[:,9].argmax(); print('a strap seen behind his coat: at the most %d of %d pixels, at %.2f s; %.1f on average'%(F[k,9],F[k,8],t[k],F[:,9].mean()))
    for a,n in ((0,'his left strap'),(1,'his right strap')):
        print(n)
        for b in range(35):
            c=S[:,a,b]
            if np.isnan(c[:,0]).all(): continue
            i=np.nanargmin(c[:,0]); print('  %2d cm along: underside %+.1f mm (deepest %+.1f at %.1f s), outside %+.1f mm; seen behind the coat %.1f pixels, at the most %d at %.1f s'%(b*2,np.nanmedian(c[:,0])*1e3,c[i,0]*1e3,t[i],np.nanmedian(c[:,1])*1e3,c[:,3].mean(),c[:,3].max(),t[c[:,3].argmax()]))
if __name__=='__main__':
    pack(); step=sys.argv[2] if len(sys.argv)>2 else '1'; subprocess.run([H+'contact',H,step,'1' if 'desk' in sys.argv else '0','38.7','1e9',H+'contact.txt'],check=True); warnings.filterwarnings('ignore'); read(H+'contact.txt')
