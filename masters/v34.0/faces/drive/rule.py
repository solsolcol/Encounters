# rule.py <out dir> <keys>: the rule-made way (JALI's rules, Edwards et al. 2016), from the sounds and their times alone, written on the fifty-two ARKit shapes, 60 a second
#   shut lips on p b m, the lower lip under the teeth on f v, teeth near on s z sh ch; protruded sounds start early and end late; t d n l k g h take their neighbours' lips; loudness opens the jaw, a stressed vowel most
import sys; sys.path.insert(0,'port'); from lib import *
A=[str(q) for q in np.load('out/v3n/ch55k3.npz')['names']]; IX={n:i for i,n in enumerate(A)}
def sh(**k):
    v=np.zeros(52)
    for n,x in k.items():
        for m in ((n,) if n in IX else (n+'Left',n+'Right')): v[IX[m]]=x
    return v
V={'ɑ':(0.62,sh(mouthLowerDown=0.22,mouthUpperUp=0.06)),'a':(0.60,sh(mouthLowerDown=0.25,mouthUpperUp=0.10,mouthStretch=0.08)),'æ':(0.55,sh(mouthLowerDown=0.30,mouthUpperUp=0.18,mouthStretch=0.18)),'ʌ':(0.42,sh(mouthLowerDown=0.22,mouthUpperUp=0.06)),'ɐ':(0.40,sh(mouthLowerDown=0.22,mouthUpperUp=0.06)),
   'ɛ':(0.38,sh(mouthLowerDown=0.32,mouthUpperUp=0.18,mouthStretch=0.15,mouthSmile=0.08)),'e':(0.32,sh(mouthLowerDown=0.32,mouthUpperUp=0.18,mouthStretch=0.18,mouthSmile=0.12)),'ɪ':(0.20,sh(mouthLowerDown=0.28,mouthUpperUp=0.14,mouthStretch=0.12,mouthSmile=0.10)),'i':(0.14,sh(mouthLowerDown=0.30,mouthUpperUp=0.16,mouthStretch=0.20,mouthSmile=0.22)),
   'ə':(0.20,sh(mouthLowerDown=0.18,mouthUpperUp=0.05)),'ᵻ':(0.18,sh(mouthLowerDown=0.22,mouthUpperUp=0.08)),'ɚ':(0.18,sh(mouthFunnel=0.18,mouthPucker=0.15,mouthLowerDown=0.12)),'ɜ':(0.24,sh(mouthFunnel=0.20,mouthPucker=0.15,mouthLowerDown=0.12)),
   'ɔ':(0.40,sh(mouthFunnel=0.38,mouthPucker=0.18)),'ɒ':(0.45,sh(mouthFunnel=0.30,mouthPucker=0.10)),'o':(0.30,sh(mouthFunnel=0.34,mouthPucker=0.34)),'ʊ':(0.18,sh(mouthFunnel=0.22,mouthPucker=0.45)),'u':(0.14,sh(mouthFunnel=0.16,mouthPucker=0.68))}
C={'w':(0.10,sh(mouthPucker=0.72,mouthFunnel=0.12)),'ɹ':(0.10,sh(mouthFunnel=0.22,mouthPucker=0.24)),'ʃ':(0.06,sh(mouthFunnel=0.42,mouthPucker=0.18,mouthLowerDown=0.15)),'s':(0.05,sh(mouthStretch=0.14,mouthLowerDown=0.26,mouthUpperUp=0.12)),'z':(0.05,sh(mouthStretch=0.14,mouthLowerDown=0.26,mouthUpperUp=0.12)),
   'θ':(0.12,sh(mouthLowerDown=0.22,mouthUpperUp=0.06,tongueOut=0.15)),'ð':(0.12,sh(mouthLowerDown=0.20,mouthUpperUp=0.05,tongueOut=0.12)),'f':(0.07,sh(mouthRollLower=0.42,mouthUpperUp=0.20)),'v':(0.07,sh(mouthRollLower=0.38,mouthUpperUp=0.18)),'j':(0.12,sh(mouthLowerDown=0.22,mouthStretch=0.15))}
