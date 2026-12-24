# recsheets.py · WHAT recany.mjs FILMED, AS PAGES A PERSON CAN READ (made for the BEFORE of the twenty-four older chapters, 24 Dec 2026; his R238 to R242)
#     python tools/gpu/recsheets.py <out folder> <sheets folder> [<chapter> ...] [--watch=<pid>]          (cv2, numpy: /root/mp/bin/python on a rented machine)
# For each chapter, in <sheets>/<chapter>/: <film>-<phone|desk>-<n>.jpg, a picture of the whole page every three seconds (six a row on a phone's, four on a desktop's; its second written on it; the last one, "after", is what the film hands over to); play-<screen>-<n>.jpg, each phase of play as it begins and from before each thing
# that can be touched; films.txt, a line a film and screen: its length by the game, its pictures, from which phase, what held it (his hand), page errors, and WHERE IT IS BLACK (its brightest point under 8 % of white for 0.3 s or more, in the film's own seconds; the closing fade is in it).
# --watch=<number of the program that films>: a chapter's pages the moment it is whole on both screens, until <out>/over is written or that program is gone (recall.sh). A PAGE LIKE THIS IS AN INDEX: what is judged is judged full size, in the mp4 or its own picture (<out>/<chapter>/page, play).
import cv2, glob, json, os, re, subprocess, sys, time, numpy as np
from multiprocessing import Pool
cv2.setNumThreads(1); A=[a for a in sys.argv[1:] if not a.startswith('--')]; O,H=os.path.abspath(A[0]),os.path.abspath(A[1]); WANT=A[2:]; HERE=os.path.dirname(os.path.abspath(__file__))
def table():
    T={}
    for l in subprocess.run(['node',HERE+'/recany.mjs','--films']+WANT,capture_output=True,text=True,check=True).stdout.splitlines(): k,n,*f=l.split(); T[k]=(f,int(n))
    return T
def words(im,t,x,y,k):
    cv2.putText(im,t,(x,y),cv2.FONT_HERSHEY_DUPLEX,k,(0,0,0),5,cv2.LINE_AA); cv2.putText(im,t,(x,y),cv2.FONT_HERSHEY_DUPLEX,k,(90,230,255),1,cv2.LINE_AA)
