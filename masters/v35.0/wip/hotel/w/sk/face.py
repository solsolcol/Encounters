import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/sk')
from smk import *
D=(0.95,-73.6)
def face_old(q,n,a,b,r,g,wide):
    zx=q[2]+(n-.5)*.16*g; zy=q[1]+(a-.5)*.17+(b-.5)*.05; s=abs(zx)/g; k=np.where(zx>0,1.18,.90); ov=np.hypot(zx/(.285*g),(zy-1.29)/(.50+.05*r))
    ey=np.exp(-sq((s-.118)/(.062*k))-sq((zy-1.485+.42*(s-.118)*g)/(.056*k))); my=1.135-.13*r; mh=.055+.215*r; mo=np.exp(-np.hypot(zx/((.070+.036*r)*g),(zy-my)/mh)**3.2*.9)
    L=.34+.62*np.exp(-sq((s-.178)/.060)-sq((zy-1.375)/.070))+.50*np.exp(-sq((s-.10)/.085)-sq((zy-1.585)/.036))+.55*np.exp(-sq(zx/(.021*g))-sq((zy-1.405)/.085))+.45*np.exp(-sq(zx/(.100*g))-sq((zy-my+mh+.055)/.045))
    return L*(1-ss(.50,1.02,ov))*(1-.99*ss(.10,.62,ey))*(1-.99*ss(.12,.60,mo))*(.45+1.1*n)
def relief(P):
    # the face as a relief, lit from under and one side by the smoke's own dim red: two evaluations of its height
    def H(zx,zy,r,g):
        s=abs(zx)/g; k=np.where(zx>0,1.12,.94); jw=mix(.205,.275,ss(.86,1.32,zy)); ov=np.hypot(zx/(jw*g),(zy-1.30)/(.52+.07*r))
        ey=np.exp(-(sq((s-.108)/(P['ew']*k))+sq((zy-1.470+P['sl']*(s-.108)*g)/(P['eh']*k)))**1.5); my=1.120-.15*r; mh=.045+P['mh']*r; mv=np.clip((zy-my)/mh,-1.2,1.2)
        mo=np.exp(-np.hypot(zx/((.062+P['mw']*r)*g*(1-.22*mv)),(zy-my)/mh)**3.0*.9)
        no=np.exp(-sq(zx/(.030*g))-sq((zy-1.375)/.075)); br=np.exp(-sq((s-.095)/.095)-sq((zy-1.575-.10*(s-.095))/.050)); ch=np.exp(-sq((s-.165)/.060)-sq((zy-1.365)/.070)); cn=np.exp(-sq(zx/(.085*g))-sq((zy-my+mh+.075)/.050))
        return .60*np.sqrt(np.maximum(0,1-np.minimum(1,ov*ov)))-.36*ey-.50*mo+.20*no+.15*br+.13*ch+.13*cn,ey,mo,ov
    def f(q,n,a,b,r,g,wide,c=None):
        zx=q[2]+(n-.5)*P['wx']*g; zy=q[1]+(a-.5)*P['wy']+(b-.5)*.07; h,ey,mo,ov=H(zx,zy,r,g); h2,_,_,_=H(zx+P['lx']*g,zy+P['ly'],r,g)
        lit=np.clip(P['am']+P['K']*(h-h2),0,1.5); w=ss(P['w0'],P['w1'],.55*b+.45*c)
        return lit*(1-ss(.55,1.0,ov+(n-.5)*.4))*(1-.97*ss(.10,.70,ey))*(1-.99*ss(.10,.60,mo))*(P['n0']+P['n1']*n)*(P['wf']+(1-P['wf'])*w)
    return f
def face_new(P):
    def f(q,n,a,b,r,g,wide,c=None):
        # hollows, not features: two sockets, a mouth that opens too far, a dim uneven red between them that the smoke eats
        zx=q[2]+(n-.5)*P['wx']*g; zy=q[1]+(a-.5)*P['wy']+(b-.5)*.07; s=abs(zx)/g; k=np.where(zx>0,1.16,.92); ov=np.hypot(zx/(.275*g),(zy-1.29)/(.50+.06*r))
        ey=np.exp(-(sq((s-.112)/(P['ew']*k))+sq((zy-1.475+P['sl']*(s-.112)*g)/(P['eh']*k)))**1.4); my=1.125-.14*r; mh=.050+P['mh']*r; mo=np.exp(-np.hypot(zx/((.066+P['mw']*r)*g*(1-.25*np.clip((zy-my)/mh,-1,1))),(zy-my)/mh)**3.0*.9)
        no=np.exp(-sq(zx/(.026*g+.06*np.clip(1.375-zy,0,.05)))-sq((zy-1.335)/.036))
        L=P['b0']+P['ch']*np.exp(-sq((s-.175)/.085)-sq((zy-1.36)/.090))+P['br']*np.exp(-sq((s-.095)/.10)-sq((zy-1.60)/.055))+P['cn']*np.exp(-sq(zx/(.11*g))-sq((zy-my+mh+.06)/.055))
        w=ss(P['w0'],P['w1'],.55*b+.45*c)
        return L*(1-ss(.42,1.0,ov+(n-.5)*.5))*(1-.99*ss(.08,.55,ey))*(1-.99*ss(.10,.55,mo))*(1-P['no']*no)*(P['n0']+P['n1']*n)*(P['wf']+(1-P['wf'])*w)
    return f
