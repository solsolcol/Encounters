# clock8.py: THE BODY'S TRUE CLOCK, for good. How eyes and head answer each other round the same moment has one shape in all three performers (nod: the eyes hold, sharply; turn: the eyes go first, by four tenths, then hold): that shape, taken from the recordings where it stands out,
#   is laid along every recording's own two curves, and where it fits best is that recording's offset. out/clock.json {rec: [frames a second, seconds the face runs behind the body]}: the body at face time T is frame (T - seconds) x rate
import sys; sys.path.insert(0,'.'); from lib import *; import person as PS, glob
g=gaussian_filter1d; cl=lambda x:np.clip(x,-np.percentile(np.abs(x),98),np.percentile(np.abs(x),98)); SURE={'26_reamey_0_10_10':.90,'26_reamey_0_13_13':.85,'26_reamey_0_14_14':.85,'26_reamey_0_15_15':.88,'26_reamey_0_1_1':1.10,'26_reamey_0_5_5':1.10,'26_reamey_0_6_6':1.08,'26_reamey_0_7_7':1.03,'26_reamey_0_8_8':1.03,'26_reamey_1_1_1':.17,'26_reamey_1_2_2':1.0,'16_jorge_0_15_15':.78,'16_jorge_0_16_16':.75,'16_jorge_1_1_1':1.13,'16_jorge_1_2_2':1.20,'16_jorge_1_3_3':1.32}
def wx(a,b,w,L):
    A=np.fft.rfft; n=len(a); z=np.zeros(n); f=lambda x,y:(lambda c:np.concatenate([c[-L:],c[:L+1]]))(np.fft.irfft(np.conj(A(np.concatenate([x,z])))*A(np.concatenate([y,z])))); ab=f(a,b*w); aa=f(a*a,w); return ab/np.sqrt(np.maximum(aa,1e-9)*(b*b*w).sum())
L=300; CV={}
for f in sorted(glob.glob(HERE+'/out/sh/*.npz')):
    n=os.path.basename(f)[:-4]; D=np.load(HERE+'/beat/'+n+'.npz'); H=D['h'].astype(float); live=int(np.flatnonzero(np.abs(np.diff(H,axis=0)).max(1)>0)[-1])+2; r=Rec(HERE+'/beat/'+n+'.npz'); fps=60 if live<.6*len(H) else 120; H=H[:live]; T=r.T; W,ev,ok=PS.clean(r); bad=np.zeros(len(T),bool)
    for e in ev: bad[max(0,int((e[0]-e[2]-.10)*60)):int((e[0]+e[3]+.16)*60)]=True
    ex=30*.5*(r.g('eyeLookOutLeft')+r.g('eyeLookInRight')-r.g('eyeLookInLeft')-r.g('eyeLookOutRight')); ey=30*.5*(r.g('eyeLookUpLeft')+r.g('eyeLookUpRight')-r.g('eyeLookDownLeft')-r.g('eyeLookDownRight')); i=np.arange(len(T)); ex,ey=[np.interp(i,i[~bad],e[~bad]) for e in (ex,ey)]
    R=ang(eul(H[:,3:6])@eul(H[:,6:9])@eul(H[:,9:12])@eul(H[:,12:15])@eul(H[:,15:18])@eul(H[:,18:21])@eul(H[:,21:24])@eul(H[:,24:27])); X=np.interp(T,np.arange(len(R))/fps,R[:,0]); Y=np.interp(T,np.arange(len(R))/fps,np.degrees(np.unwrap(np.radians(R[:,1])))); w=(~bad).astype(float); d=lambda x:cl(np.gradient(g(x.astype(float),2.5))); CV[n]=(fps,wx(d(X),d(ey),w,L),wx(d(Y),d(ex),w,L),len(T))
Q=60; sl=lambda c,k:c[k-Q:k+Q//2+1]; TA=np.mean([sl(CV[n][1],L+int(round(v*60))) for n,v in SURE.items()],0); TB=np.mean([sl(CV[n][2],L+int(round(v*60))) for n,v in SURE.items()],0); O={}
for n,(fps,a,b,N) in CV.items():
    s=np.array([(sl(a,k)*TA).sum()/a.std()+.6*(sl(b,k)*TB).sum()/b.std() for k in range(L-60,L+151)]); k=int(s.argmax()); s2=s.copy(); s2[max(0,k-15):k+16]=-9; j=int(s2.argmax()); O[n]=[fps,round((k-60)/60,3)]; print('%-18s %3d a second: the face behind the body by %+.2f s (fit %.1f; the next best %+.2f s, %.1f)'%(n,fps,(k-60)/60,s[k]/s.std(),(j-60)/60,s2[j]/s.std()))
json.dump(O,open(HERE+'/out/clock.json','w'))
