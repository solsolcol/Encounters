# env.py <file> [...]: a sound's shape as a phone plays it (over 300 Hz): each quarter second's level, its loudest moment, left/right, low end's share
import sys, subprocess, numpy as np
SR=32000
def rd(p, af=''):
    r=subprocess.run(['ffmpeg','-v','error','-i',p]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2)
db=lambda v: 20*np.log10(np.sqrt((v**2).mean())+1e-9)
for p in sys.argv[1:]:
    x=rd(p); h=rd(p,'highpass=f=300,highpass=f=300'); n=SR//4
    e=[db(h[i:i+n]) for i in range(0,len(h)-n//2,n)]
    k=int(np.argmax(e)); L=[db(h[i:i+n,0])-db(h[i:i+n,1]) for i in range(0,len(h)-n//2,n)]
    share=(h**2).sum()/max(1e-12,(x**2).sum())
    print(p.split('/')[-1].ljust(20),'%.2fs'%(len(x)/SR),'peak %.1f'%(20*np.log10(np.abs(x).max()+1e-9)),'all %.1f'%db(x),'phone %.1f'%db(h),'share>300 %.2f'%share,'loudest %.2fs'%((k+0.5)*0.25))
    print('   ',' '.join('%d'%round(v) for v in e)); 
    if max(abs(v) for v in L)>1.5: print('    L-R',' '.join('%d'%round(v) for v in L))
