"""edges.py <worn.py's folder> [every n-th moment] [-v] · DO BOTH ITS EDGES LIE ON HIM? (R243: from the front one strap stood off his shoulder on its edge and the other was a slab: the middle of a band can lie on him while both its edges stand in the air.)
At every centimetre of each strap, at each moment: the gap under its INNER edge (the side of his neck) and its OUTER edge; how far its face leans from the coat's own under it; and its cross-section: thick in the middle, its edges, and no gutter down it"""
import sys,os,subprocess; import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__))+'/'; sys.path.insert(0,HERE); import worn; from worn import *; import contact
def read():
    a=np.fromfile(H+'edges.h',np.int32); nf,ns=a[:2]; sv=a[2:2+ns]; fr=a[2+ns:]; o=np.fromfile(H+'edges.o',np.float32).reshape(nf,ns,11).astype(np.float64); return sv,fr,o
def params():
    """each strap point's place on the model's own strap (along, across as a share of its half width, through) and how far along his"""
    Z=dict(np.load(H+'bound.npz')); n0=int(Z['n0']); q=np.full(len(Z['st']),np.nan); q[np.r_[np.where(Z['st']==-1)[0],np.where(Z['st']==1)[0]]]=Z['sq']; q=q[:n0]; [Z.__setitem__(k,Z[k][:n0]) for k in ('st','R','ji','jw')]; Z['I']=Z['I'][(Z['I']<n0).all(1)]      # (its webbing and buckles are flat pieces of ours: contact.py reads them)
    _,P=bag(); s=np.full(len(P),np.nan); x=s.copy(); v=s.copy()
    for ms in (1,-1):
        i,ss,u,vv,LL=param(P,ms); e=np.arange(0,LL+0.004,0.004); lo=np.array([np.nanmin(u[np.abs(ss-a)<0.006]) if (np.abs(ss-a)<0.006).any() else np.nan for a in e]); hi=np.array([np.nanmax(u[np.abs(ss-a)<0.006]) if (np.abs(ss-a)<0.006).any() else np.nan for a in e]); L=np.interp(ss,e,lo); R=np.interp(ss,e,hi); s[i]=ss; x[i]=(u-(L+R)/2)/((R-L)/2); v[i]=vv
    return Z,s,x,v,q
def rows(o,sv,x,q,st,side,step=0.01,upto=0.44):
    """per moment and centimetre: the inner edge's gap, the outer's, the middle's (mm, the strap's lowest place there), the lean (degrees), thickness of the middle, the height of its top over the coat at the inner edge, the middle, the outer edge, and whether the coat under it is his sleeve"""
    m=st[sv]==side; O=o[:,m]; X=x[sv][m]; Q=q[sv][m]; n=int(upto/step); R=np.full((len(O),n,9),np.nan)
    # which side of the strap is his neck's: the one nearer his middle over the shoulder
    k=(Q>0.13)&(Q<0.33); 
    if np.abs(O[:,k&(X>0.6),0]).mean()<np.abs(O[:,k&(X<-0.6),0]).mean(): X=-X      # (after this -1 is the inner edge, 1 the outer)
    for b in range(n):
        g=(Q>=b*step)&(Q<(b+1)*step); g=g if g.sum()>12 else np.abs(Q-(b+.5)*step)<step*0.9; i,c,e=g&(X<-0.78),g&(np.abs(X)<0.35),g&(X>0.78)
        if not (i.any() and c.any() and e.any()): continue
        d=O[:,:,3]*1e3; R[:,b,0]=d[:,i].min(1); R[:,b,1]=d[:,e].min(1); R[:,b,2]=d[:,c].min(1); up=O[:,:,8:11]; nn=O[:,:,4:7]
        a=O[:,g&(X>0.5),:3].mean(1)-O[:,g&(X<-0.5),:3].mean(1); a/=np.linalg.norm(a,axis=1,keepdims=True); N=nn[:,g].mean(1); N/=np.linalg.norm(N,axis=1,keepdims=True); R[:,b,3]=np.degrees(np.arcsin(np.clip((a*N).sum(1),-1,1)))      # (above nought: its outer edge stands higher off the coat than its inner)
        R[:,b,4]=d[:,c].max(1)-d[:,c].min(1); R[:,b,5]=d[:,g&(X<-0.45)&(X>-0.75)].max(1) if (g&(X<-0.45)&(X>-0.75)).any() else np.nan; R[:,b,6]=d[:,c].max(1); R[:,b,7]=d[:,g&(X>0.45)&(X<0.75)].max(1) if (g&(X>0.45)&(X<0.75)).any() else np.nan; R[:,b,8]=O[:,g,7].mean(1)
    return R
