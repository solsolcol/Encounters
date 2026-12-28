# his brows let down into the skin and the shelf over each eye made one smooth lid: new places for the face piece's own points (mm)
import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head
from scipy.sparse import coo_matrix,diags,vstack as sv; from scipy.sparse.linalg import spsolve,splu; from scipy.spatial import cKDTree
LO={'R':[(-51.5,721.2),(-49,721.6),(-48,722.0),(-45.5,722.9),(-44,723.7),(-42,724.8),(-40,725.3),(-38,725.8),(-36,726.0),(-34,725.9),(-32,725.4),(-30,724.9),(-28,724.2),(-26,723.2),(-24,722.3),(-22,721.4),(-20,720.2)],
    'L':[(16.5,720.4),(18.5,721.3),(20,722),(22,723),(24,724.7),(26,725.7),(28,726.2),(30,726.3),(32,726.2),(34,725.9),(36,725.5),(38,724.9),(40,724.2),(42,723.6),(44,723.2),(46,722.6),(48,722.0)]}
UP={'R':[(-51.5,722.8),(-48,724.2),(-46.5,725.5),(-45,726.4),(-42,727.4),(-40,728),(-36,728.3),(-33,728.2),(-30,727.4),(-28,726.2),(-26,725),(-24,723.7),(-22,722.5),(-20,721)],
    'L':[(16.5,721.2),(18,722.5),(20,724.2),(22,725.6),(24,727),(26,728),(28,728.6),(30,728.8),(32,728.9),(34,728.6),(36,728.2),(38,727.7),(40.5,727.1),(43,726.0),(45,725.1),(47,723.8),(48.5,722.8)]}
