# mus.py: the door's music as numbers: pieces of its own take laid one after another, equal power; the level where a phone plays, a half second at a time in film seconds
import numpy as np, subprocess, json, sys
SR=44100; T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/door/masters/v31.0/sound/raw/u53mdoor_a.mp3'
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',T,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
P=json.loads(sys.argv[1])          # [[from, to, crossfade into the next], ...] in the take's seconds
out=x[int(P[0][0]*SR):int(P[0][1]*SR)].copy(); at=[0.0]
for (a,b,_),(_,_,f) in zip(P[1:],P[:-1]):
    y=x[int(a*SR):int(b*SR)].copy(); k=int(f*SR); q=np.linspace(0,1,k,dtype=np.float32)[:,None]; at.append(len(out)/SR-f); out=np.concatenate([out[:-k],out[-k:]*np.cos(q*np.pi/2)+y[:k]*np.sin(q*np.pi/2),y[k:]])
print('length %.2f; pieces begin at film second'%(len(out)/SR),['%.2f'%(0.55+a) for a in at])
import scipy.signal as S
b,a=S.butter(2,150/(SR/2),'high'); m=S.lfilter(b,a,S.lfilter(b,a,out.mean(1))); n=SR//2
e=[20*np.log10(np.sqrt((m[i:i+n]**2).mean())+1e-9) for i in range(0,len(m)-n,n)]
for i in range(0,len(e),10): print('%5.1f '%(0.55+i*0.5),' '.join('%4.0f'%v for v in e[i:i+10]))
