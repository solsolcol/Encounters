# sheet.py : the stills of parcel 3 read and laid out. diff: how far old and new differ a picture; sheet: eight pictures at the most, 390 px each, two rows of four, one version
import sys,glob,re,os
from PIL import Image,ImageChops,ImageFilter
import numpy as np
R='/tmp/claude-0/s/917798009212/scratchpad/ag/desk/pics2'
def frames(v,film,scr='phone',chap=None):
    d={}
    for f in glob.glob(f'{R}/{v}/**/{chap or "*"}/page/{film}-{scr}-*.jpg',recursive=True):
        t=float(re.findall(r'(\d+\.\d+)\.jpg',f)[0]); d[t]=f
    return d
def load(f): return Image.open(f).convert('RGB')
def bars(im):
    a=np.asarray(im); W=a.shape[1]; m=a[:,W//2-60:W//2+60].reshape(a.shape[0],-1).max(1); r=np.where(m>24)[0]
    return (int(r[0]),int(r[-1])+1) if len(r) else (0,a.shape[0])
def diff(chap,film,scr='phone',O='old5',N='new5'):
    o,n=frames(O,film,scr,chap),frames(N,film,scr,chap); out=[]
    for t in sorted(set(o)&set(n)):
        a=np.asarray(load(o[t]).filter(ImageFilter.GaussianBlur(4))).astype(int); b=np.asarray(load(n[t]).filter(ImageFilter.GaussianBlur(4))).astype(int); m=(abs(a-b).max(2)>18).mean()*100; out.append(f'{t:.1f}:{m:.1f}')
    print(chap,film,scr,len(o),len(n),'| share of the picture that differs, %:',' '.join(out))
if __name__=='__main__' and sys.argv[1]=='diff':
    for q in sys.argv[2:]: diff(*q.split(':'))
def cell(f,w=390):
    im=load(f); y0,y1=bars(im); im=im.crop((0,y0,im.size[0],y1)); return im.resize((w,round(im.size[1]*w/im.size[0])),Image.LANCZOS)
def rows(R,w=390,gap=6):
    H=[max(c.size[1] for c in r) for r in R]; W=max(len(r) for r in R)*(w+gap)-gap; out=Image.new('RGB',(W,sum(H)+10*(len(R)-1)),(255,255,255)); y=0
    for r,h in zip(R,H):
        x=0
        for c in r: out.paste(c,(x,y)); x+=w+gap
        y+=h+10
    return out
def own(name,chap,film,scr,T,w=390):
    o,n=frames('old',film,scr,chap),frames('new',film,scr,chap); im=rows([[cell(o[t],w) for t in T],[cell(n[t],w) for t in T]],w); os.makedirs(R+'/own',exist_ok=True); im.save(f'{R}/own/{name}.jpg',quality=88); print(name,im.size)
if __name__=='__main__' and sys.argv[1]=='own':
    for q in sys.argv[2:]:
        name,chap,film,scr,T=q.split(':'); own(name,chap,film,scr,[float(v) for v in T.split(',')],390 if scr=='phone' else 760)
if __name__=='__main__' and sys.argv[1]=='crop':
    # crop <name> <chap> <film> <scr> <x0,y0,x1,y1 in shares> <w> <t,t,...> : old above, new below, only that part, larger
    name,chap,film,scr,box,w,T=sys.argv[2:9]; b=[float(v) for v in box.split(',')]; w=int(w); T=[float(v) for v in T.split(',')]; o,n=frames('old',film,scr,chap),frames('new',film,scr,chap)
    def c(f):
        im=load(f); W,H=im.size; im=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H))); return im.resize((w,round(im.size[1]*w/im.size[0])),Image.LANCZOS)
    im=rows([[c(o[t]) for t in T],[c(n[t]) for t in T]],w); im.save(f'{R}/own/{name}.jpg',quality=90); print(name,im.size)