def table(R,at,name,upto=0.43):
    print(name+'\n   cm | inner edge: middle, worst (when) | outer edge: middle, worst (when) | lean: middle, worst | thick | top at inner third / middle / outer third | on his sleeve')
    for b in range(int(upto*100)):
        r=R[:,b]
        if np.isnan(r[:,0]).all(): continue
        i=np.nanargmax(r[:,0]); e=np.nanargmax(r[:,1]); l=np.nanargmax(np.abs(r[:,3])); print('  %3d | %+5.1f %+5.1f (%.1f) | %+5.1f %+5.1f (%.1f) | %+4.0f %+4.0f | %4.1f | %4.1f %4.1f %4.1f | %3d%%'%(b,np.nanmedian(r[:,0]),r[i,0],at[i],np.nanmedian(r[:,1]),r[e,1],at[e],np.nanmedian(r[:,3]),r[l,3],np.nanmedian(r[:,4]),np.nanmedian(r[:,5]),np.nanmedian(r[:,6]),np.nanmedian(r[:,7]),100*np.nanmean(r[:,8])))
def verdict(R,name,lo=0.07,hi=0.43,crest=(0.12,0.20)):      # (its first 6 cm span from the bag's seam to its first touch on his back; from 12 to 20 cm it lies over the top of his shoulder)
    b=np.arange(R.shape[1])*0.01; g=(b>=lo)&(b<hi); top=(b>=crest[0])&(b<crest[1]); E=np.nanmax(R[:,:,:2],2); lim=np.where(top,8.0,5.0); a=E[:,g]; ok=np.isfinite(a); bad=(a>lim[g])&ok; le=np.abs(R[:,g,3]); gut=np.nanmin(R[:,g][:,:,[5,7]],2)-R[:,g,6]
    print('%-16s an edge over its limit (5 mm; 8 at the top of the shoulder) in %.1f%% of all readings, the worst %.1f mm; lean over 15 degrees in %.1f%%, the worst %.0f; a gutter (its middle more than 1 mm under both sides) in %.1f%%; an edge more than 6 mm into the coat in %.1f%%'%(name,100*bad.sum()/ok.sum(),np.nanmax(a),100*np.nanmean(le>15),np.nanmax(le),100*np.nanmean(gut>1.0),100*np.nanmean(np.nanmin(R[:,g,:2],2)<-6))); return bad
def shown(o,fr):
    """which moments the film's own lens has him in its picture at all (a wide screen's, the larger of the two)"""
    c=np.fromfile(H+'mats.cam',np.float32).reshape(-1,7)[fr]; g=np.fromfile(H+'mats.grp',np.float32).reshape(-1,5)[fr]; k,s=np.cos(g[:,3])[:,None],np.sin(g[:,3])[:,None]; x,y,z=o[:,:,0],o[:,:,1],o[:,:,2]; P=np.stack([k*x+s*z+g[:,0:1],y+g[:,1:2],-s*x+k*z+g[:,2:3]],2)-c[:,None,:3]; f=norm(c[:,3:6].astype(float)); r=norm(np.stack([-f[:,2],0*f[:,0],f[:,0]],1)); u=np.cross(r,f); d=np.einsum('nij,nj->ni',P,f); t=np.tan(np.radians(c[:,6:7])/2)*np.maximum(d,1e-3)
    return ((d>0.05)&(np.abs(np.einsum('nij,nj->ni',P,r))<t*1.78)&(np.abs(np.einsum('nij,nj->ni',P,u))<t)).mean(1)>0.05
if __name__=='__main__':
    warnings.filterwarnings('ignore'); step=sys.argv[2] if len(sys.argv)>2 and sys.argv[2].isdigit() else '1'; contact.pack(); subprocess.run([H+'edges',H,step],check=True); sv,fr,o=read(); Z,s,x,v,q=params(); k=sv<len(q); sv,o=sv[k],o[:,k]; at=np.fromfile(H+'mats.at',np.float32)[fr]; S=shown(o,fr)
    for sd,n in ((1,'HIS LEFT STRAP'),(-1,'HIS RIGHT STRAP')): R=rows(o,sv,x,q,Z['st'],-1 if sd==1 else 1); ('-v' in sys.argv) and table(R,at,n); verdict(R,n); verdict(R[S],n.replace('HIS','his').lower()+', in the %d moments of %d the film shows him:'%(S.sum(),len(S)))
