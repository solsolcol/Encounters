# the opening's background (everything but the voices) through a phone's band, a tenth of a second at a time, as mixrender makes it: the cues, their fades, the places' beds, the duck; before against after
import json, re, subprocess, sys, numpy as np
R='/home/user/Encounters/'; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/sound/'; W=S+'work/'; OG=S+'repo/assets/audio-opus/'; SR=16000
main=open(R+'src/main.js',encoding='utf-8').read(); V=set(re.findall(r'\bid:\s*"([^"]+)"',open(R+'src/voicelines.js',encoding='utf-8').read()))
def row(k):
    m=re.search(r'\b'+k+r":\s*\['([a-zA-Z0-9_]+)',\s*([0-9.]+)\]",main); return (m.group(1),float(m.group(2))) if m else (k,1.0)
C={}
def rd(n):
    if n not in C:
        r=subprocess.run(['ffmpeg','-v','error','-i',OG+n+'.ogg','-af','highpass=f=150,highpass=f=150','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout; C[n]=np.frombuffer(r,np.float32).reshape(-1,2).astype(np.float64)
    return C[n]
def render(f,beds,duck=0.2,T=46.0,only=None,gain={}):
    N=int(T*SR); out=np.zeros((N,2)); vs=[]
    for q in f['cues']:
        n,rv=row(q['kind']); a=max(0,q['at'])
        if n in V: vs.append((a,a+len(rd(n))/SR)); continue
        if only and q['kind'] not in only: continue
        if a>=T: continue
        x=rd(n); g=np.full(len(x),q['vol']*rv*10**(gain.get(q['kind'],0)/20)); fd=sorted([z for z in f['fades'] if z['kind']==q['kind'] and z['t0']>=q['at']-1e-6],key=lambda z:z['t0'])
        if fd: t=a+np.arange(len(x))/SR; g*=np.clip(1-(t-fd[0]['t0'])/max(.05,fd[0]['t1']-fd[0]['t0']),0,1)
        i=int(a*SR); m=min(len(x),N-i); out[i:i+m]+=x[:m]*g[:m,None]
    if not only:
        for n,pts in beds.items():
            x=rd(n); t=np.arange(N)/SR; g=np.interp(t,[p[0] for p in pts],[p[1] for p in pts]); out+=x[np.arange(N)%len(x)]*g[:,None]
    vs.sort(); mg=[]
    for s in vs:
        if mg and s[0]<=mg[-1][1]: mg[-1][1]=max(mg[-1][1],s[1])
        else: mg.append(list(s))
    d=np.ones(N); v=1.0; tgt=1.0; k=0; ev=[e for a,b in mg for e in ((a,duck,.12),(b,1.0,.45))]; ts=0;v0=1.0;du=.001
    val=lambda t: tgt if t>=ts+du else v0+(tgt-v0)*(t-ts)/du
    for i in range(0,N,16):
        t=i/SR
        while k<len(ev) and ev[k][0]<=t: nv=val(ev[k][0]); ts=ev[k][0]; v0=nv; tgt=ev[k][1]; du=ev[k][2]; k+=1
        d[i:i+16]=val(t)
    return out*d[:,None],mg
db=lambda x: 10*np.log10((x**2).mean()+1e-12)
if __name__=='__main__':
    B=json.load(open(W+'cues-both.json')); bd=json.load(open(W+'beds-both.json'))['before']; g=dict((k,float(v)) for k,v in (z.split('=') for z in sys.argv[1:]))
    b,mg=render(B['before'],bd); a,_=render(B['after'],bd,gain=g); 
    new=['u55stall','u55grill','u55carfar','u55buspass','u55tukpass']; o,_=render(B['after'],bd,only=new,gain=g); mus,_=render(B['before'],bd,only=['u55theme','u55marrive'])
    print('sec  before after | new alone | music alone   (dBFS, a phone\'s band; v = someone speaks)')
    for s in range(0,46):
        i,j=int(s*SR),int((s+1)*SR); sp=any(x<s+1 and y>s for x,y in mg); print('%2d %s %6.1f %6.1f | %6.1f | %6.1f'%(s,'v' if sp else ' ',db(b[i:j]),db(a[i:j]),db(o[i:j]),db(mus[i:j])))