def body(q,r,T,wide,uFc,face,edge):
    lo,hi=edge; qx,qy,qz=q; s=(qx*mix(1,.34,r),qy*mix(.80,.92,r),qz); v=(T*mix(.10,1.7,r),-T*mix(.40,.10,r),T*.06)
    h=qy/1.95; wx=np.sin(qy*2.3+T*1.25)*.075*ss(0,.6,qy); wz=np.cos(qy*1.9-T*1.05)*.075*ss(0,.6,qy)
    f0=np.minimum(1-np.hypot(qx-wx,qz-wz)/((.16+.27*np.sin(np.pi*np.clip(.10+h*.86,0,1)))*wide),(1.04-h)*2.6)
    u=np.clip(qx/1.9,0,1); e=np.clip((.34-qx)/.34,0,1); o=np.sqrt(np.maximum(1e-3,1-e*e))
    f1=np.minimum(1-np.hypot((qy-mix(1.0,1.14,u))/mix(1.0,.44,u),(qz+np.sin(qx*2.4-T*5)*.08*u)/(mix(.46,.20,u)*wide))/o,(1-u)*1.8)
    f=mix(f0,f1,r)
    a=n3(s[0]*.42+v[0]*.42,s[1]*.42+v[1]*.42,s[2]*.42+v[2]*.42); b=n3(s[2]*.95+v[2]*.90+a*.45,s[0]*.95+v[0]*.90+a*.45,s[1]*.95+v[1]*.90+a*.45); c=n3(s[1]*2.3+v[1]*1.9+b*.35,s[2]*2.3+v[2]*1.9+b*.35,s[0]*2.3+v[0]*1.9+b*.35); n=a*.44+b*.32+c*.24
    d=ss(.06,.52,f+(n-.5)*mix(1.9,2.4,r))
    g=mix(1,wide,.85); fr=0
    if uFc>0:
        try: L=face(q,n,a,b,r,g,wide,c)
        except TypeError: L=face(q,n,a,b,r,g,wide)
        fr=L*ss(.75,.15,qx)*uFc
    m=n3(s[1]*.60+v[1]*.7+a*.5,s[0]*.60+v[0]*.7+a*.5,s[2]*.60+v[2]*.7+a*.5); hot=(1-abs(2*m-1))**3*ss(.20,.95,f+(a-.5)*.8)*(1-.92*uFc)
    if edge is not None and SOFT:
        ex=np.minimum(np.minimum(np.minimum(qx-lo[0],hi[0]-qx),np.minimum(qz-lo[2],hi[2]-qz)),hi[1]-qy); d=d*ss(0,.20,ex)
    return d,hot,fr
