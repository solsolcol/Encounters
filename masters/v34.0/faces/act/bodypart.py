# bodypart.py: THE BODY OF THE SAME MOMENT. The very stretch whose face a line wears also has a chest, two shoulders and a pair of hips (BEAT recorded them together): six small curves on the line's own clock
#   bow (forward), twist (to their left), side (over), left, right (each shoulder's rise), all in degrees, and sway (the hips to their left, half centimetres). Small: a chest never past 3.2, 4 and 2.4 degrees, a shoulder never past 4 up or 2 down, the hips never 2 cm; never an arm, a hand or a finger
import sys; sys.path.insert(0,'.'); from act2 import *
BODY={'cheryl':dict(k=.66,sh=1.0,sway=.11,most=1.0),'zavier':dict(k=.62,sh=.80,sway=.085,most=.60),'clerk':dict(k=.50,sh=1.0,sway=.03,most=.85)}      # (Zavier at half of hers: his performer's own chest goes half as far already, 2 and 4 degrees where hers goes 4 and 9, and `most` keeps it there)
BL=np.array([3.2,4.0,2.4]); NAMES6=['bow','twist','side','left','right','sway']
def dev(x,s0,s1): return gaussian_filter1d(x.astype(float),s0,axis=0,mode='nearest')-gaussian_filter1d(x.astype(float),s1,axis=0,mode='nearest')
def raw(r):                                                      # once a recording: everything against a slow middle of its own (four seconds for a chest, so a turned stance is no turn; three for shoulders and hips)
    if hasattr(r,'bp'): return r.bp
    n=len(r.T); r.bp=dict(C=dev(r.C,7,240),S=dev(r.S,6,200) if r.S is not None else np.zeros((n,2)),P=dev(r.P[:,0],24,200)); return r.bp
def pauses(k,dur):                                               # where they draw breath: before the first word, and in every pause of a third of a second or more
    W_=words(k) if k in M.ROWS else []; o=[]
    if W_: o.append((W_[0][0]-.12,1.0))
    for a,b in zip(W_[:-1],W_[1:]):
        gap=b[0]-a[0]; n=len(a[2]); e=a[0]+min(gap,.12+.065*n)   # (a word's own length by its letters: its last sound's start is all the words' track holds)
        if b[0]-e>.34: o.append((b[0]-.10,min(1.0,.45+(b[0]-e))))
    return o
def breath(t,B):                                                 # up in half a second, down over a second and a half
    y=np.zeros(len(t))
    for at,k in B: u=t-at; y=np.maximum(y,k*np.where(u<0,st((u+.62)/.62),1-st(u/1.7)))
    return y
HOLD={'terrified':(.6,0,0,3.0,3.0),'frightened':(.5,0,0,2.2,2.2),'uneasy':(.2,0,0,1.1,1.1),'sick':(1.4,0,.4,.6,.6),'near tears':(1.5,0,.5,.9,.9),'hurt':(1.1,0,.3,.4,.4),'ashamed':(1.5,0,0,-.4,-.4),'concerned':(1.0,0,0,.3,.3),'tired':(1.0,0,0,-.9,-.9),'relieved':(-.3,0,0,-1.0,-1.0),'reverent':(1.2,0,0,-.4,-.4),'pensive':(.4,0,0,-.2,-.2)}      # what a feeling does to a body that stands still: fear lifts the shoulders, grief and shame bend it, relief lets it down
def body(who,tk,k=None,fs=(),live=1.0):                          # (n,6) on tk's own clock
    r=rec(tk['rec'],who); q=raw(r); w=BODY[who]; t=tk['t']; i=np.clip(tk['src'],0,r.dur-.06)*60; at=lambda A:np.interp(i,np.arange(len(A)),A); m=np.array([1,-1,-1]) if tk.get('flip') else np.ones(3)
    C=np.stack([at(q['C'][:,c]) for c in range(3)],1)*m; S=np.stack([at(q['S'][:,c]) for c in range(2)],1); P=at(q['P'])*m[1]
    if tk.get('flip'): S=S[:,::-1]
    in_=(t>=-.2)&(t<=t[-1]-.8); C=C-np.median(C[in_],0); S=S-np.percentile(S[in_],35,axis=0); C=C*w['k']*live; L=BL*w['most']; C=L*np.tanh(C/L); S=S*w['sh']*live; S=np.where(S>0,3.2*np.tanh(S/3.2),1.6*np.tanh(S/1.6)); P=3.4*np.tanh((P-np.median(P[in_]))*w['sway']*2*live/3.4)
    h=np.zeros(5); show={'cheryl':1.0,'zavier':.5,'clerk':.7}[who]
    for f,l in list(fs)[:2]: h=np.maximum(np.abs(h),np.abs(np.array(HOLD.get(f,(0,0,0,0,0)))*l*show))*np.sign(np.where(np.abs(h)>np.abs(np.array(HOLD.get(f,(0,0,0,0,0)))*l*show),h,np.array(HOLD.get(f,(0,0,0,0,0)))))
    b=breath(t,pauses(k,0)) if k else np.zeros(len(t)); O=np.zeros((len(t),6)); O[:,:3]=C+h[:3]; O[:,3:5]=S+h[3:5]; O[:,0]-=.55*b*show; O[:,3]+=1.0*b*show; O[:,4]+=1.0*b*show; O[:,5]=P
    O[:,:3]=np.clip(O[:,:3],-1.3*BL,1.3*BL); O[:,3:5]=np.clip(O[:,3:5],-2.4,4.6); return gaussian_filter1d(O,1.6,axis=0,mode='nearest')
def looks(tk,dur,every=2.1,listen=False):                        # THEIR OWN LOOKS AWAY, on the line's clock: [from, for how long, degrees to their left, degrees up]. Five to nine degrees, held eight tenths of a second at the least, begun where they really looked away; never two within two seconds (from the end of one to the start of the next)
    o=[]; sg=-1 if tk.get('flip') else 1
    for a,e,x,y in tk['glance']:
        L=max(e-a,1.0 if not listen else 1.1); L=min(L,1.7); A=np.hypot(x,y*1.25); to=np.clip(A,5.2,8.6); x,y=x*sg*to/A,y*to/A; y=float(np.clip(y,-6.5,3.2))
        if a<-.5 or a+L>dur+.9: continue
        if o and a-(o[-1][0]+o[-1][1])<every: continue
        o.append([round(float(a),2),round(float(L),2),round(float(x),1),round(y,1)])
    return o
