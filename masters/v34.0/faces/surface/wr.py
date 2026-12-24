# wr.py · A FACE WITH ITS WRINKLES AND ITS BLOOD, drawn without a browser by the shader's own arithmetic (every read one a phone would make: the two sheets through their mip levels, the normal bent in the pixel).
# The body, the head, the lids, the lashes and the mouth are tools/face/facedraw.py's; the light is the game's own, worked out from one of its pictures (fitlight.py).
import sys, json, numpy as np; sys.path.insert(0,'/home/user/Encounters/tools/face'); import facedraw as FD, lidatlas as LA; from PIL import Image
W='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'; smo=FD.smo; RA,RB=1.8,1.2
def mips(a):
    a=a.astype(np.float32); L=[a]
    while min(a.shape[:2])>8: a=(a[0::2,0::2]+a[1::2,0::2]+a[0::2,1::2]+a[1::2,1::2])/4; L.append(a)
    return L
def bil(a,u,v):                                          # one read: u, v 0..1, v down
    h,w=a.shape[:2]; x=np.clip(u*w-.5,0,w-1.001); y=np.clip(v*h-.5,0,h-1.001); i=x.astype(int); j=y.astype(int); fx=(x-i)[:,None]; fy=(y-j)[:,None]; return (a[j,i]*(1-fx)+a[j,i+1]*fx)*(1-fy)+(a[j+1,i]*(1-fx)+a[j+1,i+1]*fx)*fy
def tri(L,u,v,lod):                                      # ... as the phone blends two mip levels
    lod=float(np.clip(lod,0,len(L)-1.001)); i=int(lod); f=lod-i; return bil(L[i],u,v)*(1-f)+(bil(L[i+1],u,v)*f if f>1e-3 else 0)
def aces(c):
    c=c*1.42/0.6; A=np.array([[0.59719,0.35458,0.04823],[0.07600,0.90834,0.01566],[0.02840,0.13383,0.83777]]); B=np.array([[1.60475,-0.53108,-0.07367],[-0.10208,1.10813,-0.00605],[-0.00327,-0.07276,1.07602]]); c=c@A.T; c=(c*(c+0.0245786)-0.000090537)/(c*(0.983729*c+0.4329510)+0.238081); return np.clip(c@B.T,0,1)