C['tʃ']=C['dʒ']=C['ʒ']=C['ʃ']; TONGUE=('t','d','n','l','k','ɡ','ŋ','ɾ','h','ʔ')
LIPH={'w','ʃ','ʒ','tʃ','dʒ','u','o','ʊ'}
def rise(u): u=np.clip(u,0,1); return u*u*(3-2*u)
def rule(P,x,fps=60):
    n=int(np.ceil(len(x)/16000*fps)); t=np.arange(n)/fps; e=loud(x,t,win=0.06); db=20*np.log10(e/(np.percentile(e,95)+1e-9)+1e-4); O=np.zeros((n,52)); CL=np.zeros(n); LD=np.zeros(n); vow=[np.interp(tt,t,db) for p,tt,c in P if isv(p)]; mu,sd=(np.mean(vow),np.std(vow)+1e-6) if vow else (0,1)
    for i,(p,tt,c) in enumerate(P):
        nx=P[i+1][1] if i+1<len(P) else tt+0.18; d=min(nx-tt,0.32); a=tt-0.05; b=a+0.75*max(d,0.06); q=p.rstrip('ːʰʲ'); on=0.12; off=0.12
        if bil(p): s=tt-0.12; CL=np.maximum(CL,rise((t-(s-0.07))/0.07)*(1-rise((t-(s+0.10))/0.07))); continue
        if q in TONGUE: O=np.maximum(O,(rise((t-(a-on))/on)*(1-rise((t-b)/off)))[:,None]*sh(jawOpen=0.10)[None]); continue
        k=1.0
        if isv(p): z=(np.interp(tt,t,db)-mu)/sd; k=float(np.clip(0.8+0.28*z,0.35,1.3))
        J,S=(V.get(q[0]) if isv(p) else C.get(q,(0.1,sh()))) or (0.25,sh()); 
        if q in LIPH or q[0] in LIPH: on=off=0.15
        E=rise((t-(a-on))/on)*(1-rise((t-b)/off)); v=S*(0.75+0.25*k); v=v.copy(); v[IX['jawOpen']]=J*0.62*k; 
        if lab(p): LD=np.maximum(LD,E)
        O=np.maximum(O,E[:,None]*v[None])
        if isv(p) and len(q)>1 and q[1] in V and q not in('oʊ',): J2,S2=V[q[1]]; E2=rise((t-b)/0.10)*(1-rise((t-(nx-0.03))/off)); w=S2.copy(); w[IX['jawOpen']]=J2*0.5*k; O=np.maximum(O,E2[:,None]*w[None])
    O[:,IX['jawOpen']]*=1-0.55*LD; 
    for m in ('mouthLowerDownLeft','mouthLowerDownRight','mouthUpperUpLeft','mouthUpperUpRight','mouthFunnel'): O[:,IX[m]]*=1-CL
    O[:,IX['jawOpen']]*=1-0.93*CL; O[:,IX['mouthPressLeft']]=np.maximum(O[:,IX['mouthPressLeft']],0.30*CL); O[:,IX['mouthPressRight']]=np.maximum(O[:,IX['mouthPressRight']],0.30*CL); O[:,IX['mouthRollLower']]=np.maximum(O[:,IX['mouthRollLower']],0.12*CL)
    return O,CL
if __name__=='__main__':
    od=sys.argv[1]; os.makedirs(od,exist_ok=True); PH=json.load(open('out/phones.json'))
    for k in sys.argv[2:]: W,CL=rule(PH[k]['p'],wav(k)); np.savez_compressed(f'{od}/{k}.npz',w=W.astype(np.float32),names=np.array(A),cl=CL,fps=60); print(k,W.shape,'jaw to %.2f'%W[:,IX['jawOpen']].max())