def grid(F,w,h,per,rows,out,title,name):
    n=0; N=(len(F)+per*rows-1)//(per*rows)
    for a in range(0,len(F),per*rows):
        part=F[a:a+per*rows]; r=(len(part)+per-1)//per; im=np.full((r*(h+4)+40,per*(w+4),3),24,np.uint8); n+=1; words(im,f'{title}   {n} of {N}',10,28,0.8)
        for i,f in enumerate(part):
            p=cv2.imread(f)
            if p is None: continue
            p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA); words(p,name(f),8,h-12,0.7); y=40+(i//per)*(h+4); x=(i%per)*(w+4); im[y:y+h,x:x+w]=p
        cv2.imwrite(f'{out}-{n}.jpg',im,[1,84])
    return n
def black(k,n,at):
    v=cv2.VideoCapture(f'{O}/{k}/small/{n}.mp4'); S=[]; a=l=None
    for t in list(at)+[None]:
        ok,im=v.read() if t is not None else (False,None); d=False
        if ok: g=im[:,:,1]; q=g.shape[0]//7; d=float(np.percentile(g[q:-q:2,::2],99.5))<20
        if d: a=t if a is None else a; l=t
        elif a is not None: S.append((a,l)); a=None
        if not ok: break
    return ' '.join(f'{x:.1f}-{y:.1f}' for x,y in S if y-x>=0.3)
SIZE=(('phone',390,844,6,2),('desk',640,360,4,4))
def film(q):
    k,f,s=q; w,h,per,r=[x[1:] for x in SIZE if x[0]==s][0]; b=f'{O}/{k}/{f}-{s}'
    if not os.path.exists(b+'.json'): return f'{f:<10} {s:<6} '+('DID NOT FINISH: '+open(b+'.bad').read().replace('\n',' | ')[:400] if os.path.exists(b+'.bad') else 'not filmed')
    j=json.load(open(b+'.json')); P=sorted(glob.glob(f'{O}/{k}/page/{f}-{s}-*.jpg')); name=lambda p:re.sub(r'^0+(?=\d)','',re.search(r'-([0-9.]+|z-after)\.jpg$',p)[1].replace('z-after','after'))
    n=grid(P,w,h,per,r,f'{H}/{k}/{f}-{s}',f"{k} {f} {s}, {j['secs']} s",name); d=black(k,f'{f}-{s}',j['at'])
    return f"{f:<10} {s:<6} {j['secs']:7.1f} s {j['n']:6d} pictures {n} sheets"+(f"  from {j['from']}" if j['from'] else '')+(f"  his hand: {','.join(j['waits'])}" if j['waits'] else '')+('' if j['whole'] else '  NOT TO ITS END')+(f"  {j['undrawn']} NOT DRAWN" if j['undrawn'] else '')+(f'  black {d}' if d else '')+(f"  ERRORS {json.dumps(j['errs'][:4])}" if j['errs'] else '')
def chapter(k,films,pool):
    os.makedirs(f'{H}/{k}',exist_ok=True); rows=pool.map(film,[(k,f,s) for f in films for s in ('phone','desk')],chunksize=1)
    for s,w,h,per,r in SIZE:
        P=[]
        for f in sorted(glob.glob(f'{O}/{k}/play/*-{s}.json'),key=os.path.getmtime):
            j=json.load(open(f)); b=os.path.basename(f)[:-len(f'-{s}.json')]; P+=sorted(glob.glob(f'{O}/{k}/play/{b}-[0-9][0-9]*-{s}.jpg'))
            rows.append(f"play {b:<14} {s:<6} {j['state']} {len(j['spots'])} things: {', '.join(x['id'] for x in j['spots'])[:200]} | {j['objective'].replace(chr(10),' ')[:160]}"+(f"  ERRORS {json.dumps(j['errs'][:4])}" if j['errs'] else ''))
        if P: grid(P,w,h,per,r,f'{H}/{k}/play-{s}',f'{k} in play, {s}',lambda f:os.path.basename(f)[:-len(f'-{s}.jpg')][:44])
        rows+=['play '+os.path.basename(f)+': '+open(f).read()[:300] for f in glob.glob(f'{O}/{k}/play/*-{s}.bad')]
    open(f'{H}/{k}/films.txt','w').write(k+'\n'+'\n'.join(rows)+'\n'); print(time.strftime('%H:%M:%S'),k,len(rows),'rows',flush=True)
def whole(k,films,n):
    at=lambda p:any(os.path.exists(p+x) for x in ('.json','.bad')); return all(at(f'{O}/{k}/{f}-{s}') for f in films for s in ('phone','desk')) and all(len(glob.glob(f'{O}/{k}/play/*-{s}.json'))+len(glob.glob(f'{O}/{k}/play/*-{s}.bad'))>=n for s in ('phone','desk'))
if __name__=='__main__':
    T=table()
    WATCH=[a[8:] for a in sys.argv[1:] if a.startswith('--watch=')]
    with Pool(min(12,os.cpu_count() or 4)) as pool:
        if not WATCH: [chapter(k,f,pool) for k,(f,n) in T.items() if os.path.isdir(f'{O}/{k}')]; sys.exit()
        done=set()
        while True:
            over=os.path.exists(O+'/over') or not os.path.exists('/proc/'+WATCH[0])
            for k,(f,n) in T.items():
                if k not in done and os.path.isdir(f'{O}/{k}') and (over or whole(k,f,n)): chapter(k,f,pool); done.add(k)
            if over: break
            time.sleep(4)
