import subprocess, numpy as np, glob, os
from scipy.signal import butter, sosfilt
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/snd/'; A='/home/user/Encounters/assets/audio-opus/'
SR=48000
def rd(f,ch=2):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).astype(np.float64)
db=lambda v:20*np.log10(np.maximum(v,1e-6))
x=rd(B+'music-b.mp3'); m=x.mean(1); w=int(.02*SR); e=np.array([np.sqrt(np.mean(m[i:i+w]**2)) for i in range(0,len(m)-w,w)])
# onsets in the last six seconds: how much louder than the 60 ms before
on=[(round(i*.02,2),round(float(db(e[i]).item()-db(e[i-3:i].mean()).item()),1),round(float(db(e[i]).item()),1)) for i in range(int(25/.02),len(e)) if db(e[i])-db(e[i-3:i].mean())>4.5]
print('onsets',on)
print('last 2 s by 20 ms from 29.6:',' '.join('%d'%round(float(db(v))) for v in e[int(29.6/.02):int(31.2/.02)]))
for n in ('line-a','line-b'):
    y=rd(B+n+'.mp3',1)[:,0]; h=int(.01*SR); q=[float(db(np.sqrt(np.mean(y[i:i+h]**2)))) for i in range(0,len(y)-h,h)]; print(n,'last 200 ms:',' '.join('%d'%v for v in q[-20:]),'first 150 ms:',' '.join('%d'%v for v in q[:15]))
def act(f):
    y=rd(f,1)[:,0]; h=int(.05*SR); q=np.array([np.sqrt(np.mean(y[i:i+h]**2)) for i in range(0,len(y)-h,h)]); a=q[q>q.max()*0.1]; return round(float(db(np.sqrt(np.mean(a**2)))),1), round(float(db(np.abs(y).max())),1)
L=sorted(glob.glob(A+'zv55*.ogg'))[:14]; print('his lines in the game, level and peak:',[act(f) for f in L]); print('a',act(B+'line-a.mp3'),'b',act(B+'line-b.mp3'))
for n in ('thru-a','thru-b','pane-a','pane-b'):
    y=rd(B+n+'.mp3').mean(1); 
    def cen(z):
        F=np.abs(np.fft.rfft(z*np.hanning(len(z))))**2; f=np.fft.rfftfreq(len(z),1/SR); return int((F*f).sum()/F.sum()), round(float(F[f<200].sum()/F.sum()),2)
    k=int(np.abs(y).argmax()); print(n,'peak %.2f s'%(k/SR),'spectrum centre Hz / share under 200 Hz: at the hit',cen(y[max(0,k-4800):k+9600]),'after',cen(y[k+14400:k+62400]) if len(y)>k+62400 else '')
