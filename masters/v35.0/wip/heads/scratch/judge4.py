# judge4.py <tag> : eight fresh pairs of the places the blind judge named (today's build 268 against 268 with the nine faces), X and Y by lot, and the key beside them
import sys,os,json,random,shutil,cv2,numpy as np
sys.path.insert(0,'/home/user/Encounters/tools/farm'); import film as FM
from PIL import Image,ImageDraw
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; O=H+'OUT/'; G=sys.argv[1]; shutil.rmtree(O+'judge2',ignore_errors=True); os.makedirs(O+'judge2'); rnd=random.Random(); KEY={}
NM={'opening':'opening','fence':'fence','A':'ending_A','B':'ending_B','C':'ending_C','D':'ending_D'}
def pic(b,f,t,s):
    p=H+'pic/%s/%s-%s/%s-%06.2f.jpg'%(G,b,s,NM[f],t)
    if not os.path.exists(p): raise SystemExit('missing '+p)
    return p
STILL=[('opening',22.5,'phone','Ryan: his hair, his eyes, his teeth'),('opening',43.0,'phone','Desmond: his teeth, his left eye'),('D',20.5,'desk','the man in the flowered shirt: his hair'),('D',20.5,'phone','the woman in yellow: her parting'),('D',57.2,'desk','Auntie Lily: her neck; Mei Ling, Uncle Benny, Ryan')]
LIPS=[('Mei Ling','fence',(22.0,22.2,22.4),(545,905,300)),('Desmond','opening',(42.4,42.6,43.0),(385,575,520)),('Ryan','B',(12.0,12.2,12.4),(390,655,560))]
i=0
for f,t,s,who in STILL:
    a,b=pic('p',f,t,s),pic('q',f,t,s); i+=1; new=rnd.choice('XY'); n='%02d-%s-%gs-%s.jpg'%(i,f,t,s); FM.beside(*((b,a) if new=='X' else (a,b)),s,('X','Y')).save(O+'judge2/'+n,quality=93); KEY[str(i)]=dict(still=n,new=new,who=who)
for who,f,T,box in LIPS:
    rows={}
    for b in 'pq':
        L=[]
        for t in T: a=cv2.imread(pic(b,f,t,'phone')); cx,cy,h=box; e=int(0.55*h); c=a[max(0,int(cy-0.62*h)):int(cy+0.62*h),max(0,cx-e):cx+e]; k=max(1,560/h); L.append(cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC))
        m=min(l.shape[1] for l in L); rows[b]=np.hstack([l[:,:m] for l in L])
    i+=1; new=rnd.choice('XY'); up,dn=(rows['q'],rows['p']) if new=='X' else (rows['p'],rows['q']); w,h=up.shape[1],up.shape[0]; im=Image.new('RGB',(w,2*(h+52)),(24,24,24)); d=ImageDraw.Draw(im)
    for j,(r,x) in enumerate(((up,'X'),(dn,'Y'))): im.paste(Image.fromarray(r[:,:,::-1]),(0,j*(h+52)+52)); d.text((14,j*(h+52)+8),x+'   one word, three moments',font=FM.FONT(26),fill=(255,230,90))
    n='%02d-one-word-%s.jpg'%(i,f); im.save(O+'judge2/'+n,quality=93); KEY[str(i)]=dict(still=n,new=new,who=who,line='%s at %s s'%(f,', '.join('%g'%t for t in T)))
json.dump(KEY,open(O+'judge2-key.json','w'),indent=1); print(i,'pairs',sum(k['new']=='X' for k in KEY.values()),'with the new one as X')
