# tri.py: the sweep's pictures three to an image at their FULL pixels, the film's black bars cropped off, each labelled with its film and second
import re,sys,os
from PIL import Image, ImageDraw, ImageFont
import numpy as np
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'; O=S+'ag/frames/'
def table(sw):
    T={}
    for l in open(S+'b162/'+sw):
        m=re.search(r'(?:xfilm\.py \w (\w+)|xend\.py \w (\w)) .*?"(w00=[^"]+)"',l)
        if m:
            k=m.group(1) or m.group(2); T[k]={q.split('=')[0]:float(q.split('=')[1]) for q in m.group(3).split(';')}
    return T
def crop(im,phone):
    a=np.asarray(im.convert('L')).astype(int); h=a.shape[0]
    r=(a>14).mean(axis=1); 
    t=0; 
    while t<h*0.2 and r[t]<0.02: t+=1
    return im.crop((0,int(h*(0.10 if phone else 0.105)),im.width,int(h*(0.93 if phone else 0.90))))
def sheet(pics,out,phone):
    ims=[]
    for lab,p in pics:
        if not os.path.exists(p): continue
        im=crop(Image.open(p).convert('RGB'),phone); c=Image.new('RGB',(im.width,im.height+34),(24,24,24)); c.paste(im,(0,34)); ImageDraw.Draw(c).text((8,4),lab,fill=(255,230,120),font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',22)); ims.append(c)
    if not ims: return None
    if phone: W=sum(i.width for i in ims)+8*(len(ims)-1); H=max(i.height for i in ims); s=Image.new('RGB',(W,H),(60,60,60)); x=0
    else: W=max(i.width for i in ims); H=sum(i.height for i in ims)+8*(len(ims)-1); s=Image.new('RGB',(W,H),(60,60,60)); x=0
    for i in ims:
        s.paste(i,(x,0) if phone else (0,x)); x+=(i.width if phone else i.height)+8
    s.save(out,quality=91); return s.size
if __name__=='__main__':
    lab,sw=sys.argv[1],sys.argv[2]; phone=lab=='q'; T=table(sw); n=0
    for k in sys.argv[3].split(','):
        L=sorted(T[k].items()); pre=k if len(k)>1 else k
        for i in range(0,len(L),3):
            g=[(f'{k} {w} t={t}',S+f'lab/{lab}/pic/{pre}{w}.jpg') for w,t in L[i:i+3]]
            out=O+f'{lab}-{k}-{i//3:02d}.jpg'; r=sheet(g,out,phone); print(out.split('/')[-1],r)
