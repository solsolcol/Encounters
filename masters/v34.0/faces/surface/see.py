# see.py: how much of each line an eye sees on the phone: the picture with it against the picture without it, as light off the screen, passed through the eye's own contrast sensitivity (Barten's formula, a screen
# of 250 cd/m2 seen from 30 cm, one drawn pixel 0.09 mm = 1.03 arc minutes), in steps an eye can just see (1 = at the limit when looking for it; 3 and more = plainly there)
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
def csf(f,L=15.0,X=6.0): f=np.maximum(f,0.3); return 5200*np.exp(-0.0016*f*f*(1+100/L)**0.08)/np.sqrt((1+144/X**2+0.64*f*f)*(63/L**0.83+1/(1-np.exp(-0.02*f*f))))
def lum(im): c=np.where(im>0.04045,((im+0.055)/1.055)**2.4,im/12.92)@[0.2126,0.7152,0.0722]; return 250*c+0.6                              # (0.6 cd/m2: the room's light on the glass)
def jnd(a,b,mask=None):
    from scipy.ndimage import gaussian_filter; A,B=lum(a),lum(b); r=(B-A)/np.maximum(gaussian_filter(A,16),1.0); H,W_=r.shape; ppd=60/1.03; fy=np.fft.fftfreq(H)[:,None]*ppd; fx=np.fft.rfftfreq(W_)[None]*ppd; o=np.fft.irfft2(np.fft.rfft2(r)*csf(np.hypot(fx,fy)),s=r.shape); return float(np.abs(o).max()),float(np.abs(r).max()),float(np.percentile(np.abs(o),99))
if __name__=='__main__':
    G={'zav':('light_zav_K-f0.json',0),'her':('light_her_D_himD0_5.json',26)}; T={
      'forehead lines':({'browUp':1.0},dict(f=(0.9,1.0,0.9,1.0))),'between the brows':({'worry':1.0},dict(g=1.0)),'nose-mouth folds':({'smile':0.8},dict(n=(0.9,0.9))),'beside and under the eyes':({'smile':0.8},dict(e=(1.0,1.0))),'under the lower lip':({'press':1.0},dict(c=1.0)),
      'lips drained (press)':({'press':1.0},dict(press=1.0)),'flush (cheeks)':({},dict(flush=0.6)),'pallor (whole face)':({},dict(all=-0.5))}
    for who,(li,yaw) in G.items():
        F=Face(who,li); print('==',who,'steps an eye can just see (peak), with the change of light in brackets; at 1.0 / 1.62 / 2.38 / 4.3 pixels a millimetre')
        for nm,(sh,w) in T.items():
            line=[]
            for K in (1.0,1.62,2.38,4.3):
                A=dict(yaw=yaw,pitch=0,K=K,cy=-30,cx=0 if not yaw else 8,wmm=170,hmm=190,lash=False); a=F.draw(sh,{},wr=False,blood=False,**A); b=F.draw(sh,w,**A); p,r,q=jnd(a,b); line.append('%.1f (%.0f%%)'%(p,r*100))
            print('%-28s'%nm,'  '.join(line))
        for nm in ('forehead lines','between the brows','nose-mouth folds'):
            sh,w=T[nm]; A=dict(yaw=yaw,pitch=0,K=1.62,cy=-30,cx=0 if not yaw else 8,wmm=170,hmm=190,lash=False); a=F.draw(sh,{},wr=False,blood=False,**A); cv=F.cav; F.cav=0; n=jnd(a,F.draw(sh,w,**A))[0]; F.cav=cv; F.bend=0; c=jnd(a,F.draw(sh,w,**A))[0]; F.bend=1.0; print('   %-25s at 1.62: bent light alone %.1f, painted shade alone %.1f'%(nm,n,c))
