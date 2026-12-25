# skin.py: what a film's look does to skin, face by face. The engine's own arithmetic (GRADE_FRAG, main.js) laid on today's picture; hue and saturation of the face before and after
import numpy as np, cv2, json, re, sys
N='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/'
src=open(N+'t2/src/films/looks.mjs').read()
def ev(s):
    s=re.sub(r'(\w+):',r'"\1":',s); return json.loads(s)
GRB=ev(re.search(r'const GR = \(o\) => Object\.assign\((\{.*?\}), o\)',src).group(1)); NONE=ev(re.search(r'export const NONE = (\{.*?\});',src).group(1)); LOOKS={'plain':dict(NONE)}
for m in re.finditer(r'^  (\w+): GR\((\{.*?\})\)',src,re.M): LOOKS[m.group(1)]=dict(GRB,**ev(m.group(2)))
def look(name,k=1.0,**own):
    L=LOOKS[name]; o={}
    for n in NONE:
        a,b=NONE[n],L[n]; o[n]=own[n] if n in own else [v+(b[i]-v)*k for i,v in enumerate(a)] if isinstance(a,list) else b if n=='knee' else a+(b-a)*k
    return o
LUM=np.array([0.2126,0.7152,0.0722])
sm=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def grade(col,G,r2=0.0,glow=None,spare=None):
    c0=col.copy(); g=glow if glow is not None else None
    if g is not None and G['glow']>0:
        kn=G['knee']; col=col+G['glow']*np.maximum(g-kn,0)/max(0.02,1-kn)*sm(0,0.16,g.max(-1,keepdims=True)-kn)*(1-sm(0.35,0.95,col.max(-1,keepdims=True)))
    col=np.clip(np.maximum(col-G['black'],0)/(1-G['black']),0,1)
    if G['foot']>0:
        e=np.exp(-(col@LUM)[...,None]*11); col=np.clip(col*(1+G['foot']*e),0,1); f=0.3*min(G['foot'],1)*e; col=col+( (col@LUM)[...,None]-col)*f
    col=col+(col*col*(3-2*col)-col)*G['contrast']; lum=(col@LUM)[...,None]
    col=col*(np.array(G['shadow'])+(np.array(G['high'])-np.array(G['shadow']))*sm(0,0.85,lum)); lum=(col@LUM)[...,None]; col=lum+(col-lum)*G['sat']
    if spare is not None: col=spare(c0,col)
    return np.clip(col*(1-G['vignette']*sm(0.12,1.0,r2)),0,1)
def hsv(c):
    c=np.asarray(c,float); mx,mn=c.max(-1),c.min(-1); d=np.maximum(mx-mn,1e-6); r,g,b=c[...,0],c[...,1],c[...,2]; h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60; return h,d/np.maximum(mx,1e-6),mx
if __name__=='__main__':
    for sk in ((0.87,0.66,0.55),(0.78,0.56,0.45),(0.62,0.42,0.33),(0.45,0.29,0.22),(0.30,0.19,0.14),(0.93,0.78,0.70)):
        c=np.array([sk]); h,s,v=hsv(c); print('skin %s hue %.1f sat %.3f'%(sk,h[0],s[0]),end=' |')
        for nm,k in (('film',1),('street',0.4),('night',0.4),('night',0.5),('dawn',1),('lobby',0.5)):
            q=grade(c,look(nm,k)); a,b,_=hsv(q); print(' %s%s %+.1f %+.3f'%(nm,'' if k==1 else ' '+str(k),a[0]-h[0],b[0]-s[0]),end=' |')
        print()
