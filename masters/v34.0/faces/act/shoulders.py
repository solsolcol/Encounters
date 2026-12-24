# shoulders.py: of the recordings our lines use, the two collar bones' turns (BEAT's own body file, streamed and thrown away: nothing of it is kept but these six columns)
import json,sys,os,re,subprocess,io,time,numpy as np
from concurrent.futures import ProcessPoolExecutor
H='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/h-act/'; L=[s['rfilename'] for s in json.load(open(H+'../../learn/beat-list.json'))['siblings']]; B='https://huggingface.co/datasets/haiyangliu0/BEAT/resolve/main/'
def order(txt):
    n=1; out={}; j=None
    for l in txt.split('\n'):
        m=re.search(r'(?:ROOT|JOINT) (\S+)',l)
        if m: j=m[1]
        m=re.search(r'CHANNELS (\d+)',l)
        if m: out[j]=(n,int(m[1])); n+=int(m[1])
    return out,n-1
def one(rec):
    o=H+'out/sh/'+rec+'.npz'
    if os.path.exists(o): return rec,'there'
    p=[l for l in L if l.endswith('/'+rec+'.bvh')]
    if not p: return rec,'no file'
    u=B+p[0]; h=subprocess.run(['curl','-sS','-L','-m','60','-r','0-40000',u],capture_output=True,text=True).stdout; J,n=order(h.split('MOTION')[0]); r,l=J['RightShoulder'][0],J['LeftShoulder'][0]; f=[r,r+1,r+2,l,l+1,l+2]
    for tr in range(4):
        q=subprocess.run("curl -sS -L -m 900 '%s' | awk '/^Frame Time/{print; f=1; next} f{print %s}'"%(u,' " " '.join('$%d'%i for i in f)),shell=True,capture_output=True,text=True).stdout.split('\n',1)
        if q and q[0].startswith('Frame Time'):
            X=np.loadtxt(io.StringIO(q[1]),dtype=np.float32,ndmin=2); D=np.load(H+'beat/'+rec+'.npz')
            if len(X)>=len(D['h'])-2: np.savez_compressed(o,s=X.astype(np.float16),ft=float(q[0].split(':')[1])); return rec,'%d frames of %d, columns %s of %d'%(len(X),len(D['h']),f,n)
        time.sleep(5)
    return rec,'FAILED'
C={**json.load(open(H+'out/ch2.json')),**json.load(open(H+'out/zv2.json')),**json.load(open(H+'out/ck2.json'))}; Q=json.load(open(H+'out/listen.json')); W=sorted({m['rec'] for m in C.values()}|{h['rec'] for q in Q.values() for h in q.values()}); t0=time.time()
if __name__=='__main__':
    with ProcessPoolExecutor(5) as ex:
        for r in ex.map(one,W): print(*r,'%.0f s'%(time.time()-t0),flush=True)
    print('DONE',flush=True)
