# judge.py : the pairs a blind judge is given, X and Y by lot, and the key beside them
import sys,os,json,random,shutil,cv2,numpy as np
sys.path.insert(0,'/home/user/Encounters/tools/farm'); import film as FM
from PIL import Image,ImageDraw
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; D=H+(sys.argv[1] if len(sys.argv)>1 else 'pic/in2/d1')+'/'; O=H+'OUT/'
shutil.rmtree(O+'judge',ignore_errors=True); os.makedirs(O+'judge'); rnd=random.Random(); KEY={}
NM={'opening':'opening','fence':'fence','A':'ending_A','B':'ending_B','C':'ending_C','D':'ending_D'}
PAIRS=[('opening',22.58,'phone','Ryan'),('opening',22.58,'desk','Ryan'),('opening',45.3,'phone','Desmond'),('opening',45.3,'desk','Desmond'),('opening',54,'phone','Lily'),('opening',54,'desk','Lily'),
 ('fence',18.82,'phone','Benny, Mei Ling'),('fence',21.1,'phone','Mei Ling, Rose'),('fence',21.1,'desk','Mei Ling'),('fence',28.38,'phone','Jason, Mei Ling'),('fence',44.05,'phone','Mei Ling, Rose, Desmond, Ravi, Mala'),('fence',65.55,'phone','Desmond'),
 ('A',59.02,'phone','Lily, Ryan'),('A',59.02,'desk','Lily, Ryan'),('A',68.6,'phone','Ryan, Lily'),('A',101.22,'phone','Ryan'),('A',101.22,'desk','Ryan'),
 ('B',11.9,'phone','Ryan'),('B',11.9,'desk','Ryan'),('B',20.26,'phone','Benny'),('B',22.4,'desk','Rose, Jason, Benny'),('B',23.26,'desk','Jason'),('B',23.5,'phone','Rose'),('B',55.1,'phone','Rose, Lily, Ryan'),
 ('C',80.6,'phone','Ryan'),('C',90.3,'phone','Ryan'),
 ('D',19.8,'phone','Ravi, Mala, Rose'),('D',19.8,'desk','all nine but Ryan'),('D',49.3,'phone','Lily, Ryan, Mei Ling, Benny'),('D',52.3,'desk','Mei Ling, Lily, Benny'),('D',55.05,'phone','Lily, Ryan'),('D',57.3,'desk','Mei Ling, Benny, Lily, Ryan')]
i=0
for f,t,s,who in PAIRS:
    n='%s-%06.2f.jpg'%(NM[f],t); a,b=D+'p-%s/%s'%(s,n),D+'q-%s/%s'%(s,n)
    if not (os.path.exists(a) and os.path.exists(b)): print('missing',n,s); continue
    i+=1; new=rnd.choice('XY'); FM.beside(*((b,a) if new=='X' else (a,b)),s,('X','Y')).save(O+'judge/%02d-%s-%gs-%s.jpg'%(i,f,t,s),quality=93); KEY[str(i)]=dict(still='%02d-%s-%gs-%s.jpg'%(i,f,t,s),new=new,who=who)
# the lips: three stills in a row through one word, the head cut out at the picture's own points, twice enlarged where it is small
JJ={q:json.load(open(H+'scratch/who9-%s.json'%q)) for q in ('phone','desk')}; SH={'fence':'fence','A':'endA','B':'endB','opening':'open'}
LIPS=[('Ryan','opening',(22.34,22.58,22.82),(350,655,370),'phone'),('Desmond','opening',(45.1,45.3,45.54),(395,655,370),'phone'),('Lily','A',(58.78,59.02,59.18),None,'phone'),('Rose','B',(20.26,20.42,20.66),None,'desk'),('Benny','fence',(18.66,18.82,18.94),None,'phone'),('Jason','fence',(28.14,28.38,28.46),None,'phone'),('Mei Ling','fence',(20.98,21.1,21.22),None,'phone')]
for who,f,T,box,sc in LIPS:
    J=JJ[sc]
    rows={}
    for b in 'pq':
        L=[]
        for t in T:
            a=cv2.imread(D+'%s-%s/%s-%06.2f.jpg'%(b,sc,NM[f],t)); H_,W_=a.shape[:2]
            if box: cx,cy,h=box
            else:
                R=J[SH[f]]['R']; k=who.lower().replace(' ',''); v=min(R,key=lambda r:abs(r[0]-t))[1].get(k) or min((r for r in R if k in r[1]),key=lambda r:abs(r[0]-t))[1][k]; cx,cy,h=v[0]*W_,v[1]*H_,v[2]*H_
            e=(0.55 if box else 0.62)*h; x0,x1,y0,y1=int(cx-e),int(cx+e),int(cy-(0.65 if not box else 0.60)*h),int(cy+(0.62 if not box else 0.60)*h); c=np.zeros((y1-y0,x1-x0,3),np.uint8); yy0,yy1,xx0,xx1=max(0,y0),min(H_,y1),max(0,x0),min(W_,x1); c[yy0-y0:yy1-y0,xx0-x0:xx1-x0]=a[yy0:yy1,xx0:xx1]; k=520/c.shape[1]; L.append(cv2.resize(c,(520,int(c.shape[0]*k)),interpolation=cv2.INTER_CUBIC))
        m=min(l.shape[0] for l in L); rows[b]=np.hstack([l[:m] for l in L])
    i+=1; new=rnd.choice('XY'); up,dn=(rows['q'],rows['p']) if new=='X' else (rows['p'],rows['q']); w,h=up.shape[1],up.shape[0]; im=Image.new('RGB',(w,2*(h+52)),(24,24,24)); d=ImageDraw.Draw(im)
    for j,(r,x) in enumerate(((up,'X'),(dn,'Y'))): im.paste(Image.fromarray(r[:,:,::-1]),(0,j*(h+52)+52)); d.text((14,j*(h+52)+8),x+'   one word, three moments',font=FM.FONT(26),fill=(255,230,90))
    n='%02d-lips-%d.jpg'%(i,i); im.save(O+'judge/'+n,quality=93); KEY[str(i)]=dict(still=n,new=new,who=who,line='%s at %s s'%(f,', '.join('%g'%t for t in T)))
json.dump(KEY,open(O+'judge-key.json','w'),indent=1); print(i,'pairs',sum(k['new']=='X' for k in KEY.values()),'with the new one as X')
