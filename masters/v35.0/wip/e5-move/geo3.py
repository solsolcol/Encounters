# the shots of endC, endD, door as angles: what each turn asks of a head
import math
FL5=(0,-60); COR=dict(x0=-.95,x1=.95,zl=3.2,ze=-17); EYE=1.62; DZ=-60-6.4-4+0.8
DZ=-60+(-14.4+0.8)
D=(0.95,DZ)
def yp(e,a):
    dx,dy,dz=a[0]-e[0],a[1]-e[1],a[2]-e[2]; return math.degrees(math.atan2(-dx,-dz)), math.degrees(math.atan2(dy,math.hypot(dx,dz)))
def turn(a,b): d=(b-a+180)%360-180; return d
S3=[D[0]+1.5,EYE,DZ+1.0]; S4=[S3[0]-.05,EYE,S3[2]+.12]; S5=[S3[0]+.12,EYE-.01,S3[2]-.05]
WIN=[5.5,1.15,DZ-.6]; FROM=[5.4,1.4,DZ+.2]; MID=[5.2,1.5,DZ+.6]; BACK=[D[0]+.25,1.4,DZ-.9]; TV=[3.9,1.06,DZ+2.95]; BEDS=[3.6,.75,DZ-.3]; BAG=[4.22,.45,-60-10.4+1.0]
pts=[('BEDS',S3,BEDS),('BAG',[S3[0]+.03,EYE,S3[2]],BAG),('WIN',[S3[0]+.06,EYE,S3[2]-.02],WIN),('TV',S4,TV),('TV2',[S4[0]+.12,S4[1]-.01,S4[2]+.18],TV),('MID',S5,MID),('MID2',[S5[0]+.08,S5[1],S5[2]],MID),('BACK',[S5[0]+.02,S5[1]-.02,S5[2]+.04],BACK),('BACK2',[S5[0],S5[1]-.02,S5[2]+.05],BACK),('FROM',[S5[0]+.05,S5[1],S5[2]],FROM),('FROM2',[S5[0]+.1,S5[1],S5[2]-.03],FROM)]
p=None
for n,e,a in pts:
    y,pt=yp(e,a); print(n.ljust(6),'yaw %7.1f pitch %6.1f'%(y,pt), '' if p is None else 'turn %7.1f  nod %6.1f'%(turn(p[0],y),pt-p[1])); p=(y,pt)
IN3=[D[0]+.37,EYE-.03,DZ+.15]; F=[5.4,1.4,DZ+1.0]
W=[-.95+.32,1.25,DZ+.06]; print('C start',yp(IN3,F),'mid',yp([1.25,1.5,DZ+.08],[D[0]+2.4,1.35,DZ+.45]),'wall',yp(W,[D[0]+1.2,1.1,DZ]),'sit',yp([-.95+.36,.62,DZ+.1],[D[0]+.5,.25,DZ+.15]),'way',math.dist(IN3,W))
WD=[-.95+.3,1.2,DZ+.05]; M=[1.6,1.5,DZ+.05]; s=[S5[0]+.1,S5[1],S5[2]-.03]; print('D start',yp(s,FROM),'mid',yp(M,[WIN[0],1.6,WIN[2]-.2]),'wall',yp(WD,[4.5,1.7,DZ+.3]),'slide',yp([WD[0]+.02,.95,WD[2]+.02],[3.2,.95,DZ+.25]),'slump',yp([-.95+.34,.62,DZ+.08],[2.2,.3,DZ+.1]),'floor',yp([-.95+.38,.22,DZ+.34],[2.0,.42,DZ]),'way',math.dist(s,M),math.dist(M,WD))
