# strip3.py <out.jpg> <choice.json> <line> ... [FPS COLS K YAW NOPOST=1 LIPSONLY=1]: a line played whole on the head, pictures in time, the word under each
import sys; sys.path.insert(0,'.'); from act2 import *; import doll2 as D2; from PIL import Image, ImageDraw, ImageFont
ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16); _d={}
def doll(who):
    w=who if os.path.exists(SC+'/hero/drop/hero-%s-shape.pkl'%who) else 'cheryl'
    if w not in _d: _d[w]=D2.Doll2(w)
    return _d[w]
def corners(N,O,f,who='cheryl'):                                 # the mouth's corners by measure: never up in a line nobody is glad in (what lifts them past it is taken off, then drawn down)
    d=doll(who); mm=1000*d.u; ix={n:i for i,n in enumerate(N)}; O=O.copy(); up={'polite':2.4,'relieved':2.4,'amused':4.0}; dn={'near tears':-2.0,'hurt':-1.6,'terrified':-1.6,'frightened':-1.4,'ashamed':-1.0,'concerned':-.9,'uneasy':-.9,'sick':-1.2,'doubtful':-.6,'tired':-.7,'puzzled':-.6,'calm':-.6,'pensive':-.6,'reverent':-.6,'disbelieving':-.4,'possessed':-.5}; ff=[x for x,l in f] or ['calm']; lim=float(np.mean([up.get(x,dn.get(x,-.1)) for x in ff[:2]]))
    for s in('Left','Right'):
        y=np.zeros(len(O)); lm=D2.K.LM68[54 if s=='Left' else 48]
        for n,i in ix.items():
            if n.startswith(('mouth','cheek','nose')) and n!='mouthClose' and (n in('mouthLeft','mouthRight') or not n.endswith(('Left','Right')) or n.endswith(s)):
                for q in [n if n in('mouthLeft','mouthRight') else re.sub('(Left|Right)$',lambda z:'_'+z[0][0],n)]:
                    if q in d.D: y+=O[:,i]*d.D[q][lm,1]*mm
        over=gaussian_filter1d(np.maximum(0,y-lim),1.5); q=np.minimum(over/10.6,O[:,ix['mouthSmile'+s]]*.95); O[:,ix['mouthSmile'+s]]-=q; O[:,ix['mouthFrown'+s]]=np.minimum(.6,O[:,ix['mouthFrown'+s]]+(over-q*10.6)/4.4)
    return O
LID={}
def eyes(N,O,who='cheryl',floor=.90):                            # THE EYES STAY OPEN: outside a blink never under nine tenths of their own rest (his word: "always half closed"): what narrows them gives way first, then the upper lid lifts
    d=doll(who); ix={n:i for i,n in enumerate(N)}; O=O.copy()
    if not LID: 
        from ham import Marks
        mk=Marks('cheryl'); LID['g']=.5*((mk.P0[159,1]-mk.P0[145,1])+(mk.P0[386,1]-mk.P0[374,1]))
        for q,v in mk.D.items(): LID[q]=(v[159,1]-v[145,1]) if q.endswith('_R') else (v[386,1]-v[374,1])
    for s in('Left','Right'):
        key=lambda n:n+'_'+s[0]; a=np.full(len(O),LID['g'])
        for n in('browInnerUp','browDown','browOuterUp','eyeSquint','eyeWide','cheekSquint','mouthSmile','noseSneer'): a+=O[:,ix[n if n=='browInnerUp' else n+s]]*LID.get(key(n),0)
        sq=ix['eyeSquint'+s]; ch=ix['cheekSquint'+s]; need=np.maximum(0,floor*LID['g']-a); r=-(O[:,sq]*LID[key('eyeSquint')]+O[:,ch]*LID[key('cheekSquint')]); f=1-np.minimum(1,need/np.maximum(r,1e-3))*.8; f=gaussian_filter1d(f,2); O[:,sq]*=f; O[:,ch]*=f
        a2=a+r*(1-f); O[:,ix['eyeWide'+s]]=np.minimum(.95,O[:,ix['eyeWide'+s]]+gaussian_filter1d(np.maximum(0,floor*LID['g']-a2),2)/max(LID[key('eyeWide')],.5))
    return O
def full(k,m,**kw):
    N,O,tk,V=line(k,m,**kw); w=OF[k[:2]]; return N,eyes(N,corners(N,O,NOTE.get(k,{}).get('f',[]),w),w),tk
def sheet(k,m,fps=4,cols=8,K_=1.45,yaw=20,aim=(-8,-2),a=-.3,b=.5):
    who=OF[k[:2]]; N,O,tk=full(k,m); d=doll(who); W=words(k); ims=[]
    for s in np.arange(a,m['dur']+b,1/fps):
        i=min(max(int(round((s-tk['t'][0])*30)),0),len(tk['t'])-1); h=tk['H'][i]; im=Image.fromarray(d.pic(dict(zip(N,O[i])),h,yaw=yaw,K_=K_,gaze=(aim[0]-h[1],aim[1]+h[0]))); q=next((c for x,e,c in W if x<=s<e),''); ImageDraw.Draw(im).text((5,im.size[1]-21),'%.1f %s'%(s,q),fill=(255,235,120),font=ft); ims.append(np.array(im))
    G=Image.fromarray(ims[0]); ImageDraw.Draw(G).text((5,3),'%s %s'%(k,' '.join('%s %.2g'%x for x in NOTE.get(k,{}).get('f',[])[:2])),fill=(255,235,120),font=ft); ims[0]=np.array(G)
    while len(ims)%cols: ims.append(np.zeros_like(ims[0]))
    return np.vstack([np.hstack(ims[i:i+cols]) for i in range(0,len(ims),cols)]),tk
if __name__=='__main__':
    E=lambda n,d:float(os.environ.get(n,d)); J=json.load(open(sys.argv[2])); R=[]
    for q in sys.argv[3:]:
        k,_,n=q.partition(':'); m=J[k]; m=dict(m['best'][int(n or 0)],dur=m['dur']) if 'best' in m else m; A,tk=sheet(k,m,fps=E('FPS',4),cols=int(E('COLS',8)),K_=E('K',1.45),yaw=E('YAW',20)); R.append(A); print(k,m['rec'],round(m['at'],1),'blinks',[round(e[0],1) for e in tk['blink']])
    w=max(a.shape[1] for a in R); Image.fromarray(np.vstack([np.pad(a,((0,0),(0,w-a.shape[1]),(0,0))) for a in R])).save(sys.argv[1],quality=91); print(sys.argv[1],sum(a.shape[0] for a in R),w)
