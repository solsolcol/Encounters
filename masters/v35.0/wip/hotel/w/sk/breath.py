import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/sk')
from smk import *
W0='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/'
P0=dict(R=2.5,sp=1.9,Tb=.46,r0=.016,cone=.150,s1=.62,s2=1.75,adv=1.25,ed=1.9,sig=9.0,al=.62,fade=1.05,c0=[.92,.44,.075],c1=[1.0,.74,.30],hk=1.0,lum=1.0)
def plume(x,y,z,T,P):
    fr=P['R']*(1-np.exp(-P['sp']*T)); tl=P['R']*(1-np.exp(-P['sp']*max(0,T-P['Tb'])))*.90-.03
    xc=np.maximum(x,0); head=np.exp(-sq((x-fr+.17)/.17)); rad=(P['r0']+P['cone']*xc**.85)*(1+.42*head)
    wy=(n3(x*.55-T*.5,.31,T*.22)-.5)*.20*xc; wz=(n3(x*.55-T*.5,.77,T*.22)-.5)*.20*xc
    r=np.hypot(y-wy-.05*xc*xc,z-wz)/rad
    a=n3((x-fr*.78)*P['s1'],y*P['s1']*1.5-T*.14,z*P['s1']*1.5+.2); b=n3((x-fr*.66)*P['s2']+a*.35,z*P['s2']*1.4+a*.5,y*P['s2']*1.4-T*.25); c=n3((x-fr*.60)*P['s2']*2.3,y*P['s2']*2.6+b*.4,z*P['s2']*2.6-T*.3); n=a*.42+b*.36+c*.22
    f=np.minimum(1-r,np.minimum((x-tl)*2.6/(.35+xc*.6),(fr-x)*3.2))
    d=ss(.02,.85,f+(n-.5)*P['ed']); d=d*(.12/(.085+rad))*np.exp(-P['fade']*max(0,T-.28)*1.6)
    if P.get('th',0)>0:
        # threads: thin bright sheets drawn out along the way he blows
        m=n3((x-fr*.70)*.50+b*.22,y*2.6-T*.20+a*.55+x*.15,z*2.6+a*.35); m2=n3((x-fr*.62)*.95+a*.3,z*4.6+b*.5,y*4.6-T*.3); rg=(1-abs(2*m-1))**P['tp']*.65+(1-abs(2*m2-1))**P['tp']*.55
        d=d*mix(1.0,.10+1.75*rg,P['th'])
    return np.where(f<-.9,0,d),n
def draw(T,eye,at,fov,src,dr,bg,P,W=234,H=396,steps=16,wall=None):
    rd=rays(eye,at,fov,W,H); eye=np.array(eye,float); dr=np.array(dr,float); dr/=np.linalg.norm(dr); sd=np.cross(dr,[0,1,0]); sd/=np.linalg.norm(sd); up=np.cross(sd,dr); g=eye-np.array(src,float)
    o=[g@dr,g@up,g@sd]; dd=[rd@dr,rd@up,rd@sd]; dd=[np.where(abs(q)<1e-5,2e-5,q) for q in dd]; fr=P['R']*(1-np.exp(-P['sp']*T)); tl=max(0,P['R']*(1-np.exp(-P['sp']*max(0,T-P['Tb'])))*.90-.03); rm=(P['r0']+P['cone']*fr**.85)*1.75; lo=(tl-.02,-rm,-rm); hi=(fr+.10,rm+.05*fr*fr,rm)
    a=np.full(rd.shape[:2],.04); b=np.full(rd.shape[:2],1e3)
    for i in range(3):
        A=(lo[i]-o[i])/dd[i]; B=(hi[i]-o[i])/dd[i]; a=np.maximum(a,np.minimum(A,B)); b=np.minimum(b,np.maximum(A,B))
    if wall is not None:
        wx,dz,hw=wall; t=(wx-eye[0])/np.where(abs(rd[...,0])<1e-5,1e-5,rd[...,0]); hy=eye[1]+rd[...,1]*t; hz=eye[2]+rd[...,2]*t; b=np.where((t>0)&~((abs(hz-dz)<hw)&(hy<2.05)),np.minimum(b,t),b)
    st=np.maximum(0,(b-a)/steps); Y,X=np.mgrid[0:H,0:W]; j=.1+.8*((52.9829189*((X*3*.06711056+Y*3*.00583715)%1))%1); C=np.zeros(rd.shape); Al=np.zeros(rd.shape[:2])
    for i in range(steps):
        tt=a+st*(i+j); q=[o[m]+dd[m]*tt for m in range(3)]; k,n=plume(q[0],q[1],q[2],T,P); k=k*ss(.06,.30,tt)
        al=1-np.exp(-k*st*P['sig']); hue=mix(np.array(P['c0']),np.array(P['c1']),np.clip(k*P['hk'],0,1)[...,None])*P['lum']; C+=((1-Al)*al)[...,None]*hue; Al+=(1-Al)*al
    B=np.asarray(bg.resize((W,H),Image.LANCZOS)).astype(float)/255; out=B*(1-Al*P['al'])[...,None]+C; return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
def one(a): return draw(*a[0],**a[1])
def sheet(fn,Ps,Ts,view):
    from multiprocessing import Pool
    W,H=234,396; J=[]
    for P in Ps:
        for T in Ts: J.append(((T,)+view[:-1]+(P,),dict(wall=view[-1])))
    with Pool(3) as p: R=p.map(one,J,chunksize=1)
    o=Image.new('RGB',(len(Ts)*(W+4),len(Ps)*(H+4)),(60,60,60))
    for i,a in enumerate(R): o.paste(a,((i%len(Ts))*(W+4),(i//len(Ts))*(H+4)))
    o.save(fn,quality=92); print(fn,o.size)
side=Image.open(W0+'t1/t1/door_18.50-p.jpg').convert('RGB').crop((0,184,780,184+1316)); own=Image.new('RGB',(780,1316),(12,8,6)); _b=Image.open(W0+'th/lab6/th/door_17.95-p.jpg').convert('RGB').crop((0,184,780,184+1316)); own.paste(_b.crop((0,0,780,420)),(0,0)); own.paste((168,158,128),(262,420,740,960)); own.paste((44,28,18),(262,960,740,1316))
if __name__=='__main__':
    Ts=(.10,.20,.32,.46,.64,.90); V1=((0,1.5,1.55),(-.05,1.42,0),52,(-.02,1.475,.0),(-1,-.20,-.10),side,None); V2=((0,1.6,0),(.22,1.35,-1.4),56,(.02,1.39,-.30),(.10,-.02,-1),own,None)
    B=dict(P0,ed=2.4,sig=8.5,th=.9,tp=2.6,al=.45,c0=[.88,.55,.16],c1=[1.0,.84,.44],hk=.9); C=dict(B,sig=6.0,al=.62,c0=[.84,.50,.14],c1=[1.0,.80,.38],tp=3.2,cone=.17); D=dict(B,sig=5.0,al=.30,c0=[.95,.60,.18],c1=[1.0,.88,.52],th=1,tp=3.6,cone=.16)
    sheet(W0+'sk/b1.jpg',[B,C,D],Ts,V1); sheet(W0+'sk/b2.jpg',[B,C,D],Ts,V2)
