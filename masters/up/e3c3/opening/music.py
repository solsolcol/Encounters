# music.py · THE OPENING FILM'S MUSIC, LENGTHENED FROM ITS OWN BODY (1 Jan 2027, his R399: "Make sure the music is enough to cover all of the cutscene duration"): e3film3, the piece it has had since v21.0 (raw/e3film3_b.mp3, its first
# 53.3 s), goes back once from 29.35 s to 19.25 s and runs on: 10.10 s more (splicefind.py: the two moments 0.985 alike, 0.07 dB apart), an equal-power crossfade of 1.2 s; its end faded as it was (2.5 s), its peak as it was (-3 dBFS).
import subprocess, numpy as np, sys
R='/home/user/Encounters/'; SR=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'masters/v21.0/raw/e3film3_b.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
X=1.2; n=int(X*SR); t=np.linspace(0,1,n)[:,None]; m=x.mean(1); y=x[int(.01*SR):0]; at=int(.01*SR)
# twice (the film is 69.75 s since his R434): from 29.35 back to 19.25, and from 42.14 back to 31.60 (0.944 alike, 0.02 dB apart)
for A,B in ((19.25,29.35),(31.60,42.14)):
    # the finest place: the two beds laid on one another where they agree best, within 60 ms
    a0,b0=int(A*SR),int(B*SR); best=max(range(-2880,2881,8),key=lambda d: float(np.corrcoef(m[b0:b0+n:4],m[a0+d:a0+d+n:4])[0,1])); a0+=best; c=float(np.corrcoef(m[b0:b0+n],m[a0:a0+n])[0,1])
    mid=(x[b0:b0+n]*np.cos(t*np.pi/2)+x[a0:a0+n]*np.sin(t*np.pi/2))/np.sqrt(np.clip(1+c*np.sin(t*np.pi),0.2,2)); y=np.concatenate([y,x[at:b0],mid]); at=a0+n; print('the join: %d ms moved, alike %.2f'%(best/48,c))
y=np.concatenate([y,x[at:int(53.3*SR)]]); f=int(2.5*SR); y[-f:]*=np.linspace(1,0,f)[:,None]; y*=10**(-3/20)/np.abs(y).max()
print('%.2f s in all'%(len(y)/SR)); w='/tmp/e3film3_long.wav'
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le',w],input=y.astype(np.float32).tobytes(),check=True)
def pk(p): r=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32); return 20*np.log10(np.abs(r).max()),len(r)/2/48000
for out,args in ((R+'assets/audio/e3film3.mp3',['-c:a','libmp3lame','-b:a','128k','-ar','44100']),(R+'assets/audio-opus/e3film3.ogg',['-c:a','libopus','-b:a','96k','-ar','48000'])):
    g=0.0
    for _ in range(2): subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af','volume=%.2fdB'%g,'-map_metadata','-1',*args,out],check=True); p,d=pk(out); g+=-3-p
    print(out.split('assets/')[1],'peak %.1f'%p,'%.2f s'%d)