SOFT=True
def draw(t,face,W=195,H=330,at_look=None,fov=64,steps=28,T0=4.17,force=4.35,hit=4.77,eye=None,floor=True):
    eye=eye or (-0.15,1.60,D[1]+1.1+.17); smo=lambda x:x*x*(3-2*x); c01=lambda x:min(1,max(0,x))
    P0=(D[0]+1.1,D[1]-.15); P1=(D[0]-.1,D[1]+.05); P2=(eye[0]+.05,eye[2]+.1-.17); P3=(eye[0],eye[2]+1.4)
    t0=T0+.05; t1=force+.12
    if t<t1: u=smo(c01((t-t0)/(t1-t0))); at=(P0[0]+(P1[0]-P0[0])*u,P0[1]+(P1[1]-P0[1])*u); k=.6+.4*u; sw=1
    elif t<hit: u=c01((t-t1)/(hit-t1)); e=u*u; at=(P1[0]+(P2[0]-P1[0])*e,P1[1]+(P2[1]-P1[1])*e); k=1; sw=1+.9*e
    else: u=c01((t-hit)/.28); at=(P2[0]+(P3[0]-P2[0])*u,P2[1]+(P3[1]-P2[1])*u); k=1-u; sw=1.9
    look=at_look or (D[0]+.25,1.30,D[1]-.35)
    rd=rays(eye,look,fov,W,H); F=np.array(look)-np.array(eye); fh=np.hypot(F[0],F[2]); dx=eye[0]-at[0]; dz=eye[2]-at[1]; d=np.hypot(dx,dz) or 1e-4; q=c01((d-.35)/.6)
    dx=dx/d*q-F[0]/fh*(1-q); dz=dz/d*q-F[2]/fh*(1-q); l=np.hypot(dx,dz) or 1; dx/=l; dz/=l
    r=c01((sw-1)/.35); fc=.45+.55*min(1,r*2.5); wide=sw
    w=.62*wide+.12; lo=(-(.30+.40*(1-r))*max(1,wide*.8)-.08,0,-w); hi=(.70+1.25*r if r>.01 else .62*wide,2.12,w)
    g=(eye[0]-at[0],eye[1],eye[2]-at[1]); o=(-(g[0]*dx+g[2]*dz),g[1],g[2]*dx-g[0]*dz); dd=(-(rd[...,0]*dx+rd[...,2]*dz),rd[...,1],rd[...,2]*dx-rd[...,0]*dz); dd=[np.where(abs(z)<1e-5,2e-5,z) for z in dd]
    a=np.full(rd.shape[:2],.04); b=np.full(rd.shape[:2],1e3)
    for i in range(3):
        A=(lo[i]-o[i])/dd[i]; B=(hi[i]-o[i])/dd[i]; a=np.maximum(a,np.minimum(A,B)); b=np.minimum(b,np.maximum(A,B))
    zb=np.where(rd[...,1]<0,-eye[1]/np.minimum(rd[...,1],-1e-6),1e3); b=np.minimum(b,zb)
    st=np.maximum(0,(b-a)/steps); Y,X=np.mgrid[0:H,0:W]; j=.15+.7*((52.9829189*((X*2*.06711056+Y*2*.00583715)%1))%1)
    C=np.zeros(rd.shape); A=np.zeros(rd.shape[:2])
    for i in range(steps):
        tt=a+st*(i+j); q3=[o[m]+dd[m]*tt for m in range(3)]; kk,hot,fr=body(q3,r,t,wide,fc,face,(lo,hi)); kk=kk*ss(.10,.42,tt)
        if SOFT: kk=kk*ss(0,.22,zb-tt)
        al=1-np.exp(-kk*st*8.5); col=mix(np.array([.050,.012,.014]),np.array([.010,.006,.008]),kk[...,None])+np.array([.56,.026,.020])*hot[...,None]+np.array([.30,.050,.020])*np.minimum(1.4,hot**3)[...,None]
        col=col+np.asarray(fr*.92 if np.ndim(fr) else np.zeros(al.shape))[...,None]*COL; C+=((1-A)*al)[...,None]*col; A+=(1-A)*al
    bg=np.full(rd.shape,.86); bg[(rd[...,1]<0)]*=.94; out=bg*(1-A*k)[...,None]+C*k; out=np.clip(out,0,1)
    return Image.fromarray((out*255).astype(np.uint8))
BASE=dict(wx=.20,wy=.20,ew=.066,eh=.062,sl=.18,mh=.23,mw=.040,b0=.40,ch=.20,br=.14,cn=.18,no=.45,w0=.30,w1=.62,wf=.30,n0=.25,n1=1.5)
def one(a):
    f,t,W,H,kw=a; return draw(t,mk(f),W,H,**kw)
def mk(f):
    global COL
    COL=np.array((f or {}).get('col',[.56,.026,.020])); return face_old if f is None else (relief(f) if 'K' in f else face_new(f))
COL=None
def sheet(fn,rows,ts,W=234,H=396,kw={}):
    from multiprocessing import Pool
    o=Image.new('RGB',(len(ts)*(W+4),len(rows)*(H+4)),(60,60,60)); J=[(f,t,W,H,kw) for f in rows for t in ts]
    with Pool(3) as p: R=p.map(one,J,chunksize=1)
    for i,a in enumerate(R): o.paste(a,((i%len(ts))*(W+4),(i//len(ts))*(H+4)))
    o.save(fn,quality=92); print(fn,o.size)
R0=dict(K=2.6,am=.22,lx=-.030,ly=-.045,ew=.058,eh=.056,sl=.10,mh=.235,mw=.036,wx=.14,wy=.15,w0=.28,w1=.60,wf=.35,n0=.35,n1=1.3,col=[.46,.055,.040])
if __name__=='__main__':
    ts=(4.46,4.56,4.62,4.66,4.70)
    sheet('/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/sk/face3.jpg',[dict(R0,K=2.4,am=.42,col=[.52,.066,.048]),dict(R0,K=2.0,am=.60,col=[.50,.085,.064],mh=.25),dict(R0,K=3.0,am=.46,lx=-.018,ly=-.050,col=[.60,.075,.055],ew=.064,eh=.062,mh=.25,wf=.55)],ts,W=280,H=474)