nz=lambda v:np.array(v,float)/np.linalg.norm(v)
class Face:
    def __init__(s,who,light,cav=0.24):
        s.H=FD.Head(W+who); s.sheet=mips(np.asarray(Image.open(W+who+'_sheet.png')).astype(np.float32)/255); s.M=json.load(open(W+who+'_sheet.json')); s.paint=mips(s.H.T.astype(np.float32)/255); s.L=json.load(open(W+light)); s.cav=cav; s.bend=1.0; s.skin=s.skinmask()
    def skinmask(s):                                     # one number a point: 1 on the skin, falling to 0 over the last 16 mm before the face piece's own border (the head beyond it is another piece) and on the balls of the eyes
        from scipy.spatial import cKDTree
        q=s.H.P['face']; P=q['pos']*s.H.SC*1000; ix=q['ix']; key=np.round(P/0.02).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); t=inv[ix]; e=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1); u,c=np.unique(e,axis=0,return_counts=True); bd=np.unique(u[c==1]); first=np.zeros(inv.max()+1,int); first[inv]=np.arange(len(inv)); B=P[first[bd]]; o=np.array(s.M['o'])*1000; d2=(P[:,:2]-o)@np.array([s.M['ex'],s.M['ey']]).T; bo=(B[:,:2]-o)@np.array([s.M['ex'],s.M['ey']]).T
        B=B[~((np.abs(bo[:,0])<38)&(bo[:,1]<8)&(bo[:,1]>-95))]; d=cKDTree(B).query(P)[0]; m=smo(2,16,d)          # (the holes of the mouth and the eyes are not the border)
        look=np.abs(q['m'][:,s.H.names.index('lookX'),0]); ball=look>look.max()*0.12; m[ball]=0; return m
    def iris(s):
        q=s.H.P['face']; P=q['pos']*s.H.SC*1000; m=np.abs(q['m'][:,s.H.names.index('lookX'),0]); t=m>m.max()*0.92; mid=P[t][:,0].mean(); return [P[t&((P[:,0]-mid)*sd>0)].mean(0) for sd in (-1,1)]
    def light(s,lin,n):
        p=np.array(s.L['p']); sd=s.L['side']; fd,kd=nz([0.55*sd,0.12,1]),nz([0.75*sd,0.55,1]); wr=np.clip((n@fd+0.42)/1.42,0,1); wf=wr*(0.4+0.6*wr); wk=np.clip(n@kd,0,1)
        if getattr(s,'soft',None) is not None:                                  # a shadow's edge gone soft and red, as light goes round under skin: three wraps for the one (the taxi's own numbers: c_cast.js cabSkin)
            w=np.array(s.soft); W3=np.clip(((n@kd)[:,None]+w)/(1+w),0,1); w2=0.42+(w-w.mean()); F3=np.clip(((n@fd)[:,None]+w2)/(1+w2),0,1); return lin*np.clip(np.abs(p[:3])+np.outer(n[:,1],p[3:6])+F3*(0.4+0.6*F3)*np.abs(p[6:9])+W3*np.abs(p[9:12])*float(wk.mean()/max(W3.mean(),1e-6)),0,None)
        return lin*np.clip(np.abs(p[:3])+np.outer(n[:,1],p[3:6])+np.outer(wf,np.abs(p[6:9]))+np.outer(wk,np.abs(p[9:12])),0,None)
    def screen(s,c):
        p=s.L['p']; d=np.clip(aces(np.clip(c,0,None)),1e-6,1); d=np.where(d>0.0031308,1.055*d**(1/2.4)-0.055,12.92*d); m=d@[0.2126,0.7152,0.0722]; return np.clip(m[:,None]+(d-m[:,None])*p[12],0,1)**p[13]
    # w: forehead (left inner/outer, right inner/outer) f, between the brows g, folds n (left, right), eyes e (left, right), chin c; blood: press, flush, frown; `look` 0 the shapes only
    def draw(s,k,w,yaw=0,pitch=0,K=4.0,cx=0,cy=-30,wmm=170,hmm=190,wr=True,blood=True,lash=True,bg=(0.13,0.11,0.08)):
        H=s.H; b=float(k.get('blink',0)); Wd,Hd=int(round(wmm*K)),int(round(hmm*K)); a,c=np.radians(yaw),np.radians(pitch); Rm=np.array([[1,0,0],[0,np.cos(c),-np.sin(c)],[0,np.sin(c),np.cos(c)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
        o=np.array(s.M['o']+[0.06]); Z=np.full(Wd*Hd,-1e9,np.float32); T=np.full(Wd*Hd,-1,np.int32); l0=np.zeros(Wd*Hd,np.float32); l1=l0.copy(); base=0; off={}
        for p in ('face','body','mouth'):
            V,N=H.posed(k,p); t=H.P[p]['ix']; Q=((V-o)@Rm.T*1000).astype(np.float32); near=(np.abs(Q[:,0]-cx)<wmm*.6+8)&(np.abs(Q[:,1]-cy)<hmm*.6+8); t=np.ascontiguousarray(t[near[t].any(1)]); FD.L_.ras(Wd,Hd,len(t),t,((Q[:,0]-cx)*K+Wd/2).astype(np.float32),(-(Q[:,1]-cy)*K+Hd/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,T,l0,l1,base); off[p]=(base,t,V,N,Q); base+=len(t)
        im=np.zeros((Wd*Hd,3),np.float32)+np.array(bg,np.float32); s.npx=0
        for p in ('face','body','mouth'):
            b0,t,V,N,Q=off[p]; q=np.flatnonzero((T>=b0)&(T<b0+len(t))); 
            if not len(q): continue
            tr=t[T[q]-b0]; A,B=l0[q][:,None],l1[q][:,None]; C=1-A-B; mix=lambda M_:M_[tr[:,0]]*A+M_[tr[:,1]]*B+M_[tr[:,2]]*C
            if p=='mouth': col=np.clip(mix(H.P[p]['col'])*0.46,0,1); e=np.cross(Q[tr[:,1]]-Q[tr[:,0]],Q[tr[:,2]]-Q[tr[:,0]]); n=e/np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-9); n=np.where(n[:,2:3]<0,-n,n); im[q]=s.screen(s.light(col,n)*0.8); continue
            uv=mix(H.P[p]['uv']); col=tri(s.paint,uv[:,0]%1,uv[:,1]%1,np.log2(max(2.33/K,1e-3)))
            if p=='face' and b>0.004 and H.lids and H.ride:
                qx,qy=H.place(mix(V/H.SC)); m=(qx>0)&(qx<1)&(qy>0)&(qy<1)
                if m.any(): col[m]=LA.compose(H.P8,H.D8,(col[m]*255 if col.max()<=1.001 and False else col[m]),b,np.clip(qx[m],.002,.998),np.clip(qy[m],.004,.996))
            col=np.clip(col,0,1); lin=np.where(col>0.04045,((col+0.055)/1.055)**2.4,col/12.92); n=mix(N)@Rm.T; n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
            if p=='face' and (wr or blood):
                s.npx=len(q); r=mix(H.P['face']['pos'])*H.SC; d=(r[:,:2]-np.array(s.M['o']))*1000; ex,ey=np.array(s.M['ex']),np.array(s.M['ey']); X,Y=d@ex,d@ey; x0,x1,y0,y1=s.M['rect']; u,v=(X-x0)/(x1-x0),(y1-Y)/(y1-y0); ins=(u>0)&(u<1)&(v>0)&(v<1)&(r[:,2]>s.H.P['face']['pos'][:,2].max()*H.SC-0.09); L=s.M['L']; kk=s.M['k']; tx,ty=(x1-x0)/512,(y1-y0)/512; lod=np.log2(max(0.5*(1/tx+1/ty)/K,1e-3))
                S0=tri(s.sheet,u,v,lod); du,dv=1.0/512*max(1,2**lod),1.0/512*max(1,2**lod); Sx=tri(s.sheet,u+du,v,lod); Sy=tri(s.sheet,u,v-dv,lod)                         # three reads of one sheet
                # ---- which muscle a place answers to: by where it lies, no mask read
                rt=smo(-3*kk,3*kk,X); f=w.get('f',(0,0,0,0)); out=smo(9*kk,24*kk,np.abs(X)); wA=(f[0]*(1-out)+f[1]*out)*(1-rt)+(f[2]*(1-out)+f[3]*out)*rt; ym=L['129'][1]*0.4; fold=w.get('n',(0,0)); wN=fold[0]*(1-rt)+fold[1]*rt; low=(1-smo(16*kk,20*kk,np.abs(X)))*(1-smo(L['13'][1]-9*kk,L['13'][1]-4*kk,Y)); up=smo(ym-4*kk,ym+4*kk,Y); wA=wA*up+(1-up)*(wN*(1-low)+w.get('c',0)*low)
                e=w.get('e',(0,0)); eye=smo(17*kk,21*kk,np.abs(X))*(1-smo(L['9'][1]*0.30,L['9'][1]*0.75,Y))+smo(34*kk,38*kk,np.abs(X)); eye=np.clip(eye,0,1); wB=w.get('g',0)*(1-eye)+(e[0]*(1-rt)+e[1]*rt)*eye; wA=np.where(ins,wA,0); wB=np.where(ins,wB,0)
                h=lambda S:((S[:,0]*255-128)/127*RA)*wA+((S[:,1]*255-128)/127*RB)*wB; h0,hx,hy=h(S0),h(Sx),h(Sy)
                if wr:
                    gx,gy=(hx-h0)/(du*(x1-x0)),(hy-h0)/(dv*(y1-y0)); G=np.outer(gx,np.append(ex,0))+np.outer(gy,np.append(ey,0)); G=G@Rm.T; n=n-s.bend*(G-(G*n).sum(1,keepdims=True)*n); n/=np.linalg.norm(n,axis=1,keepdims=True)      # the slope laid in the skin's own plane
                    cv=1-np.exp(-np.clip(-h0-0.03,0,None)*2.0); lin=lin*(1-s.cav*cv[:,None]*np.array([0.82,1.0,1.06]))                                                    # the furrow's own shade, a little warmer as shade in skin is
                if blood:
                    pr=w.get('press',0); fl=w.get('flush',0); fr=w.get('frown',0); C0=(S0[:,2]*255-128)/127; lipz=np.clip(-C0,0,1); fz=smo(L['9'][1]*0.2,L['9'][1]*0.6,Y); bl=np.where(ins,-lipz*pr*1.9+np.clip(C0,0,1)*(fl*(1-fz)+(fr+fl*0.5)*fz)+w.get('all',0)*mix(s.skin[:,None])[:,0],0); lin=lin*np.exp(-bl[:,None]*np.array([0.0175,0.15,0.115]))
            add=0
            if p=='face' and (w.get('wet') or w.get('red') or w.get('pupil')):                                  # THE EYE: all of it by where a place lies in the eye (the lids' own sheet, read already for the lids: no read more)
                rp=mix(H.P['face']['pos']); qx,qy=H.place(rp); m=(qx>0)&(qx<1)&(qy>0)&(qy<1); vv,hh,uu=H.num(np.clip(qx,.002,.998),np.clip(qy,.004,.996)); hmm=np.maximum(hh*1000,1.0)*H.SC; dl=(1-vv)*hmm; du_=vv*hmm; ends=smo(0.07,0.20,uu)*smo(0.07,0.20,1-uu); ino=m&(vv>0)&(vv<1.0)&(hh>0.002); lu=lin@[0.2126,0.7152,0.0722]
                if w.get('pupil'):
                    ir=s.iris(); c=rp*H.SC*1000; d=np.min([np.linalg.norm(c-q_,axis=1) for q_ in ir],axis=0); k_=smo(-0.35,0.35,w['pupil']-d)*(d>0.9); lin=lin*(1-k_[:,None])+k_[:,None]*0.012
                if w.get('red'): rd=w['red']; white=smo(0.10,0.22,lu)*ino*smo(0.0030,0.0055,hh)*smo(0.03,0.09,uu)*smo(0.03,0.09,1-uu); rim=m*ends*(hh>0.0035)*(np.exp(-(np.maximum(-dl,0)/1.5)**2)*(dl<0)*(dl>-6)+0.7*np.exp(-(np.maximum(-du_,0)/1.6)**2)*(du_<0)*(du_>-6)); b_=rd*(1.5*white+1.7*rim); lin=lin*np.exp(-b_[:,None]*np.array([0.0175,0.15,0.115]))
                if w.get('wet'): wt=w['wet']; wd=0.12+0.13*wt; ln=np.exp(-((dl-0.16-0.10*wt)/wd)**2)*(dl>-0.2)*(vv>0.4)*(hh>0.0035)*ends*m*(0.62+0.38*np.sin(uu*19+1.0)*np.sin(uu*7.3)); wl=np.clip((n@nz([0.55*s.L['side'],0.35,1])),0,1); add=(ln*wt*(0.015+0.11*wl))[:,None]*np.array([1.0,0.95,0.88]); lin=lin*(1-0.25*wt*(ln[:,None]))
            im[q]=s.screen(s.light(lin,n)+add*np.array([1,1,1.]))
        im=np.ascontiguousarray(im.astype(np.float32))
        if lash and 'lid' in H.P and H.lids:
            V,_=H.posed(k,'lid'); Q=((V-o)@Rm.T*1000).astype(np.float32); t=H.P['lid']['ix']; ov=np.zeros(len(V),np.float32); t=np.ascontiguousarray(t[np.argsort(Q[t][:,:,2].mean(1),kind='stable')]); P=np.ascontiguousarray(H.P8.astype(np.float32)/255); FD.L_.blend(Wd,Hd,len(t),t,((Q[:,0]-cx)*K+Wd/2).astype(np.float32),(-(Q[:,1]-cy)*K+Hd/2).astype(np.float32),np.ascontiguousarray(Q[:,2]),Z,np.ascontiguousarray(H.P['lid']['uv'].astype(np.float32)),ov,P,P.shape[1],P.shape[0],im)
        return np.clip(im.reshape(Hd,Wd,3),0,1)
def save(path,*rows,gap=6):
    R=[]; 
    for r in rows: h=max(i.shape[0] for i in r); R.append(np.concatenate(sum([[np.pad(i,((0,h-i.shape[0]),(0,0),(0,0))),np.full((h,gap,3),0.02,np.float32)] for i in r],[])[:-1],1))
    w=max(r.shape[1] for r in R); out=np.concatenate(sum([[np.pad(r,((0,0),(0,w-r.shape[1]),(0,0))),np.full((gap,w,3),0.02,np.float32)] for r in R],[])[:-1],0); Image.fromarray((out*255+.5).astype(np.uint8)).save(path); print(path.split('/')[-1],out.shape[1],'x',out.shape[0])
