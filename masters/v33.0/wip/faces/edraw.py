# edraw.py: an eye (or a face) drawn whole: skin, ball, the lids as the game's shader paints them, the lashes' cards; any shape, any side; twice as fine as asked and brought down
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S); sys.path.insert(0,S+'face')
import fdraw, lidatlas as LA; from fdraw import L; from PIL import Image
src=open(S+'face/lidatlas.py',encoding='utf-8').read(); i=src.index('def composite'); j=src.index("if __name__ == '__main__'",i); fn=src[i:j].replace('def composite(P8, D8, base, b):','def comp_pts(P8, D8, base, b, qx, qy):').replace('H, W = base.shape[:2]','pass').replace("    qx, qy = np.meshgrid((np.arange(W) + 0.5) / W, (np.arange(H) + 0.5) / H); rp = PH / TH","    rp = PH / TH"); exec(compile(fn,'comp','exec'),LA.__dict__); comp=LA.comp_pts
import types; LO=types.ModuleType('lidatlas_live'); LO.__file__='x'; so=open('/home/user/Encounters/tools/face/lidatlas.py',encoding='utf-8').read(); exec(compile(so[:so.index("if __name__ == '__main__'")],'lo','exec'),LO.__dict__); i=so.index('def composite'); j=so.index("if __name__ == '__main__'",i); fn=so[i:j].replace('def composite(P8, D8, base, b):','def comp_pts(P8, D8, base, b, qx, qy):').replace('H, W = base.shape[:2]','pass').replace("    qx, qy = np.meshgrid((np.arange(W) + 0.5) / W, (np.arange(H) + 0.5) / H); rp = PH / TH","    rp = PH / TH"); exec(compile(fn,'compo','exec'),LO.__dict__); compo=LO.comp_pts
class E:
    def __init__(s, rigdir, sheet):
        s.ride=np.asarray(Image.open(rigdir+'/lids-paint.png')).shape[0]<400      # (R165: a rig whose lashes ride the lid: its paint sheet has no painted ones)
        s.D=D=dict(np.load(rigdir+'/rig.npz',allow_pickle=True)); s.names=[str(m) for m in D['morphs']]; s.SC=float(D['sc']); s.T=np.asarray(Image.open(sheet).convert('RGB'),np.float32)/255; s.P8=np.asarray(Image.open(rigdir+'/lids-paint.png').convert('RGBA')); s.D8=np.asarray(Image.open(rigdir+'/lids-data.png').convert('RGBA')); p=D['f_pos'][:,:2]; q=D['f_uv1']; k=((q>0.02)&(q<0.98)).all(1); s.line=[np.polyfit(p[k,c],q[k,c],1) for c in (0,1)]; s.hb=D['b_pos'][:,1]>0.35; r=np.full(len(s.hb),-1); r[s.hb]=np.arange(s.hb.sum()); t=D['b_ix']; s.bt=r[t[s.hb[t].all(1)]]
    def crop(s, C, wx, wy, wz):                        # only what lies near
        D=s.D; s.pc={}
        for p,(pos,ix) in dict(f=('f_pos',D['f_ix']),b=('b_pos',None)).items():
            V=(D[pos] if p=='f' else D[pos][s.hb])*s.SC; t=ix if p=='f' else s.bt; d=np.abs(V-C); k=(d[:,0]<wx)&(d[:,1]<wy)&(V[:,2]>C[2]-wz); s.pc[p]=t[k[t].all(1)]
        return s
    def lidW(s, p, b):                                 # c_cast.js LIDVERT, line for line
        qx=np.polyval(s.line[0],p[:,0]); qy=np.polyval(s.line[1],p[:,1]); out=np.full(len(p),b)
        if b<0.004 or b>0.996: return out
        m=(qx>=0)&(qx<=1)&(qy>=0)&(qy<=1); D=s.D8.astype(np.float32)/255; h,w=D.shape[:2]; x=np.clip(qx[m]*w-.5,0,w-1); y=np.clip(qy[m]*h-.5,0,h-1); x0=x.astype(int); y0=y.astype(int); x1=np.minimum(x0+1,w-1); y1=np.minimum(y0+1,h-1); fx=(x-x0)[:,None]; fy=(y-y0)[:,None]; d=(D[y0,x0]*(1-fx)+D[y0,x1]*fx)*(1-fy)+(D[y1,x0]*(1-fx)+D[y1,x1]*fx)*fy
        ss=lambda a,c,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(c-a),0,1)); v=d[:,0]*4-1; e=0.00045/np.maximum(d[:,1]*0.016,0.0006); on=ss(0,0.08,b); end=ss(0.84,1.0,b); lid=np.maximum(ss(v-e,v+e,b)*on,end); over=b+(on-b)*ss(-0.35,0,v); t=ss(-0.02,0.02,v); q=over+(lid-over)*t; kc=ss(0.45,1.0,b); out[m]=kc+(q-kc)*ss(0.0030,0.0062,d[:,1]*0.016); return out
    def draw(s, k, yaw, pitch, C, hw, K, asp=0.8, mode='light', key=(0.35,0.45,0.85), amb=0.45, ss=2, lash=True, side=1.0):
        D=s.D; w=np.array([k.get(n,0.0) for n in s.names]); b=k.get('blink',0.0); K=K*ss; W,H=int(2*hw*K),int(2*hw*K*asp); Z=np.full(W*H,-1e9,np.float32); T=np.full(W*H,-1,np.int32); l0=np.zeros(W*H,np.float32); l1=l0.copy(); a,c=np.radians(yaw),np.radians(pitch); R=np.array([[1,0,0],[0,np.cos(c),-np.sin(c)],[0,np.sin(c),np.cos(c)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
        F=D['f_pos']+np.tensordot(D['f_m'],w,axes=([1],[0])); wl=None
        if s.ride and b>0: wl=s.lidW(F,b); F=F+D['f_m'][:,0]*(wl-b)[:,None]
        sets=[('f',F*s.SC,s.pc['f']),('b',D['b_pos'][s.hb]*s.SC,s.pc['b'])]; base=0; off={}
        for p,V,t in sets:
            Q=((V-C)@R.T*1000).astype(np.float32); t=np.ascontiguousarray(t,np.int32); L.ras(W,H,len(t),t,(Q[:,0]*K+W/2).astype(np.float32),(-Q[:,1]*K+H/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,T,l0,l1,base); off[p]=(base,len(t),t,V); base+=len(t)
        im=np.zeros((W*H,3),np.float32)+np.array([0.10,0.12,0.16],np.float32); kk=np.array(key,float); kk/=np.linalg.norm(kk)
        for p in 'fb':
            b0,n,t,V=off[p]; q=(T>=b0)&(T<b0+n)
            if not q.any(): continue
            tr=t[T[q]-b0]; A,B=l0[q][:,None],l1[q][:,None]; Cc=1-A-B; mix=lambda M:M[tr[:,0]]*A+M[tr[:,1]]*B+M[tr[:,2]]*Cc; uv=mix(D['f_uv'] if p=='f' else D['b_uv'][s.hb]); h_,w_=s.T.shape[:2]; fx=(uv[:,0]%1)*w_-.5; fy=(uv[:,1]%1)*h_-.5; x0=np.floor(fx).astype(int); y0=np.floor(fy).astype(int); ax=(fx-x0)[:,None]; ay=(fy-y0)[:,None]; g=lambda yy,xx:s.T[np.clip(yy,0,h_-1),np.clip(xx,0,w_-1)]; col=(g(y0,x0)*(1-ax)+g(y0,x0+1)*ax)*(1-ay)+(g(y0+1,x0)*(1-ax)+g(y0+1,x0+1)*ax)*ay
            if p=='f' and b>0.004:
                pl=mix(F)[:,:2]; qx=np.polyval(s.line[0],pl[:,0]); qy=np.polyval(s.line[1],pl[:,1]); m=(qx>0)&(qx<1)&(qy>0)&(qy<1)
                if m.any(): col[m]=(comp if s.ride else compo)(s.P8,s.D8,col[m],b,qx[m],qy[m])
            col=np.clip(col,0,1)**2.2
            if mode=='light':
                N=D['f_nor'] if p=='f' else D['b_nor'][s.hb]
                if p=='f' and 'f_mn' in D and b>0: N=N+D['f_mn']*(b if wl is None else s.lidW(D['f_pos'],b)[:,None])
                nn=mix(N)@R.T; nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9); kl=kk*np.array([side,1,1]); col=col*(amb+(1.6-amb)*np.clip(nn@kl,0,1))[:,None]
            im[q]=np.clip(col,0,1)**(1/2.2)
        im=im.reshape(H,W,3); Zi=Z.reshape(H,W)
        fade=1 if s.ride else 1-float(np.clip((b-0.04)/0.10,0,1))**2*(3-2*float(np.clip((b-0.04)/0.10,0,1)))
        if lash and 'l_pos' in D and fade>0.01:
            V=D['l_pos']+np.tensordot(D['l_m'],w,axes=([1],[0]))
            if s.ride: V=V+D['l_m'][:,4]*(4*b*(1-b)-w[4])
            Vl=V; V=V*s.SC; Dn=s.D8.astype(np.float32)/255; sst=lambda a,c,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(c-a),0,1)); Q=(V-C)@R.T*1000; X=Q[:,0]*K+W/2; Y=-Q[:,1]*K+H/2; z=Q[:,2]; t=D['l_ix']; uv=D['l_uv']; h_,w_=s.P8.shape[:2]; P=s.P8.astype(np.float32)/255
            for tt in t[np.argsort(z[t].mean(1))]:
                x,y=X[tt],Y[tt]; lo=[max(int(np.floor(x.min())),0),max(int(np.floor(y.min())),0)]; hi=[min(int(np.ceil(x.max()))+1,W),min(int(np.ceil(y.max()))+1,H)]
                if hi[0]<=lo[0] or hi[1]<=lo[1]: continue
                d=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])
                if abs(d)<1e-6: continue
                gx,gy=np.meshgrid(np.arange(lo[0],hi[0])+.5,np.arange(lo[1],hi[1])+.5); u=((gx-x[0])*(y[2]-y[0])-(x[2]-x[0])*(gy-y[0]))/d; v=((x[1]-x[0])*(gy-y[0])-(gx-x[0])*(y[1]-y[0]))/d; sl=(slice(lo[1],hi[1]),slice(lo[0],hi[0])); m=(u>=0)&(v>=0)&(u+v<=1)&(z[tt[0]]*(1-u-v)+z[tt[1]]*u+z[tt[2]]*v>Zi[sl]-0.05)
                if not m.any(): continue
                q=uv[tt[0]]*(1-u-v)[...,None]+uv[tt[1]]*u[...,None]+uv[tt[2]]*v[...,None]; xx=np.clip(q[...,0]*w_-.5,0,w_-1.001); yy=np.clip(q[...,1]*h_-.5,0,h_-1.001); a0=xx.astype(int); c0=yy.astype(int); ax=(xx-a0)[...,None]; ay=(yy-c0)[...,None]; tx=(P[c0,a0]*(1-ax)+P[c0,a0+1]*ax)*(1-ay)+(P[c0+1,a0]*(1-ax)+P[c0+1,a0+1]*ax)*ay; af=tx[...,3]; rg=tx[...,:3]
                if s.ride and b>0.02:                  # c_cast.js lashHook, line for line
                    pl=Vl[tt[0],:2]*(1-u-v)[...,None]+Vl[tt[1],:2]*u[...,None]+Vl[tt[2],:2]*v[...,None]; hh_,ww_=Dn.shape[:2]; xi=np.clip(np.polyval(s.line[0],pl[...,0])*ww_-.5,0,ww_-1.001); yi=np.clip(np.polyval(s.line[1],pl[...,1])*hh_-.5,0,hh_-1.001); i0=xi.astype(int); j0=yi.astype(int); fx=(xi-i0)[...,None]; fy=(yi-j0)[...,None]; dH=(Dn[j0,i0]*(1-fx)+Dn[j0,i0+1]*fx)*(1-fy)+(Dn[j0+1,i0]*(1-fx)+Dn[j0+1,i0+1]*fx)*fy; vH=dH[...,0]*4-1
                    oH=sst(b-0.02,b+0.05,vH)*(1-sst(0.95,1.15,vH))*sst(0,0.06,dH[...,2])*sst(0,0.06,1-dH[...,2])*sst(0.02,0.25,b); af=1-(1-af)**(1+0.6*oH); rg=rg*(1+oH[...,None]*(np.array([0.90,0.76,0.68])**(1/2.2)-1))
                al=(af*fade*m)[...,None]; im[sl]=im[sl]*(1-al)+rg*0.9*al
        return im.reshape(H//ss,ss,W//ss,ss,3).mean((1,3)) if ss>1 else im
if __name__=='__main__':                                # edraw.py <old rig dir> <new rig dir> <out> <who> <r|l> "<shape=v,..>|.." "<yaws>"  half width 20, 12 px a mm
    a=sys.argv; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%a[4]; sheet=R+('tex5.png' if a[4]=='zavier' else 'tex2.png'); lm=np.load(R+('lm3d-tall.npy' if a[4]=='zavier' else 'lm3d.npy')); rows=[]; iris,sg=((468,1),(473,-1))[a[5]=='l']; hw=float(a[8]) if len(a)>8 else 20; K=float(a[9]) if len(a)>9 else 12
    for sh in a[6].split('|'):
        k=dict((q.split('=')[0],float(q.split('=')[1])) for q in sh.split(',') if q)
        for rd in a[1:3]:
            if rd=='-': continue
            F=E(rd,sheet if len(a)<11 or rd==a[1] else a[10]); C=lm[iris]-np.array([0,F.SC,0])+np.array([0,0.002,0]); F.crop(C,0.085,0.026,0.045); rows.append(np.hstack([F.draw(k,sg*float(y),0,C,hw,K) for y in a[7].split(',')]))
    I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).save(S+a[3]); print(I.shape)