ip=lambda L,x: np.interp(x,[p[0] for p in L],[p[1] for p in L])
sst=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
class Skin:
    def __init__(s,who='ryan'):
        h=s.h=Head(who); q=h.P['face']; s.V,s.N,s.U,s.T=q['pos'],q['nor'],q['uv'],q['ix'].astype(int); s.G=h.g('face_g0',3); k=np.round(s.V*200).astype(np.int64); g=np.round(s.G*127).astype(np.int64); K=np.concatenate([k,g],1); _,s.w=np.unique(K,axis=0,return_inverse=True); s.w=s.w.ravel(); s.n=s.w.max()+1
        s.P=np.zeros((s.n,3)); s.P[s.w]=s.V; t=s.w[s.T]; t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,2]!=t[:,0])]; s.t=t; e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(s.n,s.n)).tocsr(); A.data[:]=1; s.A=A; s.deg=np.asarray(A.sum(1)).ravel()
        cnt={}; ee=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1); u,c=np.unique(ee,axis=0,return_counts=True); s.rim=np.zeros(s.n,bool); s.rim[u[c==1].ravel()]=True      # (where the piece ends: never moved)
    def normals(s,P): f=np.cross(P[s.t[:,1]]-P[s.t[:,0]],P[s.t[:,2]]-P[s.t[:,0]]); n=np.zeros((s.n,3)); [np.add.at(n,s.t[:,j],f) for j in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
    def grow(s,seed,ok,block=None):
        m=seed.copy(); 
        while True:
            q=(s.A@m.astype(float)>0)&ok&~m
            if block is not None: q&=~block
            if not q.any(): return m
            m|=q
    def fill(s,P,M,order=2,cot=False):      # the places of M such that the surface runs on as smoothly as it can from what is round it
        i=np.where(M)[0]; W=s.A.tocoo(); d=np.maximum(np.linalg.norm(P[W.row]-P[W.col],axis=1),0.05) if cot else np.ones(len(W.row)); w=1/d; L=coo_matrix((w,(W.row,W.col)),(s.n,s.n)).tocsr(); L=diags(1/np.maximum(np.asarray(L.sum(1)).ravel(),1e-9))@L-diags(np.ones(s.n)); 
        Q=L if order==1 else L.T@L; Q=Q.tocsr(); a=Q[i][:,i].tocsc(); f=~M; b=-(Q[i][:,np.where(f)[0]]@P[f]); lu=splu(a); return np.stack([lu.solve(b[:,c]) for c in range(3)],1)
def lids(S,P):
    from scipy.interpolate import RBFInterpolator
    out=P.copy(); masks={}; S.lidf={}; S.ln=np.zeros((S.n,3)); S.lk=np.zeros(S.n)
    for e in 'RL':
        x,y,z=P.T; X0,X1=LO[e][0][0],LO[e][-1][0]; lo,up=ip(LO[e],x),ip(UP[e],x); inx=(x>X0)&(x<X1)
        box=(x>X0-3)&(x<X1+3)&(y>lo-4)&(y<up+7)&(z>50); i=np.where(box)[0]; tr=cKDTree(P[i][:,:2]); near=tr.query_ball_point(P[i][:,:2],0.35); top=np.array([z[i][q].max() for q in near]); vis=np.zeros(S.n,bool); vis[i]=z[i]>top-0.6
        wall=vis&(np.abs(y-lo)<0.30)&inx; band=box&inx&(y>lo-0.25)&(y<up+1.7); seed=vis&band&(y>lo+0.35); M=S.grow(seed,band,wall)&~wall; masks[e]=M
        # the lid's new surface: runs on from the skin over it to the strip's own lower edge
        ab=vis&(y>up+1.3)&(y<up+6.5); ed=vis&(np.abs(y-lo-0.35)<0.35)&inx; D=np.concatenate([np.where(ab)[0],np.where(ed)[0]]); w=np.r_[np.full(ab.sum(),0.05),np.full(ed.sum(),0.6)]
        rb=RBFInterpolator(P[D][:,:2]/10,z[D],kernel='thin_plate_spline',smoothing=w*0.02,neighbors=None); S.lidf[e]=rb
        # whatever shows between the lid's edge and the skin over it is lid, whichever way it was reached
        from draw import raster
        for _ in range(4):
            i=np.where(M)[0]; Q=out.copy(); Q[i,2]=rb(P[i][:,:2]/10)-0.12*(~vis[i]); v=Q[S.w]; T=S.T; kk=(v[T][:,:,2].max(1)>50)&(v[T][:,:,0].max(1)>X0)&(v[T][:,:,0].min(1)<X1)&(v[T][:,:,1].max(1)>lo.min() if False else v[T][:,:,1].max(1)>715)&(v[T][:,:,1].min(1)<734); t=T[kk]; Z,I,_B=raster(v,t,14,X0,X1,716,733); sh=np.unique(S.w[t[np.unique(I[I>=0])]]); add=np.zeros(S.n,bool); add[sh]=True; add&=~M&(x>X0+0.6)&(x<X1-0.6)&(y>lo+0.45)&(y<up+1.0)
            if not add.any(): break
            M|=add; vis[add]=True; print(e,'more that shows:',add.sum())
        masks[e]=M
        i=np.where(M)[0]; f=rb(P[i][:,:2]/10); hid=~vis[i]; k=np.clip(np.minimum(x[i]-X0,X1-x[i])/2.0,0,1); k=k*k*(3-2*k); k*=1-sst(up[i]+0.9,up[i]+1.7,y[i]); nz=f-0.12*hid; out[i,2]=z[i]*(1-k)+nz*k; h=0.15; fx=(rb((P[i][:,:2]+[h,0])/10)-rb((P[i][:,:2]-[h,0])/10))/(2*h); fy=(rb((P[i][:,:2]+[0,h])/10)-rb((P[i][:,:2]-[0,h])/10))/(2*h); nn=np.stack([-fx,-fy,np.ones(len(i))],1); S.ln[i]=nn/np.linalg.norm(nn,axis=1,keepdims=True); S.lk[i]=k
        print(e,'lid points',M.sum(),'hidden',hid.sum(),'wall',wall.sum(),'front ones moved %.2f to %.2f mm'%((nz-z[i])[~hid].min(),(nz-z[i])[~hid].max()))
    return out,masks
def brows(S,P,keep=0.22):
    out=P.copy(); masks={}
    B={'R':([(-66,733.6),(-61.6,733.4),(-51.2,735.6),(-43.8,736.4),(-30.5,734.9),(-21.6,732.0),(-15,732.4),(-11,734.5)],[(-66,741.5),(-58.6,745.6),(-51.2,748.1),(-40.1,749.2),(-29,748.4),(-20,744.6),(-15,741.6),(-11,738.5)]),
       'L':([(7,736.5),(11.5,734.2),(20.8,736.6),(34.1,737.8),(44.5,738.5),(50.4,737.8),(56.3,735.5),(61.5,734.5)],[(7,739.5),(11.9,743.2),(17.8,747.3),(28.2,749.5),(37.8,749.9),(47.4,748.0),(54.1,744.8),(61.5,738.5)])}
    for e,(lo,up) in B.items():
        x,y,z=P.T; X0,X1=lo[0][0],lo[-1][0]; m=(x>X0)&(x<X1)&(y>ip(lo,x))&(y<ip(up,x))&(z>30); M=m; masks[e]=M; new=S.fill(out,M); i=np.where(M)[0]; rel=out[i]-new
        # a little of the body the brow had, softly
        old=out.copy(); r=np.zeros((S.n,3)); r[i]=rel; Aw=diags(1/S.deg)@S.A
        for _ in range(12): r=0.5*r+0.5*(Aw@r); r[~M]=0
        out[i]=new+keep*r[i]; print(e,'brow points',M.sum(),'stood out by up to %.2f mm, now %.2f'%(np.linalg.norm(rel,axis=1).max(),np.linalg.norm(keep*r[i],axis=1).max()))
    return out,masks
if __name__=='__main__':
    S=Skin(); print('welded',S.n,'rim',S.rim.sum()); P,ML=lids(S,S.P); P,MB=brows(S,P); np.savez('hair/shape.npz',P=P,ML=ML['R']|ML['L'],MB=MB['R']|MB['L'],w=S.w)
    from draw import raster,shade; n0,n1=S.normals(S.P),S.normals(P); rows=[]
    for (x0,x1,y0,y1) in ((-66,-8,708,752),(6,64,708,752)):
        r=[]
        for Q,n in ((S.P,n0),(P,n1)):
            V=Q[S.w]; N=n[S.w]; T=S.T; k=(V[T][:,:,2].max(1)>30)&(V[T][:,:,1].max(1)>y0-3)&(V[T][:,:,1].min(1)<y1+3); t=T[k]; Z,I,B=raster(V,t,16,x0,x1,y0,y1); r+= [shade(N,t,I,B),shade(N,t,I,B,S=S.h.sheet,U=S.U)]
        rows.append(np.hstack([r[0],r[2]])); rows.append(np.hstack([r[1],r[3]]))
    cv2.imwrite('pic/shape.png',np.vstack(rows)); print(np.vstack(rows).shape)
