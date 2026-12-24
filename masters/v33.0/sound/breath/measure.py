# measure.py · EVERY BREATH TAKE READ (R198, 24 Dec 2026): where the air is (10 ms windows), how loud, how voiced, how bright, and whether it stops cleanly.
import json,os,subprocess,sys,glob
import numpy as np
W=os.path.dirname(os.path.abspath(__file__)); SR=24000
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).astype(np.float64)
def frames(x,n=240,w=600):
    k=max(1,(len(x)-w)//n+1); return np.stack([x[i*n:i*n+w] for i in range(k)])
def read(p):
    x=load(p); F=frames(x); win=np.hanning(F.shape[1]); rms=20*np.log10(np.sqrt((F**2).mean(1))+1e-9)
    S=np.abs(np.fft.rfft(F*win,1024))**2; f=np.fft.rfftfreq(1024,1/SR); cen=(S*f).sum(1)/(S.sum(1)+1e-12)
    # how voiced: the best repeat between 70 and 450 Hz of a 50 ms window
    v=[]; f0=[]
    for i in range(len(F)):
        a=i*240; w=x[a:a+1200]
        if len(w)<1200: v.append(0); f0.append(0); continue
        w=w-w.mean(); e=(w*w).sum()+1e-9; ac=np.fft.irfft(np.abs(np.fft.rfft(w,4096))**2)[:400]/e; lo,hi=SR//450,SR//70; j=lo+int(np.argmax(ac[lo:hi])); v.append(ac[j]); f0.append(SR/j)
    v=np.array(v); f0=np.array(f0); pk=rms.max(); on=rms>pk-26; seg=[]; i=0
    while i<len(on):
        if on[i]:
            j=i
            while j<len(on) and (on[j] or on[j:j+8].any()): j+=1
            if (j-i)>=6: seg.append((i,j))
            i=j
        else: i+=1
    out=[]
    for a,b in seg:
        m=rms[a:b]; loud=m>m.max()-12; ph=int(np.argmax(m)); out.append(dict(t0=round(a*.01,2),t1=round(b*.01,2),pk=round(float(m.max()),1),rms=round(float(10*np.log10((10**(m/10)).mean())),1),at=round(ph/(b-a),2),cen=int(np.average(cen[a:b],weights=10**(m/10))),vo=round(float((v[a:b][loud]>0.55).mean()),2),f0=int(np.median(f0[a:b][loud][v[a:b][loud]>0.55])) if (v[a:b][loud]>0.55).any() else 0))
    return dict(len=round(len(x)/SR,2),pk=round(float(20*np.log10(np.abs(x).max()+1e-9)),1),end=round(float(rms[-6:].max()),1),seg=out)
if __name__=='__main__':
    R={}
    for p in sorted(glob.glob(os.path.join(W,sys.argv[1] if len(sys.argv)>1 else 'raw','*.mp3'))):
        n=os.path.basename(p)[:-4]; R[n]=read(p); r=R[n]
        print('%-15s %4.2fs peak %5.1f end %6.1f | '%(n,r['len'],r['pk'],r['end'])+'  '.join('%.2f-%.2f %5.1f/%5.1f c%d v%.2f%s @%.1f'%(s['t0'],s['t1'],s['pk'],s['rms'],s['cen'],s['vo'],(' f%d'%s['f0']) if s['f0'] else '',s['at']) for s in r['seg']))
    json.dump(R,open(os.path.join(W,(sys.argv[2] if len(sys.argv)>2 else 'measures.json')),'w'),indent=1)
