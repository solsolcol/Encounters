# pairs.py <folder with lab0/ and lab6/> <out.jpg> <p|d> <cols> <width> names...: live over new, the same moment and lens
import sys,os,glob
from PIL import Image, ImageDraw
W,out,k,cols,w=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]); N=sys.argv[6:] or sorted({os.path.basename(f)[:-6] for f in glob.glob(f'{W}/lab6/*/*-{k}.jpg')}); D=os.path.basename(glob.glob(f'{W}/lab6/*')[0])
I=[]
for n in N:
    a,b=[Image.open(f'{W}/{l}/{D}/{n}-{k}.jpg').convert('RGB') for l in ('lab0','lab6')]
    if k=='p': a,b=[q.crop((0,184,780,184+1316)) for q in (a,b)]
    h=int(a.height*w/a.width); a,b=[q.resize((w,h),Image.LANCZOS) if w!=q.width else q for q in (a,b)]; ImageDraw.Draw(a).text((4,4),n+' LIVE',fill=(255,255,0)); ImageDraw.Draw(b).text((4,4),n+' NEW',fill=(120,255,120)); I.append((a,b))
h=I[0][0].height; rows=(len(I)+cols-1)//cols; o=Image.new('RGB',(cols*(w+4),rows*2*(h+4)),(60,60,60))
for i,(a,b) in enumerate(I): c=i%cols; r=i//cols; o.paste(a,(c*(w+4),r*2*(h+4))); o.paste(b,(c*(w+4),(r*2+1)*(h+4)))
o.save(out,quality=90); print(o.size,N)
