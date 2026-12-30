# pj.py : where people and things fall in a picture. from pj import *; shot('A', t, eye, at, (fovPhone, fovDesk), zav=[x,y,z] or None)
import json,math
D=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac-d/where.json')); BAR=0.777
def who(K,t):
    a=math.floor(t*2)/2; A=D[K]['at'].get('%.1f'%a); B=D[K]['at'].get('%.1f'%(a+0.5),A); u=(t-a)*2; o={}
    for n,w in A['who'].items():
        q=B['who'].get(n,w); o[n]=[w[i]+(q[i]-w[i])*u for i in range(3)]+[w[3],w[5]]
    e=[A['eye'][i]+(B['eye'][i]-A['eye'][i])*u for i in range(3)]; o['zavier']=[e[0],e[1],e[2],round(A['yaw'][0]+180 if False else (A['yaw'][0])),0]; return o
def cam(eye,at,fov,asp):
    f=[at[i]-eye[i] for i in range(3)]; L=math.sqrt(sum(c*c for c in f)); f=[c/L for c in f]; r=[-f[2],0,f[0]]; l=math.hypot(r[0],r[2]); r=[c/l for c in r]; u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]; th=math.tan(math.radians(fov)/2)
    def P(p):
        d=[p[i]-eye[i] for i in range(3)]; z=sum(d[i]*f[i] for i in range(3)); x=sum(d[i]*r[i] for i in range(3)); y=sum(d[i]*u[i] for i in range(3)); 
        if z<=0.05: return None
        return (x/z/th/asp, y/z/th/BAR, z, 0.24/z/th/2/BAR*100)      # across -1..1, up -1..1 in the seen picture, metres off, head height % of the seen picture
    return P
ASP={'phone':390/844,'desk':1280/720}
def shot(K,t,eye,at,fov,zav=None,things={},skip=(),only=None):
    W=who(K,t); 
    if zav=='no': W.pop('zavier',None)
    elif zav: W['zavier']=[*zav,0,0]
    for s,i in (('phone',0),('desk',1)):
        if only and s!=only: continue
        P=cam(eye,at,fov[i],ASP[s]); L=[]
        for n,w in list(W.items())+[(k,v) for k,v in things.items()]:
            if n in skip: continue
            q=P(w[:3]); 
            if not q: continue
            if abs(q[0])>1.35 or abs(q[1])>1.5: continue
            L.append((q[2],'%s(%.2f,%.2f %.1fm %d%%)%s'%(n,q[0],q[1],q[2],round(q[3]),'' if abs(q[0])<=1 and abs(q[1])<=1 else '*')))
        print('%5.1f %-5s fov %4.1f  '%(t,s,fov[i])+'  '.join(x for _,x in sorted(L)))
TREE={'TRUNKfoot':[5.48,0,-28.65],'LIMB':[9.5,7,-27],'CROWN':[7,12,-28.8],'LAMPA':[11.58,6.4,-11.08],'LAMP2':[7.59,6.4,18.6],'SHELTER':[13.36,2.5,-17.2]}
